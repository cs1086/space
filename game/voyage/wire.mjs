import {Exercise} from './training.mjs';
import {Voyage,Rule} from './store.mjs';
import {diffWorld} from './updates.js';
import {Sorties} from './sorties.mjs';
// Persistent world protocol. Unauthenticated observers see only the public log
// and progress board. An account is authenticated by a random pilot credential.
export class UniverseWire{
  constructor(opts){
    this.store=new Voyage(opts);this.flights=new Sorties(this);
    this.connections=new Set();this.dirty=true;this.playFrom=new Map();
    this.nextCount=this.store.now()+5000;
    if(opts?.training)this.exercise=new Exercise(this.store,opts.training);
    this.store.tick();
    this.last=this.store.latest();
    this.wake=setInterval(()=>this.flush(),250);
  }
  online(){return this.exercise?.online||new Set([...this.connections].map(q=>q.id).filter(Boolean))}
  // Measure the union of visible connections for each pilot. Sessions supply
  // no time values, and two tabs cannot increase the rate of accumulation.
  checkpoint(){
    const v=this.store,now=v.now(),cutoff=v.meta().finish||now;
    const active=new Set([...this.connections].filter(c=>c.id&&c.visible).map(c=>c.id));
    const add=new Map();
    for(const [id,from] of this.playFrom){
      const dt=Math.min(15000,Math.max(0,cutoff-from));
      if(dt>0)add.set(id,dt);
    }
    v.countPlay(add);
    this.playFrom=new Map([...active].map(id=>[id,now]));
    this.nextCount=now+5000;this.dirty=true;
  }
  send(c,payload){
    const s=c.socket;
    if(s.readyState!==1)return;
    if(s.bufferedAmount>1500000){s.close(1013);return}
    s.send(typeof payload==='string'?payload:JSON.stringify(payload));
  }
  view(c,online=this.online(),scope){
    if(!c.id||c.flight)return;
    const {now,...state}=this.store.state(c.id,online,scope);
    const body=JSON.stringify(state);
    // Keep private orders and scanner contents isolated, including the
    // per-connection comparison cache. Explicit sync requests always reply.
    if(scope&&body===c.lastState)return;
    c.lastState=body;
    this.send(c,'{"type":"state","now":'+now+','+body.slice(1));
  }
  publicState(online=this.online()){
    return {type:'world',now:this.store.now(),meta:this.store.meta(),box:this.store.box.public(),activity:this.store.log.activity(),estates:this.store.estates(),players:this.store.roster().map(p=>({...p,online:online.has(p.id),playing:this.playFrom.has(p.id)}))};
  }
  flush(){
    const v=this.store;
    if(v.tick())this.dirty=true;
    if(this.exercise&&this.exercise.tick(v.now()))this.dirty=true;
    if(this.connections.size&&v.now()>=this.nextCount)this.checkpoint();
    if(!this.dirty||!this.connections.size)return;
    this.dirty=false;
    const online=this.online(),world=this.publicState(online);
    const events=this.last?v.feed({since:this.last}):v.feed();
    if(events.length)this.last=events.at(-1).seq;
    if(this.last<v.latest())this.dirty=true;
    const {patch,next}=diffWorld(world,this.baseline);
    const delta=JSON.stringify(patch),scope=new Map();
    const feed=events.length?JSON.stringify({type:'feed',live:true,events}):null;
    let snapshot;
    for(const c of this.connections){
      if(c.flight)continue;
      if(c.updates&&c.synced&&this.baseline)this.send(c,delta);
      else{this.send(c,snapshot??=JSON.stringify(world));c.synced=true}
      if(feed)this.send(c,feed);
      this.view(c,online,scope);
    }
    this.baseline=next;
  }
  connect(socket){
    const c={socket,id:null,visible:true,pulse:true,at:Date.now(),count:0};
    this.connections.add(c);
    socket.on('pong',()=>{c.pulse=true});
    socket.on('error',()=>socket.terminate());
    socket.on('close',()=>{
      this.connections.delete(c);if(this.closed)return;
      if(c.flight)this.flights.detach(c);
      if(c.id){
        this.checkpoint();
        if(!this.online().has(c.id))this.store.log.depart(c.id);
      }
    });
    socket.on('message',(raw,binary)=>{
      if(binary)return;
      if(Date.now()-c.at>=1000){c.at=Date.now();c.count=0}
      if(++c.count>(c.flight?65:24)){if(c.count>105)socket.close(1008);return}
      let msg;
      try{msg=JSON.parse(raw.toString())}catch{return}
      if(!msg||typeof msg.type!=='string')return;
      try{this.message(c,msg)}
      catch(err){
        if(!(err instanceof Rule))console.error('World command failed',err.message);
        const text=err instanceof Rule?err.message:'無法更新存檔，本次指令未完成';
        this.send(c,{type:'error',request:msg.type,text,msg:text});
      }
    });
    if(this.exercise){c.id=this.exercise.id;this.checkpoint()}
    this.send(c,this.publicState());
    this.send(c,{type:'feed',events:this.store.feed()});
    if(this.exercise){
      this.send(c,{type:'identity',id:c.id,...this.store.log.brief(c.id)});
      this.view(c);
    }
  }
  message(c,m){
    const v=this.store;
    if(m.type==='updates'){c.updates=true;return}
    if(m.type==='fly'&&!c.id){this.flights.start(c,m);return}
    if(c.flight&&m.type!=='visible')return this.flights.packet(c,m);
    if(m.type==='time'||m.type==='ping'){this.send(c,{type:'time',now:v.now()});return}
    if(m.type==='history'){
      this.send(c,{type:'feed',events:v.feed({since:m.since,before:m.before}),historical:true,latest:v.latest()});return;
    }
    if(m.type==='page'){
      if(!Number.isSafeInteger(m.id)||typeof m.filter!=='string')throw new Rule('請選擇廣播類別');
      if(!c.id&&(!v.meta().winner||m.filter==='my'))throw new Rule('請先以船長身分進入宇宙');
      this.send(c,{type:'page',id:m.id,...v.log.page(c.id,m.filter,m.before)});return;
    }
    if(!c.id){
      let badge=null;
      if(m.type==='enroll'){
        if(m.permanent!==true)throw new Rule('名稱永久保留，請先確認');
        const r=v.register(m.name);
        badge=r.badge;c.id=r.id;
      }else if(m.type==='resume'){
        const id=v.verify(m.badge);
        if(!id)throw new Rule('這組船長憑證無效，請確認世界網址');
        c.id=id;
      }else throw new Rule('請先以船長身分進入宇宙');
      c.visible=m.visible!==false;this.checkpoint();
      this.send(c,{type:'identity',id:c.id,badge,...v.log.brief(c.id)});
      this.view(c);this.dirty=true;return;
    }
    if(m.type==='visible'){
      if(c.visible!==(m.value===true)){c.visible=m.value===true;this.checkpoint()}
      return;
    }
    if(m.type==='shared'){
      if(!Number.isSafeInteger(m.peer)||m.peer<=0)throw new Rule('請選擇船長');
      this.send(c,{type:'shared',peer:m.peer,events:v.log.together(c.id,m.peer,m.before)});return;
    }
    if(m.type==='journal'){this.send(c,{type:'journal',events:v.log.latest(c.id,m.before)});return}
    if(m.type==='abortFlight'){
      this.flights.abort(c.id);this.view(c);return;
    }
    if(m.type==='act'){
      const text=v.command(c.id,m,this.online());
      if(text)this.send(c,{type:'ok',text,ref:m.ref});
      this.view(c);
      if(m.cmd!=='steer'||this.last<v.latest())this.dirty=true;
    }else if(m.type==='sync')this.view(c);
    else throw new Rule('船長名稱無法變更');
  }
  heartbeat(){
    for(const c of this.connections){
      if(!c.pulse){c.socket.terminate();continue}
      if(c.socket.readyState===1){c.pulse=false;c.socket.ping()}
    }
  }
  close(){
    if(this.closed)return;
    clearInterval(this.wake);this.closed=true;this.checkpoint();
    for(const id of this.online())this.store.log.depart(id);
    this.store.close();
  }
}
