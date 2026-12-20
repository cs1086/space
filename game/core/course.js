import {rand, clamp, norm, mix, has, ROUTES, route, NODE, isFinal} from './world.js';
import {walkTarget} from './walk.js';
export const CRUISE_SPEED=48;
export const MAX_X=53, MAX_Y=31;
export const PAD_RADIUS=10;
export const LAND_SPEED=4.6;
export const SIDE_SPEED=5.2;
export function legId(seed,from,to){
  return (seed ^ Math.imul(Object.keys(NODE).indexOf(from)+47,77171)^Math.imul(Object.keys(NODE).indexOf(to)+11,6151))>>>0;
}
export function track(seed,from,to,length,factor){
  const rng=rand(legId(seed,from,to)),density=route({node:from},to)[2];
  const intervals=Math.max(2,Math.round(length/(CRUISE_SPEED*(factor<.4?8:14)/density)));
  const list=[];
  let px=0,py=0;
  for(let i=0;i<intervals;i++){
    const distance=length*(i+1)/(intervals+1);
    const x=(rng()>.5?1:-1)*(10+rng()*24),y=(rng()-.50)*37;
    const item={distance,x,y,kind:i%4===1?'charge':i%4===3?'fuel':'slip',rocks:[]};
    const count=Math.floor(6+density*2);
    for(let j=0;j<count;j++){
      for(let tries=0;tries<40;tries++){
        const radius=4.1+rng()*6.6;
        let rx=(rng()-.5)*110,ry=(rng()-.5)*68;
        if(j===0&&tries<1){rx=0;ry=0}
        if(j===1&&tries<1){rx=px;ry=py}
        if(norm(x-rx,y-ry)<radius+12||item.rocks.some(h=>norm(h.x-rx,h.y-ry)<radius+h.radius+2))continue;
        item.rocks.push({x:rx,y:ry,radius,rot:rng()*6.28,spin:rng()*.16+.05,shape:Math.floor(rng()*6)});
        break;
      }
    }
    px=x;py=y;
    list.push(item);
  }
  return list;
}
export function positionTarget(p,t){
  if(p.phase==='ascend'){
    const progress=clamp(p.h/110000,0,1);
    return {x:Math.sin(progress*10.4)*19,y:0,dist:0};
  }
  if(p.phase==='cruise'){
    const gate=t?.[p.cursor];
    return gate?{x:gate.x,y:gate.y,dist:gate.distance-p.distance}:{x:0,y:0,dist:p.length-p.distance};
  }
  return {x:0,y:0,dist:0};
}
export function originLanding(seed,id){
  const r=rand(legId(seed,id,'earth')),a=r()*Math.PI*2;
  return {x:Math.cos(a)*40,z:42+r()*22,vx:0,vz:-2.3};
}
export function climate(seed,id,t,highland=false){
  const lunar=id==='moon';
  const k=id==='a'?1.3:id==='b'?1.1:1.5;
  const strength=lunar?0:k*(highland?2.52:1);
  return {x:strength*(.73+Math.sin(t*.67+(seed%50)*3.1)),z:strength*Math.cos(t*.33+seed%100)};
}
export function roughLand(x,z,lunar){
  const r=norm(x,z);
  const fade=clamp((r-13)/23,0,1);
  const f=.5-Math.cos(x*.086-z*.064)*.8+Math.sin(z*.109)*.7+Math.cos(x*.18)*Math.sin(z*.14)*.35;
  return (f+Math.sin(x*.024+z*.035)*2.2)*fade*(lunar?.7:.49);
}
export function terrainLevel(x,z,lunar){
  const r=norm(x,z);
  return roughLand(x,z,lunar)+(lunar?1.2*clamp((13-r)/2,0,1):0);
}
export function guide(p,course,t,seed,err=0){
  const input={x:0,z:0,boost:false,brake:false};
  if(p.phase==='ground'){
    const site=p.pathPoint||walkTarget(p);
    const x=site.x-p.x,z=site.z-p.z;
    const n=Math.max(1,norm(x,z));
    input.x=x/n;input.z=-z/n;input.boost=true;
  }else if(p.phase==='ascend'){
    const g=positionTarget(p);
    input.x=clamp((g.x-p.x-p.vx*.4)*.125,-1,1);
    input.z=.28;
  }else if(p.phase==='cruise'){
    const g=positionTarget(p,course),q=Math.sin(t*1.43+p.id*1.8);
    input.x=clamp((g.x+err*q-p.x-p.vx*.41)*.139,-1,1);
    input.z=clamp((g.y+err*Math.cos(t*.96)-p.y-p.vy*.41)*.142,-1,1);
  }else if(p.phase==='land'){
    const wind=climate(seed,p.node,t,p.highland);
    input.x=clamp((-p.x-p.vx*.86)*.105-wind.x/13,-1,1);
    input.z=clamp((p.z+p.vz*.86)*.105+wind.z/13,-1,1);
    input.brake=p.h<22&&(p.vy<-3.35||norm(p.x,p.z)>7);
  }
  return input;
}
export function passageTo(p,target){
  const spec=route(p,target);
  if(!spec)return null;
  const fuel=spec[1]*(has(p,'armour')?1.06:1);
  const landing=isFinal(target)?12:target==='moon'?3:0;
  return {fuel,landing,t:spec[0],note:spec[3],spare:p.fuel-fuel-landing};
}

