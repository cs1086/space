import * as T from 'three';
import {SITES,BARRIERS,walkHeight,rand,clamp,mix,norm} from '../core/world.js';
import {H,TAU,mesh,beam,bevel,box,cyl,decal,oval,glow,ring,material,lit,batch,fakeShadow} from './kit.js';
import {ocean,smokeColumn} from './weather.js';

const yellow=material(0xe79531,.66,.16),paint=material(0xbbb9ac,.82,.21),white=material(0xcdd2ce,.49,.23);
const steel=material(0x545c62,.35,.46),steel2=material(0x929493,.3,.56),charcoal=material(0x2b343a,.53,.43);
const rubber=material(0x161e25,.74,.13),orange=material(0xb9592b,.63,.19),gray=material(0x838988,.71,.13);
const lamps=lit(0xffca70,2.7),stop=lit(0xff491c,3.6),cyan=lit(0x8adfff,3);
function terrain(site,data){
  // Vertex density falls away from the compound. The outer grid samples the USGS survey.
  function coords(a,b){
    const out=[];
    for(let i=a;i<-352;i+=48)out.push(i);
    for(let i=-352;i<-176;i+=8)out.push(i);
    for(let i=-176;i<176;i+=1.6)out.push(i);
    for(let i=176;i<352;i+=8)out.push(i);
    for(let i=352;i<=b;i+=48)out.push(i);
    return out;
  }
  const xs=coords(-4192,3472),zs=coords(-1160,4976);
  const nx=xs.length,nz=zs.length;
  const verts=new Float32Array(nx*nz*3),uv=new Float32Array(nx*nz*2),index=[];
  const geom=new T.BufferGeometry();
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const x=xs[i],z=zs[j],n=j*nx+i;
    const u=524+x/8,v=145+z/8;
    let raw=data.heights[clamp(Math.round(u),0,959)+960*clamp(Math.round(v),0,767)]*.01;
    if(raw<-100)raw=-.6;
    const d=norm(x,z),height=mix(walkHeight(x,z),raw,clamp((d-190)/130,0,1));
    verts.set([x,height,z],n*3);uv.set([(u+.5)/960,1-(v+.5)/768],n*2);
    if(i<nx-1&&j<nz-1)index.push(n,n+nx,n+1,n+nx,n+nx+1,n+1);
  }
  geom.setAttribute('position',new T.BufferAttribute(verts,3));
  geom.setAttribute('uv',new T.BufferAttribute(uv,2));geom.setIndex(index);geom.computeVertexNormals();
  const m=new T.MeshStandardMaterial({map:data.aerial,roughness:.87,metalness:.03});
  m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 groundPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n groundPos=position;');
    shader.uniforms.paving={value:data.asphalt};shader.uniforms.slab={value:data.concrete};
    shader.uniforms.beach={value:data.gravel};
    if(data.asphalt_n){
      shader.uniforms.grit={value:data.asphalt_n};
      shader.fragmentShader='uniform sampler2D grit;\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec2 gritNormal=texture2D(grit,groundPos.xz/7.).rg*2.-1.;
        normal=normalize(normal+mat3(viewMatrix)*vec3(gritNormal.x,0.,gritNormal.y)*(.31*track));
      `);
    }
    shader.fragmentShader=`uniform sampler2D paving;uniform sampler2D slab;uniform sampler2D beach;varying vec3 groundPos;
    `+shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 p=groundPos.xz;
      float d=length(p);
      vec3 farCol=texture2D(map,vMapUv).rgb;
      vec3 rock=texture2D(beach,p/5.54).rgb;
      vec3 veg=texture2D(beach,p/28.4).rgb;
      float track=1.-smoothstep(5.54,5.67,abs(p.x));
      track*=smoothstep(13.5,14.,p.y)*(1.-smoothstep(76.,77.,p.y));
      float pad=1.-smoothstep(17.,17.25,max(abs(p.x),abs(p.y)*.91));
      float path=1.-smoothstep(15.4,16.,abs(p.x));path*=smoothstep(10.,26.,p.y)*(1.-smoothstep(75.,78.,p.y));
      vec3 gravel=rock*mix(vec3(.57,.55,.54),vec3(.31,.39,.23),smoothstep(.06,.40,veg.g));
      vec3 tarmac=texture2D(paving,p/7.).rgb*.86+.007;
      vec3 cement=texture2D(slab,p/7.4).rgb*.84;
      vec2 lines=abs(fract(p*.192)-.5);
      float grating=smoothstep(.494,.499,max(lines.x,lines.y));
      vec3 runway=mix(gravel,mix(cement*(1.-grating*.45),tarmac,track),max(path,pad));
      vec3 col=mix(runway,farCol,smoothstep(121.,306.,d));
      diffuseColor.rgb*=col;
    `);
  };
  const land=mesh(site,geom,m);land.receiveShadow=true;
  return land;
}
function truss(g,x,z,y,h,w,n,side=steel){
  const a=w*.5,dy=h/n;
  for(const dx of [-a,a])for(const dz of [-a,a]){
    box(g,side,x+dx,y+h*.5,z+dz,w*.065,h,w*.065);
    box(g,charcoal,x+dx,y+.8,z+dz,w*.107,1.65,w*.107);
  }
  for(let i=0;i<=n;i++){
    const top=y+dy*i;
    for(const k of [-a,a]){
      box(g,side,x,top,z+k,w,.18,.19);
      box(g,side,x+k,top,z,.19,.17,w);
      if(i<n){
        beam(g,side,[x-a,top,z+k],[x+a,top+dy,z+k],w*.017,5);
        beam(g,side,[x+a,top,z+k],[x-a,top+dy,z+k],w*.017,5);
        beam(g,side,[x+k,top,z-a],[x+k,top+dy,z+a],w*.017,5);
        beam(g,side,[x+k,top,z+a],[x+k,top+dy,z-a],w*.017,5);
      }
    }
    if(i%3===0||i===n){
      box(g,charcoal,x,top,z,w*1.22,.37,w*1.1);
      box(g,yellow,x,top+.2,z+w*.59,w*1.23,.16,.17);
      for(const k of [-1,1])box(g,lamps,x+k*a,top+.38,z+w*.61,.22,.15,.2);
    }
  }
}
function waterTower(g,x,z,r,h,t=colorOfTank){
  const y=walkHeight(x,z)+h*.5-1.2;
  cyl(g,t,x,y,z,r,r,h+1.1,24);
  oval(g,t,x,y+h*.5+.42,z,r,r*.58,r,24);
  cyl(g,charcoal,x,y-h*.5+.9,z,r*1.03,r*1.04,3.78,24);
  for(const n of [.71,.78])cyl(g,orange,x,y+h*(n-.5),z,r*1.014,r*1.012,.39,24);
  for(let i=0;i<4;i++)ring(g,steel2,x,y+h*(i/4-.4),z,r,.052,H,0,0,28);
  cyl(g,steel,x,y+h*.5+.95,z,.33,.44,2.97,12);
  for(const s of [-1,1])cyl(g,steel2,x+r*.88,y,z+r*.65+s*.18,.082,.082,h,6);
  for(let j=0;j<Math.ceil(h);j++)box(g,steel,x+r*.88,y-h*.5+j,z+r*.65,.08,.055,.42);
}
const colorOfTank=white;
function cable(g,a,b,r=.033,sag=2.7){
  let c=a;
  for(let i=1;i<=10;i++){
    const q=i*.1;
    const d=[mix(a[0],b[0],q),mix(a[1],b[1],q)-Math.sin(q*Math.PI)*sag,mix(a[2],b[2],q)];
    beam(g,rubber,c,d,r,5);c=d;
  }
}
function boosters(g,d,env){
  truss(g,-25.9,-18.7,2.7,76,6.76,13);
  box(g,charcoal,-26,42,-18.15,3.12,76,3.1);
  for(let i=0;i<3;i++)cyl(g,i===0?yellow:steel2,-29+i*.56,40,-15,.205,.205,78,8);
  for(const h of [18.1,47.3,66.7]){
    for(let j=0;j<2;j++){
      const z=-17.4+j*7.38;
      box(g,steel,-21.7,h,z,12.53,1.37,1.26);
      beam(g,steel,[-26,h-4.9,z],[-16.2,h,z],.28);
      box(g,orange,-16.8,h+.7,z,2.35,.47,1.55);
    }
  }
  cyl(g,gray,-25.8,82,-18.5,.036,.26,8,8);
  oval(g,stop,-25.8,86.2,-18.5,.25,.31,.25);
  for(let j=0;j<6;j++){
    box(g,j===4?orange:steel,-28.32,18+j*6.93,-13.62,2.8,3.2,1.85);
    box(g,lamps,-28.32,18.8+j*6.93,-12.64,2.1,.21,.09);
  }
  const foil=material(0xa9b4bb,.29,.62);
  const x=-19,z=-13;
  cyl(g,charcoal,x,5,z,4.17,5.15,5.8,16);
  cyl(g,steel2,x,22.7,z,3.15,3.16,30,32);
  cyl(g,foil,x,49.4,z,3.11,3.11,22.1,32);
  for(let k=0;k<26;k++)ring(g,steel,x,9.38+k*1.99,z,3.126,.05,H,0,0,32);
  for(const h of [9.2,35.7])cyl(g,charcoal,x,h,z,3.21,3.21,1.18,32);
  cyl(g,foil,x,63.3,z,2.35,3.11,5.7,32);
  cyl(g,foil,x,68.47,z,.18,2.35,4.7,32);
  for(const a of [-1,1]){
    box(g,charcoal,x+a*3.49,41.55,z,.76,6.98,1.06,0,0,-a*.17);
    box(g,steel,x+a*3.14,59.94,z,.55,3.21,.84,0,0,a*.21);
  }
  decal(d,'07','#1b252a',null,x,25,z+3.19,3.22,2.33);
  truss(g,23.7,-16.28,3.5,31,6.72,6,steel2);
  for(let j=0;j<7;j++)box(g,j%3===1?orange:steel,23.7,5+j*4,-16.2,4.8,2.3,5.5);
  box(g,rubber,23.7,35,-16.28,8.72,2.5,8.76);
  box(g,gray,23.7,36.5,-16.28,9.26,.51,9.34);
  box(g,lamps,23.7,34.91,-11.83,7.41,.22,.22);
  cyl(g,steel,23.6,42.76,-16.28,.06,.19,13.8,7);
  oval(g,stop,23.6,49.62,-16.28,.17,.27,.17);
  for(const side of [-1,1])cable(g,[23.6,46,-16],[23.6+side*3.7,36.5,-16],.031,.17);
  cable(g,[23.6,46,-16],[40,15.8,-19],.069,3.3);
  cable(g,[-24,66,-17],[-54,14,-32],.071,4.75);
  const group=new T.Group();
  group.position.set(23.7,37,-16.28);g.add(group);
  for(const s of [-1,1]){
    box(group,white,s*2.95,.8,0,4.9,1.32,.67,0,0,-s*.07);
    box(group,steel,s*2.95,1.52,0,4.9,.15,.68,0,0,-s*.07);
  }
}
function lampPost(g,signs,x,z,h){
  const y=walkHeight(x,z);
  cyl(g,charcoal,x,y+h*.5-.77,z,.095,.22,h+1.54,9);
  cyl(g,orange,x,y+.77,z,.28,.34,1.81,7);
  box(g,steel,x,y+h,z,2.54,.25,.74);
  for(let j=0;j<3;j++)box(g,lamps,x+(j-1)*.78,y+h-.11,z+.29,.68,.15,.28);
  glow(signs,0xffce8c,3.64,x,y+h,z+.57,.42);
}
function crates(g,x,z,wide=1,stack=1,col=orange){
  const base=walkHeight(x,z);
  for(let i=0;i<wide;i++)for(let j=0;j<stack;j++){
    const xx=x+(i-(wide-1)*.5)*2.62,y=base+1.24+j*2.56;
    box(g,col,xx,y,z,2.51,2.42,5.25);
    for(const s of [-1,1]){
      box(g,charcoal,xx,y+s*1.206,z,2.61,.13,5.36);
      box(g,steel,xx+s*1.21,y,z+2.63,.126,2.48,.15);
      box(g,gray,xx+s*.51,y,z+2.64,.078,2.25,.085);
      for(let k=0;k<11;k++)box(g,col,xx+s*1.28,y,z-2.34+.45*k,.11,2.29,.26);
    }
    box(g,yellow,xx,y+.84,z+2.643,.74,.13,.026);
  }
}
function hangar(g,signs,x,z,w,h){
  const base=walkHeight(x,z)-2;
  box(g,gray,x,base+h*.5,z,w,h,w*.71);
  box(g,charcoal,x,base+h,z,w*1.06,.55,w*.79);
  box(g,rubber,x,base+h*.37,z+w*.356,w*.73,h*.73,.26);
  for(let j=0;j<7;j++)box(g,steel,x,base+h*.54+j*.032*h,z+w*.362,w*.70,.32,.29);
  for(let k=0;k<12;k++){
    const xx=x+w*(k/12-.46);
    box(g,steel2,xx,base+h*.875,z+w*.362,w*.061,.95,.55);
    box(g,k%5?charcoal:lamps,xx,base+h*.875,z+w*.383,w*.053,.74,.24);
  }
  for(const s of [-1,1]){
    box(g,orange,x+s*w*.44,base+h*.39,z+w*.36,w*.08,h*.78,.5);
    box(g,lamps,x+s*w*.35,base+h*.76,z+w*.37,.49,.43,.29);
  }
}
function landmarks(g,d,e){
  boosters(g,d,e);
  for(let i=0;i<3;i++)waterTower(g,41,-18-11*i,3.72,14+i*1.43);
  for(const [x,z,w,h] of [[-56,-31,14,10],[-74,-37,16,12],[-81,11,12,10],[28,27,9.75,8.1],[19,80,11,7.1],[-17,75,10,8.2]])hangar(g,d,x,z,w,h);
  for(const [x,z,h] of [[-20,4,14],[25,5,14],[29,15,10.6],[-26,36,10],[51,43,12]])lampPost(g,d,x,z,h);
  crates(g,-26,36,2,1,steel2);crates(g,-26,46,2,2);crates(g,51,43,2,2,steel2);crates(g,51,34,2,1);
  crates(g,29,15,2,1,orange);crates(g,25,5,2,1,steel);
  for(const a of [-1,1]){
    for(let k=0;k<8;k++)waterTower(g,165*a+k%3*13,-140+k*15,5,12+k*1.7,steel2);
    for(let k=0;k<6;k++)hangar(g,d,(k%2?1.44:1)*158*a,-175+k*49,22+k*2,9+3*(k%3));
  }
  for(const [x,z,h] of [[-88,-94,61],[154,-230,91],[77,124,43],[-170,12,56],[-145,-175,51]]){
    truss(g,x,z,0,h,4.71,7);
    cyl(g,steel,x,h+5,z,.035,.15,10,6);
    oval(g,stop,x,h+10,z,.26,.32,.26);
  }
}

function runway(g,d,data){
  const y=5.08;
  cyl(g,steel,0,y+.11,0,12.33,12.86,.34,60);
  const plate=new T.MeshStandardMaterial({map:data.steel,color:0x8996a1,roughness:.71,metalness:.53});
  data.steel.repeat.set(7,7);
  cyl(g,plate,0,y+.28,0,12.19,12.18,.145,60);
  ring(g,yellow,0,y+.37,0,10.54,.096,H,0,0,72);
  ring(g,gray,0,y+.37,0,9.89,.049,H,0,0,72);
  for(let j=0;j<40;j++){
    const a=j*TAU/40;
    box(g,j%5===0?lamps:paint,Math.sin(a)*11.45,y+.359,Math.cos(a)*11.45,.12,.081,j%5===0?1.02:.57,0,a);
  }
  for(const k of [-1,1]){
    box(g,paint,k*4.4,y-.021,47,.12,.032,55);
    box(g,yellow,k*4.92,y-.021,47,.28,.042,55);
    box(g,gray,k*5.72,y+.02,46,.65,.28,56);
    box(g,rubber,k*5.72,y+.17,46,.47,.025,56);
    for(let j=0;j<18;j++){
      const z=18.3+3.07*j;
      box(g,j%2?white:yellow,k*5.72,y+.19,z,.31,.05,1.59);
      if(j%2===1){
        box(g,steel,k*5.62,y+.31,z,.36,.31,.44);
        box(g,lamps,k*5.62,y+.49,z,.29,.085,.34);
      }
      if(j%2===0){
        box(g,paint,k*2.65,y-.04,z,.18,.028,2.73);
        box(g,rubber,k*3.63,y-.033,z+.43,.13,.019,3.65);
      }
    }
    for(let i=0;i<6;i++)box(g,paint,k*(3+i*.55),y-.028,19,.31,.062,1.55);
    for(const z of [27,39,52,67]){
      box(g,yellow,k*.48,y-.025,z,.25,.035,1.41,0,-k*.76);
    }
    for(const z of [16,17,73,74])box(g,paint,k*1.87,y-.018,z,3.55,.047,.13);
    for(let i=0;i<5;i++){
      const x=k*(7.08+i*1.95);
      box(g,rubber,x,5.29,14.3,1.96,.44,.67);box(g,steel2,x,5.65,14.3,1.88,.387,.48);
      box(g,orange,x,5.65,14.55,1.41,.27,.042);
    }
    for(const z of [19.61,30.91,43.87,58.31,71.52]){
      box(g,orange,k*4.96,5.58,z,.25,1.11,.25);
      box(g,paint,k*4.96,5.81,z,.275,.193,.27);
      box(g,lamps,k*4.96,6.1,z,.247,.103,.25);
    }
    for(let j=0;j<9;j++)box(g,paint,k*.81,y-.026,21.93+j*4.47,.066,.042,1.35);
    for(let j=0;j<14;j++)box(g,paint,k*14.54,y-.026,-11.2+1.89*j,2.51,.04,.19,0,-k*.56);
  }
  for(const z of [24,34,47,62])decal(d,'07','#e5d8b9',null,0,y+.013,z,2.1,2.1,-H);
  const billboard=(x,z,label)=>{
    for(const k of [-1,1])box(g,steel,x+k*1.39,6.29,z,.17,3,.2);
    box(g,rubber,x,7.53,z,3.61,1.53,.25);
    box(g,yellow,x,8.32,z,3.65,.096,.21);
    decal(d,label,'#f8d49b',null,x,7.57,z+.14,3.17,1.06);
    box(g,lamps,x,8.19,z+.17,2.68,.055,.19);
  };
  billboard(-8.66,17.45,'PAD  07');
  billboard(8.66,17.45,'↑  LIFT');
}
function supplies(g,d){
  for(const [id,s] of Object.entries(SITES)){
    if(id==='launch')continue;
    const m=id==='pack'?material(0x328171):material(0x367596);
    const y=s.y;
    cyl(g,charcoal,s.x,y+.086,s.z,5.23,5.42,.24,16);
    ring(g,cyan,s.x,y+.249,s.z,4.72,.056,H,0,0,32);
    for(const a of [-1,1]){
      box(g,steel,s.x+a*3.5,y+2.02,s.z-2.35,.31,4.3,.32);
      box(g,white,s.x+a*3.5,y+2.32,s.z-2.35,.38,1.12,.38);
      bevel(g,m,s.x+a*2.31,y+.92,s.z-1.56,2.17,1.49,1.76,.096);
      box(g,rubber,s.x+a*2.31,y+1.65,s.z-1.56,2.15,.21,1.85);
      box(g,cyan,s.x+a*2.31,y+1.11,s.z-.67,.97,.12,.09);
      box(g,m,s.x+a*3.54,y+2.11,s.z-2.35,.39,.37,.42);
    }
    box(g,charcoal,s.x,y+4.36,s.z-2.42,7.85,1.54,.46);
    box(g,m,s.x,y+4.84,s.z-2.42,7.94,.53,.55);
    box(g,cyan,s.x,y+3.57,s.z-2.42,7.76,.073,.39);
    for(const a of [-1,1])decal(d,s.code+(id==='pack'?'   BIO':'   CELL'),'#f6fffb',null,s.x,y+4.37,s.z-2.42+a*.282,5.8,1.11,0,a<0?Math.PI:0);
    cyl(g,steel,s.x+3.61,y+5.14,s.z-2.29,.073,.13,3.87,6);
    oval(g,stop,s.x+3.61,y+7.15,s.z-2.29,.125,.17,.125,8);
  }
}
function dunes(scene){
  const rng=rand(863);
  const geom=new T.BufferGeometry(),verts=[],colors=[];
  const color=new T.Color();
  for(let j=0;j<13500;j++){
    const x=rng()*307-153,z=rng()*296-134;
    if((Math.abs(x)<31&&Math.abs(z)<30)||(Math.abs(x)<13&&z>0&&z<79)||Object.values(SITES).some(s=>norm(x-s.x,z-s.z)<s.r))continue;
    if(Math.cos(x*.16)*Math.sin(z*.14)+rng()<.59)continue;
    const base=walkHeight(x,z)-.06;
    const r=rng()*.36+.12;
    color.setHSL(.115+rng()*.085,.18+rng()*.37,.12+rng()*.118);
    for(let k=0;k<4;k++){
      const a=rng()*TAU,dx=Math.cos(a)*r*.42,dz=Math.sin(a)*r*.42;
      verts.push(x-dx,base,z-dz,x+dx,base,z+dz,x+dx*.9+.2,base+r*1.57,z+dz*.57);
      for(let n=0;n<3;n++){const f=n===2?1.36:.71;colors.push(color.r*f,color.g*f,color.b*f)}
    }
  }
  geom.setAttribute('position',new T.Float32BufferAttribute(verts,3));geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geom.computeVertexNormals();mesh(scene,geom,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}));
}
export class Site{
  constructor(data,environment,compact=false){
    const scene=this.scene=new T.Scene();scene.environment=environment;scene.environmentIntensity=.44;
    scene.fog=new T.FogExp2(0xc3aba0,.0027);
    const g=new T.Group(),d=new T.Group();scene.add(g,d);
    terrain(scene,data);this.water=ocean(scene);dunes(scene);
    landmarks(g,d,environment);runway(g,d,data);supplies(g,d);
    batch(g);
    const sky=new T.HemisphereLight(0xcce3ff,0xbb9172,1.17);
    const key=this.key=new T.DirectionalLight(0xffd7ab,3.75);key.position.set(65,59,-89);
    key.castShadow=true;key.shadow.mapSize.setScalar(compact?1024:2048);
    Object.assign(key.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:5,far:288});
    key.shadow.bias=-.00021;key.shadow.normalBias=.033;key.shadow.radius=2;
    const fill=new T.DirectionalLight(0xfce5c8,.74);
    fill.position.set(-26,16,64);
    scene.add(key,sky,fill,key.target);
    this.fires=[];
    for(const [x,z,w] of [[-137,-189,53],[123,-84,34],[177,-250,46],[-167,71,36],[-87,-165,25],[34,-184,22],[41,230,47]]){
      this.fires.push(smokeColumn(scene,x,4,z,w,true));
      const light=glow(scene,0xff751a,w*.76,x,6,z,1);
    }
    this.vent=smokeColumn(scene,-16.48,17.2,-12.75,7.42);
    this.lift=smokeColumn(scene,0,5.88,0,25);
    this.pulse=glow(scene,0xff7c34,16,0,6,1,0);
    this.shadow=fakeShadow(scene,0,5.56,0,22,20,.81);
  }
  update(t,h,tide,storm=0,isLaunch=false){
    const rising=clamp((h-140)/800,0,1);
    this.scene.fog.density=(.00257+storm*.00247)/(1+h*.00873);
    this.scene.fog.color.set(0xc8b39f).lerp(new T.Color(0xa57753),storm).lerp(new T.Color(0x8eb2d1),rising*.84);
    this.key.intensity=3.76-storm*1.39;
    this.key.castShadow=h<290;
    this.key.shadow.autoUpdate=false;
    this.key.shadow.needsUpdate=isLaunch||!this.lastShadow||t-this.lastShadow>.12;
    if(this.key.shadow.needsUpdate)this.lastShadow=t;
    this.water.update(t,tide);
    this.vent(t);
    for(const f of this.fires)f(t,1);
    const q=isLaunch?clamp((65-h)/53,0,1):0;
    this.lift(t,.71*q);this.pulse.material.opacity=q*.82;
    this.shadow.visible=h<28;
    this.shadow.material.opacity=.83*clamp(1-h/28,0,1);
  }
}

