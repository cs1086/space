import {randomInt} from '#voyage-platform';
import {createGame,command,setInput,advance,viewFor} from '../core/game.js';
import {emptyInput} from '../core/world.js';
import {Rule} from './store.mjs';

// These are private, server-simulated moon flights that begin and end inside
// the shared world. Only plain steering/ship orders cross the wire. There is
// no client command to move a pilot to the Moon or grant a reward.
export class Sorties{
  constructor(wire){
    this.wire=wire;this.jobs=new Map();
  }
  start(c,msg){
    const w=this.wire,v=w.store,id=v.verify(msg.badge);
    if(!id)throw new Rule('找不到船長，請先回常駐遠征確認身分');
    let job=this.jobs.get(id);
    if(job?.peer&&job.peer.socket.readyState===1)throw new Rule('另一個分頁已在執行這趟飛行');
    if(!job){
      const p=v.beginFlight(id);
      const game=createGame({mode:'practice',humans:[p.name],count:1,seed:randomInt(1,2147483647)});
      job={id,game,start:v.now(),after:0};this.jobs.set(id,job);
    }
    Object.assign(job,{peer:c,lastInput:v.now(),track:null,until:0});
    c.id=id;c.flight=true;c.visible=msg.visible!==false;
    w.checkpoint();
    w.send(c,{type:'room',me:0,host:0,phase:'playing',round:1,sortie:true});
    this.snapshot(job);
  }
  detach(c,abandon=false){
    const job=this.jobs.get(c.id);
    if(job?.peer!==c)return;
    if(abandon){this.release(c.id);return}
    job.peer=null;job.until=this.wire.store.now()+120000;
    setInput(job.game,0,emptyInput());
  }
  release(id){
    this.jobs.delete(id);this.wire.store.sorties.delete(id);this.wire.dirty=true;
  }
  abort(id){
    const job=this.jobs.get(id);
    if(!job)throw new Rule('這趟地月飛行已結束');
    if(job.peer)throw new Rule('請在飛行中的分頁按暫停，選擇返回常駐遠征');
    this.release(id);
  }
  packet(c,m){
    const w=this.wire,job=this.jobs.get(c.id);
    if(m.type==='ping'){w.send(c,{type:'pong',stamp:m.stamp});return}
    if(m.type==='leave'){this.detach(c,true);return}
    if(!job||job.peer!==c||job.game.ended||m.round!==1)return;
    if(m.type==='input'){
      job.lastInput=w.store.now();setInput(job.game,0,m.value);
    }else if(m.type==='act'&&typeof m.key==='string'){
      command(job.game,0,{type:m.key,parts:m.parts,to:m.to,assist:m.assist});
    }
  }
  snapshot(job){
    const w=this.wire,c=job.peer;
    if(!c||c.socket.bufferedAmount>200000&&!job.game.ended)return;
    const s=viewFor(job.game,0,job.after);
    s.sortie=true;
    if(job.receipt)s.receipt=job.receipt;
    const leg=s.self.attempt+'|'+s.self.courseKey+'|'+s.self.trackId;
    if(!s.course||job.track===leg)delete s.course;
    w.send(c,{type:'frame',round:1,state:s});
    job.track=s.self.phase==='cruise'?leg:null;job.after=s.seq;
  }
  step(broadcast=true){
    if(!this.jobs.size)return;
    const w=this.wire,v=w.store,now=v.now();
    for(const job of this.jobs.values()){
      if(!job.peer){
        if(now>=job.until)this.release(job.id);
        continue;
      }
      if(!job.peer.visible)continue;
      const g=job.game;
      if(now-job.lastInput>870)setInput(g,0,emptyInput());
      advance(g);
      if(g.ended){
        try{
          job.receipt=v.completeFlight(job.id,g);
          this.snapshot(job);
        }catch(err){
          if(!(err instanceof Rule))console.error('Flight settlement failed',err.message);
          w.send(job.peer,{type:'error',msg:err instanceof Rule?err.message:'飛行任務無法入帳，請返回星圖'});
        }
        this.release(job.id);
      }else if(broadcast&&g.tick%2===0)this.snapshot(job);
    }
  }
}
