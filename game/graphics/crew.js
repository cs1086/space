import * as T from 'three';
import {rand,clamp,COLOURS} from '../core/world.js';
import {H,TAU,mesh,beam,bevel,box,cyl,decal,oval,glow,ring,material,lit,batch,fakeShadow} from './kit.js';
const tire=material(0x0d141a,.87,.16),steel=material(0x49545a,.41,.59),black=material(0x1f292e,.5,.51);
const light=lit(0xd8f2ff,2.8),amber=lit(0xff722c,2.88),white=material(0xc8cec9,.6,.24);
export function rover(id){
  const color=material(COLOURS[id]);
  const g=new T.Group(),w=1.85;
  bevel(g,black,0,.63,0,2.1,.44,3.31,.094);
  bevel(g,color,0,.92,0,w,.42,3.44,.076);
  bevel(g,black,0,1.07,-1.46,1.08,.19,.89,.044);
  for(const a of [-1,1]){
    for(const k of [-1,1]){
      const x=a*1.046,z=1.19*k;
      cyl(g,tire,x,.54,z,.54,.54,.39,12,0,0,H);
      cyl(g,steel,x+a*.2,.54,z,.32,.32,.09,12,0,0,H);
      cyl(g,color,x+a*.25,.54,z,.18,.18,.035,9,0,0,H);
      box(g,steel,x,1.1,z,.6,.086,1.13);
      box(g,k>0?amber:light,a*.72,.94,k*1.73,.49,.13,.12);
      beam(g,black,[a*.87,1.13,k*1.31],[a*.77,2.13,k*.87],.077);
    }
    beam(g,steel,[a*.77,2.13,-.87],[a*.77,2.13,.87],.069);
    box(g,tire,a*.61,1.41,-.19,.56,.58,.45);
    oval(g,white,a*.58,1.77,-.21,.189,.217,.19,9);
  }
  box(g,color,0,2.17,0,1.67,.12,1.93);
  box(g,amber,0,2.31,0,.67,.19,.23);
  return batch(g);
}
export function pilot(id){
  const color=material(COLOURS[id]);
  const g=new T.Group(),body=new T.Group();
  bevel(body,black,0,1.03,0,.48,.71,.32,.12);
  bevel(body,white,0,1.24,0,.56,.41,.39,.12);
  bevel(body,color,0,1.15,.21,.42,.59,.22,.059);
  box(body,black,0,1.12,.334,.24,.37,.036);
  box(body,light,0,1.19,.36,.13,.043,.025);
  oval(body,white,0,1.641,0,.24,.253,.247,14);
  oval(body,material(0x132738,.15,.78),0,1.65,-.122,.21,.165,.187);
  ring(body,black,0,1.457,0,.183,.053,H);
  batch(body);g.add(body);
  const limbs=[];
  for(const s of [-1,1]){
    const leg=new T.Group();leg.position.set(s*.158,.86,0);
    bevel(leg,white,0,-.39,0,.231,.69,.255,.053);
    bevel(leg,tire,0,-.75,-.031,.246,.17,.362,.055);
    box(leg,black,0,-.444,-.098,.167,.19,.14);
    box(leg,color,0,-.64,.003,.237,.078,.27);batch(leg);g.add(leg);
    const arm=new T.Group();arm.position.set(s*.32,1.32,0);
    bevel(arm,white,0,-.262,0,.18,.626,.217,.06);
    bevel(arm,color,0,-.022,0,.22,.175,.23,.03);
    oval(arm,tire,0,-.594,0,.092,.122,.119,8);batch(arm);g.add(arm);
    limbs.push({s,leg,arm});
  }
  g.animate=(t,speed,reach=0)=>{
    const k=clamp(speed/4.2,0,1)*Math.sin(t*10+id*1.17);
    for(const {s,leg,arm} of limbs){
      arm.rotation.z=s<0?-reach*1.53:0;
      arm.rotation.x=-k*s*.61;leg.rotation.x=k*s*.69;
    }
    body.position.y=Math.abs(k)*.058;
  };
  return g;
}
export function hood(){
  const g=new T.Group();
  for(const a of [-1,1]){
    beam(g,black,[a*.625,-.68,-1.3],[a*.79,.99,-.91],.042);
    beam(g,steel,[a*.96,-.62,-1.52],[a*.64,-.54,-1.29],.034);
    box(g,black,a*.83,-.412,-1.29,.22,.14,.09,0,-.13*a);
    box(g,steel,a*.83,-.412,-1.24,.181,.102,.026,0,-.13*a);
  }
  bevel(g,material(0xc96d28),0,-.617,-1.37,1.91,.239,.91,.038);
  bevel(g,tire,0,-.514,-1.54,.84,.09,.364,.034);
  for(let k=0;k<9;k++)box(g,steel,k*.08-.32,-.46,-1.54,.034,.025,.24);
  box(g,black,0,-.449,-.67,2,.19,.27,-.24);
  bevel(g,steel,0,-.41,-.694,.66,.197,.24,.026);
  bevel(g,lit(0x173951),0,-.386,-.553,.57,.12,.036,.012);
  for(let i=0;i<14;i++)box(g,i>10?amber:light,i*.03-.197,-.371,-.53,.017,.015,.037);
  ring(g,tire,0,-.35,-.41,.21,.029,-.29);
  return batch(g,false);
}
