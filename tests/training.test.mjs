import {test} from 'node:test';
import assert from 'node:assert/strict';
import {WebSocket} from 'ws';
import {once} from 'node:events';
import {UniverseWire} from '../game/voyage/wire.mjs';
import {buildServer} from '../game/host/http.mjs';

function deck(t,scenario,roll=.62){
  let now=1840000000000,serial=0;
  const w=new UniverseWire({training:scenario,period:120000,now:()=>now,roll:()=>roll});
  const v=w.store,me=w.exercise.id,[rival]=w.exercise.bots;
  t.after(()=>w.close());
  const state=()=>v.state(me,w.online());
  const act=(cmd,fields={})=>v.command(me,{cmd,ref:'order'+(++serial),...fields},w.online());
  function advance(ms){
    while(ms>0){const step=Math.min(250,ms);now+=step;ms-=step;w.flush()}
  }
  return {w,v,me,rival,act,state,advance};
}
test('each training socket is isolated, does not issue real credentials and leaves the main world untouched',async t=>{
  const host=buildServer({world:{path:':memory:'}});
  t.after(()=>host.close());
  host.http.listen(0,'127.0.0.1');await once(host.http,'listening');
  const server='ws://127.0.0.1:'+host.http.address().port;
  const peers=[];
  for(let i=0;i<2;i++){
    const client=new WebSocket(server+'/training/pact');peers.push(client);
    const s=await new Promise((resolve,reject)=>{
      client.on('error',reject);client.on('message',data=>{
        const m=JSON.parse(data);
        if(m.type==='identity')assert.ok(!m.badge);
        if(m.type==='state')resolve(m);
      });
    });
    assert.equal(s.me.name,'見習船長');assert.equal(s.nearby.length,1);
    assert.equal(s.invitations.length,1);
    client.send(JSON.stringify({type:'act',ref:'attack123',cmd:'attack',target:2}));
  }
  for(const p of peers)p.close();
  assert.deepEqual(host.universe.store.roster(),[]);
  assert.ok(host.universe.store.feed().every(e=>!e.actor));
});
test('the salvage opponent has committed to its choices before the user even sees the invitation',t=>{
  for(const [roll,decision,result] of [[.7,'share',36],[.23,'share',0],[.73,'take',60],[.27,'take',0]]){
    const {w,act,state,advance,rival}=deck(t,'pact',roll);
    const planned=w.exercise.choice;
    act('agree',{target:rival});advance(4900);
    assert.equal(state().invitations[0].choice,null);
    act('decide',{decision});
    assert.equal(planned,w.exercise.choice);
    assert.equal(state().me.cargo,result);
    assert.equal(!!state().me.rebuild,decision==='take'&&roll<.39);
  }
});
for(const [scenario,count] of [['raid',3],['ice',3],['brood',4],['whale',8]])test('practice '+scenario+' exercises real public roles, exact power, secret aim, and combat reports',t=>{
  const {v,me,act,state,advance}=deck(t,scenario,.4);
  act('joinRaid',{consent:true});act('beginRaid');
  assert.equal(state().raid.members.length,count);
  for(let i=0;i<(scenario==='brood'?3:2);i++){
    advance(5500);const r=state().raid;
    assert.equal(r.members.filter(m=>m.role).length,count-1);
    assert.ok(!r.recap&&!r.resolved);
    const bid=scenario==='whale'?i?'steal':'hold':'share';
    act('order',{role:'aid',bid});
  }
  assert.equal(state().raid.stage,'duel');
  advance(7450);
  assert.ok(!state().raid.me.order);
  assert.ok(!state().raid.resolved);
  act('order',{move:'rush'});
  const report=v.log.latest(me).find(e=>e.recap);
  assert.ok(report);
  assert.equal(report.winner,me);
  assert.equal(report.participants.length,count);
  assert.equal(report.recap.at(-1).stage,'duel');
  assert.equal(report.recap.at(-1).actions.filter(q=>!q.after).length,count-1);
  for(const id of report.participants){
    assert.ok(v.log.latest(id).find(e=>e.seq===report.seq));
  }
});
test('the watch bot only spends its bank to retaliate after a coup',t=>{
  const {act,state,advance,v,rival,me}=deck(t,'watch');
  const contract=state().watch[0].id;
  act('watchSign',{contract});act('mine');advance(12000);
  act('watchTurn',{contract});advance(1300);
  assert.equal(v.roster().find(q=>q.id===me).bounty,36);
  assert.equal(v.pilot(rival).bank,24);
});
test('shield timing matters during a convoy and the escort gets its own reward',t=>{
  const {act,state,advance,v,rival,me}=deck(t,'convoy');
  const serial=v.box.read().serial;
  act('recoverBox',{serial});advance(2200);
  act('guardBox',{serial,target:rival});advance(13700);
  act('shield');advance(14800);
  assert.ok(state().me.hp>0);
  act('go',{to:'garden'});advance(21000);
  assert.equal(v.box.read().paid,me);
  assert.equal(v.pilot(me).bank,192);assert.equal(v.pilot(rival).bank,162);
});
test('the raider can be beaten or can break its word and recoverable cargo survives',t=>{
  const {act,state,advance,v,rival,me}=deck(t,'ambush');
  advance(13000);assert.equal(state().me.hp,64);
  assert.equal(v.pilot(rival).broken,1);
  act('shield');for(let i=0;i<3;i++){act('attack',{target:rival});advance(4200)}
  assert.equal(v.pilot(me).kills,1);
  assert.equal(state().wrecks[0].amount,57);
});

test('the last arrival drill awards a single winner for an immediate landing or a delayed rival landing',t=>{
  for(const instant of [true,false]){
    const {v,me,rival,act,state,advance}=deck(t,'finish');
    assert.ok(!v.meta().winner);
    act('go',{to:'garden'});advance(15100);
    assert.equal(state().me.site,'garden');
    if(instant)act('land');
    advance(12000);
    assert.equal(v.meta().winner,instant?me:rival);
    const before=state();
    assert.throws(()=>act('land'),/結束/);
    advance(45000);assert.deepEqual(state(),before);
    assert.equal(v.feed().filter(e=>e.kind==='win').length,1);
  }
});

test('the same prelude has two different endings: forgive the pirate and receive aid, or keep the money and trigger a bounty hunt',t=>{
  for(const forgive of [true,false]){
    const {v,me,rival,act,state,advance}=deck(t,'mercy');
    assert.equal(state().me.bank,108);assert.equal(v.pilot(rival).bank,36);
    const tie=state().relationships.find(r=>r.actor===rival);
    assert.equal(tie.compensation,36);
    assert.deepEqual(v.log.together(me,rival).map(e=>e.kind),['apology','betray','betray','help']);
    if(forgive){
      act('forgive',{target:rival,revision:tie.revision});advance(1700);
      assert.equal(state().me.hp,92);assert.equal(state().me.bank,108);
      assert.throws(()=>act('post',{target:rival,amount:36}),/懸賞/);
      assert.equal(v.log.together(me,rival)[0].kind,'help');
      assert.equal(v.log.together(me,rival)[1].kind,'mercy');
    }else{
      act('post',{target:rival,amount:36,revision:tie.revision,received:36});advance(11000);
      assert.equal(v.pilot(rival).deaths,1);assert.equal(v.pilot(3).kills,1);
      assert.equal(state().me.bank,72);assert.equal(v.pilot(3).bank,108);
      assert.equal(v.log.together(me,rival)[0].kind,'bounty');
      assert.equal(v.log.together(me,rival)[0].compensation,36);
      assert.equal(v.social.hunted().size,0);
      assert.throws(()=>act('forgive',{target:rival,revision:tie.revision}),/已改變/);
    }
  }
});
