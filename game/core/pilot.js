// Pilots make decisions from their own scanned data and the shared progress board.
// They use exactly the same requests, thrust limits, collisions and service queues.
import { SITES, MODES, PRESETS, NODE, atSite, tideClosed, clamp, has, emptyInput, norm, rankValue,isFinal } from './world.js';
import {respondAI} from './signals.js';
import {guide} from './course.js';
import {options} from './services.js';

function chooseService(g,p,brain){
  const list=options(p,g).filter(o=>!o.disabled);
  const by=id=>list.find(o=>o.id===id);
  const go=to=>list.find(o=>o.to===to);
  const outgoing=list.filter(o=>o.to);
  const at=p.node;
  const ready=outgoing.filter(o=>p.known[o.to]===0)[0];
  const type=brain.type;
  if(at==='moon'&&by('extract'))return by('extract');
  if(p.hull<48&&by('repair'))return by('repair');
  if(at==='moon'){
    if(type===2&&brain.aggressive>.44&&go('echo'))return go('echo');
    if(type===1&&go('titan'))return go('titan');
    return go('mars')||go('titan')||by('tender');
  }
  if(at==='mars'||at==='titan'){
    if(p.fuel<(at==='mars'?73:80)&&by('supply'))return by('supply');
    if(at==='mars'&&p.hull<81&&by('repair'))return by('repair');
    if((type!==1||brain.risk>.57)&&go('haven'))return go('haven');
    return go('echo')||go('haven')||by('tender');
  }
  if(at==='echo'){
    if(p.fuel<65||type===1){
      if(type!==2&&by('drone'))return by('drone');
      if(by('raid'))return by('raid');
    }
    return go('haven')||by('tender');
  }
  if(at==='haven'){
    if(by('sample'))return by('sample');
    if(by('recycle')&&p.fuel<64)return by('recycle');
    if(p.fuel<57&&by('tender'))return by('tender');
    if(p.scans<2){
      if(by('scan')&&(type!==2||brain.choose>.2||p.scans===0))return by('scan');
      if(p.power<17&&by('sun'))return by('sun');
    }
    return go('void')||by('tender');
  }
  if(at==='void'){
    if(!p.routeMode){
      const ahead=g.pilots.filter(q=>q!==p&&rankValue(q)>rankValue(p)+.01).length;
      if(type===1&&by('probe'))return by('probe');
      const gamble=type===2||p.signal===true||(p.signal===null&&ahead>1&&brain.risk>.30);
      return by(gamble?'rift':'orbit');
    }
  }
  if(p.power<9&&by('sun'))return by('sun');
  if(ready)return ready;
  if(outgoing.length)return outgoing[Math.floor(brain.choose*outgoing.length)];
  if(p.fuel<40&&by('tender'))return by('tender');
  return by('sun')||by('life');
}
export function botAct(g,p,send,dt){
  const brain=g.controllers[p.id];
  if(brain.lastPhase!==p.phase){
    brain.lastPhase=p.phase;
    brain.wait=0;
    if(p.phase==='ground'){
      const prep=p.attempt>1?3:(13+brain.runway)*g.factor;
      brain.wait=prep;
      const want=brain.type===1&&p.attempt===1;
      brain.path=want?[[-13,27],[-46,26],'battery',[-19,19],'launch']:['launch'];
    }
    if(p.phase==='fit')brain.wait=2+(17+brain.delay*3.6)*g.factor;
    if(p.phase==='station')brain.wait=1.5+g.factor*(6+brain.delay*2.1);
  }
  if((brain.wait-=dt)>0)return;
  if(p.phase==='ground'){
    let dest=brain.path[0]||'launch';
    if(dest==='battery'&&tideClosed(dest,g.simTime)){brain.path=['launch'];dest='launch'}
    if(typeof dest==='string'){
      if(atSite(p,dest)){
        send({type:'interact'});
        brain.path.shift();
        brain.wait=1.3;
      }
    }else if(norm(p.x-dest[0],p.z-dest[1])<3.3)brain.path.shift();
  }else if(p.phase==='fit'){
    send({type:'launch',parts:PRESETS[brain.preset].parts});
  }else if(p.phase==='station'){
    const opt=chooseService(g,p,brain);
    if(opt)send({type:opt.id,to:opt.to});
    brain.wait=.65+g.factor*(2.4+brain.delay);
  }else if(p.phase==='cruise'){
    if(p.contact&&p.contact.total-p.contact.left>1.8+brain.delay*.57){
      send({type:respondAI(p,brain)?'accept':'dismiss'});
    }
    if(p.infected&&p.power>13)send({type:'isolate'});
    if(p.hull<35&&p.power>17)send({type:'fix'});
    brain.wait=.76;
  }
}
export function botInput(g,p,course){
  const brain=g.controllers[p.id];
  if(p.phase==='ground'){
    if(brain.wait>0)return emptyInput();
    const dest=brain.path[0]||'launch';
    const pathPoint=typeof dest==='string'?SITES[dest]:{x:dest[0],z:dest[1]};
    return guide({...p,pathPoint},course,g.clock,g.seed);
  }
  const err=(1-brain.skill)*14+2;
  const c=guide(p,course,g.clock,g.seed,err);
  if(p.phase==='cruise'){
    const next=course?.[p.cursor],left=next&&(next.distance-p.distance)/Math.max(1,p.speed);
    const burst=Math.sin(g.clock*.47+p.id*2.55)>.89;
    c.boost=burst&&p.fuel>p.legCost*(1-p.distance/p.length)+22&&brain.aggressive>.3;
    if(next&&left<.32&&p.power>16&&brain.skill>.28){
      c.brake=next.rocks.some(r=>norm(p.x-r.x,p.y-r.y)<r.radius+3);
    }
  }
  return c;
}

