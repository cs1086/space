import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const TAU=2*Math.PI,H=Math.PI/2;
const shapes=new Map(),mats=new Map();
export function material(color,rough=.61,metal=.17){
  if(color?.isMaterial)return color;
  const name=[color,rough,metal].join(';');
  if(!mats.has(name))mats.set(name,new T.MeshStandardMaterial({color,roughness:rough,metalness:metal}));
  return mats.get(name);
}
export function lit(color,gain=1.1){
  const name=color+'/'+gain;
  if(!mats.has(name))mats.set(name,new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(gain)}));
  return mats.get(name);
}
export function mesh(parent,geometry,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const o=new T.Mesh(geometry,material(mat));
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz);
  parent.add(o);
  return o;
}
function shared(id,fn){
  if(!shapes.has(id))shapes.set(id,fn());
  return shapes.get(id);
}
export function box(parent,m,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const o=mesh(parent,shared('cube',()=>new T.BoxGeometry(1,1,1)),m,x,y,z,rx,ry,rz);
  o.scale.set(w,h,d);return o;
}
export function bevel(g,m,x,y,z,w,h,d,b=.065,rx=0,ry=0,rz=0){
  return mesh(g,shared([w,h,d,b].join(':'),()=>new RoundedBoxGeometry(w,h,d,1,b)),m,x,y,z,rx,ry,rz);
}
export function cyl(g,m,x,y,z,top,bottom,h,n=16,rx=0,ry=0,rz=0){
  const ratio=top/(bottom||.01);
  const o=mesh(g,shared('c'+n+':'+ratio,()=>new T.CylinderGeometry(ratio,1,1,n)),m,x,y,z,rx,ry,rz);
  o.scale.set(bottom,h,bottom);return o;
}
export function ring(g,m,x,y,z,r,t,rx=0,ry=0,rz=0,n=48){
  return mesh(g,shared('r'+n+':'+r+':'+t,()=>new T.TorusGeometry(r,t,6,n)),m,x,y,z,rx,ry,rz);
}
export function oval(g,m,x,y,z,sx,sy,sz,n=16){
  const o=mesh(g,shared('s'+n,()=>new T.SphereGeometry(1,n,Math.max(7,n/2))),m,x,y,z);
  o.scale.set(sx,sy,sz);return o;
}
const up=new T.Vector3(0,1,0);
export function beam(g,m,a,b,r,n=7){
  const v=new T.Vector3(...b).sub(new T.Vector3(...a));
  const o=cyl(g,m,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,r,v.length(),n);
  o.quaternion.setFromUnitVectors(up,v.normalize());return o;
}
export function wing(g,m,pts,h,depth,b=.04){
  const shape=new T.Shape();
  pts.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));
  shape.closePath();
  const geo=new T.ExtrudeGeometry(shape,{depth,steps:1,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2});
  return mesh(g,geo,m,0,h-depth*.5,0,-H);
}
// One draw per material for rigid subassemblies. Moving leaves stay independent.
export function batch(group,shadow=true){
  const bins=new Map();
  group.updateMatrixWorld(true);
  const inv=group.matrixWorld.clone().invert();
  group.traverse(o=>{
    if(!o.isMesh)return;
    const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));
    for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);
    if(!g.attributes.normal)g.computeVertexNormals();
    if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(2*g.attributes.position.count),2));
    if(!bins.has(o.material))bins.set(o.material,[]);
    bins.get(o.material).push(g);
  });
  group.clear();
  for(const [m,geos] of bins){
    const combined=mergeGeometries(geos);
    const o=mesh(group,combined,m);
    o.castShadow=shadow&&!m.transparent&&!m.isMeshBasicMaterial;o.receiveShadow=shadow;
    for(const g of geos)g.dispose();
  }
  return group;
}
export function labelTexture(text,fg='#e9ecec',bg=null,w=512,h=128,weight=800){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');
  if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)}
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font=weight+' '+Math.floor(h*.76)+'px "Arial Narrow",Arial,"PingFang TC",sans-serif';
  ctx.fillText(text,w*.5,h*.55,w*.96);
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
}
export function decal(g,text,fg,bg,x,y,z,w,h,rx=0,ry=0,rz=0){
  const map=labelTexture(text,fg,bg);
  const m=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  return mesh(g,new T.PlaneGeometry(w,h),m,x,y,z,rx,ry,rz);
}
let glowTex,smear;
export function halo(){
  if(glowTex)return glowTex;
  const c=document.createElement('canvas');c.width=c.height=128;
  const ct=c.getContext('2d'),grad=ct.createRadialGradient(64,64,0,64,64,64);
  for(const [t,a] of [[0,1],[.09,.8],[.21,.4],[.42,.13],[.72,.035],[1,0]])grad.addColorStop(t,'rgba(255,255,255,'+a+')');
  ct.fillStyle=grad;ct.fillRect(0,0,128,128);
  glowTex=new T.CanvasTexture(c);return glowTex;
}
export function glow(g,color,s,x,y,z,opacity=.65){
  const m=new T.SpriteMaterial({map:halo(),color,opacity,blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false});
  const o=new T.Sprite(m);o.scale.set(s,s,1);o.position.set(x,y,z);g.add(o);return o;
}
export function fakeShadow(g,x,y,z,w,d,opacity=.62){
  if(!smear){
    const c=document.createElement('canvas');c.width=c.height=128;
    const ct=c.getContext('2d'),grad=ct.createRadialGradient(64,64,0,64,64,64);
    grad.addColorStop(0,'#000');grad.addColorStop(.50,'#000b');grad.addColorStop(1,'#0000');
    ct.fillStyle=grad;ct.fillRect(0,0,128,128);
    smear=new T.CanvasTexture(c);
  }
  return mesh(g,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:smear,transparent:true,opacity,depthWrite:false}),x,y,z,-H);
}

export function lighting(scene){
  const hemi=new T.HemisphereLight(0xcce2ff,0x516883,1.25);
  const key=new T.DirectionalLight(0xffecce,4.2);
  key.position.set(-50,60,-55);
  const fill=new T.DirectionalLight(0x88c2ff,1.35);
  fill.position.set(30,-18,35);
  const edge=new T.DirectionalLight(0xa8d6ff,2.55);
  edge.position.set(40,15,-55);
  scene.add(hemi,key,fill,edge);
  return {hemi,key,fill,edge};
}

