import {createHash,randomBytes,randomInt} from 'node:crypto';
import {createRequire} from 'node:module';
import {dirname} from 'node:path';
import {mkdirSync} from 'node:fs';
import {radio,calibration,namePair,drive,horizon,mission,landId,price,HOUR,site,closestPort,jumpTarget,recharge,systemName,quote,GOAL,DAY,MAX_CARGO,WRECK_LIFE,PULSE} from './shared.js';
import {passage,steer,transit,yieldText} from './passage.js';
import {Logbook} from './journal.mjs';
import {rigs,gun,harm,scanPower,eta,supplyPlan,extraction,workSite} from './ships.js';
import {BlackBox} from './blackbox.mjs';
import {PortWatch} from './watch.mjs';
import {Social} from './social.mjs';
import {contact} from './plot.js';
import {escortName,crewSize,seats,choices,assistedPrize,fullPrize} from './auxiliary.js';
import {fillCrew,stationCrew,reactToPlot} from './auxiliary.mjs';
import {arena,admit,alive,beginCoop,promisePower,choose,snapshot,resolve} from './encounter.js';

const digest=badge=>createHash('sha256').update(badge).digest('hex');
const nodeRequire=createRequire(typeof __filename!=='undefined'?__filename:process.cwd()+'/voyage.cjs');
export class Rule extends Error{}
function ensure(ok,text){if(!ok)throw new Rule(text)}
const pick=raw=>raw&&JSON.parse(raw.body);
const unix=()=>Date.now();
const countTask=(p,siteKey,task,amount=1)=>{
  p.tasks??={};const entry=p.tasks[siteKey]??={};
  entry[task]=Number(entry[task]||0)+amount;
};
const full=(p,c)=>{p.cargo=Math.min(MAX_CARGO,p.cargo+c)};
const idPos=p=>site(p.sector,p.site);
const initial=(id,name,now,period)=>({
  id,name,sector:0,site:'home',anchor:'home',created:now,fuel:100,power:100,food:20,hp:100,
  cargo:0,bank:0,charges:1,next:now+period,job:null,kills:0,deaths:0,scans:0,
  shield:0,shoot:0,scanUntil:0,revive:0,riftAt:0,hot:0,shieldNext:0,raid:false,
  tasks:{},rebuild:false,best:0,victim:0,core:0,last:'整備完成',seen:now
});
export class Voyage {
  constructor({path=':memory:',period=DAY,now=unix,roll=()=>randomInt(1000000)/1e6}={}){
    const {DatabaseSync}=nodeRequire('node:sqlite');
    if(path!==':memory:')mkdirSync(dirname(path),{recursive:true});
    this.now=now;this.roll=roll;
    const db=this.db=new DatabaseSync(path);
    db.exec(`PRAGMA busy_timeout=4000;
      PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL;
      CREATE TABLE IF NOT EXISTS universe (id INTEGER PRIMARY KEY CHECK (id=1), period INTEGER NOT NULL,
        epoch INTEGER NOT NULL, frontier INTEGER NOT NULL DEFAULT 0, winner INTEGER, finish INTEGER,
        pulse INTEGER NOT NULL DEFAULT 0, flare INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS pilots (id INTEGER PRIMARY KEY, name TEXT NOT NULL,
        canonical TEXT NOT NULL UNIQUE, badge TEXT NOT NULL UNIQUE, body TEXT, due INTEGER, sector INTEGER, place TEXT);
      CREATE TRIGGER IF NOT EXISTS immutable BEFORE UPDATE OF name,canonical,id ON pilots
        BEGIN SELECT RAISE(ABORT, 'immutable identity'); END;
      CREATE TRIGGER IF NOT EXISTS keep_name BEFORE DELETE ON pilots
        BEGIN SELECT RAISE(ABORT, 'permanent name'); END;
      CREATE INDEX IF NOT EXISTS jobs ON pilots(due);
      CREATE INDEX IF NOT EXISTS ships ON pilots(sector,place);
      CREATE TABLE IF NOT EXISTS events(seq INTEGER PRIMARY KEY AUTOINCREMENT, body TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS debris(id INTEGER PRIMARY KEY AUTOINCREMENT, sector INTEGER NOT NULL, place TEXT NOT NULL,
        amount INTEGER NOT NULL, expires INTEGER NOT NULL, source INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS played (pilot INTEGER PRIMARY KEY, millis INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS holdings (key TEXT PRIMARY KEY,sector INTEGER NOT NULL,place TEXT NOT NULL,owner INTEGER NOT NULL,
        rate INTEGER NOT NULL,claimed INTEGER NOT NULL,paid INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS estates ON holdings(owner);
      CREATE TABLE IF NOT EXISTS raids(sector INTEGER PRIMARY KEY, due INTEGER, body TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS raidClock ON raids(due);
      CREATE TABLE IF NOT EXISTS commands(pilot INTEGER NOT NULL, ref TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY(pilot,ref));`);
    db.prepare('INSERT OR IGNORE INTO universe(id,period,epoch) VALUES(1,?,?)').run(period,now());
    this.log=new Logbook(this);this.social=new Social(db,Rule);this.watch=new PortWatch(this,Rule);this.box=new BlackBox(this,Rule);
    // Pull one deadline at a time. Advancing a gate schedules another gate,
    // and a battle step can pay, damage or relocate multiple other pilots.
    // Never dispatch stale copies of player bodies from a previous batch.
    this.deadline=db.prepare(`SELECT due,0 AS kind,id FROM blackbox WHERE due<=?
      UNION ALL SELECT expires,1,id FROM watch WHERE expires<=?
      UNION ALL SELECT until,2,rowid FROM expeditions WHERE phase='deal' AND until<=?
      UNION ALL SELECT due,3,id FROM pilots WHERE due<=?
      UNION ALL SELECT due,4,sector FROM raids WHERE due<=?
      ORDER BY 1,2,3 LIMIT 1`);
    this.period=this.meta().period;
    this.inTx=false;
    // Sorties run on this process. The durable position only changes at landing.
    this.sorties=new Set();
  }
  meta(){return this.db.prepare('SELECT * FROM universe WHERE id=1').get()}
  tx(cb){
    this.db.exec('BEGIN IMMEDIATE');this.inTx=true;
    try{const result=cb();this.db.exec('COMMIT');return result}
    catch(e){this.db.exec('ROLLBACK');throw e}
    finally{this.inTx=false}
  }
  close(){this.db.close()}
  emit(kind,node,text,now,extra={}){
    const e={at:now,kind,text,sector:node.sector,site:node.id,x:node.x,y:node.y,z:node.z,...extra};
    const seq=this.db.prepare('INSERT INTO events(body) VALUES(?)').run(JSON.stringify(e)).lastInsertRowid;
    this.log.add(seq,e);return seq;
  }
  latest(){return this.db.prepare('SELECT coalesce(max(seq),0) AS seq FROM events').get().seq}
  feed({since=0,before=0,limit=80}={}){
    const up=Number.isSafeInteger(since)&&since>0&&!before;
    const n=Math.min(100,Math.max(1,Math.floor(limit)||80));
    const records=up?this.db.prepare('SELECT * FROM events WHERE seq>? ORDER BY seq ASC LIMIT ?').all(since,n):
      this.db.prepare('SELECT * FROM events WHERE seq<? ORDER BY seq DESC LIMIT ?').all(Number.isSafeInteger(before)&&before>0?before:Number.MAX_SAFE_INTEGER,n).reverse();
    return records.map(r=>({seq:r.seq,...pick(r)}));
  }
  register(raw){
    const pair=namePair(raw),now=this.now();
    ensure(pair,'請用 1 到 12 個中英文字或數字起名，可含空格、底線和短橫線');
    const {name,key}=pair;
    return this.tx(()=>{
      ensure(!this.meta().winner,'本次遠征已結束，星圖仍可查閱');
      ensure(!this.db.prepare('SELECT 1 FROM pilots WHERE canonical=?').get(key),'名稱已被其他船長使用，請換一個');
      const badge=randomBytes(32).toString('base64url');
      const id=this.db.prepare('INSERT INTO pilots(name,canonical,badge) VALUES(?,?,?)').run(name,key,digest(badge)).lastInsertRowid;
      const p=initial(id,name,now,this.period);
      this.save(p);
      this.emit('join',idPos(p),name+' 登上地球撤離船',now,{actor:id});
      return {id,badge};
    });
  }
  verify(badge){
    if(typeof badge!=='string'||badge.length!==43)return null;
    return this.db.prepare('SELECT id FROM pilots WHERE badge=?').get(digest(badge))?.id??null;
  }
  pilot(id){
    if(!Number.isSafeInteger(id))return null;
    return pick(this.db.prepare('SELECT body FROM pilots WHERE id=?').get(id));
  }
  save(p){
    this.db.prepare('UPDATE pilots SET body=?,due=?,sector=?,place=? WHERE id=?')
      .run(JSON.stringify(p),p.job?.route?.next||p.job?.end||null,p.sector,p.site,p.id);
  }
  estates(){
    const list=this.db.prepare('SELECT key,sector,place,owner,rate,claimed,until AS defended,byPilot FROM holdings LEFT JOIN reinforcement ON holdings.key=reinforcement.land ORDER BY sector DESC,place ASC').all();
    if(!list.some(t=>t.key==='0-home'))list.push({key:'0-home',owner:0,sector:0,place:'home',rate:0,claimed:0});
    return list;
  }
  accrual(id,now,pay=false){
    const due=this.db.prepare('SELECT key,rate,paid FROM holdings WHERE owner=? AND paid<=?').all(id,now-HOUR);
    let sum=0;
    for(const land of due){
      const hours=Math.floor((now-land.paid)/HOUR);
      sum+=hours*land.rate;
      if(pay)this.db.prepare('UPDATE holdings SET paid=paid+? WHERE key=?').run(hours*HOUR,land.key);
    }
    return sum;
  }
  public(p){
    return {id:p.id,name:p.name,lunar:p.lunar||0,sector:p.sector,best:p.best??p.sector,kills:p.kills,deaths:p.deaths,site:p.site,dest:p.job?.dest||null,
      phase:this.sorties.has(p.id)?'地月飛行':p.paired?'共同打撈':p.rebuild?'選擇重生點':p.raid?'首領事件':p.job?'航行中':idPos(p).safe?'停靠中':'探險中',next:p.job?.sector??null,
      until:p.job?.end??0};
  }
  countPlay(periods){
    if(!periods.size)return;
    this.tx(()=>{
      const inc=this.db.prepare('INSERT INTO played(pilot,millis) VALUES(?,?) ON CONFLICT(pilot) DO UPDATE SET millis=millis+excluded.millis');
      for(const [id,ms] of periods)if(Number.isSafeInteger(ms)&&ms>0)inc.run(id,ms);
    });
  }
  roster(){
    const now=this.meta().finish||this.now();
    const hunted=this.social.hunted(),records=this.social.reputation();
    const counts=new Map(this.db.prepare(`SELECT owner,count(*) AS n,sum(rate) AS income,
      sum(MAX(0,CAST((?-paid)/? AS INTEGER))*rate) AS pending FROM holdings GROUP BY owner`)
      .all(now,HOUR).map(r=>[r.owner,r]));
    return this.db.prepare('SELECT body,coalesce(played.millis,0) AS ms FROM pilots LEFT JOIN played ON pilots.id=played.pilot ORDER BY sector DESC,id ASC').all().map(r=>{
      const p=pick(r),row=counts.get(p.id);
      return {...this.public(p),history:records.get(p.id)||null,broken:p.broken||0,radio:p.radio?.until>now?p.radio:null,bounty:hunted.get(p.id)||0,lands:row?.n||0,income:row?.income||0,played:r.ms,resources:p.bank+p.cargo+(row?.pending||0)};
    });
  }
  raid(s){return pick(this.db.prepare('SELECT body FROM raids WHERE sector=?').get(s))}
  storeRaid(a){
    this.db.prepare('INSERT OR REPLACE INTO raids(sector,due,body) VALUES(?,?,?)').run(a.sector,a.until,JSON.stringify(a));
  }
  state(id,online=new Set(),scope=new Map()){
    const me=this.pilot(id),g=this.meta(),now=g.finish||this.now();
    ensure(me,'找不到船長');
    recharge(me,now,this.period);
    me.bank+=this.accrual(id,g.finish||now);
    const s=me.sector,box=this.box.read();
    // A scope lasts only for one synchronous broadcast. Parse the occupants
    // once per port, even when a large group meets at the same coordinate.
    const key=landId(s,me.site);
    let shared=scope.get(key);
    if(!shared){
      const ships=this.db.prepare('SELECT body FROM pilots WHERE sector=? AND place=? ORDER BY id').all(s,me.site)
        .map(pick).filter(p=>!this.sorties.has(p.id)&&!p.rebuild&&!p.raid&&!p.paired&&(online.has(p.id)||p.hot>now||box?.carrier===p.id||box?.guard===p.id)&&(!p.job||p.job.openUntil>now))
        .map(p=>({id:p.id,name:p.name,hp:p.hp,rig:p.rig||'standard',shield:p.shield,exposed:p.hot>now,needs:!p.job&&(p.hp<100||p.power<=94),available:!p.job&&online.has(p.id),cargo:p.cargo}));
      const wrecks=this.db.prepare('SELECT * FROM debris WHERE sector=? AND expires>? ORDER BY expires DESC').all(s,now);
      shared={ships,hidden:ships.map(p=>({...p,cargo:null})),wrecks};
      scope.set(key,shared);
    }
    const {wrecks}=shared;
    const nearby=(me.scanUntil>now?shared.ships:shared.hidden).filter(p=>p.id!==id);
    return {now,me,watch:this.watch.mine(id),guardOffers:this.box.private(me,now),sortie:this.sorties.has(id),meta:g,nearby,...this.social.state(me,now),wrecks,raid:snapshot(this.raid(s),id)};
  }

  lose(p,now,why,killer=null,raid=false,flight=null){
    this.box.drop(p,now);
    const source=flight||idPos(p),dest=raid||flight?site(p.sector,p.anchor):closestPort(p);
    const cargo=p.cargo,loot=Math.floor(cargo*.6);
    const exp=now+WRECK_LIFE;
    p.cargo=Math.floor(cargo*.2);
    if(loot)this.db.prepare('INSERT INTO debris(sector,place,amount,expires,source) VALUES(?,?,?,?,?)')
      .run(source.sector,source.id,loot,exp,p.id);
    p.site=p.anchor=dest.id;p.hp=100;p.power=70;p.fuel=62;p.food=12;p.job=null;
    p.rebuild=true;p.rig='standard';p.shield=p.scanUntil=p.hot=p.shoot=0;p.revive=now+8000;p.deaths++;p.raid=false;
    p.last=why+'，於'+dest.title+'重建';
    const betrayed=killer&&this.social.kill(this,killer,p,source,now);
    this.social.cancel(p.id);
    const title=killer?killer.name+(betrayed?' 擊毀了曾救援自己的 ':' 擊毀 ')+p.name:p.name+' 遭遇'+why+'，飛船損毀';
    this.emit(killer?'kill':'loss',source,title+(loot?' · 遺落 '+loot+' 貨物':'')+' · 退回'+dest.title,now,
      {actor:killer?.id||0,target:p.id,expires:loot?exp:0,loot});
  }
  resolveRaid(a,now){
    const node=site(a.sector,'boss');
    if(a.stage==='gather'){
      fillCrew(a);
      const team=alive(a);
      if(team.length<2){
        for(const q of team){const p=this.pilot(q.id);p.raid=false;this.save(p)}
        this.db.prepare('DELETE FROM raids WHERE sector=?').run(a.sector);
        this.emit('notice',node,'集結逾時，遠征隊安全撤回',now);return;
      }
      beginCoop(a,now);stationCrew(a,this.roll);
      this.emit('boss',node,team.map(t=>t.name).join('、')+' 迎戰'+node.title+'，只有一個人能帶走核心',now);
      this.storeRaid(a);return;
    }
    const previous=a.stage;
    const outcome=resolve(a,now);
    const humans=a.group.filter(q=>q.id>0);
    const members=new Map(humans.map(q=>[q.id,this.pilot(q.id)]));
    const assisted=humans.length<a.group.length;
    for(const lie of outcome.broken){
      const q=members.get(lie.id);
      const others=lie.others.filter(id=>id>0);
      if(q&&others.length){
        q.broken=(q.broken||0)+1;
        for(const id of others)this.social.record(q.id,id,'betray',now);
      }
      this.emit('betray',node,lie.line||(q?.name||escortName(lie.id))+' 對隊友承諾供能 '+lie.promised+' 格，只交了 '+lie.actual+' 格',now,{actor:q?.id||0,participants:others});
    }
    for(const q of outcome.defeated){
      if(q.id<0)continue;
      const hit=outcome.kills.get(q.id),killer=members.get(hit);
      if(killer)killer.kills++;
      const loss=hit<0?escortName(hit)+' 攔截':previous==='together'?'首領反擊':'反應爐爆炸';
      this.lose(members.get(q.id),now,loss,killer,true);
    }
    if(previous==='together'&&a.stage==='duel')this.emit('duel',node,node.title+' 倒下，'+alive(a).length+' 位盟友開始爭奪逃生艙',now);
    if(outcome.done){
      const w=members.get(outcome.winner?.id);
      const recap={participants:humans.map(m=>m.id),winner:outcome.winner?.id||0,recap:a.recap,assisted};
      if(w){
        const prize=Math.min(MAX_CARGO-w.cargo,assisted?assistedPrize:fullPrize);
        w.raid=false;w.core++;w.hp=Math.max(12,outcome.winner.hp);full(w,prize);
        w.site=w.anchor;w.last='帶回首領核心，獲得 '+prize+' 貨物與一次免費修理';
        this.emit('rare',node,w.name+' 是唯一倖存者，帶走'+node.title+'核心',now,{actor:w.id,...recap});
      }else if(outcome.winner)this.emit('loss',node,outcome.winner.name+' 奪走了'+node.title+'的逃生艙，無人帶回核心',now,recap);
      else this.emit('loss',node,'全隊覆滅 · '+node.title+' 的逃生艙無人返回',now,recap);
      this.db.prepare('DELETE FROM raids WHERE sector=?').run(a.sector);
    }else{
      stationCrew(a,this.roll);
      this.storeRaid(a);
    }
    for(const p of members.values())this.save(p);
    // No humans can submit orders now. Resolve any remaining CPU-only turns
    // straight away so the next encounter can open at this coordinate.
    if(!outcome.done&&alive(a).every(q=>q.id<0))this.resolveRaid(a,now);
  }
  arrive(p,now){
    const j=p.job;
    if(j.route?.next&&j.route.next<=now){
      const outcome=transit(p,j.route);
      const zone=site(p.sector,j.type==='rift'?'rift':'vein');
      if(p.hp<=0)this.lose(p,now,'躍遷航道撞上隕石',null,false,zone);
      else{
        if(outcome==='rock')this.emit('bad',zone,p.name+' 在躍遷時'+j.route.last,now,{actor:p.id});
        p.last=j.route.last;
      }
      this.save(p);return;
    }
    p.job=null;
    if(j.type==='mine'){
      const node=idPos(p),scanned=j.scanned;
      const risk=j.risk??(scanned?3.5:10),loss=j.loss??55,hit=node.risk&&this.roll()*100<risk;
      const amount=Math.min(j.amount,MAX_CARGO-p.cargo);
      if(hit){
        const accident=node.id==='echo'?'異形入侵':'隕石風暴';
        p.hp-=loss;p.last=accident+' · 船殼 −'+loss;
        if(p.hp<=0)this.lose(p,now,accident);
        else this.emit('bad',node,p.name+' 遇到'+p.last,now,{actor:p.id});
      }else{
        full(p,amount);
        if(node.id==='moon')p.fuel=Math.min(100,p.fuel+(j.fuel??36));
        if(node.id==='echo')p.food=Math.min(20,p.food+6);
        if(node.id==='moon'){
          countTask(p,landId(p.sector,p.site),'mine');
        }
        p.last='帶回 '+amount+' 貨物'+(node.id==='moon'?'，完成水冰精煉':'');
        this.emit(node.risk?'rare':'gain',node,p.name+' 在'+node.title+' 取得 '+amount+' 貨物',now,{actor:p.id});
      }
    }else if(j.type==='rift'&&this.roll()>=.37){
      p.hp-=30;p.last='裂隙塌陷，損失本次能量與 30 船殼';
      if(p.hp<=0)this.lose(p,now,'裂隙塌陷');
      else this.emit('bad',idPos(p),p.name+' 遇到裂隙塌陷，被拋回入口',now,{actor:p.id});
    }else{
      const previous=idPos(p),from=p.sector;
      p.sector=j.sector;p.site=j.dest;p.best=Math.max(p.best||0,p.sector);
      const dst=idPos(p);
      p.shield=p.scanUntil=0;
      if(dst.safe){p.anchor=p.site;p.hot=0}
      p.last='已抵達'+systemName(p.sector)+' · '+dst.title+yieldText(j.route);
      if(p.site==='garden'&&j.type==='go')this.box.delivery(p,now);
      if(p.sector>from){
        const advanced=this.db.prepare('UPDATE universe SET frontier=? WHERE id=1 AND frontier<?').run(p.sector,p.sector);
        if(j.type==='rift')this.emit('rare',previous,p.name+' 穿越裂隙，直達'+systemName(p.sector),now,{actor:p.id});
        this.emit(advanced.changes?'first':'jump',dst,p.name+(advanced.changes?' 首次開通 ':' 抵達 ')+systemName(p.sector),now,{actor:p.id});
      }else if(dst.safe){
        this.emit('dock',dst,p.name+' 抵達'+dst.title,now,{actor:p.id});
      }
    }
    this.save(p);
  }
  tick(){
    const now=this.now(),g=this.meta();
    if(g.winner)return false;
    const next=()=>this.deadline.get(now,now,now,now,now);
    if(g.pulse>now&&!next()&&this.box.read())return false;
    this.tx(()=>{
      if(this.meta().winner)return;
      for(let x=next();x;x=next()){
        switch(x.kind){
          case 0:this.box.advance(x.due);break;
          case 1:this.watch.expire(x.due);break;
          case 2:this.social.conclude(this,this.db.prepare('SELECT * FROM expeditions WHERE rowid=?').get(x.id),x.due);break;
          case 3:this.arrive(this.pilot(x.id),x.due);break;
          case 4:this.resolveRaid(this.raid(x.id),x.due);break;
        }
      }
      if(g.pulse<=now){
        const next=now+PULSE;
        const s=this.meta().frontier;
        this.db.prepare('UPDATE universe SET pulse=?,flare=? WHERE id=1').run(next,s);
        this.db.prepare('DELETE FROM debris WHERE expires<=?').run(now);
        this.db.prepare('DELETE FROM commands WHERE at<?').run(now-DAY*2);
        this.box.start(now,next);
        this.emit('pulse',site(s,'vein'),'稀有礦脈噴發 · 每次最多 60 貨物，注意埋伏',now,{expires:next});
      }else if(!this.box.read())this.box.start(now,g.pulse);
    });
    return true;
  }

  checkFlight(id){
    const p=this.pilot(id);
    ensure(!this.meta().winner,'本次遠征已結束');
    ensure(p&&p.sector===0&&p.site==='home'&&!p.job&&!p.paired&&!p.raid&&!p.rebuild,'請先在地球發射港整備');
    ensure(p.cargo<=MAX_CARGO-12,'出發前請預留 12 格貨艙');
    return p;
  }
  beginFlight(id){
    const p=this.checkFlight(id);
    ensure(!this.sorties.has(id),'已有地月任務進行中');
    this.sorties.add(id);return p;
  }
  completeFlight(id,flight){
    const now=this.now();
    ensure(this.sorties.has(id)&&flight.ended&&flight.mode==='practice'&&flight.winners.includes(0)
      &&flight.pilots[0].node==='moon'&&flight.pilots[0].done.includes('extract'),'尚未完成登月任務');
    const result=this.tx(()=>{
      const p=this.checkFlight(id);
      const amount=Math.min(MAX_CARGO-p.cargo,12+Math.min(12,flight.pilots[0].passed)*2);
      const first=!p.lunar;
      p.lunar=(p.lunar||0)+1;
      p.site=p.anchor='moon';p.best??=0;p.scanUntil=p.shield=p.hot=0;
      p.tasks??={};p.tasks['0-moon']={mine:true};
      if(first)p.core++;
      full(p,amount);p.fuel=100;
      p.last='登月採冰 · +'+amount+' 貨物'+(first?'，首次完成獲得維修核心':'');
      this.emit('rare',idPos(p),p.name+' 親自駕船完成'+p.last,now,{actor:id});
      this.save(p);return {amount,first};
    });
    this.sorties.delete(id);return result;
  }

  command(id,msg,online=new Set()){
    const now=this.now();
    this.tick();
    ensure(typeof msg?.cmd==='string'&&typeof msg.ref==='string'&&/^[a-zA-Z0-9_-]{6,72}$/.test(msg.ref),'指令格式錯誤');
    return this.tx(()=>{
      const g=this.meta(),p=this.pilot(id);
      ensure(p,'無法識別船長');
      ensure(!this.sorties.has(id),'請先完成地月飛行，或中止任務再使用星圖');
      if(!this.db.prepare('INSERT OR IGNORE INTO commands(pilot,ref,at) VALUES(?,?,?)').run(id,msg.ref,now).changes)return '已收到此指令';
      ensure(!g.winner,'移居地已確認，本次遠征結束');
      const here=idPos(p),key=msg.cmd;
      recharge(p,now,this.period);p.seen=now;
      p.bank+=this.accrual(id,now,true);p.tasks??={};
      const land=landId(p.sector,p.site);
      // If another tab changes the ship while a purchase is being approved,
      // require a fresh quote. Never use client numbers to settle the price.
      const confirm=(fee,previous)=>{
        const q=msg.expected;
        if(q!==undefined)ensure(q&&q.source===land&&q.fee===fee&&q.previous===previous,'船位、設備或費用已改變，請重新確認');
      };
      if(p.raid){
        // Persist any newly settled hourly income before resolving all members.
        this.save(p);
        const a=this.raid(p.sector);
        ensure(a,'此事件已結束');
        if(msg.turn!=null)ensure(msg.turn===[a.stage,a.round,a.until].join('/'),'這回合已經結束，請重新選擇');
        if(key==='leaveRaid'&&a.stage==='gather'){
          a.group=a.group.filter(q=>q.id!==id);
          p.raid=false;this.save(p);
          if(a.group.length)this.storeRaid(a);
          else this.db.prepare('DELETE FROM raids WHERE sector=?').run(a.sector);
          return '已離開集結點';
        }
        if(key==='fillRaid'&&a.stage==='gather'){
          ensure(choices.includes(msg.size),'電腦補位上限是八艘');
          a.group.find(q=>q.id===id).fill=msg.size;this.storeRaid(a);
          return msg.size?'同意補到最多 '+msg.size+' 艘，依全隊最低上限調整':'只與真人船長出航';
        }
        if(key==='beginRaid'&&a.stage==='gather'){
          const crew=alive(a);
          if(msg.seats!==undefined)ensure(seats(crew)===msg.seats,'集結名單有變動，請重新確認');
          ensure(crewSize(crew)>1,'至少要兩名船長一起挑戰，或選擇電腦補位');
          this.resolveRaid(a,now);return '艙門封鎖，請分工破盾';
        }
        if(key==='conspire'||key==='replyPlot'){
          ensure(msg.turn===[a.stage,a.round,a.until].join('/'),'這份邀約已到期');
          const result=contact(a,id,msg);
          ensure(result,'密約已結束、已有對象，或不符合這輪的條件');
          const reply=reactToPlot(a,id,msg,this.roll);
          this.storeRaid(a);
          const notice=reply?.line?reply:result;
          if(notice.line)this.emit('plot',site(a.sector,'boss'),notice.line,now,{actor:reply?.line?0:id,target:notice.target>0?notice.target:0,participants:notice.from>0?[notice.from]:[]});
          return reply?.line?'對方把提案公開了':result.text;
        }
        if(key==='promise'){
          ensure(promisePower(a,id,msg.cells),'每輪只可公開承諾一次，供能可在送出指令時秘密決定');
          this.storeRaid(a);this.save(p);return '已向隊友公開承諾 '+msg.cells+' 格';
        }
        ensure(key==='order'&&choose(a,id,msg),'請選擇有效指令或其他目標');
        if(alive(a).every(q=>a.orders[q.id]))this.resolveRaid(a,now);
        else this.storeRaid(a);
        return '指令已鎖入本回合';
      }
      ensure(now>=p.revive,'救生艙正在重建飛船');
      if(key==='steer'){
        const path=p.job?.route,lane=msg.lane;
        ensure(path?.next>now&&path.gate===msg.gate&&p.job.start===msg.start,'本組補給環已經通過');
        ensure(Number.isInteger(lane)&&lane>=0&&lane<=8,'請選擇有效航道');
        ensure(path.heading!==lane&&(!path.tapped||now-path.tapped>=100),'請稍候再轉向');
        steer(path,lane,now);path.tapped=now;this.save(p);return '';
      }
      ensure(!p.job||['shield','restore'].includes(key)&&p.job.openUntil>now,'請等待目前的行動完成');
      const boxAction=this.box.handle(p,msg,now,online);
      if(boxAction)return boxAction;
      const contract=this.watch.handle(p,msg,now);
      if(contract)return contract;
      if(p.paired||['decide','help','post','apologize','forgive','offer','agree','cancelOffer'].includes(key)){
        ensure(!p.rebuild,'請先決定重生地點');
        return this.social.handle(this,p,msg,now,online);
      }
      if(key==='transfer'||key==='respawn'){
        const dest=this.estates().find(n=>n.key===msg.land);
        const death=key==='respawn';
        ensure(death?!!p.rebuild:!p.rebuild&&here.safe&&this.estates().some(n=>n.key===land),
          death?'沒有待重建的飛船':'請從人類佔領的星港轉移');
        if(death&&msg.revive!==undefined)ensure(p.revive===msg.revive,'重生條件已更新，請重新選擇');
        const free=death&&msg.land==='previous';
        ensure(free||dest&&(death||dest.key!==land),'請選擇已由人類佔領的其他星球');
        if(!death){
          const fare=price(p,dest);
          confirm(fare);
          ensure(p.bank>=fare,'倉庫物資不足，請先在港口交貨');
          p.bank-=fare;
        }
        if(!free){
          const distant=p.sector!==dest.sector;
          if(death&&distant){
            p.cargo=0;p.jumpLock=now+calibration(this.period);
          }
          p.sector=dest.sector;p.site=dest.place;p.anchor=p.site;
        }
        p.rebuild=false;p.best=Math.max(p.best||0,p.sector);p.scanUntil=0;
        p.last=(death?'重建飛船':'星際轉移')+' · '+systemName(p.sector)+' '+idPos(p).title;
        this.emit('jump',idPos(p),p.name+' 完成'+p.last,now,{actor:id});
        this.save(p);return p.last;
      }
      // Acting from the fallback resolves a pending respawn at the default shelter.
      p.rebuild=false;
      if(key==='signal'){
        ensure(typeof msg.kind==='string'&&Object.hasOwn(radio,msg.kind),'未知的無線電訊息');
        const line=radio[msg.kind];
        ensure(!p.radio||p.radio.until<=now,'上一則廣播仍在有效時間內');
        if(msg.kind==='escort')ensure(this.box.read()?.carrier===id,'取得黑盒後才能徵求護航');
        if(msg.kind==='share')ensure(['vein','echo'].includes(p.site),'請在富礦或失聯船發送打撈承諾');
        if(msg.kind==='peace')ensure(here.risk,'安全星港已禁止交火');
        p.radio={kind:msg.kind,at:now,until:now+line.duration*1000};
        p.last='公頻 · '+line.title;
        this.emit('radio',here,p.name+' 「'+line.line+'」',now,{actor:id,expires:p.radio.until});
      }else if(key==='claim'||key==='watchTurn'){
        const m=mission(p,here);
        ensure(m&&m.done,'請先完成該星球的任務');
        const old=this.db.prepare('SELECT * FROM holdings WHERE key=?').get(land);
        ensure(old?.owner!==id,'這裡已經是你的領地');
        this.watch.beforeClaim(p,here,old,msg,now);
        ensure(m.enough,'請準備 '+m.needed+' 物資');
        const use=Math.min(p.cargo,m.needed);p.cargo-=use;p.bank-=m.needed-use;
        let previous='';
        if(old){
          const owner=this.pilot(old.owner);
          owner.bank+=this.accrual(old.owner,now,true);previous=owner.name;
          if(owner.tasks)delete owner.tasks[land];
          this.save(owner);
        }
        this.db.prepare('INSERT OR REPLACE INTO holdings VALUES(?,?,?,?,?,?,?)').run(land,p.sector,p.site,id,m.rate,now,now);
        delete p.tasks[land];
        p.last='領有'+here.title+' · 每小時 +'+m.rate+' 物資';
        this.emit('claim',here,p.name+(old?' 從 '+previous+' 手中奪取 ':' 首次佔領 ')+here.title,now,{actor:id,target:old?.owner||0});
      }else if(key==='go'){
        const dst=site(p.sector,msg.to);
        ensure(dst&&p.site!==dst.id,'請選擇同星系內的其他位置');
        const q=quote(p,dst,g.frontier);
        const emergency=p.fuel<q.fuel&&dst.safe;
        ensure(emergency||p.fuel>=q.fuel,'燃料不足，請先返回安全港');
        const sec=emergency?32:q.seconds;
        p.fuel=emergency?0:p.fuel-q.fuel;
        this.social.cancel(p.id);
        p.job={type:'go',dest:dst.id,sector:p.sector,start:now,end:now+sec*1000,
          openUntil:here.risk?now+Math.min(sec*1000,4500):0};
        p.last=emergency?'已呼叫拖船救援':'航向'+dst.title;
      }else if(key==='refit'){
        ensure(here.safe&&typeof msg.rig==='string'&&Object.hasOwn(rigs,msg.rig),'請在安全港選擇改裝');
        const chosen=rigs[msg.rig];
        confirm(chosen.cost,p.rig||'standard');
        ensure((p.rig||'standard')!==msg.rig,'已裝設這套設備');
        ensure(p.bank>=chosen.cost,'請先將足夠的物資存入倉庫');
        p.bank-=chosen.cost;p.rig=msg.rig;p.scanUntil=0;
        p.last='改裝完成 · '+chosen.label;
      }else if(key==='supply'||key==='restock'){
        ensure(here.safe,'請在安全星球停靠');
        const amount=p.cargo,plan=supplyPlan(p,here),paid=key==='restock';
        let fee=0;
        if(paid){
          const port=this.db.prepare('SELECT owner FROM holdings WHERE key=?').get(land);
          ensure(port&&plan.fee>0,'請到已佔領的星港補充燃料和糧食');
          fee=plan.fee;confirm(fee,port.owner);
          ensure(p.bank+amount>=fee,'倉庫和船貨不足以支付整備費');
          if(port.owner!==id){
            const owner=this.pilot(port.owner);owner.bank+=Math.floor(fee/4);
            this.save(owner);
          }
        }else ensure(plan.possible,'這裡無法提供更多補給');
        if(amount&&here.id==='garden')countTask(p,land,'resupply',amount);
        p.bank+=amount-fee;p.cargo=0;p.hp=100;p.power=100;
        p.food=paid?20:plan.food;p.fuel=paid?100:plan.fuel;
        p.last='完成補給 · 入庫 '+amount+' 貨物'+(fee?'　整備費 −'+fee:'');
        if(amount)this.emit('gain',here,p.name+' 安全運回 '+amount+' 貨物',now,{actor:p.id});
      }else if(key==='scan'){
        const need=scanPower(p);
        ensure(p.power>=need,'掃描需要 '+need+' 電');
        if(here.id==='home')countTask(p,land,'scan');
        if(['vein','echo'].includes(here.id))countTask(p,landId(p.sector,'home'),here.id);
        p.power-=need;p.scans++;p.scanUntil=now+60000;p.last='已分析周圍船艙，採集風險降低 60 秒';
      }else if(key==='mine'){
        ensure(['ice','ore','ruin'].includes(here.type),'此處無法採集');
        ensure(p.power>=6&&p.food>=1,'請先到安全港補給電力和糧食');
        ensure(p.cargo<MAX_CARGO,'貨艙已滿，請先存放物資');
        const scanned=p.scanUntil>now,haul=extraction(p,here,g,scanned);
        if(msg.survey){
          const q=msg.survey;
          ensure(q.source===land&&q.amount===Math.min(MAX_CARGO-p.cargo,haul.amount)&&q.risk===haul.risk,
            '採集預估已更新，請確認產量與遇險率');
        }
        workSite(p,here,g);
        p.power-=6;p.food--;
        p.job={type:'mine',scanned,start:now,end:now+12000,openUntil:here.risk?now+12000:0,...haul};
        p.last=here.risk?'正在作業，留意附近的敵艦':'正在精煉水冰';
      }else if(key==='jump'||key==='rift'){
        const warp=key==='rift';
        ensure(warp?here.id==='rift':here.safe,warp?'請先飛往裂隙入口':'請由安全港發動躍遷');
        ensure(p.sector<GOAL,'已抵達最終星系，請前往移居地');
        ensure(!p.jumpLock||p.jumpLock<=now,'遠端重建後，躍遷引擎正在校準');
        ensure(p.sector<horizon(g,now),'請等待前線探測波前進');
        ensure(!warp||jumpTarget(p.sector,g.frontier,true)<=horizon(g,now),'探測範圍不足以鎖定裂隙出口');
        ensure(p.charges>0,'躍遷引擎正在蓄能');
        const limit=jumpTarget(p.sector,g.frontier,warp);
        const target=msg.to===undefined?limit:msg.to;
        ensure(Number.isInteger(target)&&target>p.sector&&target<=limit&&(!warp||target===limit),'目標不在本次躍遷範圍，請重新選擇');
        const cost=drive(target-p.sector,p);
        confirm(cost.fuel,cost.food);
        ensure(p.fuel>=cost.fuel&&p.food>=cost.food,'躍遷需要 '+cost.fuel+' 燃料和 '+cost.food+' 糧食');
        ensure(!warp||p.riftAt<=now,'裂隙引擎尚未冷卻');
        this.social.cancel(p.id);
        if(warp)p.riftAt=now+this.period*14;
        p.fuel-=cost.fuel;p.food-=cost.food;p.charges--;
        p.job={type:key,start:now,end:now+1000*eta(p,30),openUntil:warp?now+7000:0,sector:target,dest:'home'};
        p.job.route=passage(now,p.job.end,p.id*84521+p.sector*5323);
        p.last=warp?'尋找時空裂隙':'進入跨星系航道';
      }else if(key==='shield'){
        ensure(here.risk&&p.power>=12&&p.shieldNext<=now,'護盾需要 12 電，冷卻 25 秒');
        p.power-=12;p.shield=now+8000;p.shieldNext=now+25000;p.last='護盾已啟動 8 秒';
      }else if(key==='restore'){
        ensure(p.core>0&&p.hp<100,'需要一枚首領核心和受損的飛船');
        p.core--;p.hp=100;p.last='核心修復完成';
      }else if(key==='attack'){
        const shot=gun(p);
        ensure(here.risk&&p.shoot<=now&&p.power>=shot.power&&p.id!==msg.target,'需在危險區開火，每次 '+shot.power+' 電、冷卻 '+(shot.cooldown/1000)+' 秒');
        const other=this.pilot(msg.target),box=this.box.read();
        ensure(other&&other.sector===p.sector&&other.site===p.site&&!other.raid&&!other.paired&&
          (online.has(other.id)||other.hot>now||box?.carrier===other.id||box?.guard===other.id)&&(!other.job||other.job.openUntil>now),'對方已脫離射程');
        p.shoot=now+shot.cooldown;p.power-=shot.power;other.hot=p.hot=now+25000;
        const guarded=box?.guard&&((id===box.guard&&other.id===box.carrier)||(id===box.carrier&&other.id===box.guard));
        this.social.breakWord(this,p,other,'peace',now,!guarded);
        const hit=harm(p,other,this.box.fire(p,other,now),now);
        p.last='命中 '+other.name+' · −'+hit;
        other.hp-=hit;other.last=p.name+' 正在攻擊你 · 船殼 −'+hit;
        if(other.hp<=0){
          p.kills++;p.last='已擊毀 '+other.name+'，殘骸需自行打撈';
          this.lose(other,now,'敵艦炮擊',p);
        }else this.emit('attack',here,p.name+' 攻擊 '+other.name+' · −'+hit+' 船殼',now,{actor:id,target:other.id});
        this.save(other);
      }else if(key==='salvage'){
        ensure(Number.isSafeInteger(msg.wreck),'殘骸編號不正確');
        const w=this.db.prepare('SELECT * FROM debris WHERE id=? AND expires>? AND sector=? AND place=?').get(msg.wreck,now,p.sector,p.site);
        ensure(w&&here.risk,'殘骸已被取走、失效或不在此處');
        const n=Math.min(MAX_CARGO-p.cargo,w.amount);
        ensure(n>0,'貨艙已滿');
        if(n===w.amount)this.db.prepare('DELETE FROM debris WHERE id=?').run(w.id);
        else this.db.prepare('UPDATE debris SET amount=amount-? WHERE id=?').run(n,w.id);
        full(p,n);p.last='打撈 '+n+' 貨物，請平安運回港口';
        this.emit('loot',here,p.name+' 從 '+this.pilot(w.source).name+' 的殘骸取出 '+n+' 貨物',now,{actor:p.id,target:w.source});
      }else if(key==='joinRaid'){
        ensure(here.id==='boss'&&msg.consent===true,'請先到首領座標，確認單人生還規則');
        const a=this.raid(p.sector)||arena(p.sector,now);
        ensure(a.stage==='gather'&&a.group.length<8,'此戰已經開始或滿員');
        ensure(p.hot<=now,'交火中無法進入首領艙');
        admit(a,p,0);p.raid=true;
        this.emit('boss',here,p.name+' 集結挑戰'+here.title+' · '+a.group.length+'/8，僅一個生還席位',now,{actor:p.id,expires:a.until});
        this.storeRaid(a);p.last='等待其他船長，開始前可退出';
      }else if(key==='land'){
        ensure(p.sector===GOAL&&p.site==='garden'&&p.fuel>=12&&p.power>=8,'最終移居地降落需要 12 燃料及 8 電');
        const result=this.db.prepare('UPDATE universe SET winner=?,finish=? WHERE id=1 AND winner IS NULL').run(id,now);
        ensure(result.changes===1,'已有船長率先著陸');
        p.fuel-=12;p.power-=8;p.last='成為唯一的開拓者';
        this.emit('win',here,p.name+' 率先安全降落，人類移居雲岬。本次遠征結束。',now,{actor:p.id});
      }else throw new Rule('不支援的操作');
      this.save(p);return p.last;
    });
  }
}

