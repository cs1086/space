import {webEdition,voyageLabel} from '../edition.js';
import {crewSize,choices as fillOptions,assistedPrize,fullPrize} from './auxiliary.js';
import {eventOK,noteworthy} from './archive.js';
import {eventLinks,offerTag} from './reckoning.js';
import {privateChannel} from './whisper.js';
import {finale} from './arrival.js';
import {lastReport} from './replay.js';
import {esc} from '../ui/icons.js';
import {GOAL,DAY,HOUR,MAX_CARGO,loc,coords,site,code,num,landId,quote,resetTime,transferPlan,price,systemName,sites,drive,playTime,mission,jumpTarget,horizon,countdown,categories,ranking} from './shared.js';
import {rigs,rig,eta,scanPower,extraction,freshRuns,supplyPlan} from './ships.js';
import {roles,bids,moves,species} from './encounter.js';
import {pathPoints} from './sky.js';

import {button,act,pair,section,clock,nameOf,number} from './components.js';
import {currentTraffic,reference} from './navigation.js';
import {watchList,watchDecision} from './harbour.js';
import {atBox,onDuty,recorderPanel} from './recorder.js';
import {nearbyShip,dealPanel,ourTies,bounty} from './people.js';
export {button};
const faction={join:'出航',first:'開拓',jump:'轉移',dock:'抵達',gain:'補給',rare:'發現',claim:'佔領',bad:'災難',loss:'遇難',kill:'擊殺',pulse:'礦脈',boss:'首領',duel:'決裂',loot:'奪取',attack:'交火',win:'勝利',notice:'通報',betray:'背叛',trust:'守約',bounty:'懸賞',help:'救援',box:'黑盒',radio:'公頻',watch:'守港',plot:'密訊',apology:'賠償',mercy:'和解' };
export {noteworthy};
const hostile=['bad','attack','duel','kill','loss','loot','boss','betray','bounty'];
const timeStamp=(t,full=false)=>{
  const d=new Date(t);
  return (full?num(d.getMonth()+1,2)+'/'+num(d.getDate(),2)+' ':'')+num(d.getHours(),2)+':'+num(d.getMinutes(),2)+':'+num(d.getSeconds(),2);
};
const byPlace=(g,s,id)=>g.world.estates.find(n=>n.sector===s&&n.place===id);
const riskTag=n=>`<span class="tag ${n.risk?'danger':''}">${n.risk?'可交火':'安全區'}</span>`;
export function metrics(p){
  return [['位置',code(p.sector),'',false],['燃料',p.fuel,100,p.fuel<18],['電力',p.power,100,p.power<12],
    ['船殼',p.hp,'%',p.hp<=40],['糧食',p.food,20,p.food<2],['貨艙',p.cargo,120,p.cargo>=108],
    ['倉庫',number(p.bank),'',false],['躍遷',p.charges,3,!p.charges]].map(([n,v,cap,w])=>`<div class="metric ${w?'warn':''}"><span>${n}</span><div><b>${v}</b>${cap?`<em>${cap==='%'?cap:' / '+cap}</em>`:''}</div></div>`).join('');
}
export function sectorMap(g,w,h){
  const p=g.me,s=g.sector,f=g.world.meta,points=pathPoints(s);
  const links=[['home','moon'],['home','echo'],['echo','garden'],['home','vein'],['moon','vein'],['vein','garden'],['vein','boss'],['boss','rift'],['garden','rift']];
  const line=([a,b],cls='')=>`<path class="${cls}" d="M ${points[a].x*1000} ${points[a].y*1000} L ${points[b].x*1000} ${points[b].y*1000}"/>`;
  let lanes=links.map(x=>line(x)).join('');
  const active=p.job?.type==='go'?p.job.dest:g.point;
  if(s===p.sector&&p.site!==active)lanes+=line([p.site,active],'to');
  const markers=sites(s).map(n=>{
    const pos=points[n.id],here=s===p.sector&&n.id===p.site;
    const r=({home:.21,moon:.118,garden:.134,vein:.153,boss:.146,echo:.141,rift:.166})[n.id];
    const live=s===f.flare&&n.id==='vein',wreck=g.state.wrecks.some(x=>x.sector===s&&x.place===n.id);
    const holder=byPlace(g,s,n.id);
    const visitors=g.world.players.filter(q=>q.id!==p.id&&q.sector===s&&q.site===n.id&&q.online).length;
    const tag=here?(g.memorial?'移居地':'你在這裡'):atBox(g,n)?'方舟黑盒':wreck?'殘骸':g.focus?.site===n.id&&g.focus?.sector===s?'事件座標':
      live?'礦脈噴發':n.id==='boss'&&g.state.raid&&p.sector===s?'事件中':holder?.owner?'⚑ '+(holder.owner===p.id?'領地':nameOf(g,holder.owner)):'';
    return `<button data-k="point" data-v="${n.id}" aria-label="${n.title}" class="poi ${n.id} ${pos.x<.5?'flipped':''} ${atBox(g,n)?'recorder-site':''} ${n.risk?'risk':''} ${n.id===g.point?'active':''}" style="--sz:${Math.max(39,Math.round(Math.min(w*.86,h)*r))}px;left:${pos.x*100}%;top:${pos.y*100}%">
      ${visitors?`<i class="visitor" title="其他在線船長">${visitors}</i>`:''}${tag?`<span class="${here||holder?.owner?'homeTag':'eventPin'}">${tag}</span>`:''}<strong>${n.title}</strong></button>`;
  }).join('');
  const end=s>=f.frontier;
  const title=`${button('sector',s-1,'‹','icon',!s)}<button class="sectorMenu" data-k="atlas" data-v="${s}" title="遠征總圖"><strong><span class="code">${code(s)}</span>${systemName(s)}</strong> ▾</button>${button('sector',s+1,'›','icon',end)}
    ${!f.winner&&g.world.box&&!g.world.box.paid?button('boxPin','','黑盒 '+code(g.world.box.sector),'boxPin'):''}
    ${button('sector',f.frontier,'前線 '+code(f.frontier),'align')}
    ${g.memorial?'':button('self','','我的船','ghost')}`;
  return {lanes,markers,title};
}
export function orders(g){
  const p=g.me,meta=g.world.meta,j=p.job;
  const here=site(p.sector,p.site);
  if(meta.winner)return `<div class="status"><strong class="gold">${nameOf(g,meta.winner)}　·　首位開拓者</strong>
    <div class="line"><i style="--p:100%"></i></div><small>${new Date(meta.finish).toLocaleDateString('zh-TW')}　·　雲岬 ${code(GOAL)}</small></div>
    ${button('replayLanding','','重看著陸','mild')}`;
  const report=!p.raid&&!p.paired&&!p.job&&lastReport(g);
  const recent=report&&g.tab==='map'&&g.now()-report.at<600000;
  const phrase=p.rebuild?'飛船損毀，請選擇重生點':p.raid?'已進入單人生還事件':j?p.last:here.title+'　·　'+p.last;
  const info=meta.winner?'本次遠征已結束':j?`${clock(j.end)}　<span>${phrase}</span>`:esc(phrase);
  return `<div class="status">${info}<div class="line"><i ${j?'id="travelBar"':''} style="--p:${j?0:p.sector*100/GOAL}%"></i></div>
    <small>${g.training?'單人演習':meta.period===DAY?voyageLabel:'加速測試'}　·　第 ${Math.max(1,Math.floor((g.now()-meta.epoch)/meta.period)+1)} 天　·　航程 ${p.sector} / ${GOAL}</small></div>
    <div class="charge">${p.charges<3?'下次蓄能 '+clock(p.next):'蓄能已滿'}<br><small>探測至 ${code(horizon(meta,g.now()))}</small></div>
    ${recent?button('report',report.seq,'戰報','mild'):''}
    ${p.rebuild?button('tab','lands','選擇重生','main'):g.tab==='map'?g.point===p.site&&g.sector===p.sector?button('plan','','航行計畫','ghost'):button('self','','回到船位','ghost'):button('tab','map','返回星圖','secondary')}`;
}
function ownership(g,n){
  const p=g.me,w=byPlace(g,n.sector,n.id),now=g.now(),m=mission(p,n);
  if(!m)return '';
  const myself=w?.owner===p.id,until=w?.owner&&(w?.defended||w.claimed+DAY),locked=until>now;
  const title=w?.owner?nameOf(g,w.owner):'尚未佔領';
  const local=n.sector===p.sector&&n.id===p.site;
  return section(`<div class="titleline"><b>${myself?'我的領地':m.title}</b><span class="gold">+${m.rate} 物資 / 小時</span></div>
    ${pair('領主',title)}
    ${locked?pair(w.defended?'協防保護期':'保護期',clock(until)):''}
    ${w?.byPilot?pair('曾協防',nameOf(g,w.byPilot)):''}
    ${local&&watchDecision(g,w,m)||(!myself?`<p>${m.done?'✓':'○'} ${m.goal}，交付 ${m.needed} 物資。${locked?'保護期結束才能接管。':''}</p>
      ${local?`<div class="stack">${act('claim',w?.owner?'交付任務並接管':'交付任務並佔領','secondary',!!p.job||!!locked||!m.done||!m.enough)}</div>`:''}`:
       '<p>所有船長都能在此轉移和重建。每滿一小時，產出會進入你的倉庫。</p>')}`);
}
function trip(g,n){
  const p=g.me,to=byPlace(g,n.sector,n.id),from=byPlace(g,p.sector,p.site);
  if(!to||p.site===n.id&&p.sector===n.sector)return '';
  if(!from)return section(`<p>這裡已開通星際轉移。請先在已佔領的人類星港登船。</p>`);
  const plan=transferPlan(p,to),balance=p.bank-plan.cost;
  return section(`<b>星際轉移</b>${pair('航距',plan.distance+' 單位')+pair('所需費用',plan.cost+' 倉庫物資')}
    <div class="stack">${button('transfer',to.key,balance<0?'倉庫尚缺 '+(-balance)+' 物資':'立即轉移　·　抵達後餘 '+number(balance),'mild',p.job||balance<0)}</div>`);
}
function jump(g,warp,stop=0){
  const f=g.world.meta,p=g.me;
  if(p.sector===GOAL)return '';
  const target=stop||jumpTarget(p.sector,f.frontier,warp),span=target-p.sector;
  const c=drive(span,p),now=g.now();
  const reason=target>horizon(f,now)?'等待探測波前進':p.jumpLock>now?'重建校準中':warp&&p.riftAt>now?'裂隙冷卻中':
    !p.charges?'等待蓄能':p.fuel<c.fuel||p.food<c.food?'請先補給':'';
  return section(`<div class="titleline"><b>${warp?'裂隙賭注':span>1?'公共高速航道':'前往下一星系'}</b><span class="code blue">${code(target)}　↗</span></div>
    ${pair('跨越 '+span+' 段 · '+eta(p,30)+' 秒','−'+c.fuel+' 油　−'+c.food+' 糧　−1 躍遷')}
    <p>${p.fuel>=c.fuel&&p.food>=c.food?'抵達後餘 '+(p.fuel-c.fuel)+' 油、'+(p.food-c.food)+' 糧。':'物資不足。'}${warp?'失敗仍會耗用物資，船殼再減 30。':''}</p>
    ${p.jumpLock>now?pair('校準剩餘',clock(p.jumpLock)):warp&&p.riftAt>now?pair('冷卻剩餘',clock(p.riftAt)):''}
    <div class="stack">${stop?button('leg',target,reason||'躍遷至 '+code(target),'main',!!reason||!!p.job):act(warp?'rift':'jump',reason||(warp?'穿越裂隙　·　37%':'出發前往 '+code(target)),warp?'hostile':'main',!!reason||!!p.job)}
      ${!warp&&span>1&&!stop?button('shorter','','選擇中途停靠點','secondary',!!p.job):''}</div>`);
}
function combat(g,n){
  const p=g.me,now=g.now(),inBattle=n.risk;
  const ships=g.state.nearby;
  const salvage=g.state.wrecks.filter(w=>w.place===n.id&&w.expires>now);
  if(!inBattle&&!ships.length)return '';
  return section(`<div class="titleline"><b>近距雷達</b><span class="${inBattle?'red':'mint'}">${ships.length} 艘其他飛船</span></div>
    ${!ships.length?'<p>暫時沒有可辨識的目標。</p>':''}
    ${ships.map(o=>nearbyShip(g,n,o)).join('')}
    ${p.shoot>now?pair('武器冷卻',clock(p.shoot)):''}
    ${inBattle?`<div class="stack">${act('shield',p.shield>now?'護盾運作中':'啟動護盾 −12 電','secondary',p.shieldNext>now||p.power<12||p.job&&p.job.openUntil<=now)}</div>
       ${p.shieldNext>now?pair('護盾冷卻',clock(p.shieldNext)):''}`:''}
    ${salvage.map(w=>`<div class="enemy">${pair(nameOf(g,w.source)+' 的殘骸',clock(w.expires))}
      ${button('salvage',w.id,'打撈 '+w.amount+' 貨物','secondary',p.cargo>=120||!!p.job)}</div>`).join('')}`);
}

function prospect(p,n,f,now,here){
  if(!['moon','vein','echo'].includes(n.id))return '';
  const active=here&&p.job?.type==='mine',scanned=here&&p.scanUntil>now;
  const load=active?p.job:extraction(p,n,f,scanned);
  const space=MAX_CARGO-p.cargo;
  const risk=n.risk?'　遇險 '+load.risk+'% · −'+load.loss+' 船殼':'';
  const next=active?'作業中':here?'預計取得':'抵達可採';
  const label=(load.fresh??freshRuns)>0?'足量 '+(load.fresh??freshRuns)+' / '+freshRuns:'產量下降';
  const note=load.fresh===0?'換地點可取新貨。':load.fresh===1?'下次起貨物遞減。':'';
  return pair(next+'　'+Math.min(space,load.amount)+' 貨物'+(space<load.amount?'（艙位不足）':''),n.risk?risk:'−6 電 −1 糧')+
    pair(label+(n.risk&&!scanned&&!active?' · 可掃描避險':''),'更新 '+clock(f.pulse))+
    (note?'<small class="gold">'+note+(n.id==='moon'?'燃料補給不受影響。':'')+'</small>':'');
}

export function inspect(g){
  const p=g.me,f=g.world.meta,n=site(g.sector,g.point),now=g.now(),j=p.job;
  if(f.winner)return finale(g);
  if(g.state.sortie)return `<div class="eyebrow">LUNAR MISSION</div><h2>地月飛行中</h2><p>${webEdition?'上次的航程已暫停。離開飛行畫面兩分鐘內可接回飛船，逾時將回到地球發射港。':'請在飛行分頁繼續這趟任務。若分頁已關閉，你可在兩分鐘內接回飛船。'}</p>
    <div class="stack">${button('takeoff','','接回 3D 飛行','main')}${button('endFlight','','中止任務','secondary')}</div>`;
  if(p.paired)return dealPanel(g);
  if(p.raid&&g.state.raid?.me)return raidPanel(g);
  if(p.rebuild)return `<div class="eyebrow">RECONSTRUCTION</div><h2>選擇重生點</h2><p>${esc(p.last)}。你可在原定生存點重建，或選擇任何人類已佔領的星球。</p>
    ${pair('重建倒數',clock(p.revive))}
    <div class="stack">${button('respawn','previous','於'+site(p.sector,p.site).title+'重建','main',now<p.revive)}
    ${button('tab','lands','選擇其他星港')}</div>
    <p class="note">跨星系重生將失去剩餘的 ${p.cargo} 份貨物，躍遷引擎要校準 ${resetTime(f.period)}。倉庫與領地均保留。</p>`;
  const here=p.site===n.id&&g.sector===p.sector;
  const summary=`<div class="brief"><span class="eyebrow">${here?'目前位置':'選定目標'}</span>${riskTag(n)}</div>
    <h2>${n.title}</h2><span class="coords">${loc(n)}</span>
    ${g.focus&&g.focus.site===n.id&&g.focus.sector===n.sector?`<p class="note">${timeStamp(g.focus.at,true)}<br>${esc(g.focus.text)}
    ${g.focus.expires?g.focus.expires>now?' · '+clock(g.focus.expires):' · 已到期':''}</p>${eventLinks(g,g.focus)}`:''}
    <p>${n.note}</p>${prospect(p,n,f,now,here)}${n.id==='boss'?'<p class="note">'+species(n.sector).rule+'</p>':''}`;
  const danger=g.world.activity.find(r=>r.sector===n.sector&&r.place===n.id);
  const traces=n.risk?pair('近 30 分鐘通報','交火 '+(danger?.shots||0)+'　擊毀 '+(danger?.kills||0)):'';
  const activity=n.id==='vein'&&n.sector===f.flare?pair('稀有礦脈 · 最多 60',clock(f.pulse)):'';
  if(!here&&onDuty(g)){
    return summary+section('<p>黑盒運送中。請回到船位，穩定黑盒後從運送面板出發。</p>'+button('self','','返回黑盒任務','main'));
  }
  if(!here){
    const q=quote(p,n,f.frontier);
    const fuel=p.fuel-q.fuel;
    const route=q.far?`<p class="note">${q.back?'返回已走過的星系需使用星港轉移。':site(p.sector,p.site).safe?'預估 '+q.legs+' 次躍遷、'+q.fuel+' 油、'+q.food+' 糧。首段到 '+code(q.first)+'，另計停靠補給和蓄能時間。':'請先返回本星系的安全星球，再出發前往其他星系。'}</p>
        <div class="stack">${button('tab','lands','查看人類星港')}</div>`:
      `${pair('當地航行距離',q.distance+' 單位')+pair('航程',q.seconds+' 秒　−'+q.fuel+' 油')}
      <div class="stack">${button('go',n.id,j?'航行作業中':fuel<0?n.safe?'請求拖船　·　32 秒':'燃料不足':'飛往此處　·　餘 '+fuel+' 油','main',j||fuel<0&&!n.safe)}
      ${button('self','','船上操作','ghost')}</div>`;
    return summary+activity+traces+currentTraffic(g,n)+section(route)+(q.first&&site(p.sector,p.site).safe?jump(g,false,q.first):'')+recorderPanel(g,n,here)+trip(g,n)+ownership(g,n)+(n.id==='home'?reference(n.sector):'');
  }
  let options='';
  if(n.safe){
    if(g.training==='finish'&&n.id==='home')options+=button('go','garden','衝刺前往雲岬　·　對手將緊追在後','main',!!j);
    if(n.sector===0&&n.id==='home')options+=button('flight','',p.lunar?'再次駕船登月　·　3D':'親自駕船登月　·　3D','main',!!j||p.cargo>108);
    if(n.id==='garden'&&n.sector===GOAL)options+=act('land','降落移居地　·　12 油 8 電','main',!!j||p.fuel<12||p.power<8);
    if(n.id==='moon')options+=act('mine','精煉水冰　·　12 秒','main',!!j||p.power<6||!p.food||p.cargo>=120);
    const plan=supplyPlan(p,n);
    options+=act('supply',plan.help+(p.cargo?'，交貨 +'+p.cargo:''),'secondary',!!j||!plan.possible);
    if(plan.fee&&byPlace(g,n.sector,n.id))options+=button('fullPrice',plan.fee,'星港全補給　−'+plan.fee+' 物資','mild',!!j||p.bank+p.cargo<plan.fee);
    if(n.id==='home')options+=act('scan','掃描星港　−'+scanPower(p)+' 電','secondary',!!j||p.power<scanPower(p));
    const transit=byPlace(g,n.sector,n.id)?button('tab','lands','星際轉移','mild',!!j):'';
    options+=`<div class="responses">${transit}${button('refit','',p.rig&&p.rig!=='standard'?'船塢 · '+rig(p).label:'船塢改裝','secondary',!!j)}</div>`;
  }else{
    if(!onDuty(g)&&(n.id==='vein'||n.id==='echo'))options+=act('mine',(n.id==='vein'?'採集礦物':'回收失聯船貨')+'　−6 電 −1 糧','main',!!j||p.power<6||!p.food||p.cargo>=120);
    if(n.id==='boss')options+=button('raid','','集結挑戰　·　單人生還','hostile',!!j||p.hot>now||g.state.raid&&g.state.raid.stage!=='gather');
    options+=act('scan','掃描周圍 −'+scanPower(p)+' 電','secondary',!!j||p.power<scanPower(p));
    if(p.core)options+=act('restore','消耗核心修復飛船','mild',p.hp===100);
  }
  return summary+recorderPanel(g,n,here)+activity+traces+(n.risk?combat(g,n):'')+
    `<div class="stack">${options}</div>${p.scanUntil>now?pair('掃描有效',clock(p.scanUntil)):''}`+
    ownership(g,n)+(n.safe?jump(g,false):n.id==='rift'?jump(g,true):'')+(!n.risk?combat(g,n):'')+(n.id==='home'?reference(n.sector):'');
}
function roleButtons(k,group,picked,block=()=>false){
  return `<div class="role">${Object.entries(group).map(([id,title])=>`<button data-k="${k}" data-v="${id}" aria-pressed="${picked===id}" ${block(id)?'disabled':''}>${title}</button>`).join('')}</div>`;
}
function raidPanel(g){
  const a=g.state.raid,team=a.members.filter(s=>s.live),mine=a.me,orders=g.orders;
  const p=g.me,together=a.stage==='together',gather=a.stage==='gather';
  const self=team.find(q=>q.id===p.id),boss=species(a.sector);
  const count=crewSize(team);
  const assisted=count>team.length;
  const support=gather&&!g.training&&team.length<8?`<div class="section">
    <div class="brief"><b>電腦補位　·　可略過</b><span class="mint">${assisted?'補 '+(count-team.length)+' 艘':'真人限定'}</span></div>
    <p>選擇可接受的總艦數。依全隊同意的最低上限補位，真人優先。電腦也會搶逃生艙，擊毀電腦不計入排行榜。</p>
    <div class="fillSlots">${fillOptions.map(n=>`<button class="secondary" data-k="fillRaid" data-v="${n}" aria-pressed="${(self.fill||0)===n}">${n?'補至 '+n:'不補位'}</button>`).join('')}</div>
    <p>核心 1 枚，另得最多 ${assisted?assistedPrize:fullPrize} 貨物。${assisted?'電腦取勝則無人獲獎。':'有電腦參戰時貨物改為 '+assistedPrize+'。'}</p>
  </div>`:'';
  const members=team.map(q=>`<div class="pair"><b>${esc(q.name)}${q.id===p.id?' · 你':''}</b><span>${q.promised==null?'':'承諾 '+q.promised+'　'}${gather&&q.fill?'最多 '+q.fill+' 艘':roles[q.role]||''}　${q.hp}%</span></div>`).join('');
  const choices=together?`<p class="note">${boss.rule}</p>
    <h3>公開分工</h3>${roleButtons('role',roles,orders.role,k=>self?.blocked===k)}
    ${self?.promised==null?`<h3>公開承諾 · 可略過</h3>${roleButtons('promise',{'0':'出 0 格','1':'出 1 格','2':'出 2 格'})}`:
      pair('已向隊友承諾','至少供應 '+self.promised+' 格')}
    <h3>分配兩格能源 · 保密</h3>${roleButtons('bid',bids,orders.bid)}
    <p>至少一人接盾、一人炮擊。私藏可增加決鬥火力。實付低於承諾，結算後會記錄失信，隊友可懸賞。</p>`:
    `${privateChannel(g)}<h3>決鬥指令 · 保密</h3>${roleButtons('move',moves,orders.move,k=>k==='pierce'&&!mine.energy)}
    ${['pierce','shot'].includes(orders.move)?`<h3>攻擊目標</h3>${roleButtons('target',Object.fromEntries(team.filter(q=>q.id!==p.id).map(q=>[q.id,esc(q.name)])),String(orders.target))}`:''}
    <p>${({shot:'命中 −'+(40+Math.min(2,mine.energy)*7)+'。打中護盾只扣 8，自己反傷 22。',guard:'回復 1 格能源。反射普通炮火，遇穿盾炮會承受 57 傷害。',pierce:'花 1 格能源對護盾造成 57 傷害，對其他目標造成 32 傷害。',rush:'只有你搶艙且沒人擊中你，就能鎖上艙門。其他人都會被留下。'})[orders.move]}${a.round>2?' 本輪全員承受 '+Math.min(100,(a.round-2)*16)+' 熱傷害。':' 第 3 輪起全員承受熱傷害。'}</p>`;
  const describe=o=>together?roles[o.role]+' · '+bids[o.bid]:
    moves[o.move]+(['pierce','shot'].includes(o.move)&&o.target?' → '+nameOf(g,o.target):'');
  const locked=mine.order&&describe(mine.order)===describe(orders);
  const notice=mine.order?'已送出　'+describe(mine.order):'待送出　'+describe(orders);
  return `<div class="brief"><div class="eyebrow">${gather?'集結中':together?'合作破盾':'逃生艙決鬥'}</div>${clock(a.until)}</div>
    ${gather?'<h2>'+site(a.sector,'boss').title+'</h2>'+members:''}
    ${gather?`<p class="note">${boss.rule} 至少兩艘才能啟動。只有一個逃生席位，所有人都可能陣亡。</p>${support}
      <div class="stack">${act('beginRaid',assisted?'封艙迎戰　·　'+team.length+' 真人、'+(count-team.length)+' 電腦':'封艙迎戰','hostile',count<2)}${act('leaveRaid','退出集結','secondary')}</div>`:
    `<div class="roundBody">
      <div class="raidCard">
        <b>${site(a.sector,'boss').title}　·　第 ${a.round} 輪</b>
        <div class="brief"><span>${together?'剩 '+a.boss+' 層盾，需 '+a.need+' 格供能':'逃生席位 1'}</span><span>私藏 ${mine.energy} 格</span></div>
      </div>
      <div class="roundScroll scroll">
        <div class="roundChoices">${choices}</div>
        <div class="roundHistory">
          <p>全員送出即結算。逾時未出手將受額外損傷。</p>
          <div class="section">${members}</div>
          ${a.turns.length?section(a.turns.map(l=>'<p>'+esc(l)+'</p>').join('')):''}
        </div>
      </div>
      <div class="stack orderCommit">
        <span class="${mine.order?'mint':'muted'}">${notice}</span>
        ${button('order','',locked?'已收到指令，可在上方更改':mine.order?'更新本輪指令':'送出本輪指令','main',locked||!together&&['pierce','shot'].includes(orders.move)&&!orders.target)}
      </div></div>`}`;
}


const tabs={events:'宇宙廣播',roster:'船長進度',lands:'人類星港',ranking:'排行榜'};
const eventFilters={all:'全部',my:'我的紀錄',major:'大事件',combat:'交火與擊殺',explore:'探索與佔領',boss:'首領',people:'恩怨',box:'黑盒'};
const rosterFilters={all:'全體船長',online:'在線',here:'同星系',ties:'有過往來',amends:'求和中',wanted:'懸賞中'};
const landFilters={all:'全宇宙',mine:'我的領地',here:'所在星系',watch:'守港委託'};
const legend={
  lands:'目前持有的星球數，易主時同步更新。',
  resources:'倉庫物資與隨船貨物的合計，包含已滿整小時的領地產出。',
  played:'累積可見遊戲時間，格式為時、分、秒。多個分頁只計一次。',
  kills:'累計擊毀其他船長的次數。天災、異形與自毀不計。'
};
const stamp=e=>`<small><time>${timeStamp(e.at,true)}</time><span class="${hostile.includes(e.kind)?'red':'gold'}">${faction[e.kind]||'通報'}</span>　#${e.seq}</small>`;
export function headlines(g){
  const top=g.events.slice(0,12);
  const recent=[top[0],top.slice(1).find(e=>noteworthy.includes(e.kind))||top[1]].filter(Boolean);
  return `<button data-k="tab" data-v="events">宇宙廣播　↗</button>
    <div class="headlines">${recent.map(e=>`<button class="headline" data-k="pin" data-v="${e.seq}"><time>${timeStamp(e.at)}</time><b class="${hostile.includes(e.kind)?'red':'gold'}">${faction[e.kind]}</b><span>${esc(e.text)}</span><i class="coords">${loc(e)}　↗</i></button>`).join('')}</div>
    ${button('radioPanel','','公頻　◉','secondary',!!g.world.meta.winner)}`;
}
function placeButton(g,n){
  const dest=site(n.sector,n.place),p=g.me;
  const when=g.now(),busy=!!p.job||p.paired||p.raid||!!g.world.meta.winner;
  const tag=n.owner?nameOf(g,n.owner)+'　·　+'+n.rate+'/時':'人類共用';
  const here=p.site===n.place&&n.sector===p.sector;
  const transfer=byPlace(g,p.sector,p.site);
  const cost=price(p,n);
  const action=g.world.meta.winner?'':p.rebuild?button('respawn',n.key,'重生','mild',when<p.revive||busy):
    here?'<b class="mint">所在位置</b>':
    transfer?button('transfer',n.key,'轉移 '+cost,'secondary',busy||cost>p.bank):
    button('locate',n.key,'定位','secondary');
  return `<div class="portRow"><button class="portInfo" data-k="locate" data-v="${n.key}">
    <span class="code gold">${code(n.sector)}　${systemName(n.sector)}</span>
    <b>${dest.title}　↗</b><small>${tag}</small></button>${action}</div>`;
}
function score(v,k){
  return k==='played'?playTime(v):number(v)+(k==='lands'?' 顆':k==='kills'?' 艘':'');
}
function windowRows(g,all){
  const per=64,total=Math.max(1,Math.ceil(all.length/per));
  const page=Math.min(g.chunk||0,total-1);
  const pager=total>1?`<div class="pager">
    ${button('chunk',page-1,'上一頁','secondary',page<=0)}<span>${page+1} / ${total}</span>${button('chunk',page+1,'下一頁','secondary',page+1>=total)}
    </div>`:'';
  return {pager,rows:all.slice(per*page,per*(page+1))};
}
function rankRows(g){
  const k=g.board,q=g.query.toLowerCase();
  const all=ranking(g.world.players,k);
  const me=all.find(p=>p.id===g.me.id);
  const playerRows=all.filter(p=>p.name.toLowerCase().includes(q));
  const page=windowRows(g,playerRows);
  const rows=page.rows.map(p=>`<button class="rankEntry ${p.id===g.me.id?'isSelf':''}" data-k="captain" data-v="${p.id}">
    <i class="position top${p.rank}">${num(p.rank,2)}</i>
    <b>${esc(p.name)}${p.id===g.me.id?'　<small class="mint">你</small>':''}${bounty(p)}</b>
    <small class="dot ${p.online?'online':''}">${p.online?'在線':'離線'}</small>
    <span class="code points">${score(p[k],k)}</span></button>`).join('');
  if(g.memorial)return `<p>${legend[k]}　同分並列。</p>${page.pager}<div class="rankEntry rankLabels"><span>名次</span><span>船長</span><span>狀態</span><span>${categories[k]}</span></div>${rows||'<p>找不到這位船長。</p>'}${page.pager}`;
  return `<div class="myRank"><div><small>我的名次</small><strong>${me?'#'+me.rank:'─'}</strong></div>
    <div><small>${categories[k]}</small><strong>${me?score(me[k],k):'─'}</strong></div>
    <p>${legend[k]} 同分並列。</p></div>
    ${page.pager}<div class="rankEntry rankLabels"><span>名次</span><span>船長</span><span>狀態</span><span>${categories[k]}</span></div>${rows||'<p>找不到這位船長。</p>'}${page.pager}`;
}
export function archiveFrame(g){
  const tab=g.tab;
  const filters=tab==='ranking'?categories:tab==='events'?eventFilters:tab==='lands'?landFilters:rosterFilters;
  const picked=tab==='ranking'?g.board:g.filter;
  return `<div class="barHeader"><div class="eyebrow">${tabs[tab]}　/　${g.world.players.length} 位船長</div>${button('tab','map','×','icon')}</div>
    <div class="filters">${filters?Object.entries(filters).filter(([k])=>!g.memorial||!['my','mine','watch','ties','amends','here'].includes(k)).map(([k,s])=>`<button data-k="filter" data-v="${k}" aria-pressed="${picked===k}">${s}</button>`).join(''):''}
      <input id="search" type="search" placeholder="${tab==='events'?'在本頁找事件或船長':tab==='lands'?'找星港或領主':'搜尋船長'}" value="${esc(g.query)}" autocomplete="off"></div>
    <div class="scroll" id="items"></div>`;
}
export function archiveRows(g){
  const q=g.query.toLowerCase();
  const matches=s=>s.toLowerCase().includes(q);
  const tab=g.tab;
  if(tab==='ranking')return rankRows(g);
  if(tab==='events'){
    const mine=g.filter==='my';
    const list=g.past?.events||(mine?Array.from(g.book.values()).sort((a,b)=>b.seq-a.seq):g.events);
    const more=g.past?g.past.more:mine?g.moreJournal:list.at(-1)?.seq>1;
    const controls=(more||g.past)?`<div class="pager">
      ${g.past?button('today','','回最新','ghost')+button('newer','','較新一頁'):''}
      ${more&&list.length?button('past',list.at(-1).seq,'較早紀錄'):''}
    </div>`:'';
    const rows=list.filter(e=>(mine||eventOK(e,g.filter))&&matches(e.text+' '+loc(e)+' '+(faction[e.kind]||'')));
    return (g.past?controls:'')+rows.map(e=>`<button class="archiveRow" data-k="${e.recap?'report':mine?'story':'pin'}" data-v="${e.seq}"><span>${stamp(e)}<b>${e.recap?'【戰報】':''}${esc(e.text)}</b></span>
          <span class="right"><small>${code(e.sector)}　${site(e.sector,e.site).title} ↗</small><i class="coords">${coords(e)}</i></span></button>`).join('')+
      (rows.length?'':'<p>這一頁沒有符合的事件。</p>')+(rows.length||!g.past?controls:'');
  }
  if(tab==='roster'){
    const pilots=g.world.players.filter(p=>(g.filter==='all'||(g.filter==='here'&&p.sector===g.me.sector)||g.filter==='online'&&p.online||g.filter==='amends'&&offerTag(g,p.id)||g.filter==='wanted'&&p.bounty||g.filter==='ties'&&ourTies(g,p.id).length)
      &&matches(p.name+' '+systemName(p.sector)+' '+code(p.sector)+' '+site(p.sector,p.site).title));
    if(g.filter==='wanted')pilots.sort((a,b)=>b.bounty-a.bounty);
    const page=windowRows(g,pilots);
    return `<p class="subtle">點選船長可追蹤位置、查看往來與懸賞。${pilots.length} 位符合條件。</p>`+page.pager+page.rows.map(p=>`<button class="archiveRow rosterRow" data-k="captain" data-v="${p.id}"><i>${num(p.id,2)}</i>
      <span><b>${esc(p.name)}${p.id===g.me.id?' · 你':''}${bounty(p)}${offerTag(g,p.id)}</b><small class="dot ${p.online?'online':''}">${p.online?'在線':'離線'}　${p.phase}</small></span>
      <span><b>${systemName(p.sector)}</b><small>${code(p.sector)}　${site(p.sector,p.site).title}</small></span>
      <span class="stats"><b>${(100*p.sector/GOAL).toFixed(1)}%</b><small>最遠 ${code(p.best)}</small></span></button>`).join('')+page.pager;
  }
  if(g.filter==='watch')return watchList(g,q);
  const lands=g.world.estates.filter(n=>(g.filter==='all'||g.filter==='mine'&&n.owner===g.me.id||g.filter==='here'&&n.sector===g.me.sector)
    &&matches(code(n.sector)+systemName(n.sector)+site(n.sector,n.place).title+nameOf(g,n.owner)));
  const page=windowRows(g,lands);
  return `${g.me.rebuild&&lastReport(g)?button('report','','查看上次首領戰報　↗','mild'):''}
    ${!g.me.rebuild&&g.state.watch.length?button('watchList','','守港委託　'+g.state.watch.length+' 份　↗','mild'):''}
    <p class="subtle">${g.world.meta.winner?'按星港查看最終座標。':g.me.rebuild?'可選任一人類星港。跨星系會失去剩餘貨物，躍遷引擎需校準 '+resetTime(g.world.meta.period)+'。':'轉移費由倉庫支付，距離越遠越貴。'}　${lands.length} 座星港</p>`+page.pager+page.rows.map(n=>placeButton(g,n)).join('')+page.pager;
}
export const manual=`<div class="stack">${button('lessons','','進入單人演習　·　電腦對手','mild')}</div><h3>地月首航</h3><p>從地球發射港可選擇 3D 飛行。按 Q 上車，F 導航，E 登船。抵達月面後採冰，貨物與領地任務會接回星圖。${webEdition?'離開地月飛行後兩分鐘內可接回飛船，逾時回到地球發射港。個人遠征只在此瀏覽器保存。想跟真人遊玩請看 <a href="guide.html#multiplayer">多人連線說明</a>。':'飛行進度短暫保留兩分鐘，伺服器重啟時會回到發射港。'}</p>
  <h3>第一座領地</h3><p>在太陽系點「月球南極」並飛往當地。精煉一次水冰，交付 12 物資就能佔領。領地為領主逐時計算產出，首 24 小時受保護。之後其他船長也能解任務接管。</p>
  <h3>守港委託</h3><p>有領地後，點「船長進度」的名字可私下託付星港。先託管八小時產量，對方有 72 小時接約、完成當地任務，再選擇收酬守港或自費奪港。守約可延長一天保護期，每次佔領限一次。背叛、逾時、婉拒或港口遭搶時，酬勞退還。接約後只有受託人可辭退，辭退不算失信。</p>
  <h3>星港與轉移費</h3><p>在安全港交貨可把貨艙物資放進倉庫。已佔領的星港之間可轉移，基本費 4，每 50 航距單位加 1，不滿 50 以 50 計算。倉庫安全，船貨會被搶。</p>
  <h3>外星系補給與船塢</h3><p>離開太陽系後，各安全港可交貨、維修、充電。請到冰衛星精煉燃料，到生態站補糧。已佔領的星港可付費整備，一次補滿。外來船長支付的整備費有四分之一歸領主，捨去小數。沒油仍可請求拖船送往安全港。</p>
  <p>在安全港可用倉庫物資改裝一組設備，汰換或損毀後不退費。重炮對通用艦體只需兩炮，複合裝甲耐打卻更耗油，節流引擎跑得遠但較慢，光譜陣列能提高掃描後採集的收益。</p>
  <h3>沿途採集</h3><p>每 20 分鐘探測到新一批貨源。每人每個地點能足量採集三次，接著每次減半，最少一份。開工就計一次，作業途中遇上更新也按出發時的產量計算。冰礦燃料、失聯船糧食、共同打撈和親自登月獎勵不受影響。</p>
  <h3>走向前線</h3><p>安全港可發動躍遷。標準時鐘每 24 小時蓄能一格，最多三格，離線繼續。公共航道一次最多三段，前線最後十二段需自行探索。探測波每天推進約 1.08 段。第一位在 S384 雲岬完成著陸的船長贏得整個世界。</p>
  <h3>富礦、伏擊與殘骸</h3><p>危險區可與同地點的船長交火。護盾能降低傷害，遇襲後 25 秒內斷線仍可被攻擊。遇難時 60% 貨物成為可打撈 18 分鐘的殘骸，20% 隨救生艙帶回，其餘損毀，數量取整。可改選任何已佔領星球重生。</p>
  <h3>賠罪與和解</h3><p>背叛或擊毀他人後，若對方尚未使用這次懸賞權，你能先付 12、36 或 72 物資求和。錢一送出就歸對方，受害者能選擇原諒，也能用收到的物資懸賞你。原諒只會放棄這一次懸賞權，過去的往事會保留在船長資料裡。</p>
  <h3>公頻承諾</h3><p>在公頻選一段訊息，會連同目前座標向全宇宙發送。承諾停火後 60 秒內開火，或承諾平分後 90 秒內獨吞，都會留下公開失信紀錄。公頻也能用來求救或邀請其他船長組隊。</p>
  <h3>方舟黑盒</h3><p>每 20 分鐘全宇宙出現一個黑盒。點星圖上方「黑盒」查看。回收後 20 秒有一次離子脈衝，護盾只維持 8 秒，開得太早會失效。30 秒後可送往當地生態站。</p>
  <p>在旁的其他船長可提議護航。受到掩護時，炮擊從 36 降至 22、脈衝從 65 降至 35。運送者拿 120，護航者拿 90。沒有護航者能獨得 180。雙方離線仍可能遇襲。</p>
  <h3>誰救過你，誰背叛過你</h3><p>同地點的船長能花 12 電救援。礦帶和失聯船可邀請一位船長共同打撈，兩人各付 8 電。雙方守約可各拿 36，一人背叛就能獨拿 60，兩人都背叛則各損失 72 船殼。每對船長冷卻 30 分鐘。</p>
  <p>在「船長進度」點名字查看往來。被背叛或擊毀的船長可出資懸賞，下一個擊毀目標的玩家會領走全額。多人可合資，天災造成的死亡不會解除通緝。</p>
  <h3>一個座位</h3><p>首領戰需 2 至 8 艘飛船，可由在場真人一致同意補入電腦。擊毀電腦不算擊殺。若有電腦參戰，勝利貨物上限從 60 降至 32。合作期間必須有人護盾、有人開火，大家都能私藏能量。每輪 25 秒，全員送出立即結算。破盾後決鬥，只有一位能活著帶走核心，也可能全滅。預設退回入場前的生存點。</p>
  <h3>決鬥密約</h3><p>決鬥有三人以上存活時，可私下邀一人聯手攻擊第三人。對方可答應、私下婉拒或公開揭穿。每輪只可主動提議一次。簽約後仍要各自下令，沒照約定開火的一方會留下背叛紀錄。</p>
  <h3>廣播、排名與身分</h3><p>點擊廣播前往事件座標。排行榜每幾秒更新一次，領地、遊玩時間、資源和擊毀各自計分。${webEdition?'個人紀錄存在這台裝置，多人世界和演習另行計算。':'右上角點船長名稱可備份憑證，名稱一經登記無法更改。'}</p>
  <p><a href="guide.html" target="_blank" rel="noopener">圖解玩法與演習 ↗</a>　<a href="index.html?reference=384">觀測宇宙尺度 ↗</a>　<a href="voyage/study.html" target="_blank" rel="noopener">遠征試算 ↗</a>　<a href="play/credits.html" target="_blank" rel="noopener">資料來源 ↗</a>　<a href="index.html">回 3D 飛行</a></p>`;

