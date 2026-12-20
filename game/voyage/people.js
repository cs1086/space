import {reckoning} from './reckoning.js';
import {invitation} from './harbour.js';
import {gun,harm,rig} from './ships.js';
import {onDuty} from './recorder.js';
import {esc} from '../ui/icons.js';
import {button,pair,clock,nameOf,number} from './components.js';
import {radio,MAX_CARGO,site,code,systemName,playTime,DAY,loc} from './shared.js';

export const bounty=p=>p?.bounty?`<small class="priceTag">懸賞 ${number(p.bounty)}</small>`:'';
const person=(g,id)=>g.world.players.find(t=>t.id===id);
export const ourTies=(g,id)=>id===g.me.id?[]:g.state.relationships.filter(r=>r.actor===id||r.other===id);
const note=(g,id)=>{
  const ties=ourTies(g,id);
  if(!ties.length)return '';
  const known=ties.find(x=>x.actor===id),owed=ties.find(x=>x.other===id);
  const s=[];
  if(known?.helps)s.push(`<span class="mint">曾救你 ${known.helps} 次</span>`);
  if(owed?.helps)s.push(`你救過對方 ${owed.helps} 次`);
  if(known?.defences)s.push('<span class="mint">曾為你守港 '+known.defences+' 次</span>');
  if(known?.escorts)s.push('共同護航 '+known.escorts+' 次');
  if(known?.shares)s.push(`平分 ${known.shares} 次`);
  if(known?.steals)s.push(`<span class="red">背叛你 ${known.steals} 次</span>`);
  if(known?.forgiven)s.push('你曾原諒對方 '+known.forgiven+' 次');
  if(owed?.forgiven)s.push('對方曾原諒你 '+owed.forgiven+' 次');
  if(known?.kills)s.push(`<span class="red">擊毀你 ${known.kills} 次</span>`);
  if(owed?.steals||owed?.kills)s.push('你曾對他出手');
  return s.length?`<div class="ties">${s.join(' ・ ')}</div>`:'';
};
function radioCard(g,q){
  if(!q?.radio||q.radio.until<=g.now())return '';
  return `<div class="ties mint">「${radio[q.radio.kind].line}」${clock(q.radio.until)}</div>`;
}
export function radioPanel(g){
  const p=g.me,node=site(p.sector,p.site);
  const cards=Object.entries(radio).filter(([id])=>
    (id!=='escort'||g.world.box?.carrier===p.id)&&(id!=='share'||['vein','echo'].includes(node.id))&&
    (id!=='peace'||node.risk));
  const locked=p.radio?.until>g.now()||!!p.job||p.raid||!!p.paired||p.rebuild||!!g.world.meta.winner||g.state.sortie;
  return `<p>訊號會附上船長名稱和目前座標，全宇宙都能看到。時間內只能傳一次。</p>
    ${radioCard(g,p)}
    <div class="radioPanel">${cards.map(([id,r])=>button('transmit',id,'<b>'+r.title+'</b><span>'+r.line+'</span>','secondary',locked)).join('')}</div>
    <p>訊息公開送出。違反停火或平分承諾時，系統會公布你反悔，對方可發起懸賞。</p>`;
}
export function nearbyShip(g,n,o){
  const p=g.me,now=g.now(),q=person(g,o.id);
  const d=g.state.invitations.find(t=>t.other===o.id&&t.until>now);
  const inviting=d?.phase==='invite',salvage=['vein','echo'].includes(n.id);
  const shot=gun(p),covered=g.world.box?.guard&&g.world.box.carrier===o.id&&g.world.box.guard!==p.id;
  const impact=harm(p,o,covered,now);
  const block=!!p.job||o.exposed||p.hot>now||!o.available||p.power<8||p.cargo>MAX_CARGO-60;
  let offer='';
  if(salvage&&!onDuty(g)&&!onDuty(g,o.id)){
    if(inviting)offer=`<div class="inviting">${d.sent?'已送出邀請':'收到打撈邀請'}　${clock(d.until)}
       <div class="responses">${d.sent?'':button('agree',o.id,'查看邀請','main',block)}${button('cancelOffer',o.id,d.sent?'撤回':'婉拒','secondary')}</div></div>`;
    else if(d?.phase==='cool')offer=`<small>打撈冷卻　${clock(d.until)}</small>`;
    else if(o.available)offer=`<div class="responses">${button('offer',o.id,'邀請共同打撈','secondary',block)}</div>`;
  }
  return `<div class="enemy">
    <div class="titleline">${button('captain',o.id,esc(o.name)+' ↗','profileLink')}${bounty(q)}</div>
    <small>船殼 ${o.hp}%　${o.cargo!=null?'船貨 '+o.cargo:'貨物未知'}　${o.shield>now?'護盾中':o.exposed?'交戰中':''}</small>
    ${o.rig!=='standard'?`<small>　${rig(o).label}</small>`:''}
    ${radioCard(g,q)}${note(g,o.id)}
    <div class="responses">${n.risk?button('attack',o.id,'開火　'+impact+' 傷害　−'+shot.power+' 電','hostile',!!p.job||p.shoot>now||p.power<shot.power):''}
      ${o.needs&&o.available?button('help',o.id,'救援 −12 電','secondary',!!p.job||p.power<12):''}</div>
    ${offer}</div>`;
}
export const stakes=`<div class="pact">
  <div>兩人都守約<b class="mint">各得 36 貨物</b></div>
  <div>只有一人獨吞<b class="gold">獨吞者得 60，另一人 0</b></div>
  <div>兩人都獨吞<b class="red">爆炸，各損 72 船殼</b></div>
</div>`;
export function dealPanel(g){
  const p=g.me,d=g.state.invitations.find(t=>t.phase==='deal');
  const q=person(g,p.paired);
  if(!d)return '<h2>正在拆解打撈艙…</h2>';
  const t=g.now();
  return `<div class="brief"><div class="eyebrow">共同打撈　/　秘密分配</div>${clock(d.until)}</div>
    <h2>${nameOf(g,p.paired)}</h2>${bounty(q)}
    ${note(g,p.paired)||'<p>這是你們第一次合作。</p>'}
    ${stakes}
    ${pair('你的船殼',p.hp+'%')}
    ${p.hp<=72?'<p class="red">爆炸會摧毀你的飛船。</p>':''}
    ${d.choice?`<p class="note">選擇已封存　·　${d.choice==='share'?'平分':'獨吞'}<br>正在等待另一位船長。</p>`:
      `<div class="stack">${button('decide','share','守約平分','main',d.until<=t)}${button('decide','take','背叛並獨吞','hostile',d.until<=t)}</div>`}
    <p>送出後無法更改。兩人選定才一起揭曉。逾時未決則雙方沒有收穫，已付電力不退。背叛將廣播，受害者可懸賞。</p>`;
}
export function biography(g,q){
  const p=g.me,other=!g.memorial&&p.id!==q.id,id=q.id,here=site(q.sector,q.site);
  const ties=ourTies(g,id),them=ties.find(r=>r.actor===id),me=ties.find(r=>r.other===id);
  const post=g.state.posts.find(t=>t.mark===id);
  const row=(a,b)=>`<div><span>${a}</span><b>${me?.[b]||0}</b><b>${them?.[b]||0}</b></div>`;
  const dest=q.dest&&site(q.next??q.sector,q.dest);
  return `<div class="brief"><b class="dot ${q.online?'online':''}">${q.online?'在線':'離線'}　·　${q.phase}</b>${bounty(q)}</div>
    ${radioCard(g,q)}<p>${systemName(q.sector)}　·　${here.title}${dest?' → '+dest.title:''}<br><span class="coords">${loc(here)}</span></p>
    ${other?reckoning(g,q,me,them):''}
    <div class="summaryGrid">${pair('最遠抵達',code(q.best))}${pair('遊玩時數',playTime(q.played))}
    ${pair('領地',q.lands+' 顆')}${pair('每小時',number(q.income)+' 物資')}
    ${q.lunar?pair('登月飛行',q.lunar+' 次'):''}${pair('資源合計',number(q.resources))}${pair('摧毀玩家',number(q.kills)+' 艘')}</div>
    <div class="past"><span>救援 ${q.history?.helps||0}</span><span>守約平分 ${q.history?.shares||0}</span><span>共同護航 ${q.history?.escorts||0}</span><span>守港 ${q.history?.defences||0}</span><span class="${q.history?.steals?'red':''}">背叛 ${q.history?.steals||0}</span><span class="${q.broken?'red':''}">公開失信 ${q.broken||0}</span></div>
    ${other?`<h3>我們之間</h3>
      ${ties.length?`<div class="tallies"><div><span>紀錄</span><span>我對他</span><span>他對我</span></div>${row('救援','helps')}${row('守約平分','shares')}${row('共同護航','escorts')}${row('守港','defences')}${row('背叛','steals')}${row('擊毀','kills')}</div>`:'<p>還沒有救援、共同打撈或擊毀的紀錄。</p>'}
      ${them?.lastHelp>g.now()-DAY?'<p class="mint">過去一天，這位船長曾出手救你。</p>':''}`:''}
    ${post?`<p class="gold">你已託管 ${post.amount} 物資。下一位擊毀目標的船長將領取。</p>`:
      them?.grievance&&!g.world.meta.winner?`<h3>${them.compensation?'選擇其他懸賞金額':'懸賞這位船長'}</h3>
        <p>對方曾擊毀或背叛你。從倉庫出資，餘額 ${number(p.bank)}。</p>
        <div class="responses">${[12,36,72].filter(n=>n!==them.compensation).map(n=>button('post',id+'-'+n,n+' 物資','hostile',p.bank<n||!!p.job||p.raid||p.paired||p.rebuild)).join('')}</div>`:''}
    ${g.memorial?'':invitation(g,id)}
    <div class="stack">${button('track',id,'定位飛船　↗','main')}</div>`;
}
