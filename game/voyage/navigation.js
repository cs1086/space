import {extraction} from './ships.js';
import {lastReport,linked} from './replay.js';
import {anchors} from './anchors.js';
import {esc} from '../ui/icons.js';
import {GOAL,code,site,mission,sites,systemName,DAY,horizon,landId,jumpTarget,countdown} from './shared.js';
import {button,clock,number,section,nameOf,pair} from './components.js';
import {onDuty} from './recorder.js';

export function currentTraffic(g,n){
  const others=g.world.players.filter(q=>q.id!==g.me.id&&q.sector===n.sector&&q.site===n.id&&q.online);
  if(!others.length)return '';
  return `<div class="traffic">${others.slice(0,4).map(q=>button('captain',q.id,esc(q.name)+(q.bounty?'　賞 '+q.bounty:''),'ghost')).join('')}
    ${others.length>4?button('tab','roster','另有 '+(others.length-4)+' 人','ghost'):''}</div>`;
}
export function awayCard(g){
  const a=g.away;
  if(!a)return '';
  const missed=[...g.book.values()].filter(e=>e.seq>a.seq&&linked(e,g.me.id)&&e.actor!==g.me.id).sort((x,y)=>y.seq-x.seq).slice(0,3);
  return `<div class="returnCard">
    <div class="eyebrow">離開 ${countdown(a.to-a.from)}　/　返航簡報</div>
    <div class="summaryGrid">${pair('倉庫變動',(a.amount>0?'+':'')+number(a.amount))}${pair('領地',a.oldLands+' → '+a.lands)}
      ${pair('開拓前線',code(a.oldFront)+' → '+code(a.front))}${pair('收到通報',a.messages+' 則')}</div>
    ${missed.map(e=>button(e.recap?'report':'story',e.seq,esc(e.text)+'　↗','logLink')).join('')}
    ${g.state.watch.some(w=>w.pilot===g.me.id)?button('watchList','','查看守港委託','mild'):''}
    <div class="responses">${button('myLog','','查看個人廣播','secondary')}${button('readAway','','已閱','ghost')}</div>
  </div>`;
}
function recommendation(g){
  const p=g.me,f=g.world.meta,now=g.now(),n=site(p.sector,p.site);
  const go=(s,id,title,note)=>button('planPoint',landId(s,id),`<b>${title}　↗</b><span>${note}</span>`,'advice');
  if(f.winner)return button('access','ranking','查看最終榜單','main');
  if(p.rebuild)return button('access','lands','選擇重生星港','main');
  if(p.raid||p.paired||p.job||onDuty(g)||g.state.sortie)return go(p.sector,p.site,'回到目前行動',esc(p.last));
  const watch=g.state.watch.find(w=>w.pilot===p.id&&w.signed);
  if(watch){
    const port=g.world.estates.find(n=>n.key===watch.land);
    if(port)return go(port.sector,port.place,'履行守港委託　·　'+site(port.sector,port.place).title,
      mission(p,site(port.sector,port.place)).goal+'，守約可得 '+watch.fee+' 物資。');
  }
  if(p.sector===GOAL)return go(p.sector,'garden','飛往人類移居地','保留 12 油與 8 電，第一位在雲岬著陸者獲勝。');
  if(p.cargo>=80||p.hp<=45||p.food<=2)return go(p.sector,'garden','先把貨物送回生態站','目前船貨 '+p.cargo+' 份。安全交貨後，哪怕遇難也會保留倉庫物資。');
  // Offer a concrete route to ownership, including in a world where the Moon
  // already belongs to another captain. A later arrival can still play here.
  const holdings=g.world.estates;
  const ports=sites(p.sector).filter(t=>t.safe).map(t=>({loc:t,task:mission(p,t),owner:holdings.find(x=>x.key===landId(t.sector,t.id))}));
  const candidates=ports.filter(t=>!t.owner?.owner||t.owner.owner!==p.id&&(t.owner.defended||t.owner.claimed+DAY)<=now);
  const top=candidates.find(t=>t.task.done&&t.task.enough)||candidates.find(t=>t.loc.id==='moon')||candidates[0];
  if(top&&!holdings.some(t=>t.owner===p.id&&t.sector===p.sector)){
    const {loc,task}=top;
    if(!task.enough&&loc.id!=='moon')return go(p.sector,'moon','先取得第一批物資','下次精煉可得 '+extraction(p,site(p.sector,'moon'),f,false).amount+' 份貨，湊足 '+task.needed+' 份可去'+loc.title+'做任務。');
    return go(p.sector,loc.id,'建立收入　·　'+loc.title,(task.done?'任務已完成':task.goal)+'，交付 '+task.needed+' 物資。領地每小時產出 '+task.rate+' 份。');
  }
  if(!p.charges){
    if(f.flare===p.sector)return go(p.sector,'vein','趁蓄能時採集富礦','掃描能降低事故率。周圍有玩家時，先看船長的交往紀錄。');
    return go(p.sector,'echo','偵查失聯補給船','掃描並回收補給，注意異形和伏擊。領地產出與蓄能在離線時也會繼續。');
  }
  return go(p.sector,n.safe?n.id:'home','前往 '+code(jumpTarget(p.sector,f.frontier)),'安全港可躍遷。優先確保有足夠燃料和糧食，蓄能最多三格。');
}
export function voyagePlan(g){
  const p=g.me,f=g.world.meta,own=g.world.players.find(q=>q.id===p.id),s=code(f.frontier);
  const list=Array.from(g.book.values()).sort((a,b)=>b.seq-a.seq).slice(0,3);
  const target=g.world.box;
  return `<div class="brief"><b>${code(p.sector)}　${systemName(p.sector)}</b><b class="gold">${p.sector} / ${GOAL}</b></div>
    <p>首位在 ${code(GOAL)} 雲岬殖民地著陸的船長獲勝。最前線 ${s}，你目前相距 ${Math.max(0,f.frontier-p.sector)} 段。</p>
    ${recommendation(g)}
    <div class="summaryGrid">${pair('每小時收入','+'+(own?.income||0))}${pair('領地',(own?.lands||0)+' 顆')}
      ${pair('維修核心',p.core+' 枚')}${pair('下次躍遷',p.charges>0?'就緒':clock(p.next))}</div>
    <div class="responses">${button('atlas',p.sector,'遠征總圖')}${button('myLog','','我的廣播')}${button('access','lands','查看星港')}</div>
    ${lastReport(g)?button('report','','上一場首領戰報　↗','secondary'):''}
    ${target&&!target.paid?section(`<div class="brief"><b class="gold">方舟黑盒　${code(target.sector)}</b>${clock(target.expires)}</div>
      <p>${target.carrier?nameOf(g,target.carrier)+' 正在運送，護航與攔截都還來得及。':'在'+site(target.sector,target.place).title+' 等待回收。注意其他想拿到黑盒的船長。'}</p>
      ${button('planPoint',landId(target.sector,target.place),'定位事件座標','mild')}`):''}
    ${list.length?section(`<b>跟我有關的廣播</b>${list.map(e=>button(e.recap?'report':'story',e.seq,esc(e.text)+' ↗','logLink')).join('')}`):''}`;
}

const SIZE=32;
export function reference(s){
  const a=anchors[s];
  const title=s===0?'地球與太陽系':!a?'宇宙尺度與觀測邊界':(a[0]==='star'?'近鄰母星':a[0]==='galaxy'?'2MRS 星系':'遠方類星體')+' · '+esc(a[1]);
  const size=a?a[0]==='star'?a[4]+' 光年':a[0]==='galaxy'?a[4]+' Mpc':(a[4]*10).toFixed(1)+' 億光年　·　z '+a[5]:'';
  return `<div class="survey"> <b>${title}</b>${size?`<small>${size}</small>`:''}
    <a href="index.html?reference=${s}">前往觀測甲板　↗</a>
    ${a?'<small>此處以真實天體作為方向參考，星港和航線屬虛構。</small>':''}</div>`;
}
export function atlas(g,sector){
  const p=g.me,f=g.world.meta,current=f.frontier,scanned=horizon(f,g.now()),box=g.world.box;
  const band=Math.floor(sector/SIZE)*SIZE,last=Math.min(band+SIZE-1,GOAL);
  const pilots=g.world.players,at=pilots.filter(q=>q.sector===sector);
  const cols=[];
  for(let n=band;n<=last;n++){
    const people=pilots.filter(q=>q.sector===n);
    const live=people.reduce((a,b)=>a+Number(b.online),0);
    const hasPort=g.world.estates.some(r=>r.sector===n);
    const special=box&&!box.paid&&box.sector===n?'黑盒':n===p.sector?(g.memorial?'雲岬':'我的船'):n===current?'前線':n>scanned?'未知':n>current?'可探測':hasPort?'星港':'';
    const style='cell'+(n===sector?' picked':'')+(n===p.sector?' here':'')+(hasPort?' port':'');
    cols.push(button('atlas',n,`<span>${code(n)}</span><b class="${live?'mint':''}">${people.length||'·'}</b><small>${special||' '}</small>`,style,n>current));
  }
  const marks=pilots.filter(q=>q.online).length;
  return `<div class="mapStat"><span>在線 ${marks} / ${pilots.length} 人</span><span>開拓前線 ${code(current)}</span><span>探測範圍 ${code(scanned)}</span></div>
    <div class="strip"><i style="width:${100*current/GOAL}%"></i><b style="left:${100*p.sector/GOAL}%"></b></div>
    <div class="brief"><small>地球　S000</small><small>雲岬　${code(GOAL)}</small></div>
    <div class="range">${button('atlas',band-1,'‹','icon',!band)}
      ${button('atlas',p.sector,g.memorial?'雲岬':'我的船','ghost')}${button('atlas',0,'太陽系','ghost')}${button('atlas',current,'前線','ghost')}
      ${button('atlas',last+1,'›','icon',last>=current)}</div>
    <div class="starGrid">${cols.join('')}</div>
    <p>數字為各星系的船長數。綠色表示有人在線。灰色區域還沒有人抵達。</p>
    <div class="brief"><b>${code(sector)}　${systemName(sector)}</b>${button('planPoint',landId(sector,sector===p.sector?p.site:'home'),'開啟星圖','mild')}</div>
    ${reference(sector)}<div class="atSystem">${at.map(q=>button('captain',q.id,`<span class="dot ${q.online?'online':''}">${esc(q.name)}</span><small>${site(q.sector,q.site).title}</small>`,'starShip')).join('')||'<p>目前沒有船長停留。</p>'}</div>`;
}
