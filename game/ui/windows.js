import {webEdition,voyageLabel} from '../edition.js';
import {exercises} from '../voyage/exercises.js';
import {MODES,NODE,COLOURS,clamp,MODULES,fmtTime,describe} from '../core/world.js';
import {ico,keycap,esc,iconButton,byId,num} from './icons.js';
export function modal(title,eyeline,body,cls='',canClose=true){
  return `<div class="modal"><div class="dialog ${cls}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <header><div><div class="subhead"><i></i>${eyeline}</div><h2>${title}</h2></div>${canClose?iconButton('close','close','關閉視窗'):''}</header>
    <div class="dialogBody">${body}</div>
  </div></div>`;
}
export function waiting(text){
  return `<div class="modal waitScreen"><div><img src="play/orbit.svg" alt=""><strong>${esc(text)}</strong><i></i></div></div>`;
}
const opts=(data,current)=>data.map(([k,str])=>`<option value="${k}" ${String(current)===String(k)?'selected':''}>${str}</option>`).join('');
const counts=(value)=>opts(Array.from({length:8},(_,j)=>[j+1,j===0?'不補電腦':'補到 '+(j+1)+' 艘船']),value);
const name=value=>`<label class="setting"><b>船長名稱</b><input type="text" id="captain" autocomplete="nickname" maxlength="12" placeholder="船長" value="${esc(value)}"></label>`;
const toggle=(id,on,title)=>`<div class="setting"><b>${title}</b><button class="toggle" aria-pressed="${on}" data-act="toggle" data-value="${id}"><i></i>${on?'開啟':'關閉'}</button></div>`;
export function settings(p,game){
  return modal('飛行設定','PREFERENCES',`
    ${!game?name(p.name)+`<label class="setting"><b>離線競速</b><select id="count">${counts(p.count)}</select></label>`:''}
    <label class="setting"><b>畫質</b><select id="quality">${opts([['auto','自動調整'],['high','高精細'],['low','節省效能']],p.quality)}</select></label>
    <label class="setting"><b>視角靈敏度</b><input type="range" id="sensitivity" value="${p.sensitivity}" min=".35" max="2.4" step=".05"></label>
    ${toggle('audio',p.audio,'音效')+toggle('music',p.music,'背景配樂')}
    <label class="setting"><b>總音量</b><input type="range" id="volume" value="${p.volume}" min="0" max="1" step=".02"></label>
    ${toggle('reduce',p.reduce,'減少閃光與晃動')}
    <div class="dialogActions"><button class="secondary screenSwitch" data-act="fullscreen">${ico('fullscreen')} 全螢幕</button><button class="primary" data-act="close">完成 ${ico('check')}</button></div>`);
}
export function configure(p){
  return modal('出發人員','CREW',`
    ${name(p.name)}
    <label class="setting"><b>電腦對手</b><select id="count" ${p.mode==='practice'?'disabled':''}>${counts(p.mode==='practice'?1:p.count)}</select></label>
    <p>${p.mode==='practice'?'地月試飛是單人任務。切換為快速競速或標準遠征，即可加入電腦對手。':'選擇整場參與的飛船總數，剩餘席位由電腦駕駛。'+(webEdition?'':'若要邀請其他玩家，請進入連線大廳。')}</p>
    <div class="dialogActions"><button class="secondary" data-act="lobby">${webEdition?'挑戰演習':'連線大廳'}</button><button class="primary" data-act="close">確定</button></div>`);
}
export function pause(online,sortie=false){
  return modal(online?'航程持續中':'航程已暫停','FLIGHT DECK',`
    <p>${sortie?'地月飛行持續中。完成登月並精煉水冰後，物資將帶回'+voyageLabel+'。':online?'連線對手與補給倒數仍在進行。飛行中可先開啟輔助再查看手冊。':'正在遊玩離線模式，關閉選單即可接續航程。'}</p>
    <div class="pauseList"><button data-act="close" class="primary">繼續飛行 ${ico('arrow')}</button>
    <button class="secondary" data-act="map">${ico('map')} 查看星圖</button>
    <button class="secondary" data-act="help">${ico('guide')} 飛行手冊</button>
    <button class="secondary" data-act="settings">${ico('settings')} 飛行設定</button>
    <button class="ghost" data-act="quit">${sortie?'返回'+voyageLabel:'離開本局'}</button></div>`);
}
export function confirmExit(online,sortie=false){
  if(sortie)return modal('中止地月飛行？','RETURN',`<p>未完成的任務不會獲得採冰獎勵。你會回到地球發射港，原有資源與領地均保留。</p>
    <div class="dialogActions"><button class="secondary" data-act="close">繼續飛行</button><button class="primary" data-act="home">中止並返回</button></div>`);
  return modal('離開本局？','RETURN',`<p>${online?'這個席位會交給電腦，其餘船長可繼續飛行。':'目前這一局的航程將結束。'}</p>
    <div class="dialogActions"><button class="secondary" data-act="close">取消</button><button class="primary" data-act="home">離開本局</button></div>`);
}
export function help(){
  const lines=[
    ['地面','拖曳環顧，用 WASD 或方向鍵移動。Shift 奔跑，Q 切換地面車，C 回正視角。靠近 07 發射台按 E 登船。A、B 站有備用電池，C 站有糧食。低地先淹水，逾時得重新整備。'],
    ['組裝','選好兩個模組，按 Enter 或點擊發射。第一次可用遠航型。地月試飛有自動輔助，無地面時限。要找新家園，請選快速競速或標準遠征。'],
    ['升空','A、D 左右修正，W、S 調整推力。灰雲內要保持在綠色區域。F 可隨時切換航行輔助。'],
    ['巡航','W、S 控制升降，A、D 左右橫移。雷達白點代表你，把白點移進圓環。橘環加速，藍環回電，綠環補油。Shift 加速會耗油生熱，按住空白鍵開盾防撞，但會減速耗電。'],
    ['臨時訊號','巡航途中可按 B 接受機會，或按 X 放棄。回收冰礦能換油，展開光帆能補電。有輻射警告時可用磁場、護盾或船殼承受。最後靠近已確認的移居地時，有機會選擇強風高地，省去部分下降時間。'],
    ['維修','R 用 8 電修補 28 船殼。遭寄生時按 I 用 6 電隔離。燃料或艙內維生時間歸零、船殼耗盡都可能需要從地球重來。快速模式會加快物資消耗，維生表顯示的是艙內時間。'],
    ['降落','W 向北，S 向南，A、D 向西、東。白點為飛船，移向金色十字。偏距小於 10 公尺，水平速度低於 5.2 m/s，下降速度不超過 4.6 m/s。離地 25 公尺時按住空白鍵減速，若偏移過遠會先懸停。'],
    ['補給','月球先精煉水冰，火星可維修，泰坦可補油。失聯船團可能藏有寄生群。翠海星可補充糧食和電力，分析兩次光譜就能確認移居目標。停靠站按 E 執行反白行動。'],
    ['黑洞','外環航程固定。裂隙有 37% 機會縮短路線，失敗會繞遠。探測器能提供有誤差的線索。最後著陸要另留 12 油與 8 電，先穩定落地的船長獲勝。'],
    ['其他','M 開啟星圖，V 切換巡航視角，H 隱藏或顯示儀表，Esc 開啟選單。觸控螢幕以左搖桿移動，右按鈕操作。連線時選單和星圖不會暫停比賽。']
  ];
  return modal('飛行手冊','OPERATIONS',`<div class="manual">${lines.map(([a,b],i)=>`<div><h3>${num(i+1)}　${a}</h3><p>${b}</p></div>`).join('')}</div>`,'big');
}
export function credits(){
  return modal('製作與資料來源','CREDITS',`
    <p>《最後航窗》是一款原創科幻競速遊戲，發射場以德州博卡奇卡為靈感。2086 年的災難、飛船、超光速航法、裂隙與候選星均為虛構。</p>
    <div class="manual">
    <div><h3>地球與月面</h3><p>NASA Earth Observatory · Blue Marble / Black Marble。NASA GSFC · LRO / SVS 月球與銀河。雲層由 Solar System Scope 提供，依 CC BY 4.0 進行合成與光照調整。</p></div>
    <div><h3>地表與深空</h3><p>USGS 3DEP、Texas Geographic Information Office、USDA-FSA NAIP。太陽系天體來自 NASA / VTAD、JPL-Caltech 與 GSFC。近地設施、低空地貌和月球基地為遊戲化重建。</p></div>
    <div><h3>材質與工具</h3><p>Poly Haven 地面材質、Three.js、ws、Barlow Condensed、Noto Sans TC。音樂與音效以即時合成製作。資料來源機構並未為本作背書。</p></div>
    </div><div class="dialogActions"><a class="secondary inline" target="_blank" rel="noopener" href="play/credits.html">完整出處與授權 ${ico('link')}</a><button class="primary" data-act="close">返回</button></div>`,'big');
}
export function lobby(p,code=''){
  if(webEdition){
    const cards=['mercy','raid','pact','whale','ambush','watch','convoy','finish','ice','brood'].map(key=>{
      const m=exercises[key];
      return `<a href="voyage/?training=${key}"><b>${m.title}　↗</b><span>${m.sub}</span></a>`;
    });
    return modal('挑戰演習','SIMULATOR　/　10',`<p>隨選一場，對手由電腦操控。演習結束後不影響個人遠征。</p>
      <div class="practiceMenu">${cards.join('')}</div>
      <div class="dialogActions"><a class="secondary inline" href="guide.html">圖解玩法</a><a class="primary inline" href="guide.html#multiplayer">多人連線說明 ↗</a></div>`,'big');
  }
  if(location.protocol==='file:')return modal('連線大廳','LOCAL NETWORK',`
    <p>請用房主提供的網址開啟遊戲，再輸入五碼房號。若要在這台電腦開房，執行遊戲資料夾內的「啟動連線.command」，讓其他玩家在同一網路開啟顯示的區網網址。</p>
    <div class="dialogActions"><button class="secondary" data-act="close">返回</button><a class="primary inline" href="http://127.0.0.1:4178/">進入本機伺服器 ${ico('arrow')}</a></div>`);
  return modal('連線大廳','MULTIPLAYER　/　01–08',`
    ${name(p.name)}
    <div class="joinRow"><input id="roomCode" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="五碼房間代碼" placeholder="五碼房號" maxlength="5" value="${esc(code)}">
      <button class="primary" data-act="join">加入房間 ${ico('arrow')}</button></div>
    <div class="divide">或</div>
    <label class="setting"><b>新房間航程</b><select id="roomMode">${opts([['sprint','快速競速 · 約 8 分鐘'],['expedition','標準遠征 · 約 30 分鐘']],p.mode)}</select></label>
    <label class="setting"><b>空位補齊</b><select id="roomCount">${counts(p.count)}</select></label>
    <div class="dialogActions"><button class="secondary fullWidth" data-act="create">${ico('group')} 建立房間</button></div>
    <p class="networkHelp">同一台伺服器最多 8 位船長同房。跨裝置請使用房主的區網網址。每台裝置可開獨立分頁加入。</p><p class="red" id="netError"></p>`);
}
export function room(r,loaded){
  const me=r.players[r.me],owner=r.me===r.host;
  const numBots=Math.max(0,r.count-r.players.length),prepared=r.players.every(q=>q.ready&&q.online);
  const here=location.hostname==='localhost'||location.hostname==='127.0.0.1';
  const seats=Array.from({length:8},(_,i)=>{
    const q=r.players[i];
    return `<div class="seat" style="--color:${COLOURS[i]}"><i class="code">${num(i+1)}</i>${q?`<span><b>${esc(q.name)} ${i===r.me?'· 你':''}</b><small>${i===r.host?'房主':'玩家'}</small></span><em class="${q.ready?'green':''}">${q.online?q.ready?'就緒':'準備中':'暫離'}</em>`:
      i<r.count?'<span>電腦補位</span>':'<span>空位</span>'}</div>`;
  });
  return modal('準備室','ROOM　/　'+r.code,`
    <div class="roomTitle"><strong class="code">${r.code}</strong><button class="ghost" data-act="invite">${ico('link')} ${here?'複製房號':'複製邀請網址'}</button></div>
    <div class="roomSub">${r.players.length} 位玩家　·　${numBots} 位電腦　·　${MODES[r.mode].time}</div>
    <div class="seats">${seats.join('')}</div>
    ${owner?`<div class="configRow"><select aria-label="航程" id="roundMode">${opts([['sprint','快速競速'],['expedition','標準遠征']],r.mode)}</select><select aria-label="電腦補位" id="roundCount">${counts(r.count)}</select></div>`:`<p>${MODES[r.mode].name}　·　待所有人準備後由房主發射</p>`}
    <p>${here?'此網址僅供本機測試。其他裝置需從房主開放的區網網址連線。':'分享房間代碼和這個網址，讓同網路的朋友加入。'}</p>
    <div class="dialogActions"><button class="ghost" data-act="leave">離開</button>
      <button data-act="ready" class="${me.ready?'secondary':'primary'}" ${loaded?'':'disabled'}>${!loaded?'載入場景中…':me.ready?'取消準備':'準備就緒'}</button>
      ${owner?`<button data-act="begin" class="primary" ${prepared?'':'disabled'}>開始競速 ${ico('arrow')}</button>`:''}</div>
    <p class="red" id="netError"></p>`,'roomPanel',false);
}

export function report(g,id){
  const q=g.map[id],log=g.final[id],win=g.winners.includes(id),practice=g.mode==='practice';
  const locked=log.scans===2?'已確認目標':log.scans===1?'排除一顆候選星':'未分析候選星';
  const route=log.routeMode==='rift'?(log.shift<0?'近出口　−':'遠出口　+')+fmtTime(Math.abs(log.shift)*g.factor)
    :log.routeMode==='orbit'?'外環繞飛':'未通過黑洞';
  const tabs=g.map.length>1?`<nav class="reportTabs" aria-label="切換船長">${g.map.map(s=>`<button data-act="report" data-value="${s.id}" aria-pressed="${s.id===id}" style="--color:${COLOURS[s.id]}">${num(s.id+1)} · ${esc(s.name)}</button>`).join('')}</nav>`:'';
  const mods=log.completed.length?log.parts.map(k=>MODULES[k].name).join('、'):'尚未點火';
  const history=log.history.length?log.history.map(([time,reason])=>`<li><time>${fmtTime(time)}</time><span>${esc(reason)}</span></li>`).join(''):'<li>尚無航程紀錄</li>';
  return modal('航程紀錄','FLIGHT LOG　/　'+num(id+1),`
    ${tabs}
    <div class="logMain">
      <div><strong style="color:${COLOURS[id]}">${esc(q.name)}</strong>
        <small>${win?(practice?g.sortie?'登月完成':'試飛完成':'率先著陸'):describe(q)}　·　第 ${q.attempt} 次出發</small></div>
      <div class="logParts">${mods}</div>
      ${!practice?`<div class="logParts">${locked}　·　${route}${log.highland?'　·　高地進場':''}</div>`:''}
      <div class="logNumbers">本次穿環 ${log.passed} / ${log.passed+log.missed}　·　受損 ${log.collisions} 次　·　救援 ${log.rescued} 次</div>
    </div>
    <ol class="logList">${history}</ol>
    <div class="dialogActions"><button data-act="close" class="primary">回到成績單</button></div>`,'logPanel');
}

