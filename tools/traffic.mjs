// Local CPU + payload probe. Fake sockets receive every byte the protocol
// would send. No real credentials or on-disk worlds are used.
import {UniverseWire} from '../game/voyage/wire.mjs';
const total=Number(process.argv[2])||500;
const active=Number(process.argv[3])||32;
const cycles=Number(process.argv[4])||50;
if(active>total||active<1||active>96)throw Error('Use 1–96 connected players, up to the total');
const stats=[],sizes=[];
let now=1700000000000,bytes=0;
const u=new UniverseWire({now:()=>now});
const v=u.store;
const clients=[];
const socket={readyState:1,bufferedAmount:0,send(raw){bytes+=Buffer.byteLength(raw)}};
try{
  for(let i=0;i<total;i++){
    const {id}=v.register('船長 '+i);
    if(i<active){
      const peer={socket,id,visible:true,updates:true};
      u.connections.add(peer);clients.push(peer);
    }
  }
  u.checkpoint();u.flush();
  for(let t=0;t<cycles;t++){
    now+=250;
    bytes=0;
    const c=clients[t%active],start=performance.now();
    // One changed pilot per update. All registrations are in the same port.
    const p=v.pilot(c.id);p.bank++;v.save(p);u.dirty=true;u.flush();
    stats.push(performance.now()-start);sizes.push(bytes);
  }
  const avg=a=>+(a.reduce((s,v)=>s+v,0)/a.length).toFixed(2);
  stats.sort((a,b)=>a-b);
  console.log(JSON.stringify({total,active,cycles,avgMs:avg(stats),p95Ms:+stats[Math.floor(.95*stats.length)].toFixed(2),meanTotalBytes:avg(sizes),perClientBytesPerTick:Math.round(avg(sizes)/active)}));
}finally{u.close()}
