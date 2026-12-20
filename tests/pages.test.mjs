import {test} from 'node:test';
import assert from 'node:assert/strict';
import initSqlJs from 'sql.js';
import {build} from 'esbuild';
import {DAY} from '../game/voyage/shared.js';
import {atSite} from '../game/core/world.js';
import {captureFlight,restoreFlight} from '../game/pages/flight.js';
import {exercises} from '../game/voyage/exercises.js';

// Use the same browser conditional imports as the published edition. A Node
// dependency pulled into the browser implementation must fail the build here.
const SQL=await initSqlJs();
const {outputFiles}=await build({
  entryPoints:['game/voyage/wire.mjs'],platform:'browser',bundle:true,
  format:'esm',write:false,minify:true
});
const {UniverseWire}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'));

test('Pages can resume a flight on the map, settle work and pay offline income once',()=>{
  let now=1850000000000,writes=0;
  const open=bytes=>new UniverseWire({
    now:()=>now,roll:()=>.62,path:{SQL,bytes,changed(){writes++}}
  });
  let w=open();
  function resume(ms){
    const data=w.store.db.export();
    assert.ok(data.byteLength);
    w.close();now+=ms;w=open(data);
  }
  try{
    const {id,badge}=w.store.register('返航者');
    const act=(cmd,params={})=>w.store.command(id,{cmd,ref:'pages-'+cmd,...params});
    assert.equal(w.store.verify(badge),id);
    assert.throws(()=>w.store.register('返航者'),/已被/);
    act('go',{to:'moon'});
    resume(22000);
    assert.equal(w.store.pilot(id).site,'moon');
    assert.equal(w.store.verify(badge),id);
    writes=0;
    act('mine');assert.ok(writes>0);
    assert.ok(w.store.db.export().length);
    now+=12500;w.flush();
    assert.equal(w.store.pilot(id).cargo,12);
    act('claim');
    const [owner]=w.store.roster();
    assert.equal(owner.lands,1);assert.ok(owner.income>0);
    resume(DAY);
    assert.equal(w.store.state(id).me.bank,owner.income*24);
    resume(10);
    assert.equal(w.store.state(id).me.bank,owner.income*24);
    assert.equal(w.store.verify(badge),id);
    assert.equal(w.store.roster().length,1);
    assert.ok(!JSON.stringify(w.publicState()).includes(badge));
  }finally{w.close()}
});

test('every Pages exercise starts fresh and sends no pilot credential',()=>{
  for(const training of Object.keys(exercises)){
    const w=new UniverseWire({training,period:120000,path:{SQL,changed(){}}});
    try{
      const received=[];
      w.connect({readyState:1,bufferedAmount:0,on(){},send:data=>received.push(JSON.parse(data))});
      const identity=received.find(m=>m.type==='identity');
      assert.equal(identity.id,1);
      assert.ok(!identity.badge);
      assert.equal(received.find(m=>m.type==='state').me.name,'見習船長');
      assert.equal(w.online().size,w.exercise.bots.length+1);
      assert.equal(w.store.roster().length,w.online().size);
    }finally{w.close()}
  }
});

test('a Pages reload preserves the lunar course, expires on timeout and pays only once',()=>{
  let now=1882000000000;
  const open=bytes=>new UniverseWire({now:()=>now,path:{SQL,bytes,changed(){}}});
  let w=open(),peer;
  const {id,badge}=w.store.register('巡航號');
  function attach(){
    peer={socket:{readyState:1,bufferedAmount:0,send(){}}};
    w.flights.start(peer,{badge});
    return w.flights.jobs.get(id).game;
  }
  const cmd=(key,extra)=>w.flights.packet(peer,{type:'act',key,...extra,round:1});
  function until(ready){
    for(let i=0;i<9400;i++){
      if(ready())return;
      now+=33;w.flights.step(false);
    }
    assert.fail('flight stalled');
  }
  try{
    let game=attach(),p=game.pilots[0];
    cmd('mount');cmd('guide');until(()=>atSite(p,'launch'));cmd('interact');
    cmd('launch',{parts:['cell','tank']});until(()=>p.phase==='cruise'&&p.distance>60);
    const dist=p.distance,tick=game.tick;
    w.flights.detach(peer);
    const checkpoint=structuredClone(captureFlight(w)),bytes=w.store.db.export();
    w.close();now+=90000;
    w=open(bytes);
    assert.ok(restoreFlight(w,structuredClone(checkpoint)));
    assert.equal(w.store.state(id).sortie,true);
    assert.equal(captureFlight(w).until,checkpoint.until);
    w.flights.step(false);assert.equal(w.flights.jobs.get(id).game.tick,tick);
    game=attach();p=game.pilots[0];
    assert.equal(p.phase,'cruise');assert.equal(p.distance,dist);
    assert.ok(game.courses.get(p.trackId).length>=2);
    until(()=>p.phase==='station');cmd('extract');until(()=>game.ended);
    assert.equal(captureFlight(w),null);
    const moon=w.store.pilot(id);
    assert.equal(moon.lunar,1);assert.equal(moon.core,1);
    assert.ok(moon.cargo>=12);
    assert.equal(restoreFlight(w,structuredClone(checkpoint)),false);
    assert.deepEqual(w.store.pilot(id),moon);
    w.close();w=open(bytes);
    now=checkpoint.until;
    assert.equal(restoreFlight(w,checkpoint),false);
    assert.equal(w.store.state(id).sortie,false);
    assert.equal(w.store.pilot(id).site,'home');
    assert.equal(w.store.pilot(id).cargo,0);
  }finally{w.close()}
});
