import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createGame,command,advance,setInput,viewFor,cleanName} from '../game/core/game.js';
import {BARRIERS,STEP,SITES,MODULES,PRESETS,launchWindow,MODES,WORLDS,atSite,norm,tideClosed,maxPower,maxFuel} from '../game/core/world.js';
import {CRUISE_SPEED,track,terrainLevel} from '../game/core/course.js';
import {options} from '../game/core/services.js';
import {SIGNALS} from '../game/core/signals.js';
const game=(setup={})=>createGame({mode:'sprint',count:1,seed:8255,...setup});
const act=(g,type,extra={},id=0)=>command(g,id,{type,...extra});
function step(g,n=1){for(let i=0;i<n;i++)advance(g)}
function wait(g,f,n=5000){
  for(let i=0;i<n;i++){if(f())return;advance(g)}
  assert(f(),'Condition not met after '+n+' ticks. '+JSON.stringify([g.pilots[0].phase,g.pilots[0].node,g.pilots[0].lastReason]));
}
const finishJob=(g,p=g.pilots[0])=>wait(g,()=>!p.job);
function at(g,node,id=0){
  const p=g.pilots[id];Object.assign(p,{phase:'station',node,done:[],x:0,z:0,power:90,fuel:60});
  return p;
}
test('settings and nicknames are bounded; invalid input cannot move or launch a different ship',()=>{
  assert.throws(()=>game({count:9}));assert.throws(()=>game({count:0}));
  assert.throws(()=>game({mode:'constructor'}));
  assert.equal(cleanName('<\n\u202E>遠征'), '遠征');
  assert.equal(Array.from(cleanName('🚀'.repeat(29))).length,12);
  const g=game({count:3});setInput(g,0,{x:Infinity,z:-3,boost:1});setInput(g,99,{x:1});
  assert.deepEqual(g.inputs[0],{x:0,z:-1,boost:false,brake:false});
  assert.equal(act(g,'depart',{to:'a'}),false);
  assert.equal(act(g,'interact'),false);
  assert.equal(g.pilots[0].phase,'ground');
  g.pilots[0].z=9;assert.equal(act(g,'interact'),true);
  for(const parts of [null,['tank','tank'],['bad','cell'],['miner','__proto__'],['tank'],['cell','tank','armour']]){
    assert.equal(act(g,'launch',{parts}),false);
  }
  assert.equal(g.pilots[0].phase,'fit');
  assert.equal(act(g,'launch',{parts:['cell','tank']}),true);
  assert.equal(g.pilots[0].power,86);assert.equal(g.pilots[0].fuel,99);
});
test('one battery only, food adds five minutes, flood cuts routes and the main deck remains dry',()=>{
  const g=game(),p=g.pilots[0];
  for(const id of ['battery','ridge','pack']){
    p.x=SITES[id].x;p.z=SITES[id].z;
    assert.equal(act(g,'interact'),id!=='ridge');
    assert.equal(act(g,'interact'),false);
  }
  assert.equal(p.life,1620);assert.equal(p.power,71);
  for(const [t,a,b,c] of [[0,false,false,false],[65,true,false,false],[159,true,true,false],[250,true,true,true]]){
    assert.deepEqual(['battery','ridge','pack'].map(k=>tideClosed(k,t)),[a,b,c]);
    assert.equal(tideClosed('launch',t),false);
  }
  p.x=0;p.z=12;act(g,'interact');act(g,'launch',{parts:['cell','tank']});
  assert.equal(p.power,96);assert.equal(p.life,1620);
});
test('ground guidance clears tanks and hangars from across the accessible area',()=>{
  const g=game({mode:'practice'}),p=g.pilots[0];
  for(const car of [true,false])for(let x=-130;x<=130;x+=30)for(let z=-110;z<=140;z+=30){
    if(BARRIERS.some(([u,v,r])=>norm(x-u,z-v)<r+.7))continue;
    Object.assign(p,{x,z,vx:0,vz:0,car,nav:true});g.simTime=0;g.clock=0;
    wait(g,()=>!p.nav,46/STEP);
    assert(atSite(p,'launch'),x+','+z);
  }
});
test('a missed evacuation window resets one pilot without rewinding the match or tide',()=>{
  const g=game({count:2,humans:['甲','乙']}),p=g.pilots[0],other=g.pilots[1];
  p.battery=true;p.known={a:0};other.groundSince=15;
  step(g,launchWindow('sprint')/STEP+2);
  assert.equal(p.phase,'crash');assert.equal(other.phase,'ground');
  assert.equal(act(g,'respawn'),false);step(g,57);assert.equal(act(g,'respawn'),true);
  assert.equal(p.attempt,2);assert.equal(p.phase,'ground');assert.equal(p.battery,false);assert.deepEqual(p.known,{});
  assert(g.clock>100&&tideClosed('battery',g.simTime));assert.equal(other.attempt,1);
  const study=game({mode:'practice'});step(study,7500);assert.equal(study.pilots[0].phase,'ground');
});
test('practice is a complete round from real ground commands to lunar water extraction',()=>{
  for(const seed of [11,12,209,469902,29842]){
    const g=game({mode:'practice',count:8,seed}),p=g.pilots[0];
    assert.equal(g.pilots.length,1);
    act(g,'mount');act(g,'guide');wait(g,()=>atSite(p,'launch'));act(g,'interact');
    const parts=PRESETS[seed%3].parts;
    assert(act(g,'launch',{parts}));assert.equal(p.phase,'ascend');assert(p.nav);
    wait(g,()=>p.phase==='cruise');assert.equal(p.to,'moon');assert(viewFor(g,0).course.length>=2);
    wait(g,()=>p.phase==='land');assert(p.passed>0);assert.equal(p.collisions,0);
    wait(g,()=>p.phase==='station');assert.equal(p.node,'moon');assert(!g.ended);
    const before=p.fuel;assert(act(g,'extract'));assert(!act(g,'sun'));finishJob(g);
    assert.equal(p.fuel,Math.min(maxFuel(p),before+(parts.includes('miner')?54:39)));
    assert.deepEqual(g.winners,[0]);assert.equal(g.ended,true);
    const last=g.clock;step(g,75);assert.equal(g.clock,last);
  }
});
test('seeded paths have a clear circle and travel uses true shield, hit and reward conditions',()=>{
  const data=track(168,'moon','echo',3600,.24);
  assert.deepEqual(data,track(168,'moon','echo',3600,.24));
  for(const n of data)assert(n.rocks.every(r=>norm(r.x-n.x,r.y-n.y)>r.radius+10.9));
  for(const key of ['ordinary','guard','armour','gate']){
    const g=game(),p=at(g,'moon');p.parts=key==='armour'?['tank','armour']:['tank','cell'];
    act(g,'depart',{to:'echo'});const event=g.courses.get(p.trackId)[0];
    const dest=key==='gate'?event:event.rocks[0];
    Object.assign(p,{x:dest.x,y:dest.y,distance:event.distance-.17,speed:CRUISE_SPEED});
    const before=p.hull;setInput(g,0,{brake:key==='guard'});step(g);
    if(key==='ordinary')assert(p.hull<before-21);
    if(key==='guard'){assert.equal(p.hull,before);assert(p.power<87)}
    if(key==='armour')assert(p.hull>before-19&&p.hull<before-11);
    if(key==='gate'){assert.equal(p.passed,1);assert(p.slip>0&&p.chain>0)}
  }
});
test('infected cargo costs hull and power; drone or lab block it, isolation clears it',()=>{
  for(const how of ['rush','lab','drone']){
    const g=game();g.secrets.nest=true;
    const p=at(g,'echo');if(how==='lab')p.parts=['lab','tank'];
    if(how==='drone'){assert(act(g,'drone'));finishJob(g)}
    const start=p.life;assert(act(g,'raid'));finishJob(g);
    assert.equal(p.infected,how==='rush');assert(p.life>start+200);
    if(p.infected){
      assert(p.hull<100);assert(act(g,'depart',{to:'haven'}));
      const prev=p.power;step(g,10);assert(p.power<prev);assert(act(g,'isolate'));assert(!p.infected);
    }
  }
});
test('independent spectra narrow a shared destination, wrong planets permit a diversion',()=>{
  const g=game({count:2,humans:['甲','乙']});
  const p=at(g,'haven'),q=at(g,'haven',1);p.parts=['cell','scan'];
  const o=g.secrets.order;
  assert(act(g,'scan'));finishJob(g);assert.equal(Object.keys(p.known).length,1);assert.equal(p.known[o[1]],1);
  assert.deepEqual(viewFor(g,1).self.known,{});
  assert(!viewFor(g,1).events.some(e=>e.msg.includes('已排除')));
  assert(act(g,'scan'));finishJob(g);assert.equal(p.known[o[0]],0);assert(!act(g,'scan'));
  q.node='void';act(g,'orbit',{},1);act(g,'depart',{to:o[2]},1);
  Object.assign(q,{distance:q.length-1,speed:48});
  step(g,1);assert.equal(q.phase,'station');assert.equal(q.node,o[2]);assert(!g.ended);
  assert(act(g,'depart',{to:o[0]},1));assert.equal(q.to,o[0]);
});
test('black hole route verdict is shared, detector may misread, flight quote matches actual duration',()=>{
  for(const near of [true,false]){
    const g=game({mode:'expedition',count:3,humans:['甲','乙','丙']});
    g.secrets.near=near;g.secrets.signals=[true,false,true];
    for(let i=0;i<3;i++)at(g,'void',i);
    for(let i=0;i<2;i++)assert(act(g,'probe',{},i));
    finishJob(g);
    assert.equal(g.pilots[0].signal,near);assert.equal(g.pilots[1].signal,!near);
    for(let i=0;i<3;i++)assert(act(g,i===2?'orbit':'rift',{},i));
    finishJob(g);
    const quote=options(g.pilots[0],g).find(o=>o.to==='a');
    assert.equal(quote.legTime,near?126:486);
    for(let i=0;i<3;i++)assert(act(g,'depart',{to:'a'},i));
    const [a,b,c]=g.pilots;assert.equal(a.length,b.length);
    assert.equal((a.length-c.length)/CRUISE_SPEED,near?-240:120);
  }
});

test('probe, supplies and services cannot drive fuel or power below zero',()=>{
  const g=game(),p=at(g,'void');p.power=17.9;
  assert(!act(g,'probe'));assert.equal(p.job,null);
  act(g,'orbit');p.fuel=18;
  assert(!act(g,'depart',{to:'a'}));assert.equal(p.phase,'station');
  p.fuel=30;p.power=8.2;
  assert(!act(g,'depart',{to:'a'}));
  assert(act(g,'sun'));finishJob(g);assert(act(g,'depart',{to:'a'}));
  const entry=p.fuel;p.heat=.94;setInput(g,0,{boost:true});step(g,16);
  assert(p.overheat&&!p.boost);assert(p.fuel<entry);
  setInput(g,0,{});step(g,120);assert(!p.overheat);
});
test('a hard landing causes a bounce; lateral drift and offset block victory',()=>{
  for(const change of [{vx:12},{x:15},{vy:-7.1},{z:-17}]){
    const g=game(),p=g.pilots[0];
    Object.assign(p,{phase:'land',node:g.secrets.order[0],x:0,z:0,startH:238,bounces:0,vy:-3},change);
    p.h=terrainLevel(p.x,p.z,false)+.024;step(g);
    assert(!g.ended);assert.equal(p.bounces,1);assert(p.hull<100);assert(p.vy>0);
  }
  const g=game({count:2,humans:['A','B']});
  for(const p of g.pilots)Object.assign(p,{phase:'land',node:'b',x:0,z:0,startH:238,h:.05,vy:-3,bounces:0});
  step(g);assert.deepEqual(g.winners,[0,1]);assert(g.winnerTime<STEP);
});
test('a supply loss, lethal impact or life failure costs only this attempt',()=>{
  for(const reason of ['hull','fuel','life']){
    const g=game(),p=at(g,'moon');p.parts=['lab','cell'];
    act(g,'depart',{to:'titan'});
    if(reason==='hull'){
      p.hull=1;p.emergency=true;const gate=g.courses.get(p.trackId)[0];
      Object.assign(p,{distance:gate.distance-.02,x:gate.rocks[0].x,y:gate.rocks[0].y,speed:48});
    }else if(reason==='life')p.life=.01;
    else p.fuel=-.01;
    step(g);assert.equal(p.phase,'crash',reason);
    step(g,9/STEP+3);assert.equal(p.phase,'ground');assert(p.attempt===2&&!p.infected&&!p.battery&&!p.provisions);
    assert.deepEqual(p.parts,['tank','cell']);assert.equal(p.life,1320);assert.equal(p.hull,100);
    assert.equal(p.completed.length,0);assert(p.history.length>0);
  }
});
test('contact choices expire cleanly, preserve reserves and use mining gear',()=>{
  for(const key of Object.keys(SIGNALS)){
    const g=game(),p=at(g,'haven');p.parts=['miner','cell'];p.power=50;act(g,'depart',{to:'void'});
    p.contact={key,total:7,left:7};
    const before=structuredClone(p);
    assert(act(g,'accept'));assert(!p.contact);assert(!act(g,'accept'));
    if(key==='ice'){assert.equal(p.fuel,before.fuel+15);assert.equal(p.power,before.power-3)}
    if(key==='surge')assert(p.surge>0);
    if(key==='sun')assert(p.drag>0&&p.power>before.power);
    if(key==='ridge')assert(p.highland);
    if(key==='rescue')assert(p.rescued===1&&p.life>before.life);
    p.contact={key:'flare',total:7,left:.01};
    step(g);assert.equal(p.contact,null);assert(p.hull<100);
    p.contact={key:'surge',total:7,left:3};p.fuel=p.legCost;
    assert(!act(g,'accept'));assert(act(g,'dismiss'));assert(!p.contact);
  }
});
test('every preset completes an all-manual-choice route with steering assist, without any special grants',()=>{
  for(const parts of [...PRESETS.map(m=>m.parts),['scan','tank']]){
    for(const mode of ['sprint','expedition']){
      const g=game({seed:7771,mode}),p=g.pilots[0];
      assert(act(g,'guide'));wait(g,()=>atSite(p,'launch'));
      act(g,'interact');assert(act(g,'launch',{parts,assist:true}));
      const use=id=>{assert(act(g,id),id+' at '+p.node);finishJob(g)};
      const go=to=>{assert(act(g,'depart',{to}),to);wait(g,()=>p.phase==='station'||g.ended,18000)};
      wait(g,()=>p.phase==='station',12500);
      use('extract');go('mars');use('supply');go('haven');
      use('sample');use('recycle');while(p.scans<2)use('scan');
      go('void');use('orbit');const home=WORLDS.find(q=>p.known[q]===0);
      assert(home);go(home);assert.equal(p.phase,'winner');assert(g.ended);assert.equal(p.attempt,1);
      assert(p.fuel>=0&&p.power>=0&&p.life>0);assert.deepEqual(g.winners,[0]);
    }
  }
});
test('a full fleet uses only valid commands and ends in a plausible time in both race modes',()=>{
  for(const mode of ['sprint','expedition']){
    const a=game({mode,count:8,seed:370362});
    a.pilots[0].sub=true;
    wait(a,()=>a.ended,2400/STEP);
    const winner=a.pilots[a.winners[0]];
    assert(winner.completed.includes('moon')&&winner.completed.includes('haven')&&winner.completed.includes('void'));
    assert.equal(winner.node,a.secrets.order[0]);assert(winner.hull>0);
    const normTime=a.winnerTime/a.factor;assert(normTime>1190&&normTime<2200);
  }
})
