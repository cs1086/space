import {clamp,norm,isFinal,has,maxFuel,maxPower,route,rand} from './world.js';
import {legId,CRUISE_SPEED} from './course.js';
import {setLimits} from './services.js';

// Timed decisions never block steering. All ships on a route see the same offers.
export const SIGNALS={
  flare:{name:'輻射峰值',accept:'展開磁場',decline:'承受輻射',effect:'耗 5 電　·　略過會受 11 點傷害',power:5,danger:true},
  ice:{name:'漂流冰礦',accept:'回收精煉',decline:'略過',effect:'耗 5 電　·　燃料 +9',power:5},
  sun:{name:'日冕粒子流',accept:'展開光帆',decline:'略過',effect:'電力 +13　·　短暫減速 25%'},
  rescue:{name:'失聯生態艙',accept:'牽引回收',decline:'略過',effect:'耗 3 油　·　維生 +3 分',fuel:3},
  surge:{name:'加速航道',accept:'切入軌道',decline:'直行',effect:'耗 4 油　·　短暫加速 42%',fuel:4},
  ridge:{name:'高地著陸點',accept:'改降高地',decline:'河谷進場',effect:'耗 3 油　·　降落距離較短，側風較強',fuel:3}
};
export function signalPlan(g,p){
  if(g.mode==='practice'||isFinal(p.node))return [];
  const r=rand(legId(g.seed,p.node,p.to)^19762147);
  const t=p.length/CRUISE_SPEED;
  if(t<20)return [];
  const n=clamp(Math.floor(t/(g.mode==='expedition'?75:27)),1,5);
  const pool=['sun','ice','surge','rescue'];
  const orders=[];
  for(let i=0;i<n;i++){
    let key;
    if(p.to==='void'&&i===0)key='flare';
    else if(isFinal(p.to)&&i===n-1)key='ridge';
    else if(p.to==='echo'&&i===0)key='rescue';
    else if(p.to==='moon')key='sun';
    else{
      if(!pool.length)pool.push('surge','sun');
      const idx=Math.floor(r()*pool.length);
      key=pool.splice(idx,1)[0];
    }
    orders.push({q:(.66+i)/(n+.52),key,duration:clamp(.52*t/(n+.52),7.4,18)});
  }
  return orders;
}
export function costOf(p,key){
  const spec=SIGNALS[key];
  const miner=key==='ice'&&has(p,'miner');
  const price=miner?3:(spec.power||0);
  const gain=miner?15:9;
  const fuel=spec.fuel||0;
  const body=miner?'耗 3 電　·　燃料 +15':spec.effect;
  const available=p.power>=price&&p.fuel>=fuel;
  const reserve=isFinal(p.to)?12:0;
  const risk=p.fuel-fuel+1e-5<p.legCost*(1-p.distance/p.length)+reserve;
  return {price,gain,fuel,body,available,risk};
}
export function resolveSignal(g,p,yes,emit,hurt,log){
  if(!p.contact||p.phase!=='cruise')return false;
  const id=p.contact.key,info=SIGNALS[id],cost=costOf(p,id);
  if(yes&&(!cost.available||(cost.fuel>0&&cost.risk)))return false;
  const duration=clamp(19*g.factor,5.5,19);
  if(yes){
    p.fuel-=cost.fuel;p.power-=cost.price;
    switch(id){
      case 'sun':p.power+=13;p.drag=duration*.65;break;
      case 'rescue':p.life+=180;p.rescued++;break;
      case 'ice':p.fuel+=cost.gain;break;
      case 'surge':p.surge=duration;break;
      case 'ridge':p.highland=true;break;
    }
    log(g,p,info.name+' · '+info.accept);
    const msg={ice:'已精煉水冰',sun:'光帆充電中，航速降低',flare:'磁場已抵消輻射',ridge:'改降高地，留意橫風',surge:'引力加速生效',rescue:'生態艙已接上維生系統'}[id];
    emit(g,p,msg,'good',false,'supply');
    setLimits(p);
  }else if(id==='flare'){
    if(p.guard&&p.power>=2.5){
      p.power-=2.5;
      emit(g,p,'護盾已偏轉輻射','good',false,'guard');
    }else hurt(g,p,11,'輻射侵蝕');
  }
  p.contact=null;return true;
}
export function signalStep(g,p,dt,emit,hurt,log){
  if(p.contact){
    p.contact.left-=dt;
    if(p.contact.left<=0)resolveSignal(g,p,false,emit,hurt,log);
  }else{
    const n=p.offers[p.offerIndex];
    if(n&&p.distance>=n.q*p.length){
      p.offerIndex++;
      if(n.key==='ridge'&&p.known[p.to]!==0)return;
      p.contact={key:n.key,left:n.duration,total:n.duration};
      if(n.key==='flare')emit(g,p,'前方輻射升高，選擇防護方式','danger',false,'pulse');
    }
  }
}
export function respondAI(p,brain){
  const k=p.contact.key,cost=costOf(p,k);
  if(!cost.available||(cost.fuel&&cost.risk))return false;
  if(k==='ridge')return brain.skill>.53&&brain.risk>.42;
  if(k==='surge')return p.fuel>51&&brain.aggressive>.31;
  if(k==='rescue')return p.life<332;
  if(k==='flare')return p.hull<45||p.power>23;
  if(k==='ice')return p.fuel<60&&p.power>24;
  return p.power<34;
}
