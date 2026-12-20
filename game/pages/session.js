import {UniverseWire} from '../voyage/wire.mjs';
import {exerciseId} from '../voyage/exercises.js';
import {DAY} from '../voyage/shared.js';
import {STEP} from '../core/world.js';
import {captureFlight,restoreFlight} from './flight.js';
import {exclusive,openSlot,failure} from './save.js';

async function databaseModule(){
  const url=new URL('play/vendor/sql-wasm.js',document.baseURI);
  await new Promise((resolve,reject)=>{
    const s=document.createElement('script');s.src=url.href;
    s.onload=resolve;s.onerror=()=>reject(failure('遊戲資料庫下載失敗。請檢查網路後再試。'));
    document.head.appendChild(s);
  });
  return globalThis.initSqlJs({locateFile:file=>new URL(file,url).href});
}

// Same commands, events, deadlines and settlement as the LAN build. There is
// no network socket or server credential on a static page.
export async function openWorld(channel,{training='',flight=false}={}){
  training=exerciseId(training);
  const SQL=await databaseModule();
  if(channel.readyState>1)return;
  let slot;
  if(!training){
    await exclusive(channel);
    if(channel.readyState>1)return;
    slot=await openSlot();
    if(channel.readyState>1){slot.close();return}
  }
  let dirty=false,pending=false,ending=false,wire,stepper,hasFlight=!!slot?.flight;
  // A single mutation may update several tables. Serialize only after the
  // transaction completes, before the next user interaction or navigation.
  function changed(sql){
    if(!slot||ending)return;
    dirty=true;
    if(pending||/INTO played\b/i.test(sql))return;
    pending=true;queueMicrotask(save);
  }
  function save(){
    pending=false;
    if(!slot||ending||!wire||wire.store.inTx)return;
    const active=wire.flights.jobs.has(1);
    if(!dirty&&active===hasFlight&&!(flight&&active))return;
    try{
      const bytes=dirty?wire.store.db.export():null;
      dirty=false;hasFlight=active;
      slot.write(bytes,captureFlight(wire)).catch(failed);
    }catch(e){failed(e)}
  }
  function failed(error){
    if(ending)return;
    console.warn('Unable to store the browser game',error);
    dirty=true;
    channel.onsaveerror?.();
  }
  const handlers=new Map();
  const peer={
    readyState:1,bufferedAmount:0,
    on(name,f){handlers.set(name,f)},
    terminate(){channel.close()},
    close(){channel.close()},
    send(data){queueMicrotask(()=>{if(channel.readyState===1)channel.onmessage?.({data})})}
  };
  try{
    wire=new UniverseWire({training,period:training?120000:DAY,path:{SQL,bytes:slot?.bytes,changed}});
  }catch(error){slot?.close();throw error}
  const localPilot=slot&&wire.store.db.prepare('SELECT badge FROM pilots WHERE id=1').get()?.badge;
  const unlock=channel.release;
  let last=performance.now(),debt=0;
  const periodic=slot&&setInterval(save,flight?10000:30000);
  if(slot?.flight){
    const resumed=restoreFlight(wire,slot.flight);
    if(!resumed)save();
    else if(!flight){
      // A flight left on the map stays paused and expires at its original deadline.
      stepper=setInterval(()=>{
        wire.flights.step(false);
        if(!wire.flights.jobs.size){clearInterval(stepper);save()}
      },500);
    }
  }
  const onHide=()=>{if(document.hidden)save()};
  const leave=()=>channel.close();
  channel.release=()=>{
    if(ending)return;
    clearInterval(periodic);clearInterval(stepper);
    removeEventListener('pagehide',leave);
    document.removeEventListener('visibilitychange',onHide);
    peer.readyState=3;handlers.get('close')?.();save();
    ending=true;wire.close();slot?.close();unlock?.();
  };
  addEventListener('pagehide',leave);
  document.addEventListener('visibilitychange',onHide);
  channel.saved=!!localPilot;
  channel.receive=data=>{
    const msg=JSON.parse(data);
    if(msg.type==='resume'||msg.type==='fly')msg.badge=localPilot;
    handlers.get('message')(JSON.stringify(msg),false);
    if(msg.type==='abortFlight'||msg.type==='leave'||msg.type==='fly')save();
  };
  if(flight){
    if(!localPilot)throw failure('請先從個人遠征的地球發射港出發。');
    stepper=setInterval(()=>{
      const t=performance.now();debt+=Math.min(.5,(t-last)/1000);last=t;
      while(debt>=STEP){wire.flights.step();debt-=STEP}
    },10);
  }
  channel.readyState=1;
  wire.connect(peer);
  channel.onopen?.();
}
