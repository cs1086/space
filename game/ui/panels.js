import {voyageLabel} from '../edition.js';
import {
  MODES,NODE,PRESETS,MODULES,COLOURS,fmtTime,maxFuel,maxPower,describe,isFinal,has,launchLeft,launchWindow
} from '../core/world.js';
import {options,primaryOption,PLANET_DATA,PROMPTS,actionDuration} from '../core/services.js';
import {ico,esc,keycap,iconButton,num,byId} from './icons.js';

const powerText=(value,icon,title)=>`<span title="${title}">${ico(icon)} ${value}</span>`;
export function supplies(p,parts=p.parts){
  const fit=p.phase==='fit';
  const battery=fit?61+(p.battery?10:0)+(parts.includes('cell')?25:0):p.power;
  const fuel=fit?75+(parts.includes('tank')?24:0):p.fuel;
  return `<div class="manifest">
    ${powerText(Math.max(0,Math.floor(fuel)),'fuel','燃料')}
    ${powerText(Math.max(0,Math.floor(battery)),'power','電力')}
    ${powerText(Math.ceil(p.hull)+'%','shield','船殼')}
    ${powerText(fmtTime(p.life),'life','維生物資 · 艙內時間')}</div>`;
}
export function fitting(p,controls,mode){
  const parts=controls.parts;
  const found=PRESETS.findIndex(q=>q.parts.every(m=>parts.includes(m)));
  return `<div class="sideShade"></div>
  <section class="pane hangar">
    <div class="subhead"><i></i> SPACEPORT　/　07</div>
    <div class="panelTitle"><h2>組裝飛船</h2><span>${parts.length} / 2 模組</span></div>
    <p>選兩件設備。點擊已裝備的模組可卸下，或直接換用套裝。</p>
    <div class="presets">
      ${PRESETS.map((m,i)=>`<button data-act="preset" data-value="${i}" aria-pressed="${found===i}">${m.name}</button>`).join('')}
    </div>
    <div class="parts">${Object.entries(MODULES).map(([key,m],i)=>{
      const pos=parts.indexOf(key);
      return `<button data-act="part" data-value="${key}" aria-pressed="${pos!==-1}">
        <label>${pos!==-1?ico('check'):num(i+1)}</label><b>${m.name}</b><small>${m.desc}</small></button>`;
    }).join('')}</div>
    ${supplies(p,parts)}
    <div class="assist"><button data-act="auto" aria-pressed="${controls.assist}" ${mode==='practice'?'disabled':''}><i></i> 航行輔助</button>
      <small>${mode==='practice'?'登月預設開啟':controls.assist?'自動轉向與降落，巡航較耗電':'手動駕駛，飛行中可切換'}</small></div>
    <div class="signOff"><button data-act="back" class="secondary">返回地面</button>
      <button data-act="launch" class="primary" ${parts.length!==2?'disabled':''}>${parts.length!==2?'還需 '+(2-parts.length)+' 個模組':'點火升空'} ${ico('arrow')}</button></div>
  </section>
  <div class="shipCaption"><span class="code">MG–${num(p.id+1)}　/　${found<0?'CUSTOM':('CONFIG 0'+(found+1))}</span><b>${esc(p.name)} 的飛船</b><small>拖曳可旋轉視角</small></div>`;
}
export function stationKey(p){
  return [p.phase,p.node,p.job?.id,p.done.join(','),p.routeMode,p.scans,p.signal,Math.floor(p.power),Math.floor(p.hull),Math.floor(p.fuel),p.life<=420,p.life<57].join('#');
}
function routeNote(p,g){
  if(p.node!=='void')return '';
  if(p.routeMode==='orbit')return '<aside class="signal">已選外環航道　·　航程穩定</aside>';
  if(p.routeMode==='rift')return `<aside class="signal ${p.shift>0?'bad':''}">${p.shift<0?'近出口　·　省下 ':'遠出口　·　額外飛行 '}${fmtTime(Math.abs(p.shift)*g.factor)}</aside>`;
  if(p.signal!==null)return `<aside class="signal ${p.signal?'':'bad'}">探測器回報　·　近出口機率 ${p.signal?'76.9%':'9.4%'}</aside>`;
  return '';
}
function stationOption(o,g,primary){
  const speed=o.time?Math.ceil(actionDuration(o,g.factor))+' 秒':'';
  const detail=o.to?o.tripLabel:speed;
  return `<button class="service ${o.danger?'unsafe':''} ${o===primary?'focusService':''} ${o.to?'departure':''}" data-act="work" data-value="${o.id}" data-to="${o.to||''}" ${o.disabled?'disabled':''}>
    <div><b>${o.title}</b><small>${o.body}</small></div>
    <strong>${o.disabled||detail||(o===primary?'建議':'')}${ico(o.disabled?'lock':o.to?'arrow':o.danger?'warn':'next')}</strong></button>`;
}
export function station(p,g){
  const info=PROMPTS[p.node]||[NODE[p.node].name+' · 無法定居',PLANET_DATA[p.known[p.node]]?.text||'環境風險過高。'];
  const list=options(p,g),primary=primaryOption(list),routes=list.filter(o=>o.to),extra=['life','tender','sun','repair'];
  const main=list.filter(o=>!o.to&&!extra.includes(o.id)),other=list.filter(o=>!o.to&&extra.includes(o.id));
  const title=p.node==='void'?`沿外環繞行，或穿過事件視界外的裂隙。可能省下 ${fmtTime(240*g.factor)}，也可能多飛 ${fmtTime(120*g.factor)}。`:info[1];
  const body=`${routeNote(p,g)}
    ${main.map(o=>stationOption(o,g,primary)).join('')}
    ${routes.length?`<div class="routeHeading">選擇航線 <small>${isFinal(routes[0].to)?'油耗含降落 12 油，另留 8 電':'以正常巡航估算'}</small></div>${routes.map(o=>stationOption(o,g,primary)).join('')}`:''}
    ${other.length?`<div class="routeHeading">支援作業</div><div class="support">${other.map(o=>stationOption(o,g,primary)).join('')}</div>`:''}`;
  return `<div class="sideShade"></div>
    <section class="pane stopPanel">
      <div class="subhead"><i></i>${NODE[p.node].en}　/　DOCKED</div>
      <div class="panelTitle"><h2>${info[0]}</h2></div><p>${title}</p>
      ${supplies(p)}
      <div class="workList" tabindex="0">${p.job?`
        <div class="inProgress"><div class="row">${ico('radar')}<b>${p.job.title}</b><span class="code" id="jobClock"></span></div>
          <div class="bar"><i id="jobBar"></i></div><p>作業期間會繼續消耗維生物資。</p>
          <button data-act="map" class="secondary">${ico('map')} 查看其他船長</button>
        </div>`:body}</div>
      <div class="bottomNote">${p.job?'可隨時查看星圖與物資':'點擊上方行動　·　按 E 執行反白項目'}</div>
    </section>`;
}
export function updatePanel(p){
  if(byId('jobClock')&&p.job){
    byId('jobClock').textContent=Math.ceil(p.job.left)+' s';
    byId('jobBar').style.width=(100-100*p.job.left/p.job.total)+'%';
  }
  const life=document.querySelector('.manifest span:last-child');
  if(life)life.lastChild.nodeValue=' '+fmtTime(p.life);
}
export function crash(p,g){
  return `<section class="outcome fail pane">
    <div class="subhead"><i></i> SIGNAL LOST　/　${num(p.attempt)}</div>
    <h2>${esc(p.lastReason)}</h2>
    <p>飛船與補給已損失，返回地球重新整備。${g.map.length>1?'其他船長仍在航行。':''}</p>
    <button class="primary" data-act="respawn" id="recover" disabled>重返地球</button>
  </section>`;
}
export function results(g,online,host){
  const p=g.self,win=g.winners.includes(p.id),practice=g.mode==='practice';
  const winners=g.winners.map(id=>esc(g.map[id].name)).join('、');
  const heading=g.receipt?'登月任務完成':practice?'地月試飛完成':win?'你找到了新家園':'航窗已關閉';
  const note=g.receipt?'已在月球南極精煉水冰，遠征貨艙 +'+g.receipt.amount+'。'+(g.receipt.first?'首次登月獲得 1 枚維修核心。':''):practice?'已降落月球南極，完成水冰精煉。':winners+' '+g.result+'。';
  const rows=[...g.map].sort((a,b)=>b.progress-a.progress||a.id-b.id);
  return `<div class="resultCover">
    <section class="pane resultSheet">
      <div class="subhead"><i></i>${practice?'LUNAR CERTIFICATION':win?'SAFE LANDING':'MISSION COMPLETE'}</div>
      <h2>${heading}</h2><p>${note}</p>
      <div class="stats">${[[fmtTime(g.winnerTime),'完賽時間'],[num(p.attempt),'出發次數'],[num(p.passed),'穿越導航環'],[num(p.collisions),'碰撞次數']].map(([a,b])=>`<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>
      ${!practice?`<div class="finishList">${rows.map((q,i)=>`<button data-act="report" data-value="${q.id}" title="查看航程紀錄" class="finishRow ${q.id===p.id?'mine':''}"><span class="code">${g.winners.includes(q.id)?'01':num(i+1)}</span>
        <b style="color:${COLOURS[q.id]}">${esc(q.name)}</b><small>${q.id===p.id?'你':q.bot?'電腦':q.sub?'代駕':'玩家'}</small>
        <span>${g.winners.includes(q.id)?'率先落地':describe(q)} ${ico('next')}</span></button>`).join('')}</div>`:''}
      <button class="resultRoute" data-act="report" data-value="${p.id}">${ico('map')} <b>航程紀錄</b><span>${p.completed.map(k=>NODE[k].name).join('　›　')||'仍在地球'}</span></button>
      <div class="signOff">${g.sortie?'':`<button class="secondary" data-act="home">返回主選單</button>`}
        ${online&&!host?'<span>等候房主開啟下一局</span>':`<button class="primary" data-act="rematch">${g.sortie?'返回'+voyageLabel:practice?'進入快速競速':online?'回到準備室':'再飛一局'} ${ico('arrow')}</button>`}</div>
    </section></div>`;
}
