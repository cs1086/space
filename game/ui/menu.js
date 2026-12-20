import {webEdition,voyageLabel} from '../edition.js';
import {MODES} from '../core/world.js';
import {ico,iconButton,byId,esc,keycap} from './icons.js';
export const modeDesc={
  practice:'熟悉地面操作與起降，學會在月球精煉燃料。',
  sprint:'縮短航程，保留黑洞、異形與所有補給決策。',
  expedition:'管理有限的物資，在星際長途競賽中搶先落地。'
};
export function menu(prefs){
  const mode=prefs.mode;
  return `<main class="menu">
    <header class="topbar">
      <div class="brand"><img src="play/orbit.svg" alt=""><div><b>星滅計畫</b><small>PROJECT 07</small></div></div>
      <nav><a class="voyageLink" href="voyage/index.html"><i></i> ${voyageLabel} ${ico('next')}</a>${iconButton('audio',prefs.audio?'audio':'silent',prefs.audio?'靜音':'開啟音效') + iconButton('settings','settings','設定') + iconButton('fullscreen','fullscreen','全螢幕','screenSwitch')}</nav>
    </header>
    <section class="home">
      <div class="titleBlock">
        <div class="eyebrow"><span class="mark"></span>EARTH EVACUATION <em></em> 2086</div>
        <h1>貓哥星滅</h1>
        <div class="english">MAOGE XINGMIE</div>
        <p class="story">地球正走向毀滅。<br>駕駛你的飛船，率先找到人類的新家園。</p>
      </div>
      <div class="launchOptions">
        <div class="modes" role="group" aria-label="航程">${Object.entries(MODES).map(([key,m])=>`<button data-act="mode" data-value="${key}" aria-pressed="${key===mode}"><b>${m.name}</b><small>${m.time}</small></button>`).join('')}</div>
        <div class="modeSummary">${modeDesc[mode]}</div>
        <div class="startRow"><button class="primary" data-act="start">開始飛行 ${ico('arrow')}</button>
        <button class="secondary" data-act="lobby">${ico('group')} ${webEdition?'挑戰演習':'連線大廳'}</button></div>
        <div class="crew"><span>${crewText(prefs)}</span><button data-act="crew">調整</button></div>
      </div>
    </section>
    <div class="ship-id"><div class="callout"></div><strong>MG–01 <i></i> 逐光</strong><span>PATHFINDER CLASS</span></div>
    <footer class="menuFoot"><div class="footLinks"><button data-act="help">${ico('guide')} 飛行手冊</button><button data-act="observe" data-value="model">${ico('radar')} 天體觀測</button><button data-act="credits">製作與資料來源</button></div>
      <div class="coords"><i></i> BOCA CHICA &nbsp; 25°59′N &nbsp; 97°09′W</div></footer>
  </main>`;
}
function crewText(p){
  if(p.mode==='practice')return '單人試飛　·　起降輔助已開啟';
  return p.count>1?'單人挑戰　·　'+(p.count-1)+' 位電腦對手':'單人探勘　·　沒有其他對手';
}
export function updateMode(p){
  for(const btn of document.querySelectorAll('.modes button'))btn.setAttribute('aria-pressed',String(btn.dataset.value===p.mode));
  document.querySelector('.modeSummary').textContent=modeDesc[p.mode];
  document.querySelector('.crew span').textContent=crewText(p);
}
