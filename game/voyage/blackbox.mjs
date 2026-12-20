import {site,PULSE} from './shared.js';
const isPair=(b,a,o)=>b?.carrier&&((b.carrier===a&&b.guard===o)||(b.carrier===o&&b.guard===a));
const local=(b,p)=>b&&p.sector===b.sector&&p.site===b.place;
const at=b=>site(b.sector,b.place);
const actions=new Set(['recoverBox','releaseBox','offerGuard','guardBox','endGuard']);
const tasks=new Set(['attack','shield','help','scan','restore','post','salvage','cancelOffer','signal']);
const text=(v,id)=>v.pilot(id)?.name||'無名船長';

// Exactly one flight recorder can be carried per world. A durable timer drives
// the pulse, even if both clients disconnect. Payment and delivery share a tx.
export class BlackBox{
  constructor(v,Rule){
    this.v=v;this.db=v.db;this.Rule=Rule;
    this.db.exec('CREATE TABLE IF NOT EXISTS blackbox(id INTEGER PRIMARY KEY CHECK(id=1),body TEXT NOT NULL,due INTEGER)');
    // Older worlds did not schedule unattended boxes after their first burst.
    const box=this.read();if(box?.carrier&&!box.burst)this.save(box);
  }
  must(ok,s){if(!ok)throw new this.Rule(s)}
  read(){
    const r=this.db.prepare('SELECT body FROM blackbox WHERE id=1').get();
    return r?JSON.parse(r.body):null;
  }
  save(b){
    this.db.prepare('INSERT OR REPLACE INTO blackbox(id,body,due) VALUES(1,?,?)').run(JSON.stringify(b),b.burst||(b.carrier?b.expires:null));
  }
  public(){
    const b=this.read();if(!b)return null;
    delete b.offers;return b;
  }
  private(p,now){
    const b=this.read();
    return (b?.offers||[]).filter(o=>o.until>now&&(o.id===p.id||b.carrier===p.id));
  }
  advance(now){
    const b=this.read();
    if(b.burst)return this.damage(now);
    if(b.carrier)this.v.emit('loss',at(b),text(this.v,b.carrier)+' 未能及時送回黑盒，訊號已消失',now,{actor:b.carrier});
    Object.assign(b,{carrier:0,guard:0,offers:[],ready:0});this.save(b);
  }
  start(now,expires){
    const v=this.v,cycle=Math.floor(now/PULSE);
    const ports=v.estates(),front=ports[0].sector;
    // A major drop is always reachable by a ship from a public human port.
    const sector=cycle%3===0?0:cycle%3===1?front:ports[cycle%ports.length].sector;
    const place=cycle%2===0?'vein':'echo';
    const b={serial:now,sector,place,expires,carrier:0,guard:0,burst:0,ready:0,paid:0,offers:[]};
    this.save(b);
    v.emit('box',at(b),'偵測到方舟黑盒 · 全服一份，送抵'+site(sector,'garden').title+' 可得 180 物資',now,{expires});
  }
  emit(b,txt,now,actor=0,target=0,kind='box'){
    this.v.emit(kind,at(b),txt,now,{actor,target,expires:b.expires});
  }
  damage(now){
    const b=this.read();
    if(!b?.carrier||!b.burst||b.burst>now)return;
    const v=this.v,p=v.pilot(b.carrier),atTime=b.burst;
    b.burst=0;this.save(b);
    const shield=p.shield>atTime,dmg=shield?8:b.guard?35:65;
    p.hp-=dmg;p.last=(shield?'護盾化解脈衝':'黑盒脈衝命中')+' · 船殼 −'+dmg;
    this.emit(b,p.name+' 運送黑盒 · '+p.last,atTime,p.id);
    if(p.hp<=0)v.lose(p,atTime,'黑盒離子脈衝');
    v.save(p);
  }
  drop(p,now){
    const b=this.read();if(!b||b.paid)return;
    if(p.id===b.carrier){
      const other=b.guard;
      Object.assign(b,{carrier:0,guard:0,burst:0,ready:0,offers:[]});
      this.emit(b,p.name+' 失去黑盒，任何人都可前往回收',now,p.id,other);
      this.save(b);
    }else if(p.id===b.guard){
      b.guard=0;this.save(b);
      this.emit(b,p.name+' 退出護航，'+text(this.v,b.carrier)+' 失去掩護',now,p.id,b.carrier);
    }
  }
  fire(p,target,now){
    const b=this.read();
    if(!b?.carrier)return false;
    if(isPair(b,p.id,target.id)){
      this.v.social.record(p.id,target.id,'steal',now);
      this.emit(b,p.name+' 撕毀護航約定，調轉炮口攻擊 '+target.name,now,p.id,target.id,'betray');
      b.guard=0;this.save(b);
    }
    return !!b.guard&&target.id===b.carrier;
  }
  delivery(p,now){
    const b=this.read(),v=this.v;
    if(!b||p.id!==b.carrier||p.sector!==b.sector||p.site!=='garden'||b.paid||now>b.expires)return;
    const ally=b.guard?v.pilot(b.guard):null;
    const prize=ally?120:180;
    p.bank+=prize;p.core++;p.last='送回方舟黑盒 · +'+prize+' 物資、1 枚維修核心';
    let note=p.name+' '+p.last;
    if(ally){
      ally.bank+=90;ally.last='完成護航 · 倉庫 +90 物資';v.save(ally);
      note+='，'+ally.name+' 守約護航獲得 90 物資';
      v.social.record(p.id,ally.id,'escort',now);
      v.social.record(ally.id,p.id,'escort',now);
    }
    v.emit('box',site(p.sector,'garden'),note,now,{actor:p.id,target:b.guard});
    Object.assign(b,{paid:p.id,carrier:0,guard:0,burst:0,ready:0,offers:[]});
    this.save(b);
  }
  handle(p,msg,now,online){
    const b=this.read(),v=this.v,k=msg.cmd,id=p.id;
    if(!b||b.paid||now>=b.expires){
      this.must(!actions.has(k),'黑盒已被送回或失效');return false;
    }
    const carrier=b.carrier===id,guard=b.guard===id;
    if(guard||carrier){
      this.must(!p.raid&&!p.paired,'目前無法運送黑盒');
      if(k==='go'){
        this.must(carrier,'護航中，請先解除護航才能離開');
        this.must(msg.to==='garden'&&now>=b.ready,'穩定黑盒後才能前往生態站');
        this.must(now+32000<=b.expires,'黑盒即將失效，請原地放下');
      }else this.must(actions.has(k)||tasks.has(k),'請先完成黑盒運送或解除任務');
    }
    if(!actions.has(k))return false;
    this.must(b.serial===msg.serial&&local(b,p)&&!p.rebuild&&!p.job&&!p.paired,'請前往本期黑盒座標');
    if(k==='recoverBox'){
      this.must(!b.carrier,'已有船長取得黑盒');
      this.must(now+63000<b.expires,'訊號即將消失，回收時間不足');
      this.must(p.power>=8,'黑盒回收需要 8 電');
      p.power-=8;
      Object.assign(b,{carrier:id,offers:[],burst:now+20000,ready:now+30000});
      v.social.cancel(id);
      p.last='已取得黑盒 · 20 秒後注意離子脈衝';
      this.emit(b,p.name+' 取得方舟黑盒，穩定期間可被攔截',now,id);
      this.save(b);
    }else if(k==='releaseBox'||k==='endGuard'){
      this.must(k==='releaseBox'?carrier:guard,'你沒有這項任務');
      this.drop(p,now);
      p.last=carrier?'已放下黑盒':'已結束護航';
    }else if(k==='offerGuard'){
      this.must(id!==b.carrier&&b.carrier&&!b.guard&&p.power>=10,'無法護航，請確認運送者及 10 電力');
      const q=v.pilot(b.carrier);
      this.must(online.has(q.id)&&!q.job&&local(b,q)&&q.id===msg.target,'對方已離開或航向生態站');
      b.offers=b.offers.filter(o=>o.until>now);
      this.must(!b.offers.some(x=>x.id===id),'請等候運送者同意');
      b.offers.push({id,until:Math.min(now+20000,b.expires)});
      this.save(b);p.last='已向 '+q.name+' 提出護航';
    }else{
      const q=v.pilot(msg.target);
      this.must(carrier&&!b.guard&&q&&b.offers.some(o=>o.id===q.id&&o.until>now),'沒有有效的護航邀請');
      this.must(local(b,q)&&online.has(q.id)&&!q.job&&!q.paired&&!q.rebuild&&q.power>=10,'護航者已離開或電力不足');
      b.guard=q.id;b.offers=[];
      v.social.cancel(q.id);
      q.power-=10;
      q.last=p.last=q.name+' 正在為 '+p.name+' 護航';
      this.emit(b,q.last+'，黑盒有了額外掩護',now,q.id,id,'help');
      this.save(b);v.save(q);
    }
    v.save(p);return p.last;
  }
}
