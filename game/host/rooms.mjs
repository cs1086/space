import {randomInt,randomUUID} from 'node:crypto';
import {createGame,command,setInput,advance,viewFor,cleanName,announce} from '../core/game.js';
import {clamp,emptyInput,STEP} from '../core/world.js';

const letters='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode=()=>Array.from({length:5},()=>letters[randomInt(letters.length)]).join('');
const preferredMode=v=>v==='expedition'?'expedition':'sprint';
const targetCount=n=>Number.isInteger(n)?clamp(n,1,8):8;
const MAX_AWAY=180000;
const idOf=(room,c)=>room.seats.indexOf(c);
function validState(room){
  return !room.game?'lobby':room.game.ended?'finish':'playing';
}
const statusOf=(r,me)=>({
  type:'room',code:r.code,me:idOf(r,me),host:idOf(r,r.host),phase:validState(r),mode:r.mode,count:r.count,round:r.round,
  players:r.seats.map((s,id)=>({id,name:s.name,ready:s.ready,online:!!s.peer}))
});
export class Rooms{
  constructor(){
    this.active=new Map();this.peers=new Set();
  }
  connect(socket){
    const peer={socket,seat:null,live:true,action:0,window:Date.now(),limit:0};
    this.peers.add(peer);
    socket.on('pong',()=>peer.live=true);
    socket.on('message',(frame,binary)=>{
      if(binary)return;
      const now=Date.now();
      if(now-peer.window>1000){peer.limit=0;peer.action=0;peer.window=now}
      if(++peer.limit>96){if(peer.limit>166)socket.close(1008);return}
      let msg;
      try{msg=JSON.parse(frame.toString())}catch{return}
      if(typeof msg?.type!=='string'||msg.type.length>25)return;
      if(msg.type!=='input'&&++peer.action>31)return;
      this.request(peer,msg,now);
    });
    socket.on('error',()=>socket.terminate());
    socket.on('close',()=>{
      this.peers.delete(peer);
      this.exit(peer,false,Date.now());
    });
    this.send(peer,{type:'hello',version:1});
  }
  send(peer,msg){
    const s=peer?.socket;
    if(s?.readyState===1&&s.bufferedAmount<512000){
      s.send(JSON.stringify(msg));
      return true;
    }
    return false;
  }
  error(peer,msg){this.send(peer,{type:'error',msg})}
  inform(r){
    for(const s of r.seats)if(s.peer)this.send(s.peer,statusOf(r,s));
  }
  seat(peer,room,name){
    const s={name:cleanName(name,'船長 '+(room.seats.length+1)),ticket:randomUUID(),room,
      peer,ready:false,changed:0,lastEvent:0,track:null,lastInput:0};
    peer.seat=s;room.seats.push(s);
    if(!room.host?.peer)room.host=s;
    this.send(peer,{type:'ticket',code:room.code,ticket:s.ticket});
    this.inform(room);
  }
  resume(peer,r,msg){
    const seat=r.seats.find(s=>s.ticket===msg.ticket);
    if(!seat||seat.revoked)return this.error(peer,'這個席位已釋出，請重新加入');
    if(seat.peer){
      const old=seat.peer;
      old.seat=null;
      this.send(old,{type:'replaced'});
      old.socket.close(1000);
    }
    seat.peer=peer;peer.seat=seat;seat.changed=0;seat.track=null;
    if(!r.host?.peer)r.host=seat;
    if(r.game){
      const pilot=r.game.pilots[idOf(r,seat)];
      pilot.sub=false;
      if(!r.game.ended)announce(r.game,pilot,pilot.name+' 重新接上通訊','good',true);
    }
    this.inform(r);
    if(r.game)this.snapshot(r,seat);
  }
  request(peer,msg,now){
    const s=peer.seat,r=s?.room;
    if(msg.type==='ping'){this.send(peer,{type:'pong',stamp:typeof msg.stamp==='number'?msg.stamp:0});return}
    if(msg.type==='leave'){
      this.exit(peer,true,now);this.send(peer,{type:'left'});return;
    }
    if(!r){
      if(msg.type==='create'){
        if(this.active.size>=64)return this.error(peer,'目前房間已滿，請稍後重試');
        let code=newCode();while(this.active.has(code))code=newCode();
        const room={code,seats:[],host:null,mode:preferredMode(msg.mode),count:targetCount(msg.count),game:null,round:0,lastSeen:now};
        this.active.set(code,room);
        this.seat(peer,room,msg.name);return;
      }
      if(msg.type==='join'||msg.type==='resume'){
        const code=typeof msg.code==='string'?msg.code.slice(0,5).toUpperCase():'';
        const room=this.active.get(code);
        if(!room)return this.error(peer,'沒有這個房間，請確認代碼和連線網址');
        if(msg.type==='resume')return this.resume(peer,room,msg);
        if(room.game)return this.error(peer,'這場競速已經開始');
        if(room.seats.length>=8)return this.error(peer,'房間已滿 8 人');
        this.seat(peer,room,msg.name);return;
      }
      return;
    }
    if(msg.type==='rematch'&&s===r.host&&r.game?.ended){
      r.game=null;r.seats=r.seats.filter(a=>a.peer);
      r.seats.forEach(a=>{a.ready=false;a.track=null;a.lastEvent=0});
      this.inform(r);return;
    }
    if(!r.game){
      if(msg.type==='ready'){
        s.ready=msg.ready===true;this.inform(r);return;
      }
      if(s!==r.host)return;
      if(msg.type==='config'){
        r.mode=preferredMode(msg.mode);r.count=targetCount(msg.count);
        for(const seat of r.seats)seat.ready=false;
        this.inform(r);return;
      }
      if(msg.type==='start'){
        if(!r.seats.every(s=>s.peer&&s.ready))return this.error(peer,'所有船長都準備好後才能出發');
        r.round++;
        r.game=createGame({mode:r.mode,count:Math.max(r.seats.length,r.count),humans:r.seats.map(s=>s.name),seed:randomInt(1,2147483647)});
        r.seats.forEach(a=>{a.track=null;a.lastEvent=0;a.lastInput=now});
        this.inform(r);
        for(const seat of r.seats)this.snapshot(r,seat);
        return;
      }
      return;
    }
    if(r.game.ended||msg.round!==r.round)return;
    const id=idOf(r,s);
    if(msg.type==='input'){
      s.lastInput=now;setInput(r.game,id,msg.value);
    }else if(msg.type==='act'&&typeof msg.key==='string'){
      command(r.game,id,{type:msg.key,parts:msg.parts,to:msg.to,assist:msg.assist});
    }
  }
  exit(peer,release,now){
    const s=peer.seat;
    if(!s||s.peer!==peer)return;
    const r=s.room,id=idOf(r,s);
    s.peer=null;peer.seat=null;s.changed=now;s.ready=false;
    if(release){s.revoked=true;s.ticket=null}
    if(r.game){
      setInput(r.game,id,emptyInput());
      const pilot=r.game.pilots[id];
      if(!r.game.ended){
        pilot.sub=true;
        announce(r.game,pilot,s.name+' 暫離 · 電腦接手','info',true);
      }
    }else if(release)r.seats.splice(id,1);
    if(r.host===s)r.host=r.seats.find(s=>s.peer)||null;
    if(r.seats.every(s=>s.revoked))this.active.delete(r.code);
    this.inform(r);
  }
  snapshot(room,seat){
    const peer=seat.peer;if(!peer)return;
    const s=viewFor(room.game,idOf(room,seat),seat.lastEvent);
    const leg=s.self.attempt+'|'+s.self.courseKey+'|'+s.self.trackId;
    if(!s.course||seat.track===leg)delete s.course;
    // Send the static flight plan once per leg; controls and inventory stay authoritative.
    if(this.send(peer,{type:'frame',round:room.round,state:s})){
      seat.track=s.self.phase==='cruise'?leg:null;
      seat.lastEvent=s.seq;
    }
  }
  step(now=Date.now(),broadcast=true){
    for(const r of this.active.values()){
      if(!r.seats.some(s=>s.peer)){
        if(now-r.lastSeen>MAX_AWAY)this.active.delete(r.code);
        continue;
      }
      r.lastSeen=now;
      if(!r.game){
        if(r.seats.some(s=>!s.peer&&now-s.changed>22000)){
          r.seats=r.seats.filter(s=>s.peer||now-s.changed<=22000);this.inform(r);
        }
        continue;
      }
      const g=r.game;
      if(g.ended)continue;
      for(let i=0;i<r.seats.length;i++){
        const seat=r.seats[i];
        if(seat.peer&&now-seat.lastInput>870)setInput(g,i,emptyInput());
        if(!seat.peer&&now-seat.changed>MAX_AWAY)seat.revoked=true;
      }
      advance(g);
      if(g.ended)this.inform(r);
      if(g.ended||(broadcast&&g.tick%2===0)){
        for(const seat of r.seats)this.snapshot(r,seat);
      }
    }
  }
  heartbeat(){
    for(const p of this.peers){
      if(!p.live){p.socket.terminate();continue}
      p.live=false;p.socket.ping();
    }
  }
}
