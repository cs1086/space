import * as T from 'three';
import {rand,clamp} from '../core/world.js';
// A tree combines intersecting vertical sprays with staggered crown layers.
// Alpha-tested needles preserve the silhouette against both the sky and the terrain.
function leaves(rng){
  const size=512;
  const c=document.createElement('canvas');c.width=c.height=size;
  const ctx=c.getContext('2d');
  ctx.translate(256,484);ctx.lineCap='round';
  const line=(x0,y0,x,y,r,colour)=>{
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x,y);
    ctx.strokeStyle=colour;ctx.lineWidth=r;ctx.stroke();
  };
  line(0,36,0,-430,13,'#5a5853');line(-1,-152,3,-444,7,'#806553');
  function branch(x,y,sign,width,up,shade){
    const k=4+rng()*4,dy=rng()*13;
    for(let i=0;i<k;i++){
      const roll=(i/k+.17)*.76;
      const b=width*roll*sign;
      const height=up*roll+(roll-.5)**2*81-11+dy;
      const col=shade+20*rng()+i*1.5;
      line(x,y,x+b,y-height,width*.074*(1-.42*roll),'#545149');
      for(let j=0;j<9;j++){
        const t=j/9,tx=x+b*t,ty=y-height*t+16-19*rng();
        const z=.86-t*.56;
        const xx=tx+sign*(rng()*.64+.2)*z*width*.37;
        const yy=ty-12-rng()*33;
        const a=Math.round(clamp(col+(rng()-.5)*47,30,248));
        line(tx,ty,xx,yy,z*6.7+1.8,`rgb(${a-9},${a},${a-21})`);
        ctx.fillStyle=`rgb(${a},${a+8},${a-10})`;
        for(let v=0;v<23;v++){
          const f=rng();
          const cx=tx+(xx-tx)*f+(rng()-.5)*18,cy=ty+(yy-ty)*f+(rng()-.5)*20;
          ctx.fillRect(cx,cy,2+rng()*3,2+rng()*4);
        }
      }
    }
  }
  for(let i=0;i<48;i++){
    const f=i/48,side=i%2?1:-1;
    branch(0,-44-f*361,side,(1-f*.91)*197*(.77+rng()*.36),rng()*19+9,63+107*f+rng()*38);
  }
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  return tex;
}
function spruce(){
  const geometry=new T.BufferGeometry();
  const verts=[],uv=[],index=[],normals=[];
  for(let i=0;i<5;i++){
    const a=i*Math.PI/5,x=Math.sin(a),z=Math.cos(a);
    const w=1.43,h=3.78,hx=i%2?.4:.03;
    for(const s of [-1,1]){
      const p=verts.length/3,u=.5+s*.5;
      verts.push(0,0,0,x*s*w,0,z*s*w,x*s*w,h,z*s*w,0,h,0);
      normals.push(0,.9,0,x*s*.65,.78,z*s*.65,x*s*.78,.69,z*s*.78,0,.89,0);
      uv.push(.5,0,u,0,u,1,.5,1);index.push(p,p+1,p+2,p,p+2,p+3);
    }
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(index);
  return geometry;
}
export function forest(scene,ground){
  const rng=rand(6009);
  const mat=new T.MeshLambertMaterial({color:0xffffff,map:leaves(rng),alphaTest:.32,side:T.DoubleSide});
  const pines=new T.InstancedMesh(spruce(),mat,4260);
  const o=new T.Object3D(),c=new T.Color();let n=0;
  for(let j=0;j<15000&&n<pines.count;j++){
    const d=35+rng()*638,a=rng()*6.28,x=d*Math.sin(a),z=d*Math.cos(a),y=ground(x,z);
    if(y< -3.1||y>38||Math.sin(x*.047)*Math.cos(z*.023)<-.23)continue;
    const r=(d<164?1:1.78)*(.52+rng()**1.4*1.74),w=.97+rng()*.56;
    o.scale.set(r*w,r*(.92+.25*rng()),r*w);o.position.set(x,y-.29*r,z);
    o.rotation.set(rng()*.08-.04,rng()*6.28,rng()*.081-.04);o.updateMatrix();
    pines.setMatrixAt(n,o.matrix);
    c.setHSL(.217+rng()*.148,.21+rng()*.26,.37+rng()*.21);
    pines.setColorAt(n++,c);
  }
  pines.count=n;pines.castShadow=true;pines.receiveShadow=true;
  scene.add(pines);
}
