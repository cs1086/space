import * as T from 'three';
import {organism} from './outpost.js';
import {TAU,H,mesh,material,lit,oval,glow,batch} from './kit.js';
import {rand} from '../core/world.js';

// Curved, ribbed appendages. Each section keeps a parallel-transported
// tangent frame, so barbels and flukes taper smoothly even on tight turns.
function spur(parent,m,points,r,flat=1,ribs=0){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  const n=ribs?28:16,sides=8,frames=curve.computeFrenetFrames(n,false);
  const pos=[],uv=[],index=[],p=new T.Vector3();
  for(let i=0;i<=n;i++){
    const t=i/n,center=curve.getPointAt(t);
    const width=r*(.004+Math.pow(1-t,.72))*(1+.13*Math.sin(t*TAU*ribs));
    for(let j=0;j<sides;j++){
      const a=j*TAU/sides;
      p.copy(center).addScaledVector(frames.normals[i],width*Math.cos(a))
        .addScaledVector(frames.binormals[i],width*flat*Math.sin(a));
      pos.push(...p.toArray());uv.push(t,j/sides);
      if(i<n){
        const u=i*sides+j,v=i*sides+(j+1)%sides;
        index.push(u,v,u+sides,v,v+sides,u+sides);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(index);g.computeVertexNormals();
  return mesh(parent,g,m);
}
function child(root,x=0,y=0,z=0){
  const o=new T.Group();o.position.set(x,y,z);root.add(o);return o;
}
const basalt=material(0x221d31,.28,.64),bone=material(0x9d7f72,.38,.58);
const pupil=lit(0xffad44,3.1),violet=lit(0xc050ff,1.73),scale=material(0x583043,.33,.51);
function devourer(g){
  const pulse=organism(g),core=g.children[0];core.position.set(0,0,0);
  const crown=child(core);
  for(let i=0;i<11;i++){
    const a=TAU*i/11,root=child(crown);
    root.rotation.z=a;
    spur(root,i%2?basalt:scale,[[0,2.5,.5],[.27,4,0],[.1,5.5,1.2],[0,6.1,3.1]],.82,1,4);
    spur(root,bone,[[.17,3.4,1.25],[.32,3.21,2.69],[.27,2.74,3.3],[.35,2.13,4.42]],.28);
    for(let j=0;j<3;j++)oval(root,violet,.32,3.34+j*.56,1.04+.5*j,.15,.21,.123,8);
  }
  batch(crown,false);
  const iris=glow(core,0xff5025,9,0,.01,4.79,.72);
  return t=>{pulse(t);iris.material.opacity=.62+.21*Math.cos(t*3.7)};
}
function tempest(g){
  const skin=material(0x275b77,.22,.69),plate=material(0x294052,.28,.66),ice=lit(0x6bf3ff,2.8);
  const trunk=child(g),claws=[],legs=[];
  oval(trunk,basalt,0,0,0,4.1,5.9,2.5,26);
  for(let i=0;i<8;i++){
    const y=3.2-i*1.41,b=1-i*.068;
    oval(trunk,i%2?skin:plate,0,y,.11,4.32*b,1.38,2.5*b,19);
    oval(trunk,ice,0,y-.46,.09,4.2*b,.78,2.47*b,17);
    for(const s of [-1,1])spur(trunk,skin,[[s*2.2*b,y,1.22],[s*4*b,y-.44,1.13],[s*(6*b+.6),y+.41,1],[s*7*b,y+2.11,.41]],.7*b);
  }
  for(const s of [-1,1]){
    const chela=child(g,s*3,.1,0);
    spur(chela,plate,[[0,0,0],[3.7*s,-1.1,.8],[7*s,1,2.7],[7.3*s,5.5,3.9]],1.31,.86,5);
    spur(chela,skin,[[6*s,1.6,3.2],[7.7*s,6.1,3.7],[6*s,8.9,4.6],[2.5*s,10.6,6.2]],1.7,.75);
    spur(chela,bone,[[6.8*s,2.3,3.41],[4.8*s,3.8,4.27],[4.74*s,6.4,4.93],[3.21*s,7.45,5.05]],.87);
    for(let i=0;i<8;i++)oval(chela,ice,(6.71+.78*Math.sin(i*.44))*s,2.5+i*.64,4.39+i*.13,.15,.32,.21,9);
    batch(chela,false);claws.push({s,chela});
    for(let i=0;i<5;i++){
      const limb=child(g,2.3*s,.55-i*.88,.04);
      spur(limb,i%2?skin:plate,[[0,0,0],[(5-i*.12)*s,-i*.31,-.1],[(10-i*.66)*s,-2-i*.6,2.4],[(12-i*.64)*s,-6-i*.41,3]],
        .66-i*.043,.8,3);
      batch(limb,false);legs.push({s,i,limb});
    }
    for(let i=0;i<4;i++){
      const x=.65+i*.724,y=3.21+.61*i;
      spur(trunk,skin,[[s*x*.74,2.47,1.2],[s*x,y,1.34],[x*1.4*s,y+1.07,.91],[x*1.27*s,y+3.8,.8]],.65);
      oval(trunk,basalt,s*x,y-.47,2.16-i*.18,.51,.62,.56);
      oval(trunk,ice,s*x,y-.37,2.64-i*.18,.32,.34,.33);
    }
  }
  batch(trunk,false);glow(g,0x31caff,10,0,3,3,.66);
  return t=>{
    for(const {s,chela} of claws)chela.rotation.set(.13*Math.sin(t*1.33+s),s*.2*Math.sin(t*.6),s*.16*Math.sin(t*1.14));
    for(const {s,i,limb} of legs)limb.rotation.y=s*.17*Math.sin(t*1.31+i*.56);
  };
}
function brood(g){
  const shell=material(0x68225b,.24,.53),cyan=lit(0x44ffc4,2.27);
  const dome=child(g),tips=[],rng=rand(937);
  oval(dome,shell,0,1.6,.1,6.23,6.47,5.28,30);
  for(let i=0;i<16;i++){
    const a=i*TAU/16,radial=child(dome);radial.rotation.y=a;
    spur(radial,basalt,[[0,-2.82,5.2],[0,2.4,5.5],[0,6.9,3.77],[0,9.74,.44]],.89,1,4);
    for(let j=0;j<6;j++){
      const h=4.6-j*1.13,r=.28+.45*rng();
      oval(radial,(j+i)%3?violet:cyan,.64,h,5.23-.13*(h-2)**2,r,.76*r,.96*r,10);
    }
    if(i%2===0){
      spur(radial,shell,[[0,1.26,4.37],[0,.74,7.24],[.81,.18,9.26],[.9,-2.8,12.69]],1.2);
    }
    const tassel=child(g,Math.sin(a)*4.8,-1.37,Math.cos(a)*4.8);
    const length=6.1+5.4*rng();
    spur(tassel,i%3?basalt:shell,[[0,0,0],[Math.cos(a),-2.85,Math.sin(a)],[1.31,-length*.63,1.34],
      [-1.35,-length*.8,1.93],[1.74,-length,1.65]],i%3?.35:.65,1,8);
    oval(tassel,i%2?cyan:violet,1.74,-length,1.65,.22,.43,.22,10);
    batch(tassel,false);tips.push(tassel);
  }
  batch(dome,false);glow(g,0xc139ff,22,0,1.64,4.9,.64);
  return t=>{
    dome.rotation.y=t*.123;dome.scale.y=.97+.04*Math.sin(t*1.7);
    tips.forEach((o,i)=>{o.rotation.x=.25*Math.sin(t+i);o.rotation.z=.25*Math.cos(t*1.7+i*2.44)});
  };
}
function whale(g){
  const head=child(g,-1.41,0,0),fin=[],tail=child(g,-5.68,.2,0);
  const back=material(0x2b5161,.34,.49),belly=material(0x6d8d98,.33,.47),light=lit(0xffca70,2.6);
  oval(head,back,.96,.11,0,8.37,4.57,4.37,30);
  oval(head,belly,2.11,-1.52,0,7.01,3.1,4.06,28);
  oval(head,basalt,5.05,-1.77,.01,5.24,1.18,3.9,23);
  oval(head,back,4.8,.65,0,6.32,3.42,4.46,28);
  for(const s of [-1,1]){
    for(let i=0;i<9;i++){
      const x=8.7-i*1.61,b=Math.sin((i+1)*.32);
      spur(head,back,[[x,.63,2*s],[x+.15,2.74,(2.63+b)*s],[x-.52,3.94,(1.65+b)*s],[x-2,4.7,2*s]],.7);
      oval(head,light,x,-.43,(3.92+.33*b-.31*(i-4)**2/4)*s,.42,.136,.14);
    }
    oval(head,basalt,5.55,1.16,4.18*s,1.12,.68,.39);
    oval(head,light,5.67,1.26,4.55*s,.66,.23,.165);
    const wing=child(g,-1.65,-.87,3*s);
    spur(wing,back,[[0,0,0],[-1.2,-2,2*s],[-4.3,-4.5,6*s],[-9.64,-6.61,7*s]],1.34,1.57);
    spur(wing,light,[[0,0,0],[-.07,-2.1,3*s],[-3.2,-4.9,6.6*s],[-9.62,-6.61,7*s]],.125);
    fin.push(wing);
    for(let i=0;i<3;i++)spur(head,bone,[[6,-2.7,1.49*s],[7,-3.18,1.7*s],[3,-4.8,2.32*s],[-2-i*2,-4.8-i*.82,3.41*s]],.095);
    spur(tail,belly,[[-5,.3,0],[-6.66,1,s],[-8.81,2.79,s*3.63],[-12,5.8,s*7.3]],1.08,2.21);
  }
  spur(tail,back,[[1,0,0],[-2.8,-.46,.072],[-6,.16,0],[-9,2.91,.2]],2.75,1,6);
  batch(tail,false);batch(head,false);
  glow(g,0xff873a,6,4.3,1.26,4.68,.73);
  return t=>{
    fin.forEach((o,i)=>o.rotation.x=(i?1:-1)*Math.sin(.84*t)*.48);
    tail.rotation.z=.17*Math.cos(t*1.19);
  };
}
export function leviathan(index){
  const g=new T.Group(),body=child(g),n=index%4;
  const fn=[devourer,tempest,brood,whale][n](body);
  g.run=t=>{
    fn(t);
    body.rotation.set(.083*Math.cos(t*.7),n===3?-.67+.18*Math.cos(t*.47):.24*Math.sin(t*.4),
      n===3?.26+.07*Math.sin(t*.66):.085*Math.sin(t*.59));
    body.position.y=.43*Math.sin(t*.89);
  };
  g.run(0);return g;
}
