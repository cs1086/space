import {test} from 'node:test';
import assert from 'node:assert/strict';
import {UniverseWire} from '../game/voyage/wire.mjs';
import {mergeWorld} from '../game/voyage/updates.js';
import {HOUR} from '../game/voyage/shared.js';

test('new arrivals, action updates and disconnections reconstruct the public world and keep scanner readings private',t=>{
  let now=1.8e12;
  const w=new UniverseWire({now:()=>now});t.after(()=>w.close());
  const v=w.store,all=[];
  function add(name){
    const {id}=v.register(name);
    const socket={readyState:1,bufferedAmount:0,send(raw){
      const a=JSON.parse(raw);
      if(a.type==='world')c.world=a;
      if(a.type==='state')c.state=a;
      if(a.type==='update'){c.world=mergeWorld(c.world,a);c.last=a}
    }};
    const c={id,socket,updates:true,visible:true};
    w.connections.add(c);all.push(c);w.checkpoint();
    return c;
  }
  function flush(){
    w.dirty=true;w.flush();
    const expected=JSON.parse(JSON.stringify(w.publicState()));
    for(const c of w.connections)assert.deepEqual(c.world,expected);
  }
  const a=add('白晝'),b=add('赤道'),d=add('旅行者');flush();
  const q=v.pilot(d.id);q.cargo=74;v.save(q);
  w.message(a,{type:'act',cmd:'scan',ref:'sectorScan'});flush();
  assert.equal(a.state.nearby.find(p=>p.id===q.id).cargo,74);
  assert.equal(b.state.nearby.find(p=>p.id===q.id).cargo,null);
  assert.deepEqual(a.last.players.map(p=>p.id),[q.id]);
  assert.ok(!a.last.estates&&!a.last.activity&&!a.last.box);
  now+=5120;flush();
  assert.equal(b.last.players.length,0);
  assert.equal(b.last.times.length,3);
  w.connections.delete(b);w.checkpoint();flush();
  const e=add('土星');flush();
  assert.equal(e.last,undefined);
  w.message(d,{type:'act',cmd:'jump',ref:'goingforward'});flush();
  now+=31000;flush();
  assert.equal(a.world.players[0].id,d.id);
  assert.equal(e.world.players[0].best,1);
  assert.equal(a.world.players.find(p=>p.id===b.id).online,false);
  now+=2*HOUR;flush();
  assert.equal(e.state.nearby.find(p=>p.id===a.id).cargo,null);
  assert.ok(e.last.box);
});

test('income settled inside an arena command survives resolution and the end freezes charge and income',t=>{
  let now=1.8e12;
  const w=new UniverseWire({now:()=>now});t.after(()=>w.close());const v=w.store;
  const a=v.register('黯星').id,b=v.register('天光').id;
  v.db.prepare('INSERT INTO holdings VALUES(?,?,?,?,?,?,?)').run('0-home',0,'home',a,4,now,now);
  let index=0;
  function act(id,cmd,extra={}){v.command(id,{cmd,ref:'choice'+(++index),...extra},new Set([a,b]))}
  for(const id of [a,b])act(id,'go',{to:'boss'});
  now+=HOUR-5000;v.tick();
  for(const id of [a,b])act(id,'joinRaid',{consent:true});
  act(a,'beginRaid');
  now+=7000;
  act(a,'order',{role:'link',bid:'share'});
  act(b,'order',{role:'fire',bid:'share'});
  assert.equal(v.pilot(a).bank,4);assert.equal(v.accrual(a,now),0);
  v.db.prepare('UPDATE universe SET winner=?,finish=?').run(b,now);
  const end=v.state(a);now+=HOUR*100;
  assert.deepEqual(v.state(a),end);
});
