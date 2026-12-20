import * as T from 'three';
import {box,bevel,cyl,ring,oval,mesh,decal,material,lit,beam,glow,TAU,H,batch} from './kit.js';
import {clamp,rand} from '../core/world.js';

const white=material(0xbec8d2,.52,.44),slate=material(0x34404d,.54,.61),black=material(0x10181e,.44,.47);
const trim=material(0x91664a,.39,.66),orange=material(0xd87832,.56,.32);
const led=lit(0xff7026,2.5),blue=lit(0x67c3ff,2.74);
export function arrayPanel(g,x,y,z,w,h,rx=0,ry=0,rz=0){
  const p=new T.Group();g.add(p);p.position.set(x,y,z);p.rotation.set(rx,ry,rz);
  box(p,slate,0,0,0,w+.24,h+.24,.26);
  box(p,material(0x142044,.32,.4),0,0,.17,w,h,.15);
  for(let k=0;k<=8;k++)box(p,k%4?slate:trim,w*(k/8-.5),0,.269,.042,h,.069);
  for(let k=0;k<=6;k++)box(p,k%3?slate:trim,0,h*(k/6-.5),.267,w,.047,.067);
}
function spine(g,len,x,y,z){
  const n=Math.ceil(len/3.5);
  for(const s of [-1,1]){
    box(g,white,x,y+.66*s,z,len,.19,.42);
    for(let i=0;i<n;i++){
      const x0=x-len*.5+i*len/n;
      beam(g,slate,[x0,y-.65*s,z],[x0+len/n,y+.65*s,z],.12,5);
    }
  }
}
export function outpost(damaged){
  const model=new T.Group(),g=new T.Group();
  model.add(g);
  const panel=damaged?slate:white;
  const r=rand(3202);
  // Shipyard modules, articulated solar arrays and rotating docking collars.
  cyl(g,slate,0,0,-7,4.87,4.38,41,16,H);
  for(let k=0;k<5;k++){
    const z=-21.5+k*6.87;
    cyl(g,panel,0,0,z,5.16,5.14,6.19,12,H);
    ring(g,slate,0,0,z+2.93,5.32,.26,0,0,0,20);
    for(let i=0;i<16;i++){
      const a=TAU*i/16,x=Math.sin(a),y=Math.cos(a);
      if(k%2)box(g,i%4?slate:trim,x*5.04,y*5.04,z,.54,.53,5.69,0,0,-a);
      if(r()<.69)box(g,damaged&&r()<.76?black:k%3?blue:led,x*5.2,y*5.2,z+1.21,1.07,.26,.34,0,0,-a);
    }
  }
  cyl(g,black,0,0,11.67,4.71,5.74,3.94,20,H);
  for(const [rad,z,mat] of [[5.1,12.4,slate],[4.88,13.59,panel],[4.28,13.68,damaged?led:blue],[3.7,13.67,trim],[2.1,13.74,slate]]){
    ring(g,mat,0,0,z,rad,.19);
  }
  for(const s of [-1,1]){
    spine(g,27.4,s*18.5,0,-9);
    cyl(g,panel,0,s*10.03,-15,2.41,2.43,13.5,10);
    box(g,slate,0,s*13.7,-11,5.3,3.9,11.5);
    for(const m of [-1,1]){
      cyl(g,slate,m*2.36,s*13.7,-8,2.01,1.81,12,12,H);
      oval(g,trim,m*2.36,s*13.7,-1.81,1.91,1.91,1.56);
      box(g,damaged?led:blue,m*2.36,s*13.7,-.52,2.64,.66,.84);
      cylinderBank(g,s*7.78,m*2.1,1);
    }
    for(let i=0;i<3;i++){
      const x=s*(13+7.1*i);
      const tilt=damaged&&s===1&&i>0?.4*i:.027;
      if(damaged&&s===1&&i===1)continue;
      for(const m of [-1,1])arrayPanel(g,x,m*7.91,-9,6.7,13.93,-.206,.16,tilt);
      box(g,panel,x,0,-9,.65,5,.69);
    }
    beam(g,slate,[0,13.4*s,-18],[21,0,-9],.23);
    beam(g,slate,[0,13.4*s,-18],[-21,0,-9],.23);
    oval(g,led,s*32.2,0,-8.97,.32,.36,.32);
    glow(model,0xfa7a2f,6,s*32.2,0,-8.7,.86);
  }
  batch(g,false);
  const collar=new T.Group();model.add(collar);
  ring(collar,panel,0,0,-21,15,.84,0,0,0,60);
  ring(collar,slate,0,0,-22,15.4,.75);
  for(let j=0;j<8;j++){
    const a=j/8*TAU,s=Math.sin(a),c=Math.cos(a);
    box(collar,slate,s*9,c*9,-21,.81,12,1.26,0,0,-a);
    box(collar,panel,s*15,c*15,-21,6.31,3.84,4.1,0,0,-a);
    box(collar,j%2?trim:orange,s*15,c*15,-18.88,5.2,.73,.41,0,0,-a);
    box(collar,damaged?led:blue,s*15,c*15,-18.6,3.9,.24,.33,0,0,-a);
  }
  batch(collar,false);
  const beacon=glow(model,damaged?0xfe4828:0x5fc7fa,9,0,0,14.22,.72);
  decal(model,damaged?'05':'09',damaged?'#ffa15c':'#e7eff2',null,0,0,13.77,3.1,1.9);
  const ooze=damaged?organism(model):null;
  model.run=(t)=>{
    collar.rotation.z=t*(damaged?.018:.057);
    beacon.material.opacity=.42+.37*Math.sin(t*(damaged?4.15:2.7));
    if(ooze)ooze(t);
  };
  return model;
}
function cylinderBank(g,x,y,z){
  cyl(g,white,x,y,z,1.43,1.43,8.65,10,H);
  cyl(g,orange,x,y,z+1.85,1.47,1.47,.76,12,H);
  oval(g,slate,x,y,z+4.36,1.41,1.41,1.32);
  cyl(g,slate,x*.77,y,z,1.16,1.16,4.16,8,0,0,H);
}
// A fictional radial organism with an independent motion for each anchored arm.
export function organism(g){
  const core=new T.Group();g.add(core);core.position.set(-6,2.8,13.48);
  const flesh=material(0x462235,.33,.42),rib=material(0x18151d,.39,.58),pupil=lit(0xff813d,2.6),organ=lit(0xb54dff,1.81);
  const rigid=new T.Group();core.add(rigid);
  oval(rigid,rib,0,0,0,4.12,3.1,3.15,20);
  oval(rigid,flesh,-.5,.09,1.57,3.14,2.77,2.23,18);
  for(let i=0;i<14;i++){
    const a=i/14*TAU;
    oval(rigid,i%2?rib:flesh,Math.sin(a)*2.73,Math.cos(a)*2.37,1.86,.61,.87,1.66);
  }
  oval(rigid,rib,0,0,3.66,2.02,1.28,.81);
  oval(rigid,pupil,-.1,0,4.24,1.21,.75,.36);
  oval(rigid,rib,-.12,.04,4.54,.21,.77,.13);
  batch(rigid,false);
  const arms=[];
  for(let i=0;i<11;i++){
    const a=i/11*TAU;
    const socket=new T.Group();core.add(socket);socket.rotation.z=a;
    const arm=new T.Group();socket.add(arm);
    let pt=[0,1.71,.11];const n=12+(i%4)*2;
    for(let j=1;j<=n;j++){
      const d=j/n;
      const next=[Math.sin(d*4.1+a)*4.16*d,j*.81+1.73,Math.sin(d*5.2+a*.71)*2.93*d+.3];
      const r=.91*(1-d*.91);
      beam(arm,j%4?flesh:rib,pt,next,r,8);
      oval(arm,rib,...next,r*1.16,r*1.04,r*1.23,9);
      if(j%2===1)oval(arm,organ,next[0],next[1],next[2]+1.13*r,.33*r,.37*r,.29*r,7);
      pt=next;
    }
    batch(arm,false);arms.push(arm);
  }
  const shimmer=glow(core,0xb749ff,18,0,0,2,.47);
  return t=>{
    arms.forEach((arm,i)=>{arm.rotation.x=.16*Math.sin(t*1.4+i*5);arm.rotation.z=.118*Math.cos(i*.72+t)});
    shimmer.material.opacity=.48+.12*Math.sin(t*3.17);core.rotation.z=.15*Math.sin(t*.71);
  };
}
