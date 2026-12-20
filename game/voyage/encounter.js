// Two simultaneous decisions. Fleet orders are visible. Energy split, caches,
// aim and retreat plans are private until the server resolves the turn.
import {privatePlots,settlePlots} from './plot.js';
export const PHASE_MS=25000;
export const roles={
  link:'接通護盾',fire:'炮擊核心',aid:'支援隊友'
};
export const bids={share:'全數供能',hold:'私藏一格',steal:'截留兩格'};
export const moves={shot:'開火',guard:'反射護盾',pierce:'穿盾炮',rush:'搶奪艙門'};
export const species=s=>[
  {shields:2,rule:'護盾與炮擊缺一不可。供能達標即可破盾，多餘能源可以留給自己。'},
  {shields:2,switch:true,rule:'每次破盾後，剛才接盾或開炮的人下一輪必須換崗。支援者可繼續支援。'},
  {shields:3,nest:true,rule:'母巢有三層護盾。三人以上迎戰時，除了護盾與炮擊還必須有人支援。'},
  {shields:2,exact:true,rule:'巨鯨會反射過量能源。總供能必須剛好等於需求，多一格也會全員受傷。'}
][s%4];
export function arena(s,now){
  return {sector:s,stage:'gather',boss:species(s).shields,round:0,until:now+180000,
    group:[],turns:[],orders:{},instability:0};
}
export function admit(a,p,lot){
  a.group.push({id:p.id,name:p.name,hp:100,cell:0,order:'',promised:null,blocked:'',lot,live:true,contributed:0});
}
export function beginCoop(a,now){
  a.stage='together';a.round=1;a.until=now+PHASE_MS;
}
export const alive=a=>a.group.filter(q=>q.live);
export function required(a){
  // Two crewed stations are mandatory. A team can sometimes absorb one defection.
  return Math.max(2,alive(a).length*2-(a.round%2===1?1:2));
}
export function snapshot(a,id){
  if(!a)return null;
  const mine=a.group.find(q=>q.id===id&&q.live);
  const self=mine?a.orders[id]:null;
  return {sector:a.sector,stage:a.stage,boss:a.boss,round:a.round,until:a.until,need:required(a),instability:a.instability,
    members:a.group.map(({id,name,hp,live,order,promised,blocked,fill})=>({id,name,hp,live,fill:fill||0,role:a.stage==='together'?order:'',promised:promised??null,blocked:blocked||''})),
    resolved:a.resolved||null,
    alerts:a.alerts||[],me:mine?{energy:mine.cell,order:self||null,plots:privatePlots(a,id)}:null,turns:a.turns.slice(-5)};
}
export function promisePower(a,id,value){
  const q=alive(a).find(x=>x.id===id);
  if(!q||a.stage!=='together'||q.promised!=null||![0,1,2].includes(value))return false;
  q.promised=value;return true;
}
export function choose(a,id,msg){
  const q=alive(a).find(x=>x.id===id);
  if(!q)return false;
  if(a.stage==='together'){
    if(typeof msg.role!=='string'||typeof msg.bid!=='string'||q.blocked===msg.role||!Object.hasOwn(roles,msg.role)||!Object.hasOwn(bids,msg.bid))return false;
    q.order=msg.role;
    a.orders[id]={role:msg.role,bid:msg.bid};
  }else if(a.stage==='duel'){
    if(typeof msg.move!=='string'||!Object.hasOwn(moves,msg.move))return false;
    if(msg.move==='pierce'&&q.cell<1)return false;
    const aimed=msg.move==='pierce'||msg.move==='shot';
    if(aimed&&!alive(a).some(m=>m.id===msg.target&&m.id!==id))return false;
    a.orders[id]={move:msg.move,target:aimed?msg.target:null};
  }else return false;
  return true;
}
function cooperation(a,lines,broken){
  const team=alive(a),need=required(a);
  let total=0,gun=0,linked=0,aid=0;
  for(const q of team){
    const order=a.orders[q.id];
    const own=!order?2:order.bid==='hold'?1:order.bid==='steal'?2:0;
    if(q.promised!=null&&2-own<q.promised){
      broken.push({id:q.id,promised:q.promised,actual:2-own,others:team.filter(t=>t.id!==q.id).map(t=>t.id)});
      lines.push(q.name+' 承諾 '+q.promised+' 格，實際交付 '+(2-own)+' 格');
    }
    if(!order)continue;
    q.cell+=own;q.contributed+=2-own;total+=2-own;
    if(order.role==='link')linked++;
    if(order.role==='fire')gun++;
    if(order.role==='aid')aid++;
  }
  const enough=total>=need;
  const boss=species(a.sector),over=boss.exact&&total>need,lostSupport=boss.nest&&team.length>=3&&!aid;
  const hit=gun>0&&linked>0&&enough&&!over&&!lostSupport;
  for(const q of team)q.blocked=hit&&boss.switch&&['link','fire'].includes(q.order)?q.order:'';
  if(hit)a.boss--;
  const loss=hit?Math.max(3,12-aid*5):over?Math.min(75,30+(total-need)*12):enough?32:40+Math.min(60,20*(need-total));
  for(const q of team){
    q.hp=Math.max(0,q.hp-loss-(a.orders[q.id]?0:22));
    if(q.hp===0)q.live=false;
  }
  lines.push('供能 '+total+' / '+need+'　'+(hit?'擊碎一層護盾':over?'能源反射':!enough?'供能不足':lostSupport?'缺少支援':'缺少護盾或炮擊')+'，全員受損 '+loss);
}
function duel(a,lines,kills){
  const team=alive(a);
  const hits=new Map(team.map(q=>[q.id,[]]));
  const add=(to,by,n)=>hits.get(to.id).push({by:by.id,n});
  let rushing=0;
  for(const q of team){
    const o=a.orders[q.id]||{};
    if(o.move==='rush')rushing++;
    if(o.move==='guard')q.cell=Math.min(6,q.cell+1);
    if(!o.target)continue;
    const target=team.find(t=>t.id===o.target);
    if(!target)continue;
    const defended=a.orders[target.id]?.move==='guard';
    const piercing=o.move==='pierce';
    let dmg;
    if(piercing){q.cell--;dmg=defended?57:32}
    else if(defended){dmg=8;add(q,target,22)}
    else{dmg=40+Math.min(q.cell,2)*7;if(q.cell)q.cell--}
    add(target,q,dmg);
    lines.push(q.name+' → '+target.name+'　−'+dmg+(defended?'（反射護盾）':''));
  }
  // Nobody can stall the exit. Simultaneous lethal hits can leave it empty.
  const fire=a.round<=2?0:Math.min(100,(a.round-2)*16);
  const unopposed=rushing===1&&team.find(q=>a.orders[q.id]?.move==='rush');
  const escaped=unopposed&&!hits.get(unopposed.id).length;
  if(rushing)lines.push(escaped?unopposed.name+' 搶先鎖上艙門':rushing>1?'多人爭奪艙門，卡榫鎖死':'搶艙時遭炮擊，未能脫離');
  for(const q of team){
    const taken=hits.get(q.id);
    const amount=taken.reduce((n,h)=>n+h.n,0);
    q.hp=Math.max(0,q.hp-amount-fire-(a.orders[q.id]?0:50));
    if(escaped&&q!==unopposed)q.hp=0;
    if(!q.hp){
      q.live=false;
      const top=taken.sort((x,y)=>y.n-x.n)[0];
      if(top)kills.set(q.id,top.by);
      else if(escaped&&q!==unopposed)kills.set(q.id,unopposed.id);
    }
  }
  if(fire)lines.push('反應爐失控，熱傷害 '+fire);
}
export function resolve(a,now){
  const old=alive(a),lines=[],kills=new Map(),broken=[];
  // An after-action log is released only when the last seat is decided.
  const record={round:a.round,stage:a.stage,actions:old.map(m=>{
    const chosen=a.orders[m.id];
    return {id:m.id,pledge:m.promised??null,role:chosen?.role||'',move:chosen?.move||'',
      target:chosen?.target||0,supplied:chosen?.role?({share:2,hold:1,steal:0})[chosen.bid]:0,before:m.hp};
  })};
  // Only already-resolved attacks may be replayed on other people's screens.
  a.resolved=a.stage==='duel'?old.map(q=>({id:q.id,target:a.orders[q.id]?.target||null})):null;
  if(a.stage==='together'){
    cooperation(a,lines,broken);
    if(a.boss===0){
      a.stage='duel';a.round=0;
      lines.push('首領已倒下。唯一的逃生艙開啟，指令保密。');
    }else if(a.round>=4||alive(a).length<2){
      for(const q of old){q.live=false;q.hp=0}
    }
  }else if(a.stage==='duel'){
    lines.push(...(a.alerts||[]));settlePlots(a,broken,lines);duel(a,lines,kills);
  }
  const left=alive(a),defeated=old.filter(q=>!q.live);
  for(const row of record.actions)row.after=old.find(m=>m.id===row.id).hp;
  record.lines=lines;(a.recap??=[]).push(record);
  a.turns.push(...lines);
  a.round++;a.until=now+PHASE_MS;a.orders={};
  for(const q of a.group){q.order='';q.promised=null;if(a.stage==='duel')q.blocked=''}
  return {lines,done:left.length<2,winner:left.length===1&&a.boss===0?left[0]:null,defeated,kills,broken};
}
