import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {WebSocket} from 'ws';
import {buildServer} from '../game/host/http.mjs';
import {STEP} from '../game/core/world.js';
async function session(t,manual=true){
  const host=buildServer({manual});
  host.http.listen(0,'127.0.0.1');
  await once(host.http,'listening');
  t.after(()=>host.close());
  const base='127.0.0.1:'+host.http.address().port;
  async function open(){
    const ws=new WebSocket('ws://'+base+'/room',{origin:'http://'+base});
    const queue=[],pending=[];
    function take(type,filter=()=>true){
      const f=data=>data.type===type&&filter(data);
      const idx=queue.findIndex(f);
      if(idx>=0)return Promise.resolve(queue.splice(idx,1)[0]);
      return new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>reject(Error('Timeout '+type)),3200);
        pending.push({f,resolve:data=>{clearTimeout(timer);resolve(data)}});
      });
    }
    ws.on('message',frame=>{
      const msg=JSON.parse(frame);
      const i=pending.findIndex(p=>p.f(msg));
      if(i>=0)pending.splice(i,1)[0].resolve(msg);
      else if(queue.length<200)queue.push(msg);
    });
    await take('hello');
    const send=(type,data={})=>ws.send(JSON.stringify({type,...data}));
    const ping=async()=>{const stamp=Date.now();send('ping',{stamp});await take('pong',m=>m.stamp===stamp)};
    return {send,take,ws,ping};
  }
  return {...host,open,base};
}
test('HTTP only serves the game and redistributable assets',async t=>{
  const {base}=await session(t);
  const get=(path,method='HEAD')=>fetch('http://'+base+path,{method});
  for(const path of ['/','/guide.html','/screens/rift.jpg','/play/game.css','/play/flight.js','/play/assets/moon.js','/play/vendor/noto/GameTitle.woff2']){
    assert.equal((await get(path)).status,200,path);
  }
  for(const path of ['/package.json','/screens/private.sqlite','/screens/photo.jpg.js','/design/index.html','/game/host/rooms.mjs','/play/host.cjs','/play/../package.json','/room']){
    assert.equal((await get(path)).status,404,path);
  }
  for(const path of ['/','/guide.html','/play/credits.html','/voyage/','/voyage/study.html']){
    const html=await (await get(path,'GET')).text();
    assert.match(html,/<title>[^<]*貓哥星滅[^<]*<\/title>/,path);
  }
});
test('8 distinct clients, 9th seat rejected, input authority, leave, resume, finish and rematch',async t=>{
  const {rooms,open}=await session(t);
  const pilots=await Promise.all(Array.from({length:9},()=>open()));
  const host=pilots[0];
  host.send('create',{count:6,mode:'sprint',name:'<路徑>'});
  const ticket=await host.take('ticket'),code=ticket.code,tickets=[ticket];
  for(const pilot of pilots.slice(1,8)){
    pilot.send('join',{code,name:'遠征 '+tickets.length});
    tickets.push(await pilot.take('ticket'));
  }
  assert.equal(new Set(tickets.map(s=>s.ticket)).size,8);
  const room=rooms.active.get(code);
  assert.equal(room.seats[0].name,'路徑');
  pilots[8].send('join',{code});
  assert.match((await pilots[8].take('error')).msg,/已滿/);
  host.send('start');assert.match((await host.take('error')).msg,/準備/);
  for(const p of pilots.slice(0,8))p.send('ready',{ready:true});
  await host.take('room',r=>r.players.length===8&&r.players.every(p=>p.ready));
  pilots[3].send('start');await pilots[3].ping();
  assert.equal(room.game,null);
  host.send('start');
  for(const [i,peer] of pilots.slice(0,8).entries()){
    const {state:s}=await peer.take('frame');
    assert.equal(s.self.id,i);assert.equal(s.map.length,8);assert(s.map.every(r=>!r.bot));
    assert.equal(s.secrets,undefined);assert.equal(s.seed,undefined);
    assert(s.map.every(p=>p.known===undefined&&p.history===undefined));
  }
  const me=pilots[2];
  me.send('input',{id:0,round:1,value:{z:1000,x:'6',boost:true,phase:'winner'}});await me.ping();
  for(let i=0;i<11;i++)rooms.step(Date.now(),false);
  assert.equal(room.game.inputs[2].x,0);assert.equal(room.game.inputs[2].z,1);
  assert.equal(room.game.pilots[0].z,52);assert(room.game.pilots[2].z<54);
  me.send('act',{key:'launch',round:1,parts:['tank','miner']});await me.ping();
  assert.equal(room.game.pilots[2].phase,'ground');
  const lost=host.take('room',r=>r.players.length===8&&!r.players[2].online);
  me.ws.close();await lost;assert(room.game.pilots[2].sub);
  const restore=pilots[8];restore.send('resume',{code,ticket:'not a ticket'});
  assert.match((await restore.take('error')).msg,/席位/);
  restore.send('resume',{code,ticket:tickets[2].ticket});
  const restored=await restore.take('frame');
  assert.equal(restored.state.self.id,2);assert(!room.game.pilots[2].sub);
  const g=room.game;
  // Place spectators in a deterministic landing run-in. Both cross on this tick.
  for(const id of [6,3]){
    const p=g.pilots[id];
    Object.assign(p,{phase:'land',node:g.secrets.order[0],h:id===3?.065:.02,startH:238,x:0,z:0,vy:-2.4});
  }
  rooms.step();
  for(const p of [...pilots.slice(0,2),...pilots.slice(3,8),restore]){
    const {state:s}=await p.take('frame',frame=>frame.state.ended);
    assert.deepEqual(s.winners,[6]);assert.equal(s.final.length,8);
  }
  host.send('rematch');
  const back=await host.take('room',m=>m.phase==='lobby'&&m.round===1);
  assert.equal(back.players.length,8);assert.equal(room.game,null);
  host.send('leave');await host.take('left');
  const owner=await pilots[1].take('room',m=>m.phase==='lobby'&&m.round===1&&m.players.length===7);
  assert.equal(owner.me,owner.host);
});
test('real-time clock advances and empty seats are computer pilots',async t=>{
  const {rooms,open}=await session(t,false);
  const a=await open();a.send('create',{name:'玩家',mode:'expedition',count:8});
  const {code}=await a.take('ticket');
  a.send('ready',{ready:true});a.send('start');
  const {state}=await a.take('frame',m=>m.state.tick>=6);
  assert.equal(state.mode,'expedition');assert.equal(state.map.filter(p=>p.bot).length,7);
  assert(state.clock>=.19);
  a.send('leave');await a.take('left');
  assert.equal(rooms.active.has(code),false);
});
test('separate rooms do not share commands or course updates',async t=>{
  const {rooms,open}=await session(t);
  const a=await open(),b=await open();
  for(const p of [a,b]){p.send('create',{count:1});p.send('ready',{ready:true});p.send('start')}
  const {code}=await a.take('ticket');
  await a.take('frame');await b.take('frame');
  a.send('act',{key:'guide',round:1});await a.ping();
  for(let i=0;i<6/STEP;i++)rooms.step(Date.now(),false);
  a.send('act',{key:'interact',round:1});a.send('act',{key:'launch',parts:['scan','cell'],round:1});await a.ping();
  const g=rooms.active.get(code).game;
  for(let i=0;i<45/STEP&&g.pilots[0].phase!=='cruise';i++)rooms.step(Date.now(),false);
  assert.equal(g.pilots[0].phase,'cruise');
  for(let i=0;i<6;i++)rooms.step();
  const f1=await a.take('frame'),f2=await a.take('frame'),s=await b.take('frame');
  assert(f1.state.course.length>1);assert.equal(f2.state.course,undefined);assert.equal(s.state.self.phase,'ground');
})
