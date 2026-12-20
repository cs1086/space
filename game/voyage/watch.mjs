import {landId,mission,site,DAY} from './shared.js';

// A governor pays out of their own bank. One off-duty pilot can be trusted
// with a single port, even if they log on days later. A signed pact allows
// an early coup, but the normal mission and acquisition fee still apply.
const commands=new Set(['watchOffer','watchSign','watchCancel','watchServe']);
export class PortWatch{
  constructor(v,Rule){
    this.v=v;this.db=v.db;this.Rule=Rule;
    this.db.exec(`CREATE TABLE IF NOT EXISTS watch(
        id INTEGER PRIMARY KEY AUTOINCREMENT,land TEXT NOT NULL UNIQUE,owner INTEGER NOT NULL,
        pilot INTEGER NOT NULL,fee INTEGER NOT NULL,expires INTEGER NOT NULL,signed INTEGER NOT NULL DEFAULT 0);
      CREATE INDEX IF NOT EXISTS watchExpiry ON watch(expires);
      CREATE INDEX IF NOT EXISTS watchPilot ON watch(pilot);
      CREATE INDEX IF NOT EXISTS watchOwner ON watch(owner);
      CREATE TABLE IF NOT EXISTS reinforcement(land TEXT PRIMARY KEY,until INTEGER NOT NULL,byPilot INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS watchMail(owner INTEGER,pilot INTEGER,until INTEGER,PRIMARY KEY(owner,pilot))`);
  }
  must(ok,msg){if(!ok)throw new this.Rule(msg)}
  mine(id){return this.db.prepare('SELECT * FROM watch WHERE owner=? OR pilot=? ORDER BY signed DESC,id DESC').all(id,id)}
  expire(now){
    const jobs=this.db.prepare('SELECT * FROM watch WHERE expires<=? ORDER BY expires,id').all(now);
    for(const row of jobs)this.refund(row);
  }
  refund(row,me=null){
    const owner=me?.id===row.owner?me:this.v.pilot(row.owner);
    const removed=this.db.prepare('DELETE FROM watch WHERE id=?').run(row.id);
    this.must(removed.changes===1,'這份委託已經結束');
    owner.bank+=row.fee;
    this.v.save(owner);
  }
  // Caller settles the old governor's accrued income after this returns.
  beforeClaim(p,n,old,message,now){
    const land=landId(n.sector,n.id);
    const job=this.db.prepare('SELECT * FROM watch WHERE land=?').get(land);
    const trusted=job&&job.pilot===p.id&&job.signed&&job.owner===old?.owner;
    const coup=message.cmd==='watchTurn';
    if(coup)this.must(trusted&&job.id===message.contract,'守港委託已經失效');
    if(trusted)this.must(coup,'已承諾協防，請決定要守約或背叛');
    const reinforced=this.db.prepare('SELECT until FROM reinforcement WHERE land=?').get(land);
    this.must(coup||!old||now>=(reinforced?.until||old.claimed+DAY),'領地仍在保護期');
    if(job)this.refund(job);
    this.db.prepare('DELETE FROM reinforcement WHERE land=?').run(land);
    if(coup){
      const governor=this.v.pilot(old.owner);
      p.broken=(p.broken||0)+1;
      this.v.social.record(p.id,governor.id,'steal',now);
      this.v.emit('betray',n,p.name+' 背叛了託付星港的 '+governor.name+'，從內部奪取'+n.title,now,{actor:p.id,target:governor.id});
    }
  }
  handle(p,msg,now){
    const key=msg.cmd;
    if(!commands.has(key))return false;
    this.must(!p.rebuild&&!p.paired&&!p.job,'請先完成目前行動');
    const d=this.db,v=this.v;
    if(key==='watchOffer'){
      const target=v.pilot(msg.target);
      this.must(target&&target.id!==p.id&&typeof msg.land==='string','請選擇其他船長和自己的星港');
      const port=d.prepare('SELECT * FROM holdings WHERE key=? AND owner=?').get(msg.land,p.id);
      this.must(port&&port.claimed===msg.claimed,'領地已經易主');
      this.must(!d.prepare('SELECT 1 FROM reinforcement WHERE land=?').get(port.key),'這次佔領已協防過');
      this.must(!d.prepare('SELECT 1 FROM watch WHERE land=?').get(port.key),'此港已有人受邀');
      this.must(d.prepare('SELECT COUNT(*) AS n FROM watch WHERE owner=?').get(p.id).n<5,'同時最多託付五座星港');
      this.must(!d.prepare('SELECT 1 FROM watchMail WHERE owner=? AND pilot=? AND until>?').get(p.id,target.id,now),'12 小時內只能邀請同一位船長一次');
      const fee=port.rate*8;
      this.must(p.bank>=fee,'倉庫物資不足以託管酬勞');
      p.bank-=fee;
      d.prepare('INSERT INTO watch(land,owner,pilot,fee,expires) VALUES(?,?,?,?,?)')
        .run(port.key,p.id,target.id,fee,now+DAY*3);
      d.prepare('INSERT OR REPLACE INTO watchMail VALUES(?,?,?)').run(p.id,target.id,now+DAY/2);
      p.last='私下邀請 '+target.name+' 守港 · 已託管 '+fee+' 物資';
    }else{
      const id=msg.contract;
      this.must(Number.isSafeInteger(id),'請選擇守港委託');
      const row=d.prepare('SELECT * FROM watch WHERE id=? AND (owner=? OR pilot=?)').get(id,p.id,p.id);
      this.must(row&&row.expires>now,'這份守港委託已經結束');
      const port=d.prepare('SELECT * FROM holdings WHERE key=? AND owner=?').get(row.land,row.owner);
      this.must(port,'該星港已經易主');
      const node=site(port.sector,port.place),governor=v.pilot(row.owner);
      if(key==='watchCancel'){
        this.must(!row.signed||row.pilot===p.id,'對方已經接下委託，領主無法撤回');
        this.refund(row,p);
        p.last=row.owner===p.id?'撤回守港委託 · 退回 '+row.fee+' 物資':'已辭退守港委託，酬勞退回領主';
        if(row.signed)v.emit('watch',node,p.name+' 主動解除協防，'+governor.name+' 收回酬勞',now,{actor:p.id,target:row.owner});
      }else if(key==='watchSign'){
        this.must(row.pilot===p.id&&!row.signed,'只有受邀船長能接下新委託');
        this.must(!d.prepare('SELECT 1 FROM watch WHERE pilot=? AND signed=1').get(p.id),'請先完成或辭退手上的守港委託');
        d.prepare('UPDATE watch SET signed=1 WHERE id=?').run(id);
        p.last='接受守港委託 · '+node.title;
        v.emit('watch',node,p.name+' 承諾為 '+governor.name+' 守衛'+node.title,now,{actor:p.id,target:row.owner,expires:row.expires});
      }else{
        this.must(row.pilot===p.id&&row.signed&&p.site===node.id&&p.sector===node.sector,'請在受託的星港親自完成任務');
        this.must(mission(p,node)?.done,'請先完成該星球的任務');
        const until=Math.max(now,port.claimed+DAY)+DAY;
        d.prepare('INSERT INTO reinforcement VALUES(?,?,?)').run(row.land,until,p.id);
        d.prepare('DELETE FROM watch WHERE id=?').run(id);
        delete p.tasks[row.land];
        p.bank+=row.fee;
        p.last='守約協防 · 領取 '+row.fee+' 物資';
        v.social.record(p.id,row.owner,'defend',now);
        v.emit('trust',node,p.name+' 為 '+governor.name+' 守住'+node.title+'，延長保護 24 小時，領取 '+row.fee+' 物資',now,{actor:p.id,target:row.owner,expires:until});
      }
    }
    v.save(p);return p.last;
  }
}
