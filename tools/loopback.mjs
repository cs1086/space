// Connect real local WebSockets to a fresh in-memory world. This checks
// fan-out, log delivery and wire latency independently of a WebGL renderer.
import {once} from 'node:events';
import {WebSocket} from 'ws';
import {buildServer} from '../game/host/http.mjs';
import {mergeWorld} from '../game/voyage/updates.js';
import assert from 'node:assert/strict';
const total=Number(process.argv[2])||500,active=Number(process.argv[3])||32;
if(active>total||active<1||active>96)throw Error('Use 1–96 connections, up to the number registered');
const host=buildServer({world:{path:':memory:'}});
const v=host.universe.store;
const peers=[],owners=[],timing=[],started=new Map();
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const until=async check=>{
  for(let i=0;i<600;i++){if(check())return;await wait(25)}
  throw Error('World did not converge: '+String(check));
};
let bytes=0;
try{
  for(let i=0;i<total;i++){
    const user=v.register('遠征 '+i);
    if(i<active)owners.push(user);
  }
  host.http.listen(0,'127.0.0.1');await once(host.http,'listening');
  const url='ws://127.0.0.1:'+host.http.address().port+'/universe';
  for(const {badge,id} of owners){
    const ws=new WebSocket(url);
    const peer={ws,id,send:body=>ws.send(JSON.stringify(body))};peers.push(peer);
    ws.on('open',()=>{peer.send({type:'updates'});peer.send({type:'resume',badge})});
    ws.on('message',raw=>{
      bytes+=raw.length;
      const m=JSON.parse(raw);
      if(m.type==='world')peer.world=m;
      if(m.type==='update')peer.world=mergeWorld(peer.world,m);
      if(m.type==='state')peer.p=m.me;
      if(m.type==='feed'&&m.live&&m.events.some(e=>e.kind==='radio'))peer.heard=true;
      if(m.type==='ok'&&started.has(m.ref))timing.push(performance.now()-started.get(m.ref));
      if(m.type==='error')throw Error(m.text);
    });
  }
  await until(()=>peers.every(c=>c.p&&c.world?.players.filter(p=>p.online).length===active));
  assert.equal(peers[0].world.players.length,total);
  const start=performance.now();bytes=0;
  for(let i=0;i<4;i++){
    for(const c of peers){
      const ref='flight-'+i+'-'+c.id;
      started.set(ref,performance.now());
      c.send({type:'act',ref,cmd:i===0?'signal':i===3?'go':'scan',kind:'rally',to:'moon'});
      if(c.id%8===0)await wait(32);
    }
    await wait(280);
  }
  await until(()=>peers.every(c=>c.heard&&c.p.job?.dest==='moon'&&c.world.players.filter(p=>p.dest==='moon').length===active));
  const elapsed=performance.now()-start;
  assert.equal(timing.length,active*4);
  timing.sort((a,b)=>a-b);
  const ms=f=>+timing[Math.floor(timing.length*f)].toFixed(1);
  console.log(JSON.stringify({total,active,accepted:timing.length,p50ms:ms(.5),p95ms:ms(.95),maxms:+timing.at(-1).toFixed(1),
    convergenceMs:Math.round(elapsed),meanClientKiB:+(bytes/1024/active).toFixed(1),receivedByAll:true}));
}finally{
  for(const peer of peers)peer.ws.terminate();
  await host.close();
}
