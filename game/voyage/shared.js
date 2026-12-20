import {region,burn,eta} from './ships.js';
// The voyage prototype has its own clock, persistent identities and coordinates.
// XYZ are local navigation units inside each route sector, not real star positions.
export const GOAL=384, DAY=86400000, RESERVE=12, MAX_CHARGES=3;
export const MAX_CARGO=120,WRECK_LIFE=18*60000,PULSE=20*60000;
export const num=(n,d=3)=>String(n).padStart(d,'0');
export const systemName=i=>i===0?'太陽系':i===GOAL?'新家園':(
  ['天鵝','獵戶','船底','天琴','仙后','南魚','天鷹','望遠鏡','鳳凰','天龍','白鳥','小熊'][Math.floor((i-1)/32)]+'座區 '+num((i-1)%32+1,2));
export const code=i=>'S'+num(i);
export const signed=n=>(n<0?'−':'+')+num(Math.abs(n),2);
export const coords=p=>'X '+signed(p.x)+'　Y '+signed(p.y)+'　Z '+signed(p.z);
export const loc=p=>code(p.sector)+'　'+coords(p);
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const positions=new Map();
export function sites(sector){
  if(!Number.isInteger(sector)||sector<0||sector>GOAL)return [];
  if(positions.has(sector))return positions.get(sector);
  const s=sector,profile=region(s);
  const flip=s%2?-1:1,k=(s*17)%21;
  const shift=(x,y,z)=>{
    if(!s)return {x,y:y-4,z};
    const seed=Math.abs(s*7177+31*x+53*y+97*z);
    return {x:(x+(seed%7)-3)*flip,y:y+k-4+Math.floor(seed/7)%7-3,z:z+Math.floor(seed/49)%39-19};
  };
  const group=[
    {id:'home',title:s?('第 '+s+' 中繼港'):'地球發射港',...shift(-56,4,2),safe:true,type:'port',note:s?'可交貨、充電、維修。採冰取得燃料，生態站提供糧食。':'停泊存貨，維修及補充燃料、電力和糧食。'},
    {id:'moon',title:s?profile.ice:'月球南極',...shift(-24,-30,8),safe:true,type:'ice',note:'安全採冰，燃料 +'+profile.fuel+'。'},
    {id:'garden',title:s===GOAL?'雲岬殖民地':s?profile.garden:'火星生態站',...shift(27,29,-13),safe:true,type:'bio',note:'可重建飛船、補充維生與交貨。'},
    {id:'vein',title:s?profile.ore:'小行星富礦帶',...shift(17,-13,16),type:'ore',risk:true,note:'高價礦石，可能遇到隕石或遭其他船長襲擊。'},
    {id:'echo',title:profile.wreck,...shift(-32,34,-7),type:'ruin',risk:true,note:'艙內有補給箱和異形。先掃描可降低風險。'},
    {id:'boss',title:['吞星者','裂潮王','永夜母巢','深淵巨鯨'][s%4],...shift(61,-28,-18),type:'boss',risk:true,note:'2–8 人合力破盾。僅一個逃生席位，也可能全滅。落敗退回入場前的生存點。'},
    {id:'rift',title:s?'黑洞外緣':'遠端裂隙入口',...shift(66,6,24),type:'gate',risk:true,note:'拿一格躍遷能量下注。37% 成功多前進三段，否則原地受損。'}
  ].map(a=>Object.freeze({...a,sector:s,risk:!!a.risk,safe:!!a.safe}));
  positions.set(s,Object.freeze(group));return group;
}
export const site=(s,id)=>sites(s).find(p=>p.id===id);
export function closestPort(p){
  const here=site(p.sector,p.site);
  return sites(p.sector).filter(n=>n.safe).sort((a,b)=>dist(here,a)-dist(here,b))[0];
}
export function jumpTarget(sector,frontier,rift=false){
  const base=Math.max(sector+1,Math.min(sector+3,frontier-RESERVE));
  return Math.min(GOAL,base+(rift?3:0));
}
export function quote(p,where,frontier=p.sector){
  const cur=site(p.sector,p.site),dst=site(where.sector,where.id);
  if(!cur||!dst)return null;
  const d=dist(cur,dst),far=where.sector!==p.sector;
  const back=where.sector<p.sector;
  const local=far?(dst.id==='home'||back?0:dist(site(where.sector,'home'),dst)):d;
  let fuel=burn(p,Math.ceil(local/8)),food=0,pos=p.sector,legs=0,first=0;
  while(pos<where.sector){
    const next=Math.min(where.sector,jumpTarget(pos,frontier));
    const cost=drive(next-pos,p);
    if(!legs)first=next;
    fuel+=cost.fuel;food+=cost.food;pos=next;legs++;
  }
  return {seconds:eta(p,local?Math.ceil(3+local*.085):0)+legs*eta(p,30),fuel,food,legs,first,distance:Math.ceil(d),back,far};
}
export function recharge(p,now,period){
  if(now>=p.next){
    const due=1+Math.floor((now-p.next)/period);
    p.charges=Math.min(MAX_CHARGES,p.charges+due);p.next+=due*period;
  }
}
export function countdown(ms){
  let n=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(n/3600),d=Math.floor(h/24);
  if(d)return d+' 天 '+h%24+' 小時';
  return (h?num(h,2)+':':'')+num(Math.floor(n%3600/60),2)+':'+num(n%60,2);
}
export function namePair(raw){
  if(typeof raw!=='string'||raw.length>96)return null;
  const name=raw.normalize('NFKC').trim().replace(/ +/g,' ');
  if(!/^[\p{L}\p{N}][\p{L}\p{N} _-]{0,11}$/u.test(name))return null;
  return {name,key:name.toUpperCase().toLowerCase().normalize('NFKC')};
}

export const HOUR=3600000;
export const calibration=period=>Math.min(900000,period/8);
export const resetTime=period=>calibration(period)>=60000?calibration(period)/60000+' 分鐘':Math.ceil(calibration(period)/1000)+' 秒';
export const landId=(s,place)=>s+'-'+place;
export function transferPlan(from,to){
  const source=site(from.sector,from.place||from.site||from.id),target=site(to.sector,to.place||to.site||to.id);
  if(!source?.safe||!target?.safe)return null;
  const stages=Math.abs(source.sector-target.sector),local=Math.ceil(dist(source,target));
  // Each complete sector is wider than the playable system. Price every full
  // sector and round the local approach up to the next 50 navigation units.
  const distance=stages*200+local;
  return {distance,stages,local,cost:4+Math.ceil(distance/50)};
}
export const price=(from,to)=>transferPlan(from,to)?.cost??Infinity;
export function drive(stages,p){
  if(stages<=0)return {fuel:0,food:0};
  return {fuel:burn(p,18+6*(stages-1)),food:2+Math.floor((stages-1)/2)};
}
export const categories={lands:'佔領星球',played:'遊玩時數',resources:'資源數',kills:'摧毀玩家數'};
export function ranking(players,key='lands'){
  if(!Object.hasOwn(categories,key))return [];
  const ordered=[...players].sort((a,b)=>b[key]-a[key]||a.id-b.id);
  let rank=0,prev=null;
  return ordered.map((p,i)=>{
    const value=key==='played'?Math.floor(p.played/1000):p[key];
    if(prev!==value)rank=i+1;
    prev=value;return {...p,rank};
  });
}
export function playTime(ms){
  const sec=Math.max(0,Math.floor(ms/1000));
  return [Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(n=>num(n,2)).join(':');
}
export const horizon=(g,now)=>Math.min(GOAL,4+Math.floor(Math.max(0,now-g.epoch)/g.period*1.08));
export function mission(p,n){
  if(!n.safe)return null;
  const info=p.tasks?.[landId(n.sector,n.id)]||{};
  let count=1,done=0,title,goal,needed,key;
  if(n.id==='moon'){
    key='mine';count=n.sector?1+n.sector%3:1;
    title=count===1?'重啟冰礦井':'修復低溫管線';
    done=Number(info.mine||0);needed=12*count;
    goal='在此採冰 '+Math.min(done,count)+' / '+count+' 次';
  }else if(n.id==='home'){
    const source=n.sector%3;
    key=['scan','vein','echo'][source];
    title=['架設測繪台','測繪高能礦脈','追查失聯訊號'][source];
    done=Number(info[key]||0);needed=source?18:8;
    goal=source?'前往'+site(n.sector,key).title+'掃描，再回到本港':'在此完成一次掃描';
  }else{
    key='resupply';count=1+(n.sector%3)*12;
    title=['恢復生態穹頂','重建供水系統','修補溫室外殼'][n.sector%3];
    done=Number(info[key]||0);needed=24+(n.sector%3)*6;
    goal=count===1?'在此完成一次補給入庫':'在此交貨 '+Math.min(done,count)+' / '+count+' 份';
  }
  const rate=2+(n.sector*11+(n.id==='moon'?1:n.id==='home'?2:3))%4;
  return {title,goal,needed,rate,key,done:done>=count,enough:p.bank+p.cargo>=needed};
}


export const radio={
  sos:{title:'請求救援',line:'我的船需要電力或修理，請求支援。',duration:120},
  peace:{title:'承諾停火',line:'接下來 60 秒，我保證不開火。',duration:60},
  share:{title:'承諾平分',line:'90 秒內共同打撈，我會平分貨物。',duration:90},
  escort:{title:'徵求護航',line:'需要有人掩護我運送黑盒，報酬照約定。',duration:60},
  rally:{title:'集結挑戰',line:'有人要一起挑戰首領嗎？我來負責供能。',duration:120},
  hunt:{title:'通報埋伏',line:'這裡可能有埋伏。靠近時請先掃描。',duration:90}
};
