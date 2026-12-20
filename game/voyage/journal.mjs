// Compact indices over the durable shared broadcast. Loading a busy channel
// must not hide an older attack or erase a message directed at a returning pilot.
import {groups,GLOBAL_PAGE,PERSONAL_PAGE} from './archive.js';
export class Logbook{
  constructor(v){
    this.v=v;
    const db=this.db=v.db;
    const indexed=db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='reports'").get();
    db.exec(`CREATE TABLE IF NOT EXISTS incident(
       seq INTEGER PRIMARY KEY,at INTEGER,kind TEXT,sector INTEGER,place TEXT,actor INTEGER,target INTEGER);
      CREATE INDEX IF NOT EXISTS byAuthor ON incident(actor,seq);
      CREATE INDEX IF NOT EXISTS byRecipient ON incident(target,seq);
      CREATE INDEX IF NOT EXISTS byTime ON incident(at);
      CREATE INDEX IF NOT EXISTS byKind ON incident(kind,seq);
      CREATE TABLE IF NOT EXISTS reports(seq INTEGER PRIMARY KEY);
      CREATE TABLE IF NOT EXISTS participants(pilot INTEGER,seq INTEGER,PRIMARY KEY(pilot,seq));
      CREATE TABLE IF NOT EXISTS departures(
        pilot INTEGER PRIMARY KEY,at INTEGER,front INTEGER,bank INTEGER,lands INTEGER,seq INTEGER);
      INSERT OR IGNORE INTO incident(seq,at,kind,sector,place,actor,target)
        SELECT seq,json_extract(body,'$.at'),json_extract(body,'$.kind'),json_extract(body,'$.sector'),
          json_extract(body,'$.site'),json_extract(body,'$.actor'),json_extract(body,'$.target') FROM events
        WHERE seq>(SELECT coalesce(max(seq),0) FROM incident);`);
    if(!indexed)db.exec(`INSERT OR IGNORE INTO reports SELECT e.seq FROM events e JOIN incident i ON e.seq=i.seq
      WHERE i.kind IN ('rare','loss') AND json_type(e.body,'$.recap')='array'`);
    this.write=db.prepare('INSERT INTO incident VALUES(?,?,?,?,?,?,?)');
  }
  add(seq,e){
    this.write.run(seq,e.at,e.kind,e.sector,e.site,e.actor||0,e.target||0);
    if(e.recap)this.db.prepare('INSERT OR IGNORE INTO reports VALUES(?)').run(seq);
    if(e.participants){
      const insert=this.db.prepare('INSERT OR IGNORE INTO participants VALUES(?,?)');
      for(const id of e.participants)insert.run(id,seq);
    }
  }
  activity(){
    const now=this.v.meta().finish||this.v.now();
    return this.db.prepare(`SELECT sector,place,sum(kind='attack') AS shots,sum(kind='kill') AS kills,
        sum(kind='loss') AS losses,sum(kind='betray') AS betrayals
      FROM incident WHERE at>=? AND kind IN ('attack','kill','loss','betray') GROUP BY sector,place`).all(now-1800000);
  }
  latest(id,before=Number.MAX_SAFE_INTEGER){
    if(!Number.isSafeInteger(before)||before<1)before=Number.MAX_SAFE_INTEGER;
    return this.db.prepare(`SELECT seq,body FROM events WHERE seq IN (
        SELECT seq FROM (SELECT seq FROM incident WHERE actor=? AND seq<? ORDER BY seq DESC LIMIT 60)
        UNION SELECT seq FROM (SELECT seq FROM participants WHERE pilot=? AND seq<? ORDER BY seq DESC LIMIT 60)
        UNION SELECT seq FROM (SELECT seq FROM incident WHERE target=? AND seq<? ORDER BY seq DESC LIMIT 60))
      ORDER BY seq DESC LIMIT 60`).all(id,before,id,before,id,before).map(x=>({seq:x.seq,...JSON.parse(x.body)}));
  }
  page(id,filter,before){
    if(!Number.isSafeInteger(before)||before<1)return {events:[],more:false};
    if(filter==='my'){
      const events=this.latest(id,before);
      return {events,more:events.length===PERSONAL_PAGE};
    }
    if(!Object.hasOwn(groups,filter)){
      const events=this.v.feed({before,limit:GLOBAL_PAGE}).reverse();
      return {events,more:events.at(-1)?.seq>1};
    }
    const kinds=groups[filter];
    const sources=kinds.map(()=>'(SELECT seq FROM incident WHERE kind=? AND seq<? ORDER BY seq DESC LIMIT 81)');
    // Each index scan is independently capped, even on multi-year ledgers.
    const params=kinds.flatMap(k=>[k,before]);
    if(filter==='boss'){
      sources.push('(SELECT seq FROM reports WHERE seq<? ORDER BY seq DESC LIMIT 81)');
      params.push(before);
    }
    const rows=this.db.prepare(`SELECT seq,body FROM events WHERE seq IN (
      ${sources.map(s=>'SELECT seq FROM '+s).join(' UNION ')})
      ORDER BY seq DESC LIMIT 81`).all(...params);
    return {events:rows.slice(0,GLOBAL_PAGE).map(r=>({seq:r.seq,...JSON.parse(r.body)})),more:rows.length>GLOBAL_PAGE};
  }
  together(id,peer,before=Number.MAX_SAFE_INTEGER){
    if(!Number.isSafeInteger(id)||!Number.isSafeInteger(peer)||peer<=0||peer===id)return [];
    if(!Number.isSafeInteger(before)||before<1)before=Number.MAX_SAFE_INTEGER;
    // Match IDs, never substrings of callsigns. Include fleet mates from
    // concluded battles without leaking a pending offer or hidden command.
    const events=`SELECT seq FROM incident WHERE actor=? AND seq<?
      UNION SELECT seq FROM incident WHERE target=? AND seq<?
      UNION SELECT seq FROM participants WHERE pilot=? AND seq<?`;
    const args=q=>[q,before,q,before,q,before];
    return this.db.prepare(`SELECT seq,body FROM events WHERE seq IN (
      SELECT seq FROM (${events}) INTERSECT SELECT seq FROM (${events}))
      ORDER BY seq DESC LIMIT 24`).all(...args(id),...args(peer)).map(e=>({seq:e.seq,...JSON.parse(e.body)}));
  }
  snapshot(id){
    const v=this.v,g=v.meta(),p=v.pilot(id),now=g.finish||v.now();
    return {at:now,front:g.frontier,bank:p.bank+v.accrual(id,now),
      lands:this.db.prepare('SELECT count(*) AS n FROM holdings WHERE owner=?').get(id).n,seq:v.latest()};
  }
  depart(id){
    const d=this.snapshot(id);
    this.db.prepare('INSERT OR REPLACE INTO departures VALUES(?,?,?,?,?,?)').run(id,d.at,d.front,d.bank,d.lands,d.seq);
  }
  brief(id){
    const old=this.db.prepare('SELECT * FROM departures WHERE pilot=?').get(id);
    const recent=this.latest(id);
    if(!old)return {recent,away:null};
    const d=this.snapshot(id);
    const away={from:old.at,to:d.at,oldFront:old.front,front:d.front,amount:d.bank-old.bank,
      oldLands:old.lands,lands:d.lands,seq:old.seq,
      messages:this.db.prepare(`SELECT count(*) AS n FROM (SELECT seq FROM incident WHERE target=? AND seq>?
        UNION SELECT seq FROM participants WHERE pilot=? AND seq>?)`).get(id,old.seq,id,old.seq).n};
    return {recent,away:away.to-away.from>=90000||away.messages>0||away.amount!==0||away.oldLands!==away.lands?away:null};
  }
}
