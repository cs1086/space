import {webEdition,browserChannel} from './edition.js';
import {clamp,mix} from './core/world.js';
export const networkURL=!webEdition&&(location.protocol==='http:'||location.protocol==='https:')?(location.protocol==='https:'?'wss://':'ws://')+location.host+'/room':null;
const key='flight.seat.v1';
export class Connection{
  constructor(notify){
    this.notify=notify;this.intent=null;this.fails=0;this.lag=0;
    this.course=null;this.room=null;this.stopped=true;
    this.ticket=null;this.lastWrite=0;this.sent='';this.round=0;this.inFlight=false;
    this.previous=null;this.current=null;
  }
  restore(){
    if(!networkURL)return false;
    try{
      const saved=JSON.parse(sessionStorage.getItem(key));
      if(saved?.code&&saved?.ticket){this.ticket=saved;return true}
    }catch{}
    return false;
  }
  forget(){
    this.ticket=null;
    if(this.sortie)return;
    try{sessionStorage.removeItem(key)}catch{}
  }
  start(intent){
    this.intent=intent;this.sortie=intent?.type==='fly';this.stopped=false;this.fails=0;
    this.connect();
  }
  connect(){
    if(this.stopped)return;
    if(!networkURL&&!(webEdition&&this.sortie)){this.notify('error','請使用房主的連線網址進入遊戲');return}
    if(this.ws)this.ws.close();
    const ws=this.ws=webEdition?browserChannel({flight:true}):new WebSocket(this.sortie?networkURL.replace(/\/room$/,'/universe'):networkURL);
    clearTimeout(this.waiting);clearInterval(this.beat);
    if(!webEdition)this.waiting=setTimeout(()=>{if(this.ws===ws&&ws.readyState===0)ws.close()},5200);
    ws.onopen=()=>{
      if(this.ws!==ws)return;
      this.beat=setInterval(()=>this.ping(),4000);
      this.ping();
      if(this.sortie)this.send('fly',{badge:this.intent.badge,visible:!document.hidden});
      else if(this.ticket)this.send('resume',this.ticket);
      else if(this.intent)this.send(this.intent.type,this.intent);
    };
    ws.onmessage=ev=>{
      if(this.ws!==ws)return;
      const m=JSON.parse(ev.data),now=performance.now();
      switch(m.type){
        case 'hello':break;
        case 'pong':this.lag=Math.round(now-m.stamp);break;
        case 'ticket':
          this.ticket={code:m.code,ticket:m.ticket};
          try{sessionStorage.setItem(key,JSON.stringify(this.ticket))}catch{}
          break;
        case 'room':{
          this.fails=0;
          const prior=this.room;this.room=m;this.round=m.round;
          if(m.phase==='lobby'){this.previous=null;this.current=null;this.course=null;this.inFlight=false}
          this.notify('room',m,prior);break;
        }
        case 'frame':{
          if(m.round!==this.round)break;
          if(m.state.course)this.course=m.state.course;
          if(m.state.self.phase!=='cruise')this.course=null;
          m.state.course=this.course;
          this.previous=this.current;this.current=m.state;this.arrival=now;
          this.inFlight=true;
          this.notify('frame',m.state);break;
        }
        case 'error':
          if(this.sortie||this.fails||!this.room){this.stop(true)}
          this.notify('error',m.msg);break;
        case 'replaced':this.stop(false);this.notify('error','原席位已由另一分頁接手');break;
      }
    };
    ws.onclose=()=>{
      if(this.stopped||this.ws!==ws)return;
      clearInterval(this.beat);
      if(this.sortie&&this.current?.ended)return;
      if((this.ticket||this.sortie)&&++this.fails<=32){
        this.notify('retry',this.fails);
        this.retry=setTimeout(()=>this.connect(),Math.min(4000,this.fails*810));
      }else{
        this.stop(false);this.notify('error',this.sortie?'伺服器無法連線，請回常駐遠征確認連線':'伺服器無法連線，請確認房主仍在執行遊戲');
      }
    };
    ws.onerror=e=>{if(webEdition&&this.ws===ws)this.notify('error',e.message)};
    ws.onsaveerror=()=>this.notify('error','瀏覽器無法寫入存檔，請檢查裝置的可用空間。');
  }
  sample(){
    const s=this.current,a=this.previous;
    if(!s||!a||s.ended||s.self.phase!==a.self.phase||s.self.attempt!==a.self.attempt)return s;
    const q=clamp((performance.now()-this.arrival)*.001/Math.max(.03,s.clock-a.clock),0,1);
    if(q===1)return s;
    const blend=(prev,curr)=>{
      if(!prev||curr.phase!==prev.phase||curr.attempt!==prev.attempt)return curr;
      const out={...curr};
      for(const f of ['x','y','z','vx','vy','vz','h','distance','speed'])out[f]=mix(prev[f],curr[f],q);
      return out;
    };
    return {...s,self:blend(a.self,s.self),map:s.map.map((p,i)=>blend(a.map[i],p))};
  }
  send(type,payload={}){
    if(this.ws?.readyState===1)this.ws.send(JSON.stringify({...payload,type,round:this.round}));
  }
  ping(){this.send('ping',{stamp:performance.now()})}
  command({type,parts,to,assist}){this.send('act',{key:type,parts,to,assist})}
  steer(input){
    if(!this.inFlight)return;
    const now=performance.now(),next=JSON.stringify(input);
    if(now-this.lastWrite<(next===this.sent?310:31))return;
    this.send('input',{value:input});this.sent=next;this.lastWrite=now;
  }
  stop(forget=false){
    this.stopped=true;clearTimeout(this.retry);clearInterval(this.beat);clearTimeout(this.waiting);
    if(this.ws){
      if(forget)this.send('leave');
      this.ws.close();this.ws=null;
    }
    this.room=null;this.inFlight=false;this.previous=this.current=this.course=null;
    if(forget)this.forget();
  }
}
