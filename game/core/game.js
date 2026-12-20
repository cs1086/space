import {
  STEP, MODES,launchLeft,launchWindow, NODE, WORLDS, SHIP_NAMES, SITES, BARRIERS, MODULES, PRESETS,
  rand, clamp, norm, mix, approach, has, atSite, closestSite, tideClosed, walkHeight,
  waterAt, spawn, emptyInput, sanitizeInput, rankValue, isFinal, route, fmtTime, maxFuel, maxPower
} from './world.js';
import {PAD_RADIUS,LAND_SPEED,SIDE_SPEED,CRUISE_SPEED,MAX_X,MAX_Y,guide,track,climate,originLanding,terrainLevel,positionTarget,passageTo} from './course.js';
import {options, actionDuration, setLimits, PLANET_DATA, primaryOption} from './services.js';
import {signalPlan,signalStep,resolveSignal,costOf} from './signals.js';
import {botAct, botInput} from './pilot.js';

export function cleanName(name,fallback='船長'){
  return typeof name==='string'?Array.from(name.trim().replace(/[\u0000-\u001f<>\u202a-\u202e\u2066-\u2069]/gu,'')).slice(0,12).join('')||fallback:fallback;
}
export function createPilot(id,name,bot,previous){
  const {x,z}=spawn(id);
  return {
    id,name:cleanName(name,SHIP_NAMES[id]),bot,sub:false,phase:'ground',node:'earth',to:null,
    x,y:0,z,h:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,speed:0,elapsed:0,car:false,
    battery:false,provisions:false,parts:['tank','cell'],life:1320,power:61,fuel:75,hull:100,
    job:null,damage:0,repairTime:0,heat:0,guard:false,boost:false,nav:false,emergency:false,
    score:0,chain:0,passed:0,missed:0,goals:0,collisions:0,flightTime:0,attempt:previous?previous.attempt+1:1,
    completed:[],done:[],known:{},scans:0,routeMode:'',shift:0,signal:null,
    distance:0,length:0,cursor:0,courseKey:0,slip:0,startH:0,warning:0,
    since:0,penalty:0,earthCharge:0,causes:[],lastReason:previous?.lastReason||'',
    history:previous?.history?.slice(-40)??[],decisionIn:0,flash:0,finish:null,
    pilotAid:false,skip:false,groundSince:0,assisted:false,infected:false,contact:null,drag:0,surge:0,offers:[],offerIndex:0,highland:false,rescued:0,overheat:false
  };
}
export function createGame({mode='sprint',humans=['船長'],count=8,seed=Math.floor(Math.random()*2147483646)+1}={}){
  if(!Object.hasOwn(MODES,mode))throw Error('Unknown mode');
  if(humans.length<1||humans.length>8||!Number.isInteger(count)||count<humans.length||count>8)throw Error('Invalid crew count');
  count=mode==='practice'?1:count;
  const map=rand(seed^19323), order=WORLDS.slice();
  for(let i=2;i>0;i--){const j=Math.floor(map()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  const pilots=Array.from({length:count},(_,i)=>createPilot(i,humans[i]||SHIP_NAMES[i],i>=humans.length));
  const secrets={order,near:map()<.37,signals:pilots.map(()=>map()<.85),nest:map()<.8};
  const sim={seed:seed>>>0,mode,factor:MODES[mode].factor,clock:0,simTime:0,tick:0,ended:false,winners:[],result:'',winnerTime:0,
    pilots,inputs:pilots.map(()=>emptyInput()),courses:new Map(),secrets,seq:0,events:[],controllers:[],rng:rand(seed^54576)};
  pilots.forEach(p=>assignPersonality(sim,p));
  return sim;
}
function assignPersonality(g,p){
  const r=rand((g.seed+p.id*6747)^p.attempt*9921);
  g.controllers[p.id]={type:(p.id+g.seed)%3,skill:r(),delay:r()*5.6,runway:r()*52,
    choose:r(),aggressive:r(),risk:r(),stats:[],seenAt:0,preset:Math.floor(r()*3),
    path:[],target:'',trials:0,lastPhase:'',wait:0};
}
export function announce(g,p,msg,tone='info',global=false,code='note'){
  const event={seq:++g.seq,id:p?.id??-1,time:g.clock,msg,tone,global,code};
  g.events.push(event);
  if(g.events.length>72)g.events.shift();
}
function record(g,p,msg){
  p.history.push([Math.floor(g.clock+.000001),msg]);
  if(p.history.length>72)p.history.shift();
}
function phase(g,p,stage){
  p.phase=stage;p.elapsed=0;p.since=g.clock;p.job=null;p.decisionIn=0;
  p.guard=false;p.boost=false;p.nav=false;p.contact=null;p.surge=p.drag=0;p.overheat=false;
  p.vx=p.vy=p.vz=0;p.speed=0;p.heat=0;
}
export function setInput(g,id,data){
  if(g.pilots[id]&&!g.ended)g.inputs[id]=sanitizeInput(data);
}
function fail(g,p,why){
  if(p.phase==='crash'||p.phase==='winner'||g.ended)return false;
  p.lastReason=why;p.hull=0;record(g,p,why+'，返回地球');
  announce(g,p,p.name+' 失去飛船 · '+why,'danger',true,'wreck');
  phase(g,p,'crash');return true;
}
function reset(g,p){
  const back=createPilot(p.id,p.name,p.bot,p);
  back.sub=p.sub;back.groundSince=g.clock;
  Object.assign(p,back);
  assignPersonality(g,p);
  g.inputs[p.id]=emptyInput();
  announce(g,p,'地球備援機已就位。其他船仍在航行。','info');
}
function damage(g,p,amount,reason){
  if(p.damage>0)return;
  const points=amount*(has(p,'armour')?.55:1);
  p.damage=1.25;
  p.hull-=points;p.chain=0;p.collisions++;
  p.slip=0;
  if(p.hull<=0){
    if(!p.emergency&&p.power>=6){
      p.emergency=true;p.hull=12;p.power-=6;p.fuel=Math.max(3,p.fuel-7);p.repairTime=6;
      announce(g,p,'已拋棄受損油箱保住飛船 · 燃料 −7','danger',false,'impact');
    }else fail(g,p,reason);
  }else announce(g,p,reason+' · 船殼 −'+Math.round(points),'danger',false,'impact');
}
function scan(g,p){
  if(p.scans>=2)return;
  const order=g.secrets.order;
  if(p.scans===0){
    const first=order[1+p.id%2];
    p.known[first]=order.indexOf(first);
    announce(g,p,'已排除 '+NODE[first].name+' · '+PLANET_DATA[p.known[first]].tag,'info',false,'scan');
  }else{
    order.forEach((id,i)=>p.known[id]=i);
    record(g,p,'鎖定 '+NODE[order[0]].name);
    announce(g,p,'交叉驗證成功 · 移居目標 '+NODE[order[0]].name,'good',false,'scan');
  }
  p.scans++;
}
function ignite(g,p,parts,assist=false){
  if(!Array.isArray(parts)||parts.length!==2||parts[0]===parts[1]||parts.some(id=>typeof id!=='string'||!Object.hasOwn(MODULES,id)))return false;
  p.parts=parts.slice();
  p.assisted=assist===true||g.mode==='practice';
  p.fuel=75+(has(p,'tank')?24:0);
  p.power=61+(p.battery?10:0)+(has(p,'cell')?25:0);
  p.life=1320+(p.provisions?300:0);
  p.x=0;p.y=0;p.z=0;p.h=0;p.yaw=0;p.car=false;
  p.completed.push('earth');
  phase(g,p,'ascend');
  p.nav=p.assisted;
  p.engine=0;
  record(g,p,'地球點火 · '+parts.map(m=>MODULES[m].name).join('、'));
  announce(g,p,p.name+' 點火升空','good',true,'launch');
  return true;
}
function startFlight(g,p,to){
  const data=passageTo(p,to);
  if(!data)return false;
  const warp=to&&isFinal(to)&&p.node==='void'?p.shift:0;
  const duration=Math.max(78,data.t+warp);
  phase(g,p,'cruise');
  p.to=to;p.courseKey++;
  p.distance=0;p.length=duration*g.factor*CRUISE_SPEED;p.cursor=0;p.engine=0;p.slip=0;p.penalty=0;
  p.x=p.y=p.z=0;p.h=0;p.yaw=0;
  p.nav=p.assisted;
  p.legCost=data.fuel;
  p.overheat=false;p.highland=false;p.offers=signalPlan(g,p);p.offerIndex=0;
  p.pilotAid=false;
  const key=p.node+'>'+p.to+':'+Math.round(p.length*10);
  if(!g.courses.has(key))g.courses.set(key,track(g.seed,p.node,to,p.length,g.factor));
  p.trackId=key;p.done=[];
  record(g,p,'前往'+NODE[to].name);
  announce(g,p,'航向 '+NODE[to].name+' · 對準導航環回收物資','info',false,'warp');
  return true;
}
function arrive(g,p){
  const to=p.to;p.node=to;p.to=null;p.slip=0;p.heat=0;p.guard=false;
  p.completed.push(to);p.x=p.y=p.z=0;p.distance=0;p.length=0;
  if(to==='moon'||(isFinal(to)&&g.secrets.order[0]===to)){
    phase(g,p,'land');
    Object.assign(p,originLanding(g.seed,to));
    p.startH=p.h=to==='moon'?168:p.highland?118:238;
    p.vy=-3.8;p.yaw=0;p.nav=p.assisted;
    p.known[to]=0;
    p.fuel=Math.max(0,p.fuel-(to==='moon'?3:12));p.power=Math.max(0,p.power-(to==='moon'?3:8));
    p.bounces=0;
    announce(g,p,to==='moon'?'月面信標已連線 · 進入低空模式':'環境查核通過 · 找到安全著陸點','good',false,'approach');
  }else{
    phase(g,p,'station');p.done=[];
    if(to==='haven'&&has(p,'scan'))scan(g,p);
    if(to==='void'){p.signal=null;p.shift=0;p.routeMode=''}
    if(isFinal(to)){
      p.known[to]=g.secrets.order.indexOf(to);
      p.scans=Math.max(p.scans,Object.keys(p.known).filter(k=>isFinal(k)).length);
      if(p.scans>=2)g.secrets.order.forEach((id,i)=>p.known[id]=i);
      record(g,p,NODE[to].name+'無法定居');announce(g,p,PLANET_DATA[p.known[to]].text,'danger');
    }else announce(g,p,'抵達 '+NODE[to].name,'good',false,'dock');
  }
}
function end(g,winners,message,exact){
  if(g.ended)return;
  g.ended=true;g.winners=winners.map(p=>p.id);g.winnerTime=exact;g.result=message;
  for(const p of winners){p.finish=exact;p.phase='winner';record(g,p,message)}
  announce(g,winners[0],message,'good',true,'finish');
}
function service(g,p,id){
  const isMiner=has(p,'miner');
  if(!p.done.includes(id))p.done.push(id);
  switch(id){
    case 'extract':
      p.fuel+=isMiner?54:39;p.power-=isMiner?9:17;
      record(g,p,'完成水冰精煉');
      announce(g,p,'月面加注完成 · 推進劑 '+Math.round(Math.min(maxFuel(p),p.fuel)),'good',false,'supply');
      if(g.mode==='practice')end(g,[p],'地月試飛完成',g.clock);
      break;
    case 'supply':p.fuel+=(p.node==='titan'?43:23)+(isMiner?15:0);p.power-=isMiner?4:8;record(g,p,NODE[p.node].name+'補充燃料');break;
    case 'drone':p.power-=6;record(g,p,'無人機檢查失聯船');announce(g,p,g.secrets.nest?'確認寄生群 · 無人機已封鎖感染艙':'船體無生命反應 · 可以回收','good',false,'scan');break;
    case 'raid':
      p.fuel+=16;p.life+=240;
      if(!has(p,'lab')&&!p.done.includes('drone')&&g.secrets.nest){
        damage(g,p,37,'異形附著船殼');p.power=Math.max(0,p.power-9);p.infected=true;
        record(g,p,'帶著寄生群離開失聯船團');
      }else{
        record(g,p,'安全回收船團物資');
        announce(g,p,'回收完成 · 燃料 +16、維生 +4 分','good',false,'supply');
      }
      break;
    case 'sample':p.life+=1080;p.power+=25;p.infected=false;record(g,p,'翠海星補給');break;
    case 'recycle':p.fuel+=isMiner?33:22;p.power-=isMiner?4:9;record(g,p,'分解含水礦物製油');break;
    case 'repair':p.hull+=p.node==='mars'?68:32;p.power-=p.node==='mars'?3:7;break;
    case 'sun':p.power+=28;record(g,p,'展開充電板');break;
    case 'life':p.life+=360;record(g,p,'領取緊急維生包');break;
    case 'tender':p.fuel+=28;record(g,p,'呼叫燃料補給船');break;
    case 'scan':p.power-=has(p,'scan')?5:9;scan(g,p);break;
    case 'probe':
      p.power-=10;p.signal=g.secrets.signals[p.id]?g.secrets.near:!g.secrets.near;
      record(g,p,p.signal?'探測器預測近出口':'探測器預測遠出口');
      announce(g,p,p.signal?'收到有利訊號 · 近路機率 76.9%':'出口偏遠的可能性高 · 近路機率 9.4%',p.signal?'good':'danger',false,'scan');break;
    case 'orbit':p.routeMode='orbit';record(g,p,'保留電力，沿外環飛行');break;
    case 'rift':
      p.routeMode='rift';p.shift=g.secrets.near?-240:120;p.flash=3;
      record(g,p,(p.shift<0?'裂隙縮短航程 ':'遠出口增加航程 ')+fmtTime(Math.abs(p.shift)*g.factor));
      announce(g,p,p.shift<0?'穿越成功 · 近出口':'出口偏遠 · 增加航程',p.shift<0?'good':'danger',false,'rift');break;
  }
  if(['supply','sample','repair','recycle','sun','life','tender'].includes(id)){
    announce(g,p,'補給作業完成 · 請選擇下一站','good',false,'supply');
  }
  setLimits(p);
}
function invalid(g,p,msg){
  if(p.warning<=0){announce(g,p,msg,'danger');p.warning=1.8}
  return false;
}
export function command(g,id,cmd){
  const p=g.pilots[id];
  if(!p||g.ended||!cmd||typeof cmd.type!=='string'||cmd.type.length>20)return false;
  let key=cmd.type;
  if(p.phase==='crash'&&key==='respawn'&&p.elapsed>1.4){reset(g,p);return true}
  if(p.job)return false;
  if(['ground','land','cruise','ascend'].includes(p.phase)&&key==='guide'){
    p.nav=!p.nav;if(p.phase!=='ground')p.assisted=p.nav;announce(g,p,p.nav?'航行輔助已接管 · 可隨時手動修正':'切回手動控制','info');return true;
  }
  if(p.phase==='ground'){
    if(key==='mount'){p.car=!p.car;return true}
    if(key!=='interact')return false;
    const site=closestSite(p);
    if(!site)return invalid(g,p,'靠近發射台或補給站再互動');
    if(tideClosed(site,g.simTime))return invalid(g,p,'補給站已淹水，請改道');
    if(site==='launch'){
      phase(g,p,'fit');p.car=false;return true;
    }
    if(site==='pack'){
      if(p.provisions)return invalid(g,p,'維生包已裝載');
      p.provisions=true;p.life+=300;announce(g,p,'已取得維生包 · 增加 5 分鐘','good',false,'supply');
    }else{
      if(p.battery)return invalid(g,p,'已攜帶一組備用電池');
      p.battery=true;p.power+=10;announce(g,p,'備用電池入手 · 電力 +10','good',false,'supply');
    }
    return true;
  }
  if(p.phase==='fit'){
    if(key==='back'){phase(g,p,'ground');return true}
    if(key==='launch')return ignite(g,p,cmd.parts,cmd.assist);
    return false;
  }
  if(p.phase==='station'){
    const list=options(p,g);
    let selected=list.find(o=>o.id===key&&(!o.to||o.to===cmd.to));
    if(key==='interact')selected=primaryOption(list);
    if(!selected)return false;
    if(selected.disabled)return invalid(g,p,selected.disabled);
    if(selected.id==='depart')return startFlight(g,p,selected.to);
    const duration=actionDuration(selected,g.factor);
    if(!duration){service(g,p,selected.id);return true}
    p.job={id:selected.id,title:selected.title,total:duration,left:duration};
    return true;
  }
  if(p.phase==='cruise'&&p.contact&&(key==='accept'||key==='dismiss')){
    const result=resolveSignal(g,p,key==='accept',announce,damage,record);
    return result||invalid(g,p,'物資不足，請保留航程與降落儲備');
  }
  if(['cruise','ascend'].includes(p.phase)&&key==='fix'){
    if(p.repairTime>0||p.hull>93)return invalid(g,p,'船殼狀況良好或正在修理');
    if(p.power<8)return invalid(g,p,'電力不足 · 修復需要 8 電');
    p.power-=8;p.repairTime=5;p.hull=Math.min(100,p.hull+28);
    announce(g,p,'修補船殼中 · 暫時降速','good',false,'supply');return true;
  }
  if(p.phase==='cruise'&&key==='isolate'&&p.infected){
    if(p.power<6)return invalid(g,p,'驅離寄生群需要 6 電');
    p.infected=false;p.power-=6;record(g,p,'已隔離異形');announce(g,p,'已將異形隔離','good',false,'scan');return true;
  }
  return false;
}


function groundStep(g,p,input,dt){
  const water=waterAt(g.simTime);
  const depth=Math.max(0,water-walkHeight(p.x,p.z));
  const speed=(p.car?16:input.boost?7.6:4.7)/(1+depth*(p.car?.45:.86));
  const f=speed/Math.max(1,norm(input.x,input.z)),turn=p.car?5:11;
  p.vx=approach(p.vx,input.x*f,turn,dt);p.vz=approach(p.vz,-input.z*f,turn,dt);
  p.x=clamp(p.x+p.vx*dt,-137,132);p.z=clamp(p.z+p.vz*dt,-116,141);
  for(const [bx,bz,r] of BARRIERS){
    const x=p.x-bx,z=p.z-bz,d=norm(x,z);
    if(d<r+.7&&d>0){p.x=bx+x*(r+.7)/d;p.z=bz+z*(r+.7)/d}
  }
  if(p.nav&&atSite(p,'launch')){p.nav=false;p.vx=0;p.vz=0;announce(g,p,'已到發射台 · 按 E 登船','good')}
  p.speed=norm(p.vx,p.vz);
  if(p.speed>.12)p.yaw= Math.atan2(-p.vx,-p.vz);
}
function ascendStep(g,p,input,dt){
  const time=p.elapsed,full=g.factor;
  const target=positionTarget(p);
  const thrust=clamp((time-1.75)/4.9,0,1);
  const throttle=1+input.z*.15+(input.boost&&p.fuel>15?.24:0);
  const turbulence=Math.sin(time*2.1)*Math.sin(time*.43)*clamp(p.h/700,0,1)*clamp((24000-p.h)/5000,0,1);
  p.vx=approach(p.vx,(input.x*17+2.3*turbulence)*thrust,3.5,dt);
  p.x=clamp(p.x+p.vx*dt,-55,55);
  const progress=time/Math.max(1,(89*full));
  const v=thrust*throttle*(3+2000/full*Math.pow(Math.min(1,progress),1.8))*(p.repairTime>0?.65:1);
  p.vy=approach(p.vy,v,1.4,dt);
  const dh=p.vy*dt;
  p.h+=dh;p.speed=p.vy;p.engine=thrust;p.boost=input.boost;
  p.fuel-=dh/110000*(13+(input.boost?3:0));p.power-=dh/110000*7;
  if(p.h>1300&&p.h<37000&&Math.abs(target.x-p.x)>40){
    p.heat+=dt*1.4;
    if(p.heat>4){damage(g,p,14,'穿入高密度灰雲');p.heat=0}
  }else p.heat=Math.max(0,p.heat-dt*2);
  if(p.h>=110000){
    record(g,p,'穿越大氣層');
    startFlight(g,p,'moon');
  }
}
function flightStep(g,p,input,dt){
  const course=g.courses.get(p.trackId);
  const delta=dt/g.factor;
  const vmax=(has(p,'tank')?20.2:23)*(p.repairTime>0?.66:1);
  const penalty=p.infected?.8:1;
  p.drag=Math.max(0,p.drag-dt);p.surge=Math.max(0,p.surge-dt);
  if(p.heat<.28)p.overheat=false;
  p.guard=input.brake&&p.power>.4;
  p.boost=input.boost&&!p.guard&&!p.overheat&&p.heat<1&&p.fuel>1;
  if(p.guard)p.power=Math.max(0,p.power-dt*1.65);
  p.heat=clamp(p.heat+(p.boost?.16:-.26)*dt,0,1.7);
  if(p.heat>=1)p.overheat=true;
  signalStep(g,p,dt,announce,damage,record);
  if(p.phase==='crash')return;
  if(p.infected)p.power=Math.max(0,p.power-delta*.08);
  p.vx=approach(p.vx,input.x*vmax,3.24,dt);p.vy=approach(p.vy,input.z*vmax*.81,3.26,dt);
  p.x=clamp(p.x+p.vx*dt,-MAX_X,MAX_X);
  p.y=clamp(p.y+p.vy*dt,-MAX_Y,MAX_Y);
  const rate=(p.boost?1.51:1)*(p.slip>0?1.32:1)*(p.repairTime>0?.46:1)*(p.guard?.80:1)*penalty*(p.drag>0?.75:1)*(p.surge>0?1.42:1);
  p.speed=approach(p.speed,CRUISE_SPEED*rate,2.06,dt);
  const travel=Math.min(p.length-p.distance,p.speed*dt);
  p.distance+=travel;p.fuel-=p.legCost*travel/p.length*(p.boost?1.72:1);
  p.power=Math.max(0,p.power-travel/p.length*(p.nav?2.5:1.3));
  p.slip=Math.max(0,p.slip-dt);
  const next=course[p.cursor];
  if(next&&p.distance>=next.distance){
    const hit=next.rocks.find(r=>norm(p.x-r.x,p.y-r.y)<r.radius+2.3);
    if(hit){
      if(p.guard){
        p.power=Math.max(0,p.power-3.5);
        announce(g,p,'防護場抵消撞擊','good',false,'guard');
      }else{
        damage(g,p,22+hit.radius*.9,'隕石撞擊');
        if(p.phase==='crash')return;
        p.speed*=.46;
      }
    }else if(norm(p.x-next.x,p.y-next.y)<8.6){
      p.chain++;p.score+=25+p.chain*2;p.passed++;
      if(next.kind==='charge')p.power=Math.min(maxPower(p),p.power+2.25);
      if(next.kind==='fuel')p.fuel=Math.min(maxFuel(p),p.fuel+1.55);
      p.slip=next.kind==='slip'?2.75:1.12;
      announce(g,p,(next.kind==='slip'?'引力加速':next.kind==='charge'?'回收電力 +2.25':'回收燃料 +1.55')+(p.chain>1?'　×'+p.chain:''),'good',false,'ring');
    }else{p.chain=0;p.missed++}
    p.cursor++;
  }
  if(p.fuel<-.01)return fail(g,p,'推進劑耗盡');
  if(p.distance>=p.length-.0001){
    if(isFinal(p.to)&&(p.fuel<11.99||p.power<7.99)){
      return fail(g,p,'著陸儲備耗盡');
    }
    arrive(g,p);
  }
}
function descend(g,p,input,dt){
  const lunar=p.node==='moon',wind=climate(g.seed,p.node,g.clock,p.highland);
  const oldH=p.h,brake=input.brake;
  p.guard=brake;
  const d=norm(p.x,p.z);
  const down=(lunar?7.9:10.6)*(g.mode==='expedition'?.79:1);
  const vertical=brake?(p.h<28?(d>8?.6:-1.9):-3.9):-(input.boost?down*1.48:down);
  p.vy=approach(p.vy,vertical,1.75,dt);
  p.vx=approach(p.vx,input.x*13+wind.x,1.63,dt);
  p.vz=approach(p.vz,-input.z*13+wind.z,1.63,dt);
  p.x=clamp(p.x+p.vx*dt,-125,125);p.z=clamp(p.z+p.vz*dt,-125,125);
  p.h+=p.vy*dt;p.speed=Math.abs(p.vy);
  const ground=terrainLevel(p.x,p.z,lunar);
  if(p.h<=ground){
    const good=norm(p.x,p.z)<PAD_RADIUS&&-p.vy<=LAND_SPEED&&norm(p.vx,p.vz)<SIDE_SPEED;
    const offset=clamp((oldH-ground)/Math.max(1e-7,oldH-p.h),0,1);
    if(good){
      p.h=ground;p.vx=p.vz=p.vy=0;p.guard=false;
      if(lunar){
        record(g,p,'月球南極軟著陸');phase(g,p,'station');p.done=[];
        announce(g,p,'月面著陸成功 · 可以精煉水冰','good',false,'dock');
      }else{
        p.finish=g.clock-dt+offset*dt;
        return p.finish;
      }
    }else{
      p.bounces++;p.h=ground+16;p.vy=8;p.vx*=.25;p.vz*=.25;p.fuel-=1.3;
      if(g.mode==='practice'&&p.bounces<3){
        p.nav=true;
        announce(g,p,'復飛 · 已開啟降落輔助','info');
      }else{
        damage(g,p,19,d>=PAD_RADIUS?'偏離落點，已拉升':'下降過快，已拉升');
        if(p.fuel<=0)fail(g,p,'復飛燃料耗盡');
      }
    }
  }
  return null;
}


export function advance(g,dt=STEP){
  if(g.ended)return;
  g.tick++;g.clock+=dt;g.simTime+=dt/g.factor;
  let finishes=[];
  for(const p of g.pilots){
    if(g.ended)break;
    const ai=p.bot||p.sub;
    p.elapsed+=dt;
    p.damage=Math.max(0,p.damage-dt);p.repairTime=Math.max(0,p.repairTime-dt);
    p.warning=Math.max(0,p.warning-dt);p.flash=Math.max(0,p.flash-dt);
    if(p.phase==='crash'){
      if(p.elapsed>=(ai?4:9))reset(g,p);
      continue;
    }
    if(['ground','fit'].includes(p.phase)&&launchWindow(g.mode)&&launchLeft(g,p)<=0){
      fail(g,p,'撤離航窗已關閉');continue;
    }
    if(!['ground','fit'].includes(p.phase)){
      p.life-=dt/g.factor;p.flightTime+=dt;
      if(p.life<=0){fail(g,p,'維生物資耗盡');continue}
    }
    if(p.job){
      p.job.left-=dt;
      if(p.job.left<1e-6){
        const key=p.job.id;p.job=null;
        service(g,p,key);
      }
      continue;
    }
    if(ai)botAct(g,p,cmd=>command(g,p.id,cmd),dt);
    const course=g.courses.get(p.trackId);
    let input=g.inputs[p.id];
    if(ai)input=botInput(g,p,course);
    else if(p.nav){
      const aid=guide(p,course,g.clock,g.seed,p.phase==='cruise'?3.3:0);
      input={...aid,x:input.x||aid.x,z:input.z||aid.z,brake:input.brake||aid.brake,boost:input.boost||aid.boost};
    }
    switch(p.phase){
      case 'ground':groundStep(g,p,input,dt);break;
      case 'ascend':ascendStep(g,p,input,dt);break;
      case 'cruise':flightStep(g,p,input,dt);break;
      case 'land':{
        const time=descend(g,p,input,dt);
        if(typeof time==='number')finishes.push(p);
        break;
      }
    }
  }
  if(finishes.length){
    const first=Math.min(...finishes.map(p=>p.finish));
    const winners=finishes.filter(p=>Math.abs(first-p.finish)<.00001);
    end(g,winners,'已在'+NODE[winners[0].node].name+'安全著陸',first);
  }
}
// Only the pilot receives their own inventory and scans. The public map never
// contains the world seed used for the exit, the private AI state or other scans.
export function overview(p){
  return {
    id:p.id,name:p.name,bot:p.bot,sub:p.sub,phase:p.phase,node:p.node,to:p.to,
    x:p.x,y:p.y,z:p.z,h:p.h,vx:p.vx,vy:p.vy,vz:p.vz,yaw:p.yaw,speed:p.speed,boost:p.boost,
    distance:p.distance,length:p.length,elapsed:p.elapsed,progress:rankValue(p),attempt:p.attempt,
    startH:p.startH,car:p.car
  };
}
export function viewFor(g,id,after=0){
  const {offers,history,...self}=g.pilots[id];
  const rows=g.pilots.map(overview);
  return {
    // The course seed is isolated from the route verdicts by the host at creation.
    mode:g.mode,factor:g.factor,clock:g.clock,tick:g.tick,simTime:g.simTime,
    self:{...self,contact:self.contact?{...self.contact}:null,parts:[...self.parts],done:[...self.done],known:{...self.known},job:self.job?{...self.job}:null},
    map:rows,seq:g.seq,events:g.events.filter(e=>e.seq>after&&(e.global||e.id===id)).slice(-9),
    winners:g.winners,ended:g.ended,result:g.result,winnerTime:g.winnerTime,
    course:self.phase==='cruise'?g.courses.get(self.trackId):null,
    final:g.ended?g.pilots.map(p=>({id:p.id,passed:p.passed,attempt:p.attempt,collisions:p.collisions,rescued:p.rescued,history:p.history,completed:p.completed,parts:p.parts,routeMode:p.routeMode,shift:p.shift,missed:p.missed,scans:p.scans,highland:p.highland})):null
  };
}

