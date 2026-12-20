import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {once} from 'node:events';
import {WebSocket} from 'ws';
import {Voyage} from '../game/voyage/store.mjs';
import {buildServer} from '../game/host/http.mjs';
import {GOAL,DAY,site,namePair,jumpTarget,closestPort,quote} from '../game/voyage/shared.js';
import {PHASE_MS} from '../game/voyage/encounter.js';
import '../voyage/model.js';

function bench(t,n=3,roll=()=>.51){
  let clock=1800000000000,ref=1;
  const u=new Voyage({now:()=>clock,period:DAY,roll});
  t.after(()=>u.close());
  u.tick();
  const ids=Array.from({length:n},(_,i)=>u.register(['紅隼','北辰','金羽','白鯨'][i]||'測試'+i).id);
  const online=new Set(ids);
  const command=(id,cmd,values={})=>u.command(id,{cmd,ref:'flight'+(++ref),...values},online);
  const later=ms=>{clock+=ms;u.tick()};
  const go=(id,to)=>command(id,'go',{to});
  const travel=(who,to)=>{who.forEach(id=>go(id,to));later(22000)};
  const coop=(id,role,bid='share')=>command(id,'order',{role,bid});
  const duel=(id,move,target)=>command(id,'order',{move,target});
  const enter=(who=ids)=>{
    travel(who,'boss');
    for(const id of who)command(id,'joinRaid',{consent:true});
    command(who[0],'beginRaid');
  };
  return {u,command,ids,online,go,later,travel,coop,duel,enter};
}

test('permanent canonical identity, public progress and private credential survive a real disk restart',t=>{
  const dir=mkdtempSync(join(tmpdir(),'space-name-')),path=join(dir,'private.db');
  t.after(()=>rmSync(dir,{force:true,recursive:true}));
  let now=1870000000000;
  const a=new Voyage({path,now:()=>now});
  const p=a.register('　Ｃaptain 小美　');
  assert.equal(a.pilot(p.id).name,'Captain 小美');
  assert.throws(()=>a.register('CAPTAIN  小美'),/已被/);
  assert.throws(()=>a.db.prepare('UPDATE pilots SET name=? WHERE id=?').run('改名',p.id),/immutable/);
  assert.throws(()=>a.db.prepare('DELETE FROM pilots WHERE id=?').run(p.id),/permanent/);
  assert.throws(()=>a.command(p.id,{cmd:'rename',name:'other',ref:'intent123'}),/不支援/);
  assert.equal(namePair('A\u200BB'),null);
  assert.equal(namePair('㍿')?.name,'株式会社');
  assert.equal(namePair('🕳️'),null);
  assert.equal(namePair('É').key,namePair('E\u0301').key);
  a.command(p.id,{cmd:'jump',ref:'njump01'});
  a.close();
  now+=DAY*180;
  const b=new Voyage({path,now:()=>now});
  try{
    assert.equal(b.verify(p.badge),p.id);assert.equal(b.verify('fake'),null);
    b.tick();b.tick();
    assert.equal(b.pilot(p.id).sector,1);
    assert.equal(b.state(p.id).me.charges,3);
    assert.equal(b.meta().frontier,1);
    assert.equal(b.feed().filter(e=>e.kind==='first').length,1);
    assert.ok(!JSON.stringify([b.feed(),b.roster(),b.state(p.id)]).includes(p.badge));
    assert.throws(()=>b.register('captain 小美'),/已被/);
  }finally{b.close()}
});

test('only the correct coordinates allow combat; third-party salvage is atomic and is not duplicated on retry',t=>{
  const {u,command,ids:[a,b,c],later,travel}=bench(t);
  assert.throws(()=>command(a,'attack',{target:b}),/危險區/);
  travel([b,c],'vein');command(b,'mine');later(12500);
  assert.equal(u.pilot(b).cargo,60);travel([a],'vein');
  assert.ok(!('badge' in u.public(u.pilot(a))));
  assert.equal(u.state(a,new Set([b])).nearby[0].cargo,null);
  command(a,'scan');assert.equal(u.state(a,new Set([b])).nearby[0].cargo,60);
  const home=closestPort(u.pilot(b)).id;
  command(a,'attack',{target:b});assert.throws(()=>command(a,'attack',{target:b}),/冷卻/);
  later(4000);command(a,'attack',{target:b});later(4000);command(a,'attack',{target:b});
  assert.equal(u.pilot(b).site,home);assert.equal(u.pilot(b).cargo,12);assert.equal(u.pilot(a).kills,1);
  const kill=u.feed().find(e=>e.kind==='kill'),point=site(0,'vein');
  assert.deepEqual([kill.actor,kill.target,kill.site,kill.x,kill.y,kill.z],[a,b,'vein',point.x,point.y,point.z]);
  const w=u.state(c).wrecks[0];assert.equal(w.amount,36);
  assert.throws(()=>command(b,'salvage',{wreck:w.id}),/重建/);
  command(c,'salvage',{wreck:w.id,ref:'replay00'});
  command(c,'salvage',{wreck:w.id,ref:'replay00'});
  assert.equal(u.pilot(c).cargo,36);
  assert.throws(()=>command(a,'salvage',{wreck:w.id}),/殘骸/);
  travel([c],'garden');command(c,'supply');
  assert.equal(u.pilot(c).bank,36);assert.equal(u.pilot(c).cargo,0);
  assert.deepEqual(u.feed().find(e=>e.kind==='kill'),kill);
});

test('friendly public roles, hidden private energy, one escapee, and return to previous sanctuary',t=>{
  const {u,ids:[a,b,c],enter,coop,duel,travel,command}=bench(t);
  travel([b],'moon');enter([a,b]);
  coop(a,'link','hold');
  const visible=u.state(b).raid;
  assert.equal(visible.members[0].role,'link');
  assert.ok(!JSON.stringify(visible).includes('hold'));
  coop(b,'fire');
  assert.equal(u.state(a).raid.me.energy,1);
  assert.ok(!u.state(c).raid.me);
  coop(a,'fire');coop(b,'link');
  assert.equal(u.state(b).raid.stage,'duel');
  assert.throws(()=>command(b,'go',{to:'home'}),/指令/);
  duel(a,'pierce',b);
  assert.equal(u.state(b).raid.me.order,null);
  duel(b,'guard');
  assert.equal(u.state(b).raid.members[1].hp,19);
  duel(a,'shot',b);duel(b,'rush');
  assert.equal(u.raid(0),undefined);
  assert.equal(u.pilot(b).site,'moon');assert.equal(u.pilot(a).core,1);
  assert.equal(u.pilot(a).kills,1);assert.equal(u.pilot(b).deaths,1);
  assert.equal(u.feed().filter(x=>x.text.includes('唯一倖存者')).length,1);
  assert.equal(u.meta().winner,null);
});

test('simultaneous betrayal can kill every participant; expired turns cannot deadlock after disconnect',t=>{
  const {u,ids:[a,b],enter,coop,later}=bench(t,2);
  enter();coop(a,'fire','steal');coop(b,'link','steal');
  assert.ok(!u.raid(0));assert.equal(u.pilot(a).deaths,1);assert.equal(u.pilot(b).deaths,1);
  assert.equal(u.feed().filter(e=>e.text.includes('全隊覆滅')).length,1);
  assert.equal(u.pilot(a).core+u.pilot(b).core,0);
  later(9000);enter();later(10*PHASE_MS);
  assert.ok(!u.raid(0));assert.equal(u.pilot(a).raid,false);
});

test('nobody can get ahead by dying, repeating an old jump or teleporting to a broadcast',t=>{
  const {u,command,ids:[a,b],later}=bench(t);
  assert.throws(()=>command(a,'go',{to:'fake',sector:GOAL}),/其他位置/);
  command(a,'jump',{ref:'memo0001'});later(30000);command(a,'jump',{ref:'memo0001'});
  assert.equal(u.pilot(a).sector,1);assert.equal(u.pilot(a).charges,0);
  assert.throws(()=>command(a,'jump'),/蓄能/);
  assert.throws(()=>command(a,'land'),/移居地/);
  for(const frontier of [0,3,12,13,14,15,16,33,70,360]){
    let q=0;
    const target=Math.min(GOAL,frontier+1);
    for(let i=0;i<target;i=jumpTarget(i,frontier))q++;
    assert.equal(quote(u.pilot(b),site(target,'home'),frontier).legs,q);
  }
});
test('last landing is one atomic world verdict even when two arrivals have identical clocks',t=>{
  const {u,command,ids:[a,b],later}=bench(t);
  for(const id of [a,b]){
    const p=u.pilot(id);p.sector=GOAL;p.site='garden';u.save(p);
  }
  command(b,'land');
  assert.throws(()=>command(a,'land'),/結束/);
  assert.equal(u.meta().winner,b);
  assert.throws(()=>u.register('後來者'),/結束/);
  later(DAY*100);assert.equal(u.feed().filter(e=>e.kind==='win').length,1);
});


test('direct world join, simultaneous name reservation, public broadcasts and offline roster on two sockets',async t=>{
  const host=buildServer({world:{path:':memory:'}});
  host.http.listen(0,'127.0.0.1');await once(host.http,'listening');
  t.after(()=>host.close());
  const base='127.0.0.1:'+host.http.address().port;
  function connect(){
    const w=new WebSocket('ws://'+base+'/universe',{origin:'http://'+base});
    const replies=[];
    w.on('message',data=>replies.push(JSON.parse(data)));
    async function read(check){
      for(let i=0;i<220;i++){
        const j=replies.findIndex(check);
        if(j>=0)return replies.splice(j,1)[0];
        await new Promise(resolve=>setTimeout(resolve,15));
      }
      throw Error('No response for '+check);
    }
    return {w,send:obj=>w.send(JSON.stringify(obj)),read};
  }
  const clients=[connect(),connect()];
  await Promise.all(clients.map(c=>c.read(m=>m.type==='world')));
  for(const c of clients)c.send({type:'enroll',name:'追星者',permanent:true});
  const replies=await Promise.all(clients.map(c=>c.read(m=>['identity','error'].includes(m.type))));
  assert.deepEqual(replies.map(q=>q.type).sort(),['error','identity']);
  const i=replies.findIndex(r=>r.type==='identity'),taken=clients[i],loser=clients[1-i];
  loser.send({type:'enroll',name:'北辰',permanent:true});
  await loser.read(e=>e.type==='identity');
  const roster=await taken.read(e=>e.type==='world'&&e.players.length===2);
  assert.ok(roster.players.every(p=>p.online));
  const log=await loser.read(e=>e.type==='feed'&&e.events.some(x=>x.actor===replies[i].id));
  assert.ok(log.events.every(e=>Number.isFinite(e.z)&&Number.isInteger(e.seq)));
  taken.w.close();await once(taken.w,'close');
  const away=await loser.read(m=>m.type==='world'&&m.players.some(p=>!p.online));
  assert.equal(away.players.length,2);
  const reload=connect();await reload.read(m=>m.type==='world');
  reload.send({type:'resume',badge:replies[i].badge});
  assert.equal((await reload.read(m=>m.type==='state')).me.name,'追星者');
  reload.send({type:'history',since:log.events[0].seq});
  const history=await reload.read(e=>e.historical);
  assert.ok(history.events.every(e=>e.seq>log.events[0].seq));
  reload.w.close();loser.w.close();
  assert.equal((await fetch('http://'+base+'/.universe/world.sqlite')).status,404);
});


test('four categories, equal scores share a rank and play hours can exceed a day',async()=>{
  const {categories,ranking,playTime}=await import('../game/voyage/shared.js');
  assert.deepEqual(Object.values(categories),['佔領星球','遊玩時數','資源數','摧毀玩家數']);
  const people=[{id:1,lands:3,played:1000,resources:73,kills:1},{id:2,lands:3,played:5000,resources:22,kills:0},{id:3,lands:2,played:1752,resources:72,kills:4}];
  assert.deepEqual(ranking(people,'lands').map(s=>s.rank),[1,1,3]);
  assert.deepEqual(ranking(people,'played').map(s=>s.rank),[1,2,2]);
  assert.deepEqual(Object.keys(categories).map(k=>ranking(people,k)[0].id),[1,2,1,3]);
  assert.equal(playTime(90*3600000+62459),'90:01:02');
});
test('deduplicate visible time across tabs and freeze closed sessions and the final verdict',async t=>{
  const {UniverseWire}=await import('../game/voyage/wire.mjs');
  let clock=1800000000000;
  const server=new UniverseWire({path:':memory:',now:()=>clock});
  t.after(()=>server.close());
  const v=server.store,id=v.register('一人一船').id;
  const one={id,visible:true},other={id,visible:true};
  server.connections.add(one);server.checkpoint();
  clock+=4000;server.connections.add(other);server.checkpoint();
  clock+=3000;one.visible=false;server.checkpoint();
  clock+=4000;other.visible=false;server.checkpoint();
  clock+=5000;server.checkpoint();
  assert.equal(v.roster()[0].played,11000);
  other.visible=true;server.checkpoint();
  clock+=3000;server.connections.clear();server.checkpoint();
  clock+=DAY*3;server.checkpoint();assert.equal(v.roster()[0].played,14000);
  server.connections.add(other);server.checkpoint();
  const p=v.pilot(id);p.sector=GOAL;p.site='garden';v.save(p);
  clock+=2100;v.command(id,{cmd:'land',ref:'verdict'});clock+=1000;server.checkpoint();
  assert.equal(v.roster()[0].played,16100);
});
test('planet tasks, hourly offline income, payout on takeover, transfer fees and ownership ranking',async t=>{
  const {price,HOUR}=await import('../game/voyage/shared.js');
  const {u,ids:[a,b],travel,command,later}=bench(t,2);
  travel([a,b],'moon');
  assert.throws(()=>command(a,'claim'),/先完成/);
  for(const id of [a,b])command(id,'mine');
  later(12500);command(a,'claim');
  assert.throws(()=>command(b,'claim'),/保護期/);
  const info=who=>u.roster().find(p=>p.id===who);
  assert.equal(info(a).lands,1);assert.equal(info(b).lands,0);
  const rate=info(a).income;
  assert.equal(info(a).resources,0);
  later(HOUR-1);assert.equal(info(a).resources,0);
  later(1);assert.equal(info(a).resources,rate);
  later(HOUR*4);assert.equal(u.state(a).me.bank,rate*5);
  assert.equal(u.state(a).me.bank,rate*5);
  const to=u.estates().find(t=>t.place==='home');
  const cost=price(u.pilot(a),to);
  command(a,'transfer',{land:to.key});assert.equal(u.pilot(a).bank,rate*5-cost);
  assert.equal(info(a).resources,rate*5-cost);
  later(HOUR*19);command(b,'claim');
  assert.equal(info(a).lands,0);assert.equal(info(b).lands,1);
  assert.equal(u.pilot(a).bank,rate*24-cost);
  later(HOUR*2);
  assert.equal(info(a).resources,rate*24-cost);
  assert.equal(info(b).resources,2*rate);
});
test('distance changes drive consumption and fare; bank affordability is checked server-side',async t=>{
  const {price,drive,transferPlan}=await import('../game/voyage/shared.js');
  const {u,ids:[a]}=bench(t,1);
  const p=u.pilot(a);let last=0;
  for(let i=1;i<=GOAL;i++){
    const dst=site(i,'moon');
    const plan=transferPlan(p,dst);
    assert.ok(plan.cost>last);assert.equal(price(p,dst),4+Math.ceil(plan.distance/50));last=plan.cost;
  }
  assert.equal(drive(1).fuel,18);assert.equal(drive(3).fuel,30);
  assert.ok(drive(4).food>drive(1).food);
  assert.equal(quote(p,site(3,'home'),22).fuel,drive(3).fuel);
  u.db.prepare('INSERT INTO holdings VALUES(?,?,?,?,?,?,?)').run('8-garden',8,'garden',a,3,u.now(),u.now());
  assert.throws(()=>u.command(a,{cmd:'transfer',land:'8-garden',ref:'cheat88',price:0}),/不足/);
  assert.equal(u.pilot(a).sector,0);
  assert.throws(()=>u.command(a,{cmd:'respawn',land:'8-garden',ref:'cheat99'}),/沒有待重建/);
  p.bank=2000;u.save(p);
  u.command(a,{cmd:'transfer',land:'8-garden',ref:'warp110'});
  assert.equal(u.pilot(a).bank,2000-price(p,site(8,'garden')));
  assert.equal(u.pilot(a).sector,8);
});
test('defeated player chooses a different human outpost and cannot replay the free trip',t=>{
  const {u,ids:[a,b],command,travel,later}=bench(t,2);
  u.db.prepare('INSERT INTO holdings VALUES(?,?,?,?,?,?,?)').run('5-moon',5,'moon',b,3,u.now(),u.now());
  travel([a,b],'echo');
  for(let i=0;i<3;i++){command(b,'attack',{target:a});later(4010)}
  assert.ok(u.pilot(a).rebuild);later(8000);
  assert.throws(()=>command(a,'respawn',{land:'6-moon'}),/已由人類/);
  command(a,'respawn',{land:'5-moon'});
  assert.equal(u.pilot(a).site,'moon');assert.equal(u.pilot(a).sector,5);
  assert.throws(()=>command(a,'respawn',{land:'previous'}),/沒有待重建/);
});


test('secret pact: mutual help, betrayal, earned grievance, public bounty and a single funded payout',t=>{
  const {u,ids:[a,b,c],travel,command,later}=bench(t);
  travel([a,b,c],'moon');
  command(b,'mine');later(12000);command(b,'supply');command(a,'scan');command(a,'scan');
  command(b,'help',{target:a});
  assert.equal(u.pilot(b).power,88);
  travel([a,b,c],'vein');
  assert.throws(()=>command(c,'post',{target:a,amount:12}),/曾背叛/);
  command(a,'offer',{target:b});command(b,'agree',{target:a});
  command(a,'decide',{decision:'take'});
  assert.equal(u.state(b).invitations[0].choice,null);
  assert.ok(!JSON.stringify(u.state(b)).includes('take'));
  assert.throws(()=>command(c,'attack',{target:a}),/射程/);
  assert.throws(()=>command(a,'decide',{decision:'share'}),/已封存/);
  command(b,'decide',{decision:'share'});
  assert.ok(u.feed().find(e=>e.kind==='betray'&&e.text.includes('救過自己')));
  assert.equal(u.pilot(a).cargo,60);assert.equal(u.pilot(b).cargo,0);
  assert.equal(u.roster().find(q=>q.id===b).resources,12);
  command(b,'post',{target:a,amount:12});
  assert.equal(u.pilot(b).bank,0);
  assert.equal(u.roster().find(q=>q.id===a).bounty,12);
  for(let i=0;i<3;i++){command(c,'attack',{target:a});later(4050)}
  assert.equal(u.pilot(c).bank,12);assert.equal(u.pilot(c).kills,1);
  assert.equal(u.roster().find(q=>q.id===a).bounty,0);
  assert.throws(()=>command(b,'post',{target:a,amount:12}),/曾背叛/);
});
test('both crews may honour the pact or suffer mutual ruin; no duplicate settlement',t=>{
  const {u,ids:[a,b],travel,command,later}=bench(t,2);
  const split=choice=>{
    command(a,'offer',{target:b});command(b,'agree',{target:a});
    command(a,'decide',{decision:choice});command(b,'decide',{decision:choice});
  };
  travel([a,b],'vein');
  split('share');
  assert.equal(u.pilot(a).cargo,36);assert.equal(u.pilot(b).cargo,36);
  assert.throws(()=>split('share'),/冷卻/);
  later(1800100);split('take');assert.equal(u.pilot(a).hp,28);assert.equal(u.pilot(b).hp,28);
  later(1800100);split('take');
  for(const id of [a,b]){
    assert.equal(u.pilot(id).deaths,1);assert.equal(u.pilot(id).kills,0);assert.ok(!u.pilot(id).paired);
  }
  assert.equal(u.feed().filter(e=>e.kind==='betray').length,2);
});
test('declining to answer a salvage link cannot freeze another player or steal from them',t=>{
  const {u,ids:[a,b],travel,command,later}=bench(t,2);
  travel([a,b],'echo');
  command(b,'offer',{target:a});
  command(a,'agree',{target:b});
  command(b,'decide',{decision:'take'});
  later(35000);
  assert.equal(u.pilot(a).paired,0);assert.equal(u.pilot(b).cargo,0);
  assert.throws(()=>command(a,'decide',{decision:'share'}),/可分配/);
  command(a,'go',{to:'home'});
});


function boxRun(t){
  const ctx=bench(t),{u,ids:[a,b,c],travel,command}=ctx;
  const {place,serial}=u.box.read();
  travel([a,b,c],place);
  const signal=(id,cmd,target)=>command(id,cmd,{serial,target});
  const take=(owner=a)=>signal(owner,'recoverBox');
  const plan=()=>{
    take();signal(b,'offerGuard',a);
    assert.equal(u.state(c).guardOffers.length,0);
    assert.equal(u.state(a).guardOffers[0].id,b);
    assert.ok(!('offers' in u.box.public()));
    signal(a,'guardBox',b);
  };
  return {...ctx,a,b,c,take,signal,plan};
}
test('one contested recorder: the escort protects against incoming fire; committed delivery pays once and only once',t=>{
  const {u,command,plan,take,a,b,c,go,later}=boxRun(t);
  plan();
  assert.throws(()=>take(c),/已/);
  assert.equal(u.pilot(a).power,92);assert.equal(u.pilot(b).power,90);
  assert.throws(()=>go(b,'garden'),/護航中/);
  assert.throws(()=>go(a,'garden'),/穩定/);
  assert.throws(()=>command(c,'offer',{target:b}),/運送黑盒/);
  command(c,'attack',{target:a});
  assert.equal(u.pilot(a).hp,78);
  later(22000);
  assert.equal(u.pilot(a).hp,43);
  later(9800);go(a,'garden');later(26000);
  assert.equal(u.pilot(a).bank,120);assert.equal(u.pilot(b).bank,90);assert.equal(u.pilot(c).bank,0);
  assert.equal(u.box.read().paid,a);assert.equal(u.box.read().carrier,0);
  assert.equal(u.state(b).relationships.find(r=>r.actor===a).escorts,1);
  assert.throws(()=>take(c),/送回/);
  later(20000);assert.equal(u.pilot(a).bank,120);assert.equal(u.pilot(b).bank,90);
});
test('escort can defect, a disconnected carrier can lose the recorder and a third ship can deliver it',t=>{
  const {u,command,plan,take,a,b,c,go,later,online}=boxRun(t);
  plan();
  command(b,'attack',{target:a});
  assert.equal(u.box.read().guard,0);
  assert.equal(u.pilot(a).hp,64);assert.ok(u.feed().find(e=>e.kind==='betray'&&e.target===a&&e.actor===b));
  online.delete(a);later(20200);
  assert.ok(u.pilot(a).rebuild);assert.equal(u.pilot(b).kills,0);
  assert.equal(u.box.read().carrier,0);
  take(c);
  later(16000);command(c,'shield');later(16200);
  assert.equal(u.pilot(c).hp,92);
  go(c,'garden');later(25000);
  assert.equal(u.pilot(c).bank,180);assert.equal(u.pilot(c).core,1);
  assert.equal(u.pilot(b).bank,0);assert.equal(u.pilot(a).bank,0);
});
test('a carrier cannot use another job, hide by disconnecting or replay a capture after turnover',t=>{
  const {u,command,a,b,c,go,take,later,online}=boxRun(t);
  take();
  assert.throws(()=>command(a,'mine'),/黑盒/);
  assert.throws(()=>go(a,'home'),/穩定/);
  online.delete(a);
  assert.ok(u.state(b,online).nearby.some(t=>t.id===a));
  command(c,'attack',{target:a});later(4001);command(c,'attack',{target:a});later(4001);command(c,'attack',{target:a});
  assert.equal(u.pilot(c).kills,1);
  take(b);later(1250000);
  assert.equal(u.box.read().carrier,0);
  assert.throws(()=>take(b),/本期/);
});

test('public commitments do not prevent defection but breaking one leaves a lasting record',t=>{
  const {u,ids:[a,b,c],command,travel,later}=bench(t);
  assert.throws(()=>command(a,'signal',{kind:'arb'}),/未知/);
  travel([a,b,c],'vein');
  command(a,'signal',{kind:'peace'});
  assert.equal(u.roster().find(p=>p.id===a).radio.kind,'peace');
  assert.throws(()=>command(a,'signal',{kind:'sos'}),/有效時間/);
  command(a,'attack',{target:c});
  assert.equal(u.roster().find(p=>p.id===a).broken,1);
  assert.equal(u.state(c).relationships.find(r=>r.actor===a).steals,1);
  later(27000);
  command(a,'signal',{kind:'share'});command(a,'offer',{target:b});command(b,'agree',{target:a});
  command(a,'decide',{decision:'take'});assert.equal(u.roster().find(p=>p.id===a).broken,1);
  command(b,'decide',{decision:'share'});
  const q=u.roster().find(p=>p.id===a);
  assert.equal(q.broken,2);assert.equal(q.history.steals,2);
  assert.equal(u.feed().filter(e=>e.kind==='betray'&&e.text.includes('違背')).length,2);
});

test('a returning pilot can read a lost-planet report even after a busy day, and heat has a real 30 minute window',t=>{
  const {u,ids:[a,b],command,later,travel}=bench(t,2);
  travel([a,b],'moon');
  command(a,'mine');command(b,'mine');later(12100);command(a,'claim');
  const hourly=u.roster().find(q=>q.id===a).income;
  u.log.depart(a);later(DAY);command(b,'claim');
  const name=site(0,'moon');
  for(let i=0;i<180;i++)u.emit('notice',name,'模擬公頻',u.now(),{actor:b});
  assert.equal(u.feed().some(e=>e.target===a),false);
  const {recent,away}=u.log.brief(a);
  assert.equal(recent[0].target,a);assert.equal(recent[0].kind,'claim');
  assert.equal(away.messages,1);assert.equal(away.oldLands,1);assert.equal(away.lands,0);
  assert.equal(away.amount,hourly*24);
  const messages=u.log.latest(b),older=u.log.latest(b,messages.at(-1).seq);
  assert.equal(messages.length,60);assert.equal(older.length,60);assert.ok(older[0].seq<messages.at(-1).seq);
  travel([a,b],'echo');command(b,'attack',{target:a});
  assert.equal(u.log.activity().find(r=>r.place==='echo').shots,1);
  later(1800001);assert.ok(!u.log.activity().some(r=>r.place==='echo'));
});

test('regional fuel and food, distinct planet tasks, refit pricing, and a paid port credited to the owner',async t=>{
  const {supplyPlan,region}=await import('../game/voyage/ships.js');
  const {mission}=await import('../game/voyage/shared.js');
  const {u,command,travel,ids:[a,b],later}=bench(t);
  for(const id of [a,b])command(id,'jump');
  later(31000);
  assert.equal(u.pilot(a).sector,1);
  assert.throws(()=>command(a,'supply'),/更多/);
  const offset=quote(u.pilot(a),site(1,'moon'),1);
  travel([a,b],'moon');command(a,'mine');later(12001);
  const once=u.pilot(a);
  assert.equal(once.fuel,Math.min(100,82-offset.fuel+region(1).fuel));
  assert.equal(once.food,17);
  assert.equal(mission(once,site(1,'moon')).done,false);
  assert.throws(()=>command(a,'claim'),/任務/);
  command(a,'mine');later(12001);
  command(a,'claim');assert.equal(u.roster().find(p=>p.id===a).lands,1);
  assert.throws(()=>command(b,'restock'),/不足/);
  for(let i=0;i<4;i++){command(b,'mine');later(12001)}
  const before=u.pilot(b),plan=supplyPlan(before,site(1,'moon'));
  assert.ok(plan.fee>4);
  command(b,'restock');
  assert.equal(u.pilot(b).food,20);assert.equal(u.pilot(b).fuel,100);
  assert.equal(u.pilot(b).bank,before.cargo-plan.fee);
  assert.equal(u.pilot(a).bank,Math.floor(plan.fee/4));
  const plain=quote(u.pilot(b),site(1,'vein'),1);
  assert.throws(()=>command(a,'refit',{rig:'rail',cost:0}),/足夠/);
  assert.throws(()=>command(b,'refit',{rig:'none'}),/改裝/);
  command(b,'refit',{rig:'saver',cost:0});
  assert.equal(u.pilot(b).bank,before.cargo-plan.fee-16);
  const route=quote(u.pilot(b),site(1,'vein'),1);
  assert.ok(route.fuel<plain.fuel&&route.seconds>plain.seconds);
  // With a fourth, lower-yield ice run this captain is one credit short.
  assert.equal(u.pilot(b).bank,17);
  travel([b],'vein');command(b,'scan');command(b,'mine');later(12001);
  assert.ok(u.pilot(b).cargo>1);
  travel([b],'home');
  command(b,'claim');assert.equal(u.pilot(b).fuel,100-route.fuel-quote({sector:1,site:'vein',rig:'saver'},site(1,'home'),1).fuel);
});
test('refits change exposure and firepower without disabling the target’s counterplay',async t=>{
  const {u,ids:[a,b],command,travel,later}=bench(t);
  for(const [id,rig] of [[a,'rail'],[b,'armour']]){
    const p=u.pilot(id);p.bank=32;u.save(p);
    command(id,'refit',{rig});
  }
  travel([a,b],'echo');
  command(a,'attack',{target:b});assert.equal(u.pilot(a).power,83);assert.equal(u.pilot(b).hp,58);
  later(4020);assert.throws(()=>command(a,'attack',{target:b}),/6.5/);
  command(b,'shield');later(2600);command(a,'attack',{target:b});
  assert.equal(u.pilot(b).hp,51);
  later(8200);command(a,'attack',{target:b});later(6700);command(a,'attack',{target:b});
  assert.equal(u.pilot(b).rig,'standard');assert.equal(u.pilot(b).deaths,1);
});
test('the complete 384-stage route is navigable with renewable resources and one award',t=>{
  const {u,command,go,ids:[a],later}=bench(t,1);
  const travel=([pilot],to)=>{go(pilot,to);later(33000)};
  let visited=0,resupplies=0;
  for(let i=0;i<GOAL;i++){
    let p=u.pilot(a);
    if(p.food<=4){travel([a],'garden');command(a,'supply');p=u.pilot(a)}
    if(p.fuel<36){
      travel([a],'moon');
      if(u.pilot(a).power<6||u.pilot(a).cargo>=120)command(a,'supply');
      command(a,'mine');later(13000);resupplies++;
    }
    command(a,'jump');later(31000);visited++;
    assert.equal(u.pilot(a).sector,i+1);
    if(i!==GOAL-1)later(DAY);
  }
  assert.ok(resupplies>90);assert.equal(visited,384);
  if(u.pilot(a).fuel<30){
    travel([a],'moon');if(u.pilot(a).cargo||u.pilot(a).power<6)command(a,'supply');
    command(a,'mine');later(13000);
  }
  travel([a],'garden');
  if(u.pilot(a).power<8)command(a,'supply');
  command(a,'land');assert.equal(u.meta().winner,a);
});

test('promises are optional, immutable and public; actual energy remains secret until settlement',t=>{
  const {u,ids:[a,b],command,enter,coop}=bench(t,2);
  enter();command(a,'promise',{cells:2});
  assert.throws(()=>command(a,'promise',{cells:1}),/一次/);
  coop(a,'link','hold');
  const view=u.state(b).raid;
  assert.equal(view.members[0].promised,2);assert.ok(!JSON.stringify(view).includes('hold'));
  assert.equal(u.roster()[0].broken,0);
  coop(b,'fire');
  assert.equal(u.pilot(a).broken,1);
  assert.equal(u.state(b).relationships.find(r=>r.actor===a).grievance,u.now());
  assert.equal(u.state(b).raid.members[0].promised,null);
  assert.ok(u.feed().some(e=>e.kind==='betray'&&e.actor===a));
});
test('the four boss rules require distinct cooperation and scale from pairs to eight',async()=>{
  const {arena,admit,beginCoop,choose,resolve,snapshot,required}=await import('../game/voyage/encounter.js');
  for(let species=0;species<4;species++)for(let count=2;count<=8;count++){
    const a=arena(species,0);
    for(let i=1;i<=count;i++)admit(a,{id:i,name:'船長'+i},0);
    beginCoop(a,1);
    let round=0;
    while(a.stage==='together'&&round<4){
      const toHoard=2*count-required(a);
      for(const q of a.group){
        const role=q.id>2?'aid':(q.id+round)%2?'fire':'link';
        if(species===1&&round===1&&q.id===1)assert.equal(choose(a,q.id,{role:'fire',bid:'share'}),false);
        const bid=q.id===1?(toHoard===1?'hold':'steal'):'share';
        assert.ok(choose(a,q.id,{role,bid}));
      }
      const outcome=resolve(a,++round*1000);assert.equal(outcome.defeated.length,0);
    }
    assert.equal(round,species===2?3:2);assert.equal(a.stage,'duel');
    const first=1;
    for(const q of a.group)choose(a,q.id,{move:q.id===first?'rush':'guard'});
    const outcome=resolve(a,9000);
    assert.equal(outcome.winner.id,first);assert.equal(outcome.defeated.length,count-1);
  }
  const whale=arena(3,0);admit(whale,{id:1});admit(whale,{id:2});beginCoop(whale,0);
  choose(whale,1,{role:'link',bid:'share'});choose(whale,2,{role:'fire',bid:'share'});
  resolve(whale,25000);assert.equal(whale.boss,2);assert.equal(snapshot(whale,1).members[0].hp,58);
});

test('jump rings: real turn time, one pickup per wave, idempotence, centre lane safety and failed steering',t=>{
  const {u,ids:[a,b],command,later}=bench(t,2);
  command(a,'jump');command(b,'jump');
  const j=u.pilot(a).job;
  for(const wave of j.route.waves){
    assert.equal(wave.lanes.filter(row=>row==='cargo').length,1);
    assert.equal(wave.lanes[4],'');
  }
  const aim=(gate,kind,ref)=>command(a,'steer',{start:j.start,gate,lane:j.route.waves[gate].lanes.indexOf(kind),ref});
  aim(0,'cargo','once0000');aim(0,'cargo','once0000');
  later(5050);assert.equal(u.pilot(a).cargo,7);
  assert.throws(()=>aim(0,'fuel','stale000'),/通過/);
  assert.throws(()=>command(a,'steer',{gate:1,lane:-1,start:j.start}),/有效航道/);
  aim(1,'rock','rockin01');later(4300);
  assert.equal(u.pilot(a).hp,86);
  later(4190);aim(2,'fuel','fuel0002');later(190);
  assert.equal(u.pilot(a).fuel,82);
  aim(3,'cargo','cargo003');later(30000);
  assert.equal(u.pilot(a).cargo,14);assert.equal(u.pilot(a).hp,86);assert.equal(u.pilot(b).hp,100);
  assert.equal(u.pilot(b).cargo,0);assert.equal(u.pilot(b).sector,1);assert.equal(u.pilot(a).job,null);
  assert.throws(()=>aim(3,'cargo','late0004'),/通過/);
});
test('during a server restart a committed direction is resolved exactly once regardless of elapsed time',t=>{
  const dir=mkdtempSync(join(tmpdir(),'voyage-jump-')),path=join(dir,'world.db');
  t.after(()=>rmSync(dir,{force:true,recursive:true}));
  let now=1887777000000;
  const v=new Voyage({path,now:()=>now});const id=v.register('司南').id;
  v.command(id,{cmd:'jump',ref:'firststep'});
  const j=v.pilot(id).job;
  const lane=j.route.waves[0].lanes.indexOf('cargo');
  v.command(id,{cmd:'steer',start:j.start,lane,gate:0,ref:'firstroll'});
  v.close();now+=86400000;
  const w=new Voyage({path,now:()=>now});
  try{
    w.tick();w.tick();assert.equal(w.pilot(id).cargo,7);assert.equal(w.pilot(id).sector,1);
    assert.equal(w.feed().filter(e=>e.kind==='first').length,1);
  }finally{w.close()}
});

test('sealed duel proposal is visible only to the pair until exposed. Stale actions and forged invitations are rejected',t=>{
  const {u,ids:[a,b,c],command,enter,coop,duel}=bench(t);
  enter();
  for(let i=0;i<2;i++){coop(a,'link');coop(b,'fire');coop(c,'aid')}
  const state=id=>u.state(id).raid;
  const turn=[state(a).stage,state(a).round,state(a).until].join('/');
  assert.throws(()=>command(a,'conspire',{with:a,target:c,turn}),/密約/);
  command(a,'conspire',{with:b,target:c,turn});
  assert.deepEqual(state(a).me.plots,state(b).me.plots);
  assert.equal(state(c).me.plots.length,0);
  assert.equal(u.feed().filter(e=>e.kind==='plot').length,0);
  assert.throws(()=>command(c,'replyPlot',{from:a,answer:'expose',turn}),/密約/);
  command(b,'replyPlot',{from:a,answer:'expose',turn});
  assert.ok(state(c).alerts[0].includes('紅隼'));
  assert.ok(u.log.latest(c).some(e=>e.kind==='plot'));
  assert.throws(()=>command(b,'replyPlot',{from:a,answer:'agree',turn}),/密約/);
  assert.throws(()=>command(a,'conspire',{with:c,target:b,turn}),/密約/);
  duel(a,'guard');duel(b,'guard');duel(c,'guard');
  assert.throws(()=>command(b,'order',{move:'rush',turn}),/回合/);
  assert.throws(()=>command(b,'replyPlot',{from:a,answer:'agree',turn}),/回合/);
});
test('a signatory is free to steal the escape capsule but betrayal appears in both the log and a permanent relationship',t=>{
  const {u,ids:[a,b,c],command,enter,coop,duel}=bench(t);
  enter();
  for(let i=0;i<2;i++){coop(a,'link');coop(b,'fire');coop(c,'aid')}
  const stage=u.state(a).raid,turn=[stage.stage,stage.round,stage.until].join('/');
  command(a,'conspire',{with:b,target:c,turn});
  command(b,'replyPlot',{from:a,answer:'agree',turn});
  assert.equal(u.state(c).raid.me.plots.length,0);
  assert.equal(u.state(a).raid.me.plots[0].status,'signed');
  duel(a,'rush');duel(b,'shot',c);
  assert.ok(!JSON.stringify(u.state(c).raid).includes('rush'));
  duel(c,'guard');
  assert.ok(u.pilot(b).rebuild&&u.pilot(c).rebuild&&!u.pilot(a).rebuild);
  assert.equal(u.pilot(a).broken,1);
  assert.equal(u.state(b).relationships.find(d=>d.actor===a).steals,1);
  assert.ok(u.log.latest(b).some(e=>e.kind==='betray'&&e.text.includes('密約')));
  const recap=u.log.latest(c).find(e=>e.recap);
  assert.equal(recap.winner,a);
  assert.ok(recap.recap.at(-1).lines.some(line=>line.includes('密約')));
});

test('on restart all deadlines interleave by time, including new waves, black-box pulses and first arrival',t=>{
  const {u,ids:[early,fast,carrier,miner],command,later}=bench(t,4);
  const box=u.box.read();
  for(const [id,place] of [[carrier,box.place],[miner,'moon']]){
    const q=u.pilot(id);q.site=place;u.save(q);
  }
  const p=u.pilot(early);p.rig='saver';u.save(p);
  command(early,'jump');
  command(carrier,'recoverBox',{serial:box.serial});
  later(2500);
  command(fast,'jump');
  command(miner,'mine');
  const last=u.latest(),start=u.now();
  later(2*DAY);
  const records=u.feed({since:last});
  assert.deepEqual(records.map(e=>e.at),records.map(e=>e.at).sort((a,b)=>a-b));
  assert.equal(records[0].actor,miner);
  assert.equal(records.find(e=>e.kind==='first').actor,fast);
  assert.equal(records.find(e=>e.kind==='first').at,start+30000);
  assert.equal(records.filter(e=>e.actor===carrier&&e.kind==='loss').length,1);
  assert.equal(u.pilot(carrier).hp,35);
  assert.equal(u.pilot(early).sector,1);
  assert.equal(u.tick(),false);
});


test('a pilot can meet a friend at an intermediate system, paying exactly the route quoted, never skipping ahead of the wave',t=>{
  const {u,ids:[a],command,later}=bench(t,1);
  u.db.prepare('UPDATE universe SET frontier=46,epoch=?').run(u.now()-50*DAY);
  const p=u.pilot(a);
  const q=quote(p,site(2,'home'),46);
  assert.deepEqual([q.first,q.legs,q.food,q.fuel,q.seconds],[2,1,2,24,30]);
  assert.equal(quote(p,site(4,'home'),46).legs,2);
  assert.throws(()=>command(a,'jump',{to:4}),/範圍/);
  assert.throws(()=>command(a,'jump',{to:1.5}),/範圍/);
  assert.throws(()=>command(a,'jump',{to:2,expected:{source:'0-home',fee:18,previous:2}}),/重新確認/);
  command(a,'jump',{to:q.first,expected:{source:'0-home',fee:q.fuel,previous:q.food}});
  later(q.seconds*1000);
  const after=u.pilot(a);assert.deepEqual([after.sector,after.food,after.fuel],[2,18,76]);
  assert.equal(u.meta().frontier,46);
});

test('a stale purchase confirmation never spends from another port or changes an unexpected refit',t=>{
  const {u,ids:[a,b],command}=bench(t,2);
  u.db.prepare('INSERT INTO holdings VALUES(?,?,?,?,?,?,?)').run('8-garden',8,'garden',b,3,u.now(),u.now());
  const p=u.pilot(a);p.bank=2000;p.food=8;u.save(p);
  const transfer={land:'8-garden',expected:{source:'0-home',fee:2}};
  assert.throws(()=>command(a,'transfer',transfer),/重新確認/);
  const refit={rig:'saver',expected:{source:'0-home',fee:16,previous:'standard'}};
  command(a,'refit',refit);
  assert.throws(()=>command(a,'refit',{rig:'rail',expected:{source:'0-home',fee:30,previous:'standard'}}),/重新確認/);
  assert.equal(u.pilot(a).bank,1984);
  command(a,'transfer',{land:'8-garden'});
  const bank=u.pilot(a).bank,owner=u.pilot(b).bank;
  const q=u.pilot(a);q.fuel=5;u.save(q);
  assert.throws(()=>command(a,'restock',{expected:{source:'8-garden',fee:5,previous:b}}),/重新確認/);
  assert.throws(()=>command(a,'restock',{expected:{source:'8-garden',fee:20,previous:a}}),/重新確認/);
  assert.equal(u.pilot(a).bank,bank);assert.equal(u.pilot(b).bank,owner);
});

test('voluntary joint CPU fill uses the lowest ceiling, human seats take priority, and an old roster cannot launch a changed party',t=>{
  const {u,ids:[a,b,c],travel,command}=bench(t,3);
  travel([a,b,c],'boss');
  for(const id of [a,b])command(id,'joinRaid',{consent:true});
  for(const size of [-1,1,9,2.01,'8'])assert.throws(()=>command(a,'fillRaid',{size}),/八艘/);
  command(a,'fillRaid',{size:8});command(b,'fillRaid',{size:4});
  const seats=a+':8/'+b+':4';
  command(c,'joinRaid',{consent:true});
  assert.throws(()=>command(a,'beginRaid',{seats}),/名單/);
  command(c,'fillRaid',{size:5});command(a,'beginRaid');
  const crew=u.state(a).raid.members;
  assert.equal(crew.length,4);assert.equal(crew.at(-1).id,-1);
  assert.ok(crew.slice(0,3).every(q=>q.id>0));assert.equal(u.roster().length,3);
  assert.ok(crew.at(-1).name.includes('電腦'));
  assert.throws(()=>command(a,'fillRaid',{size:8}),/有效指令/);
});

test('when a crew member declined support no computer joins a public gathering',t=>{
  const {u,ids:[a,b],travel,command}=bench(t,2);
  travel([a,b],'boss');
  for(const id of [a,b])command(id,'joinRaid',{consent:true});
  command(a,'fillRaid',{size:8});command(a,'beginRaid');
  assert.equal(u.raid(0).group.length,2);
});

test('a solo pilot may win a computer-assisted duel. No phantom players, kills, debts, loot, identities or titles are created',t=>{
  const {u,ids:[a],travel,command,coop,duel}=bench(t,1);
  travel([a],'boss');command(a,'joinRaid',{consent:true});
  assert.throws(()=>command(a,'beginRaid'),/至少/);
  command(a,'fillRaid',{size:2});command(a,'beginRaid');
  coop(a,'fire','hold');coop(a,'fire','steal');
  assert.equal(u.state(a).raid.stage,'duel');
  assert.equal(u.state(a).raid.members[1].role,'');
  assert.equal(u.state(a).raid.me.energy,3);
  duel(a,'guard');duel(a,'shot',-1);
  const p=u.pilot(a);
  assert.equal(u.raid(0),undefined);assert.equal(p.kills,0);
  assert.equal(p.core,1);assert.equal(p.cargo,32);assert.equal(p.deaths,0);
  assert.equal(u.roster().length,1);assert.equal(u.pilot(-1),undefined);
  assert.equal(u.social.ties(a).length,0);
  const recap=u.log.latest(a).find(e=>e.recap);
  assert.ok(recap.assisted);assert.equal(recap.winner,a);
  assert.deepEqual(recap.participants,[a]);assert.equal(recap.recap.length,4);
  assert.equal(u.state(a).wrecks.length,0);
});
test('a CPU pact stays secret and an unattended eight ship raid reaches a final result even if the human is destroyed first',t=>{
  for(const size of [3,8]){
    const {u,ids:[a],travel,command,coop,later}=bench(t,1);
    travel([a],'boss');command(a,'joinRaid',{consent:true});
    command(a,'fillRaid',{size});command(a,'beginRaid');
    coop(a,'aid');coop(a,'aid');
    const r=u.state(a).raid;
    const [proposal]=r.me.plots;
    assert.equal(proposal.from,-1);assert.equal(proposal.to,a);assert.ok(proposal.target<0);
    const turn=[r.stage,r.round,r.until].join('/');
    command(a,'replyPlot',{from:-1,answer:'agree',turn});
    assert.equal(u.state(a).raid.me.plots[0].status,'signed');
    later(PHASE_MS*10);
    assert.ok(!u.raid(0));assert.ok(u.pilot(a).rebuild);assert.equal(u.pilot(a).kills,0);
    assert.equal(u.social.ties(a).length,0);
    const report=u.log.latest(a).find(e=>e.recap);
    assert.ok(report.assisted&&report.recap.length>=3);
    assert.equal(u.roster().length,1);
  }
});

test('persistent battle panel renders from actual personal snapshots from gathering to sealed orders and after-action logs',async t=>{
  const {inspect}=await import('../game/voyage/views.js');
  const {afterAction}=await import('../game/voyage/replay.js');
  const {u,ids:[a],travel,command,coop,duel}=bench(t,1);
  const read=()=>{
    const state=u.state(a),me=state.me;
    return {sector:me.sector,point:me.site,me,state,now:u.now,world:{meta:u.meta(),players:u.roster()},
      orders:{role:'aid',bid:'share',target:-1,move:'shot'}};
  };
  travel([a],'boss');command(a,'joinRaid',{consent:true});
  assert.match(inspect(read()),/電腦補位/);
  command(a,'fillRaid',{size:3});assert.match(inspect(read()),/2 電腦/);
  command(a,'beginRaid');assert.match(inspect(read()),/支援隊友/);
  coop(a,'aid');coop(a,'aid');
  assert.match(inspect(read()),/電腦·灰羽/);
  const r=read().state.raid;
  command(a,'replyPlot',{answer:'agree',from:-1,turn:[r.stage,r.round,r.until].join('/')});
  assert.match(inspect(read()),/約定集火/);
  duel(a,'rush');
  const result=u.log.latest(a).find(e=>e.recap);
  const recap=afterAction(read(),result);
  assert.match(recap,/電腦·灰羽/);
  assert.ok(!recap.includes('人類共用'));
});

test('an apology moves existing bank assets once even to an offline captain. It cannot erase a later grievance, an old bounty, or the shared record',t=>{
  const {u,ids:[a,b,c],command,online}=bench(t);
  const alpha=u.pilot(a),bravo=u.pilot(b);
  alpha.bank=120;bravo.bank=36;u.save(alpha);u.save(bravo);
  const tie=()=>u.social.ties(a).find(r=>r.actor===a&&r.other===b);
  const steal=()=>u.social.record(a,b,'steal',u.now());
  assert.throws(()=>command(a,'apologize',{target:b,revision:0,amount:36}),/已改變/);
  steal();
  const first=tie().revision;
  command(b,'post',{target:a,amount:12});
  assert.throws(()=>command(a,'apologize',{target:b,revision:first,amount:36}),/已改變/);
  steal();online.delete(b);
  const offer={target:b,amount:36,revision:tie().revision};
  assert.throws(()=>command(a,'apologize',{...offer,amount:-36}),/賠償/);
  command(a,'apologize',{...offer,ref:'transferG'});
  command(a,'apologize',{...offer,ref:'transferG'});
  assert.throws(()=>command(a,'apologize',offer),/賠償/);
  assert.equal(u.pilot(a).bank,84);assert.equal(u.pilot(b).bank,60);
  assert.throws(()=>command(c,'forgive',{target:a,revision:offer.revision}),/已改變/);
  steal();online.add(b);
  assert.throws(()=>command(b,'forgive',{target:a,revision:offer.revision}),/已改變/);
  command(a,'apologize',{...offer,revision:tie().revision,amount:12});
  command(b,'forgive',{target:a,revision:tie().revision});
  assert.equal(tie().steals,3);assert.equal(tie().forgiven,1);assert.equal(tie().paid,48);
  assert.equal(u.pilot(a).bank+u.pilot(b).bank,144);
  assert.equal(u.social.hunted().get(a),12);
  assert.deepEqual(u.log.together(a,b).map(e=>e.kind),['mercy','apology','apology','bounty']);
  assert.deepEqual(u.log.together(b,c),[]);
  assert.equal(u.log.together(b,a,u.log.together(a,b)[1].seq).length,2);
});

test('a busy channel pages by sequence, finds old boss reports and keeps bounded personal and public browser history',async t=>{
  const {u,ids:[a,b]}=bench(t,2);
  const {newest,groups,eventOK,GLOBAL_PAGE}=await import('../game/voyage/archive.js');
  const site0=site(0,'vein'),now=u.now();
  const fullLog=[];
  u.tx(()=>{
    for(let i=0;i<920;i++){
      const kind=['attack','kill','betray','gain','trust','rare','boss','duel','claim','apology'][i%10];
      u.emit(kind,site0,'記錄 '+i,now+i,{actor:i%3?b:a,...(kind==='rare'?{participants:[b,a],recap:[]}: {})});
    }
  });
  for(let before=Number.MAX_SAFE_INTEGER;;){
    const page=u.log.page(a,'all',before);
    fullLog.push(...page.events);
    if(!page.more)break;
    before=page.events.at(-1).seq;
  }
  assert.equal(fullLog.length,u.latest());
  for(const filter of Object.keys(groups)){
    const seen=[],expected=fullLog.filter(e=>eventOK(e,filter)).map(e=>e.seq);
    for(let first=Number.MAX_SAFE_INTEGER;;){
      const p=u.log.page(a,filter,first);seen.push(...p.events.map(e=>e.seq));
      if(!p.more)break;
      first=p.events.at(-1).seq;
    }
    assert.deepEqual(seen,expected);
  }
  const records=new Map();
  for(const item of fullLog.slice().reverse())newest(records,[item],GLOBAL_PAGE);
  assert.equal(records.size,GLOBAL_PAGE);assert.deepEqual([...records.keys()].reverse(),fullLog.slice(0,GLOBAL_PAGE).map(e=>e.seq));
  assert.deepEqual(u.log.page(a,'my',Number.MAX_SAFE_INTEGER).events,u.log.latest(a));
  assert.equal(u.log.page(a,'boss',null).events.length,0);
});

test('three fresh finds per pilot and site, then less cargo without starving the ship or exhausting a newcomer’s ice',async t=>{
  const {extraction}=await import('../game/voyage/ships.js');
  const {u,ids:[a,b],command,travel,later}=bench(t);
  travel([a,b],'moon');
  const ice=site(0,'moon');
  for(const [i,amount] of [12,12,12,6,3,1,1].entries()){
    const p=u.pilot(a);
    p.fuel=2;u.save(p);
    const estimate=extraction(p,ice,u.meta(),false);
    assert.equal(estimate.fresh,Math.max(0,3-i));
    assert.equal(estimate.amount,amount);
    command(a,'mine',{survey:{amount,risk:0,source:'0-moon'}});
    if(i===4)command(b,'mine');
    later(12002);
    assert.equal(u.pilot(a).cargo,p.cargo+amount);
    assert.equal(u.pilot(a).fuel,38);
  }
  assert.equal(u.pilot(b).cargo,12);
  assert.equal(extraction(u.pilot(a),site(1,'moon'),u.meta(),false).fresh,3);
  assert.equal(extraction(u.pilot(a),site(0,'vein'),u.meta(),false).amount,60);
  assert.equal(u.pilot(a).cargo,47);
  command(a,'claim');
  assert.equal(extraction(u.pilot(a),ice,u.meta(),false).amount,1);
  const limit=u.meta().pulse;
  later(limit-u.now()-7000);
  command(a,'mine');later(8000);
  assert.ok(u.meta().pulse>limit);
  assert.equal(u.pilot(a).job.amount,1);
  later(4100);
  assert.equal(u.pilot(a).cargo,36);
  assert.equal(extraction(u.pilot(a),ice,u.meta(),false).fresh,3);
  command(a,'mine');later(12001);
  assert.equal(u.pilot(a).cargo,48);
});
test('a stale harvest estimate cannot spend power or a survey. A nearly full ship collects only its free space',t=>{
  const {u,ids:[a],command,travel,later}=bench(t,1);
  travel([a],'vein');command(a,'scan');
  const p=u.pilot(a);p.cargo=115;u.save(p);
  const survey={amount:5,risk:3.5,source:'0-vein'};
  later(60001);
  for(const q of [survey,{...survey,risk:10,amount:60},{...survey,risk:10,source:'0-moon'}]){
    assert.throws(()=>command(a,'mine',{survey:q}),/採集預估/);
    assert.equal(u.pilot(a).power,p.power);
    assert.equal(u.pilot(a).samples,undefined);
  }
  const ref='single-ore';
  for(let n=0;n<2;n++)command(a,'mine',{ref,survey:{...survey,risk:10}});
  later(13000);
  const q=u.pilot(a);
  assert.equal(q.cargo,120);
  assert.equal(q.samples.sites['0-vein'],1);
  assert.equal(q.power,p.power-6);
});
