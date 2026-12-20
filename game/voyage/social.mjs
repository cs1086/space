import {site,MAX_CARGO} from './shared.js';
const HOUR=3600000;
export const socialSchema=`
  CREATE TABLE IF NOT EXISTS ties(actor INTEGER,other INTEGER,helps INTEGER DEFAULT 0,shares INTEGER DEFAULT 0,
    steals INTEGER DEFAULT 0,kills INTEGER DEFAULT 0,lastHelp INTEGER DEFAULT 0,grievance INTEGER DEFAULT 0,escorts INTEGER DEFAULT 0,defences INTEGER DEFAULT 0,
    revision INTEGER DEFAULT 0,compensation INTEGER DEFAULT 0,paid INTEGER DEFAULT 0,
    forgiven INTEGER DEFAULT 0,refused INTEGER DEFAULT 0,
    PRIMARY KEY(actor,other));
  CREATE INDEX IF NOT EXISTS recipient ON ties(other);
  CREATE TABLE IF NOT EXISTS bounty(poster INTEGER,mark INTEGER,amount INTEGER,PRIMARY KEY(poster,mark));
  CREATE INDEX IF NOT EXISTS wanted ON bounty(mark);
  CREATE TABLE IF NOT EXISTS expeditions(
    who INTEGER,peer INTEGER,sector INTEGER,place TEXT,phase TEXT,until INTEGER,first TEXT,second TEXT,
    PRIMARY KEY(who,peer));
  CREATE INDEX IF NOT EXISTS jobsocial ON expeditions(phase,until);
`;
const check=(ok,message,ErrorType)=>{if(!ok)throw new ErrorType(message)};
const room=p=>Math.max(0,MAX_CARGO-p.cargo);
const at=p=>site(p.sector,p.site);

// One durable, directional record for each relationship. A broadcast is public,
// but offers and the two choices are never placed in either player's public data.
export class Social{
  constructor(db,Rule){
    this.db=db;this.Rule=Rule;db.exec(socialSchema);
    const old=new Set(db.prepare('PRAGMA table_info(ties)').all().map(c=>c.name));
    for(const field of ['escorts','defences','revision','compensation','paid','forgiven','refused']){
      if(!old.has(field))db.exec('ALTER TABLE ties ADD COLUMN '+field+' INTEGER DEFAULT 0');
    }
  }
  must(ok,text){check(ok,text,this.Rule)}
  record(actor,other,key,now){
    const d=this.db;
    d.prepare('INSERT OR IGNORE INTO ties(actor,other) VALUES(?,?)').run(actor,other);
    if(key==='help')d.prepare('UPDATE ties SET helps=helps+1,lastHelp=? WHERE actor=? AND other=?').run(now,actor,other);
    if(key==='defend')d.prepare('UPDATE ties SET defences=defences+1 WHERE actor=? AND other=?').run(actor,other);
    if(key==='escort')d.prepare('UPDATE ties SET escorts=escorts+1 WHERE actor=? AND other=?').run(actor,other);
    if(key==='share')d.prepare('UPDATE ties SET shares=shares+1 WHERE actor=? AND other=?').run(actor,other);
    if(key==='steal'||key==='betray')d.prepare('UPDATE ties SET steals=steals+1,grievance=?,revision=revision+1,compensation=0 WHERE actor=? AND other=?').run(now,actor,other);
    if(key==='kill')d.prepare('UPDATE ties SET kills=kills+1,grievance=?,revision=revision+1,compensation=0 WHERE actor=? AND other=?').run(now,actor,other);
  }
  ties(id){
    return this.db.prepare('SELECT * FROM ties WHERE actor=? OR other=?').all(id,id);
  }
  debt(id,other,now){
    const entry=this.db.prepare('SELECT lastHelp FROM ties WHERE actor=? AND other=?').get(other,id);
    return !!entry?.lastHelp&&entry.lastHelp>now-24*HOUR;
  }
  reputation(){
    const rows=this.db.prepare(`SELECT actor,sum(helps) AS helps,sum(shares) AS shares,sum(steals) AS steals,sum(escorts) AS escorts,sum(defences) AS defences,sum(paid) AS paid,sum(forgiven) AS forgiven FROM ties GROUP BY actor`).all();
    return new Map(rows.map(x=>[x.actor,x]));
  }
  breakWord(v,p,q,kind,now,record=true){
    if(p.radio?.kind!==kind||p.radio.until<now)return false;
    p.broken=(p.broken||0)+1;
    p.radio=null;
    if(record)this.record(p.id,q.id,'steal',now);
    const msg=p.name+(kind==='peace'?' 違背停火承諾，向 '+q.name+' 開火':' 違背平分的承諾，試圖獨吞 '+q.name+' 的貨物');
    v.emit('betray',at(p),msg,now,{actor:p.id,target:q.id});
    return true;
  }
  hunted(){
    return new Map(this.db.prepare('SELECT mark,sum(amount) AS prize FROM bounty GROUP BY mark').all().map(r=>[r.mark,r.prize]));
  }
  state(p,now){
    const nearby=this.db.prepare(`SELECT who,peer,phase,until,first,second FROM expeditions
      WHERE (who=? OR peer=?) AND until>? AND (phase='cool' OR (sector=? AND place=?))`).all(p.id,p.id,now,p.sector,p.site);
    return {relationships:this.ties(p.id),posts:this.db.prepare('SELECT * FROM bounty WHERE poster=?').all(p.id),
      invitations:nearby.map(d=>({other:d.who===p.id?d.peer:d.who,sent:d.who===p.id,
        phase:d.phase,until:d.until,choice:d.phase==='deal'?(d.who===p.id?d.first:d.second):null}))};
  }
  kill(v,killer,lost,node,now){
    this.record(killer.id,lost.id,'kill',now);
    const amount=this.db.prepare('SELECT sum(amount) AS reward FROM bounty WHERE mark=?').get(lost.id).reward;
    if(amount){
      this.db.prepare('DELETE FROM bounty WHERE mark=?').run(lost.id);
      killer.bank+=amount;
      v.emit('bounty',node,killer.name+' 終結 '+lost.name+' 的通緝，領取 '+amount+' 物資',now,{actor:killer.id,target:lost.id});
    }
    return this.debt(killer.id,lost.id,now);
  }
  cancel(id){
    this.db.prepare("DELETE FROM expeditions WHERE phase='invite' AND (who=? OR peer=?)").run(id,id);
  }
  conclude(v,row,now){
    const a=v.pilot(row.who),b=v.pilot(row.peer);
    const node=at(a);
    const scoop=(p,n)=>{p.cargo+=Math.min(room(p),n)};
    const set=(kind,text,actor=a,target=b)=>{
      a.last=b.last=text;
      v.emit(kind,node,text,now,{actor:actor.id,target:target.id});
    };
    a.paired=b.paired=0;
    if(!row.first||!row.second){
      set('loss',a.name+'、'+b.name+' 的打撈艙逾時脫離，雙方損失能源');
    }else if(row.first==='share'&&row.second==='share'){
      scoop(a,36);scoop(b,36);
      this.record(a.id,b.id,'share',now);this.record(b.id,a.id,'share',now);
      set('trust',a.name+' 和 '+b.name+' 遵守約定，平分 72 份貨物');
    }else if(row.first==='take'&&row.second==='take'){
      this.breakWord(v,a,b,'share',now,false);
      this.breakWord(v,b,a,'share',now,false);
      set('betray',a.name+' 和 '+b.name+' 都想獨吞，打撈艙爆炸 · 各損失 72 船殼');
      for(const [p,q] of [[a,b],[b,a]]){
        this.record(p.id,q.id,'steal',now);p.hp-=72;
        if(p.hp<=0)v.lose(p,now,'雙方背叛引起的爆炸');
      }
    }else{
      const taker=row.first==='take'?a:b,other=taker===a?b:a;
      this.breakWord(v,taker,other,'share',now,false);
      scoop(taker,60);
      this.record(taker.id,other.id,'steal',now);
      set('betray',taker.name+(this.debt(taker.id,other.id,now)?' 背叛了救過自己的 ':' 背叛了 ')+other.name+'，獨吞 60 份貨物',taker,other);
    }
    this.db.prepare("UPDATE expeditions SET phase='cool',until=?,first=NULL,second=NULL WHERE who=? AND peer=?")
      .run(now+1800000,a.id,b.id);
    v.save(a);v.save(b);
  }
  handle(v,p,msg,now,online){
    const d=this.db,id=p.id,k=msg.cmd;
    if(k==='decide'){
      this.must(p.paired&&['share','take'].includes(msg.decision),'目前沒有可分配的打撈艙');
      const r=d.prepare("SELECT * FROM expeditions WHERE phase='deal' AND (who=? OR peer=?)").get(id,id);
      this.must(r&&r.until>now,'本次作業已結束');
      const part=r.who===id?'first':'second';
      this.must(!r[part],'本輪選擇已封存');
      r[part]=msg.decision;
      d.prepare('UPDATE expeditions SET first=?,second=? WHERE who=? AND peer=?').run(r.first,r.second,r.who,r.peer);
      v.save(p);
      if(r.first&&r.second)this.conclude(v,r,now);
      return '已封存選擇';
    }
    this.must(!p.paired,'請先決定打撈艙的分配方式');
    const other=v.pilot(msg.target);
    this.must(other&&other.id!==id,'請選擇其他船長');
    const o=other.id,n=at(p);
    if(k==='cancelOffer'){
      const ok=d.prepare("DELETE FROM expeditions WHERE phase='invite' AND ((who=? AND peer=?) OR (who=? AND peer=?))").run(id,o,o,id);
      this.must(ok.changes,'已無有效邀請');
      v.save(p);return '已取消打撈邀請';
    }
    if(k==='apologize'||k==='forgive'){
      // The offender gives up the money first, even when the victim is
      // offline. Only that exact grievance can be cleared by a later reply.
      const giving=k==='apologize',actor=giving?id:o,harmed=giving?o:id;
      const row=d.prepare('SELECT * FROM ties WHERE actor=? AND other=?').get(actor,harmed);
      this.must(row?.grievance&&msg.revision===row.revision,'這次恩怨已改變，請重新查看對方資料');
      if(giving){
        const amount=msg.amount;
        this.must(!row.compensation&&[12,36,72].includes(amount),'同一次衝突只能賠償一次，請選擇有效金額');
        this.must(p.bank>=amount,'倉庫物資不足以支付賠償');
        d.prepare('UPDATE ties SET compensation=?,paid=paid+? WHERE actor=? AND other=?').run(amount,amount,id,o);
        p.bank-=amount;other.bank+=amount;
        p.last='已支付 '+amount+' 物資，等待 '+other.name+' 決定是否原諒';
        v.save(other);
        v.emit('apology',n,p.name+' 先付 '+amount+' 物資給 '+other.name+'，請求和解',now,{actor:id,target:o,amount});
      }else{
        this.must(row.compensation,'對方尚未提出賠償');
        d.prepare('UPDATE ties SET grievance=0,compensation=0,forgiven=forgiven+1 WHERE actor=? AND other=?').run(o,id);
        p.last='接受 '+other.name+' 的道歉，放下這次恩怨';
        v.emit('mercy',n,p.name+' 選擇原諒 '+other.name+'，放棄這次懸賞權',now,{actor:id,target:o,amount:row.compensation});
      }
      v.save(p);return p.last;
    }
    if(k==='post'){
      const amount=msg.amount;
      const history=d.prepare('SELECT grievance,revision,compensation FROM ties WHERE actor=? AND other=?').get(o,id);
      this.must(history?.grievance&&[12,36,72].includes(amount),'只可對曾背叛或擊毀你的船長懸賞');
      if(msg.revision!==undefined)this.must(msg.revision===history.revision&&msg.received===history.compensation,'恩怨或賠償已改變，請重新確認');
      this.must(!d.prepare('SELECT 1 FROM bounty WHERE poster=? AND mark=?').get(id,o),'已登記這次懸賞');
      this.must(p.bank>=amount,'請先在星港備足倉庫物資');
      d.prepare('INSERT INTO bounty VALUES(?,?,?)').run(id,o,amount);
      d.prepare('UPDATE ties SET grievance=0,refused=refused+(compensation>0),compensation=0 WHERE actor=? AND other=?').run(o,id);
      p.bank-=amount;p.last='懸賞 '+other.name+' · '+amount+' 物資已託管';
      const action=history.compensation?' 收下 '+history.compensation+' 物資後，仍對 ':' 對 ';
      v.emit('bounty',n,p.name+action+other.name+' 懸賞 '+amount+' 物資，擊毀者領取',now,{actor:id,target:o,compensation:history.compensation});
      v.save(p);return p.last;
    }
    this.must(!v.sorties.has(o)&&online.has(o)&&p.sector===other.sector&&p.site===other.site&&!other.raid&&!other.rebuild&&!other.paired&&!other.job,'對方已離開或正在其他行動');
    if(k==='help'){
      this.must(other.power<=94||other.hp<100,'對方目前不需要救援');
      this.must(p.power>=12,'救援需要 12 電力');
      p.power-=12;other.power+=Math.min(6,100-other.power);other.hp=Math.min(100,other.hp+32);
      this.record(id,o,'help',now);p.last='已支援 '+other.name;other.last=p.name+' 給你緊急維修和電力';
      v.emit('help',n,p.name+' 救援 '+other.name+'，轉交電力並修補船殼',now,{actor:id,target:o});
      v.save(other);v.save(p);return p.last;
    }
    const box=v.box.read();
    this.must(box?.carrier!==o&&box?.guard!==o,'對方正在運送黑盒');
    this.must(n.id==='vein'||n.id==='echo','共同打撈只在礦帶或失聯船開放');
    this.must(p.power>=8&&other.power>=8&&p.hot<=now&&other.hot<=now,'雙方需各有 8 電，且已脫離交火');
    this.must(room(p)>=60&&room(other)>=60,'雙方都要預留 60 格貨艙');
    const prior=d.prepare('SELECT * FROM expeditions WHERE (who=? AND peer=?) OR (peer=? AND who=?)').all(id,o,id,o);
    this.must(!prior.some(r=>r.phase==='cool'&&r.until>now),'同一組船長的打撈器冷卻 30 分鐘');
    if(k==='offer'){
      this.must(!prior.some(r=>r.phase==='invite'&&r.until>now&&r.sector===n.sector&&r.place===p.site),'已經有打撈邀請');
      d.prepare("DELETE FROM expeditions WHERE ((who=? OR peer=?) AND until<=?) OR (who=? AND phase='invite')").run(id,id,now,id);
      d.prepare("INSERT INTO expeditions VALUES(?,?,?,?,'invite',?,NULL,NULL)").run(id,o,p.sector,p.site,now+60000);
      v.save(p);return '已送出 60 秒打撈邀請';
    }
    this.must(k==='agree'&&prior.some(r=>r.who===o&&r.phase==='invite'&&r.until>now&&r.sector===p.sector&&r.place===p.site),'這份邀請已過期');
    d.prepare("UPDATE expeditions SET phase='deal',until=? WHERE who=? AND peer=?").run(now+30000,o,id);
    d.prepare("DELETE FROM expeditions WHERE phase='invite' AND (who IN (?,?) OR peer IN (?,?))").run(id,o,id,o);
    p.paired=o;other.paired=id;p.power-=8;other.power-=8;
    p.last=other.last='打撈艙已連接，請秘密分配貨物';
    v.save(p);v.save(other);return p.last;
  }
}
