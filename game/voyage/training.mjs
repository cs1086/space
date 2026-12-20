import {isBoss,exercises} from './exercises.js';
import {PHASE_MS} from './encounter.js';
import {PULSE,site,GOAL} from './shared.js';
import {Rule} from './store.mjs';

const crew=['電腦-白鯨','電腦-黑曜','電腦-雲雀','電腦-天狼','電腦-雨燕','電腦-破曉','電腦-歸途'];
// Every lesson is private and lasts exactly as long as its socket. The setup
// positions the ships. After setup the opponents pay for all actions through
// the same authoritative command handler used by the human player.
export class Exercise{
  constructor(v,kind){
    this.kind=kind;this.v=v;this.serial=0;this.start=v.now();
    this.s=({ice:1,brood:2,whale:3,finish:GOAL})[kind]||0;
    v.db.prepare('UPDATE universe SET frontier=?,pulse=?,flare=? WHERE id=1').run(this.s,this.start+PULSE,this.s);
    v.box.save({serial:this.start,sector:this.s,place:'vein',expires:this.start+PULSE,carrier:0,guard:0,burst:0,ready:0,paid:kind==='convoy'?0:1,offers:[]});
    if(kind==='finish')v.db.prepare('UPDATE universe SET epoch=? WHERE id=1').run(this.start-358*v.period);
    const count=kind==='whale'?7:kind==='brood'?3:isBoss(kind)||kind==='convoy'||kind==='mercy'?2:1;
    this.id=v.register('見習船長').id;
    this.bots=crew.slice(0,count).map(name=>v.register(name).id);
    this.online=new Set([this.id,...this.bots]);
    this.place=isBoss(kind)?'boss':kind==='pact'||kind==='mercy'?'echo':kind==='watch'?'moon':kind==='finish'?'home':'vein';
    this.next=this.start+500;
    for(const id of this.online){
      const p=v.pilot(id);
      p.best=p.sector=this.s;p.site=this.place;p.bank=72;p.charges=3;
      p.last='演習　·　'+exercises[kind].title;
      if(kind==='pact')p.hp=64;
      if(kind==='mercy')p.hp=id===this.id?60:id===this.bots[0]?64:100;
      if(kind==='ambush')p.cargo=id===this.id?48:96;
      if(kind==='convoy'&&id===this.bots[1])p.site='home';
      v.save(p);
    }
    const ally=this.bots[0];
    if(isBoss(kind)){
      for(const id of this.bots)this.act(id,'joinRaid',{consent:true});
    }else if(kind==='pact'){
      // Commit without reading the human's salvage order, even when it comes
      // in first. This bot sometimes breaks its public promise.
      this.choice=v.roll()<.39?'take':'share';
      this.act(ally,'signal',{kind:'share'});
      this.act(ally,'offer',{target:this.id});
    }else if(kind==='mercy'){
      // Reconstruct a prior rescue, a public pledge and a breached salvage
      // contract through the same ledger, then let the player decide.
      const target=this.id;
      this.act(target,'help',{target:ally});
      this.act(ally,'signal',{kind:'share'});
      this.act(ally,'offer',{target});
      this.act(target,'agree',{target:ally});
      this.act(ally,'decide',{decision:'take'});
      this.act(target,'decide',{decision:'share'});
      const row=v.social.ties(ally).find(r=>r.actor===ally&&r.other===target);
      this.act(ally,'apologize',{target,amount:36,revision:row.revision});
    }else if(kind==='ambush')this.act(ally,'signal',{kind:'peace'});
    else if(kind==='watch'){
      const p=v.pilot(ally);
      p.tasks['0-moon']={mine:1};v.save(p);
      this.act(ally,'claim');const port=v.estates().find(n=>n.key==='0-moon');
      this.act(ally,'watchOffer',{target:this.id,land:port.key,claimed:port.claimed});
    }else if(kind==='convoy'){
      const box=v.box.read();
      this.treason=v.roll()<.29;
      v.emit('box',site(0,this.place),'演習目標 · 方舟黑盒已鎖定在小行星富礦帶',v.now(),{expires:box.expires});
    }
  }
  act(id,cmd,task={}){
    try{
      this.v.command(id,{cmd,ref:'practice'+(++this.serial),...task},this.online);
      this.changed=true;return true;
    }catch(err){
      if(!(err instanceof Rule))throw err;
      return false;
    }
  }
  attack(id,now){
    const p=this.v.pilot(id),target=this.v.pilot(this.id);
    if(p.site!==target.site||p.rebuild||target.rebuild||p.job||target.site!==this.place||p.shoot>now)return;
    const incomingShield=target.shield>now;
    if(p.hp<=64&&p.shieldNext<=now&&p.power>=30&&this.v.roll()<.4)
      return this.act(id,'shield');
    if(!incomingShield||this.v.roll()<.14)this.act(id,'attack',{target:this.id});
  }
  arena(now){
    const v=this.v;
    for(const [i,id] of this.bots.entries()){
      // An opponent only sees its own snapshot. Other pilots' private power
      // bids and duel intentions are absent from this representation.
      const state=v.state(id,this.online),a=state.raid;
      if(!a?.me||a.stage==='gather')continue;
      const elapsed=now-a.until+PHASE_MS,me=a.members.find(x=>x.id===id);
      const other=a.members.filter(q=>q.live&&q.id!==id);
      if(!other.length||elapsed<800+i*130)continue;
      if(a.stage==='duel'&&other.length>=2&&other.some(q=>q.id===this.id)){
        const turn=[a.stage,a.round,a.until].join('/');
        const offer=a.me.plots.find(q=>q.from===this.id&&q.to===id&&q.status==='pending');
        if(offer){
          const r=v.roll();this.act(id,'replyPlot',{from:this.id,answer:r<.18?'expose':r<.32?'pass':'agree',turn});continue;
        }
        if(i===0&&a.round===1&&!a.me.plots.length){
          this.act(id,'conspire',{with:this.id,target:other.find(q=>q.id!==this.id).id,turn});continue;
        }
        const pact=a.me.plots.find(q=>q.status==='signed');
        if(pact&&elapsed>2500&&this.lastPact!==turn){
          this.lastPact=turn;
          const honor=v.roll()<.71;
          this.act(id,'order',{move:honor?'shot':'rush',target:pact.target});continue;
        }
      }
      if(a.me.order)continue;
      if(a.stage==='together'){
        if(me.promised==null)this.act(id,'promise',{cells:2});
        if(elapsed<2500+i*250)continue;
        const swapped=me.blocked==='link'?'fire':me.blocked==='fire'?'link':'';
        const role=swapped||['link','fire','aid'][i%3];
        const bid=this.kind==='raid'&&i===1&&a.round===2&&v.roll()<.48?'hold':'share';
        this.act(id,'order',{role,bid});
      }else if(elapsed>=4200+i*400){
        const target=other[Math.floor(v.roll()*other.length)].id;
        const r=v.roll(),move=r<.17?'rush':r<.37?'guard':a.me.energy&&r<.62?'pierce':'shot';
        this.act(id,'order',{move,target});
      }
    }
  }
  tick(now){
    if(now<this.next||this.v.meta().winner)return false;
    this.next=now+470;this.changed=false;
    const v=this.v,[bot,raider]=this.bots,me=v.pilot(this.id);
    if(this.kind==='finish'){
      if(!this.follow&&me.job?.dest==='garden')this.follow=now+4200;
      if(now>=this.follow&&!this.sent)this.sent=this.act(bot,'go',{to:'garden'});
      const q=v.pilot(bot);
      if(q.site==='garden'){
        this.touchdown??=now+3200;
        if(now>=this.touchdown)this.act(bot,'land');
      }
    }else if(isBoss(this.kind))this.arena(now);
    else if(this.kind==='pact'){
      const pact=v.social.state(v.pilot(bot),now).invitations.find(q=>q.phase==='deal');
      if(pact&&!pact.choice&&now>=pact.until-25700)this.act(bot,'decide',{decision:this.choice});
    }else if(this.kind==='mercy'){
      const tie=v.social.ties(bot).find(r=>r.actor===bot&&r.other===this.id);
      if(!this.answered&&tie?.forgiven)this.answered=this.act(bot,'help',{target:this.id});
      if(v.social.hunted().has(bot)&&!v.pilot(bot).rebuild&&v.pilot(raider).shoot<=now)
        this.act(raider,'attack',{target:bot});
    }else if(this.kind==='ambush'&&now>this.start+12500)this.attack(bot,now);
    else if(this.kind==='watch'){
      if(!this.posted&&me.broken)this.posted=this.act(bot,'post',{target:me.id,amount:36});
    }else if(this.kind==='convoy'){
      const b=v.box.read();
      if(!b.carrier||b.paid||me.rebuild||b.carrier!==me.id)return false;
      const elapsed=now-b.ready+30000;
      if(elapsed>1200&&!b.guard&&!this.offered)this.offered=this.act(bot,'offerGuard',{target:me.id,serial:b.serial});
      if(elapsed>10000&&!this.sent)this.sent=this.act(raider,'go',{to:'vein'});
      if(elapsed>20600){
        if(this.treason&&b.guard===bot)this.attack(bot,now);
        if(now>=(this.shot||0)){this.attack(raider,now);this.shot=now+7200}
      }
    }
    return this.changed;
  }
}
