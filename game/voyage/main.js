import {webEdition,browserChannel,voyageLabel} from '../edition.js';
import {newest,record,GLOBAL_PAGE,PERSONAL_PAGE,readPage,receivePage} from './archive.js';
import {ledgerClick,showShared} from './reckoning.js';
import {escortName,seats} from './auxiliary.js';
import {saveCredential,loadCredential} from './credentials.js';
import {plotClick} from './whisper.js';
import {arrivalDeck,memorialMetrics} from './arrival.js';
import {exerciseId,exercises} from './exercises.js';
import {menu,briefing} from './lessons.js';
import {afterAction,linked,lastReport} from './replay.js';
import {battlefield,battleTitle} from './battle.js';
import {Cabin} from './sound.js';
import {mergeWorld} from './updates.js';
import {keys} from './passage.js';
import {bridge,deck} from './transit.js';
import {SectorSky,pathPoints} from './sky.js';
import {site,code,loc,landId,jumpTarget,drive,resetTime,transferPlan,systemName,DAY,GOAL,MAX_CARGO,countdown,namePair} from './shared.js';
import {rig,rigs,supplyPlan,extraction} from './ships.js';
import {atlas,awayCard,voyagePlan} from './navigation.js';
import {watchClick} from './harbour.js';
import {boxClick} from './recorder.js';
import {biography,stakes,radioPanel} from './people.js';
import {esc} from '../ui/icons.js';
import {metrics,sectorMap,inspect,orders,archiveFrame,archiveRows,headlines,noteworthy,manual,button} from './views.js';

const el=id=>document.getElementById(id);
const badgeKey='last-window.captain.v1';
const localRead=k=>{try{return localStorage.getItem(k)}catch{return null}};
const localWrite=(k,v)=>{try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k);return true}catch{return false}};
const cache={};
function put(id,body){
  if(body===cache[id]&&el(id)?.hasChildNodes())return;
  const node=el(id);if(!node)return;
  const scroll=node.scrollTop,round=id==='panel'&&node.querySelector('.roundScroll')?.scrollTop;
  cache[id]=body;node.innerHTML=body;node.scrollTop=scroll;
  if(round&&node.querySelector('.roundScroll'))node.querySelector('.roundScroll').scrollTop=round;
}
const ref=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),n=>n.toString(36).padStart(6,'0')).join('');
class World{
  constructor(){
    this.bySeq=new Map();this.book=new Map();this.away=null;this.moreJournal=false;this.events=[];this.lastRead=0;this.tab='map';this.filter='all';this.board='lands';
    this.query='';this.point='home';this.sector=0;this.offset=0;this.lastFrame=0;this.entered=false;
    this.busy=false;this.auth=false;this.orders={};this.retries=0;this.stack=[];this.paging=0;this.past=null;this.chunk=0;
    this.cabin=new Cabin();
    this.training=exerciseId(new URL(location.href).searchParams.get('training'));
    this.badge=this.training||webEdition?null:localRead(badgeKey);
    if(this.training){
      document.title=exercises[this.training].title+' · 貓哥星滅演習';
      el('start').querySelector('h1').textContent='單人演習';
      el('start').querySelector('.intro').textContent=exercises[this.training].goal;
      el('study').textContent='退出演習';el('study').href='voyage/';
      document.body.classList.add('training');
    }
    el('register').onsubmit=e=>{e.preventDefault();this.confirmName()};
    document.addEventListener('click',e=>{
      const b=e.target.closest('button[data-k]');if(!b||b.disabled)return;
      this.click(b.dataset.k,b.dataset.v);
    });
    document.addEventListener('input',e=>{
      if(e.target.id==='search'){this.query=e.target.value;this.chunk=0;put('items',archiveRows(this));el('items').scrollTop=0}
    });
    document.addEventListener('change',e=>{
      if(e.target.id==='credentialFile')loadCredential(this,e.target);
    });
    document.addEventListener('visibilitychange',()=>{
      if(this.auth)this.send({type:'visible',value:!document.hidden});
      if(!document.hidden){
        if(this.auth)this.send({type:'sync'});
        this.render();
      }
    });
    addEventListener('keydown',e=>{
      if(el('dialog').open||e.target.matches('input,textarea,select'))return;
      if(this.flying&&this.tab==='map'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat){
        const i=keys.indexOf(e.key.toLowerCase());
        if(i!==-1){e.preventDefault();this.click('lane',i);return}
      }
      if(e.key==='Escape'&&this.entered)this.switchTab('map');
      if(e.key==='?'||e.code==='F1'){e.preventDefault();this.click('manual')}
    });
    addEventListener('resize',()=>this.render());
    addEventListener('online',()=>{if(!this.ws||this.ws.readyState>1)this.connect()});
    addEventListener('pageshow',e=>{if(e.persisted&&this.ws?.readyState>1)this.connect()});
    this.clock=setInterval(()=>this.tick(),250);
    try{
      this.sky=new SectorSky(this);
      this.sky.init().catch(()=>this.skyError());
    }catch{this.skyError()}
    this.connect();
  }
  get stacked(){return innerWidth<=800||innerHeight<=540}
  get me(){return this.state?.me}
  get landing(){return !!(this.world?.meta.winner&&!this.mapOverride)}
  get fighting(){return !!(this.me?.raid&&this.state.raid?.me&&!this.mapOverride&&!this.world?.meta.winner)}
  get flying(){return !!this.me?.job?.route&&!this.mapOverride&&!this.world?.meta?.winner}
  now(){return this.world?.meta.finish||Date.now()+this.offset}
  skyError(){
    document.body.classList.add('flat');
    this.toast('此裝置無法載入 3D 天體，切換至簡易星圖。');
  }
  send(packet){
    if(this.ws?.readyState!==1)return false;
    this.ws.send(JSON.stringify(packet));return true;
  }
  command(cmd,extras={}){
    if(!this.auth||!this.send({type:'act',cmd,ref:ref(),...extras}))this.toast('正在重連，尚未送出指令。',true);
  }
  toast(text,warning=false){
    const t=document.createElement('div');t.textContent=text;t.className=warning?'alert':'';
    const box=el('toast');if(box.lastElementChild?.textContent===text)return;box.append(t);
    while(box.childElementCount>2)box.firstChild.remove();
    setTimeout(()=>t.remove(),warning?5300:3200);
  }
  modal(title,body){
    const d=el('dialog');
    d.classList.remove('wide');d.innerHTML=`<div class="titleline"><h2>${title}</h2>${button('close','','×','icon')}</div>${body}`;
    if(!d.open)d.showModal();
    d.scrollTop=0;if(this.me)this.clocks();
  }
  confirmName(){
    const pair=namePair(el('name').value);
    if(!pair){el('entryNote').textContent='名稱請用 1 到 12 個中英文字或數字，可含空格、短橫線和底線。';return}
    this.enrolling=pair.name;
    if(webEdition){
      this.modal('建立個人遠征',`<p>你的船長名稱是「<strong class="gold">${esc(pair.name)}</strong>」。出發後就不能改名。</p>
        <p>這是單人世界，進度只保存在這台裝置的瀏覽器。清除網站資料或關閉無痕視窗會失去進度。多人主機另外建檔。</p>
        <div class="stack">${button('enroll','','確認並出發','main')}${button('close','','返回修改','secondary')}</div>`);return;
    }
    this.modal('確定船長名稱',`<p>將以「<strong class="gold">${esc(pair.name)}</strong>」加入這個世界。名稱會出現在所有人的星圖、廣播和排行榜上，登記後無法修改。</p>
      <p>船長憑證會儲存在此瀏覽器。進入後可點選右上角名稱備份。</p><div class="stack">${button('enroll','','永久登記並出發','main')}${button('close','','返回修改','secondary')}</div>`);
  }
  connect(){
    clearTimeout(this.wait);
    if(!/^https?:$/.test(location.protocol)){
      el('network').textContent='離線開啟';
      el('entryNote').innerHTML='常駐世界需要伺服器。請在遊戲資料夾執行「開始遊戲.command」或「Start-Local.cmd」。<a class="main" href="http://127.0.0.1:4178/voyage/">進入本機宇宙　→</a>';
      return;
    }
    const ws=this.ws=webEdition?browserChannel({training:this.training}):new WebSocket((location.protocol==='https:'?'wss':'ws')+'://'+location.host+(this.training?'/training/'+this.training:'/universe'));
    ws.onopen=()=>{
      if(ws!==this.ws)return;
      this.retries=0;this.busy=false;this.auth=false;
      el('network').classList.add('ok');
      this.send({type:'updates'});
      if(this.memorial)return;
      if(this.training){el('entryNote').textContent='準備演習中…';return}
      if(webEdition&&ws.saved)this.badge='single';
      if(this.badge){
        el('entryNote').textContent='正在接回原船…';
        this.send({type:'resume',badge:this.badge,visible:!document.hidden});
      }else {el('entryNote').textContent='';el('entry').hidden=false}
    };
    ws.onmessage=e=>{
      if(this.ws!==ws)return;
      const msg=JSON.parse(e.data);
      this.message(msg);
    };
    ws.onerror=e=>{
      if(!webEdition||this.ws!==ws)return;
      el('network').textContent='個人存檔未開啟';
      el('entryNote').textContent=e.message;
      el('entry').hidden=false;
      el('register').hidden=true;
      if(this.entered)this.toast(e.message,true);
    };
    ws.onsaveerror=()=>{
      el('network').textContent='存檔失敗';
      this.saveFailed=true;
      this.toast('存檔寫入失敗，請檢查可用空間。未存的進度在離開後會消失。',true);
    };
    ws.onclose=()=>{
      if(ws!==this.ws)return;
      this.auth=false;this.busy=false;
      el('network').classList.remove('ok');el('network').textContent='重新連線中';
      el('entryNote').textContent='世界連線中斷，正在嘗試重新接入原存檔。';
      if(!this.entered)el('entry').hidden=true;
      if(this.training){this.wait=setTimeout(()=>location.reload(),2400);return}
      this.wait=setTimeout(()=>this.connect(),Math.min(6200,900*++this.retries));
    };
  }
  message(m){
    if(m.type==='update')m=mergeWorld(this.world,m);
    if(m.now)this.offset=m.now-Date.now();
    switch(m.type){
      case 'world':{
        if(this.memorial&&(!m.meta.winner||m.meta.epoch!==this.world.meta.epoch)){location.reload();return}
        const crowned=this.entered&&m.meta.winner&&!this.world?.meta.winner;
        this.world=m;
        if(crowned){
          el('dialog').close();this.mapOverride=false;this.switchTab('map');el('panel').scrollTop=0;
          if(this.stacked)scrollTo(0,0);
        }
        const crew=m.players.length,active=m.players.filter(q=>q.online).length;
        el('network').textContent=this.training?'電腦 '+(active-1)+' 艘':webEdition?(this.saveFailed?'存檔失敗':'單人世界'):active+' 人在線';
        put('summary',`<div><b>${crew}</b><small>登記船長</small></div><div><b>${code(m.meta.frontier)}</b><small>開拓前線</small></div>
          <div><b>${Math.floor(((m.meta.finish||m.now)-m.meta.epoch)/m.meta.period)+1}</b><small>${m.meta.period===DAY?'遠征天數':'測試天數'}</small></div>`);
        if(m.meta.winner&&!this.entered){
          const champion=m.players.find(p=>p.id===m.meta.winner);
          el('start').querySelector('h1').textContent='遠征落幕';
          el('start').querySelector('.intro').textContent=(champion?.name||'開拓者')+' 率先著陸雲岬。人類終於有了新家。';
          if(!this.badge)el('entryNote').textContent='可自由觀禮，或用船長憑證登入查看個人紀錄。';
          el('memorial').hidden=false;
          el('register').hidden=true;
          el('entry').hidden=false;
        }
        this.render();return;
      }
      case 'feed':{
        if(!m.live&&!m.historical)this.bySeq.clear();
        const unseen=m.events.filter(e=>!this.bySeq.has(e.seq));
        this.events=newest(this.bySeq,unseen,GLOBAL_PAGE);
        if(this.me&&unseen.length){
          newest(this.book,unseen.filter(e=>linked(e,this.me.id)),PERSONAL_PAGE);
          if(this.book.size===PERSONAL_PAGE)this.moreJournal=true;
        }
        if(m.live&&unseen.length&&this.entered){
          if(this.tab!=='events')el('unread').hidden=false;
          const urgent=unseen.find(e=>e.target===this.me.id||['win','duel','kill','boss','pulse','first'].includes(e.kind)&&e.actor!==this.me.id);
          if(urgent&&urgent.actor!==this.me.id)this.toast(urgent.text,urgent.target===this.me.id&&['attack','kill','betray','bounty','loss'].includes(urgent.kind));
        }
        this.render();return;
      }
      case 'page':receivePage(this,m);return;
      case 'shared':showShared(this,m);return;
      case 'journal':{
        newest(this.book,m.events,PERSONAL_PAGE);
        this.moreJournal=m.events.length===60;this.render();return;
      }
      case 'identity':{
        this.book.clear();newest(this.book,m.recent,PERSONAL_PAGE);
        this.moreJournal=m.recent.length===60;
        this.away=m.away;this.auth=true;this.busy=false;
        if(webEdition&&!this.training)this.badge='single';
        else if(m.badge){
          this.badge=m.badge;
          if(!localWrite(badgeKey,m.badge))this.toast('無法自動儲存，請點選船長名稱備份憑證。',true);
        }else if(this.restoring){
          this.badge=this.restoring;localWrite(badgeKey,this.restoring);this.restoring='';
        }
        el('entryNote').textContent='';return;
      }
      case 'state':{
        const before=this.me;
        if(this.world?.box?.carrier===m.me.id&&m.guardOffers.some(r=>!this.state?.guardOffers.some(x=>x.until===r.until&&x.id===r.id)))this.toast('有船長提出護航，請在黑盒任務查看。');
        const incoming=m.invitations.find(d=>!d.sent&&d.phase==='invite'&&!(this.state?.invitations||[]).some(t=>t.until===d.until&&t.other===d.other));
        const offers=m.watch.filter(t=>t.pilot===m.me.id&&!t.signed);
        if(offers.some(t=>!this.state?.watch.some(w=>w.id===t.id)))this.toast('收到守港邀請，請到「星港 → 守港委託」查看。');
        el('letters').hidden=!offers.length;
        const apologies=m.relationships.filter(r=>r.other===m.me.id&&r.compensation);
        el('appeals').hidden=!apologies.length;
        if(apologies.some(row=>!this.state?.relationships.some(r=>r.actor===row.actor&&r.compensation===row.compensation&&r.revision===row.revision)))
          this.toast('有船長付了賠償。可到「船長進度 → 求和中」回應。');
        const ps=m.raid?.me?.plots||[],old=this.state?.raid?.me?.plots||[];
        if(ps.some(r=>r.to===m.me.id&&r.status==='pending'&&!old.some(o=>o.from===r.from)))this.toast('收到決鬥密訊，請在決鬥指令上方查看。');
        const contract=ps.find(r=>r.status==='signed');
        if(contract&&!old.some(r=>r.status==='signed')){
          if(!m.raid.me.order){this.orders.target=contract.target;this.orders.move='shot'}
          this.toast('密約成立，請確認目標並另外下令。');
        }
        this.cabin.observe(this.state,m);
        this.state=m;
        if(m.me.raid&&!before?.raid)this.mapOverride=false;
        if(before&&m.me.job?.route&&m.me.job.start!==before?.job?.start){
          this.mapOverride=false;this.point=m.me.site;this.sector=m.me.sector;this.switchTab('map');
          el('panel').scrollTop=0;
          if(innerWidth<=800)el('maphead').scrollIntoView();
        }
        if(!this.entered){
          this.openHud(this.training?'演習選單 ▾':m.me.name+' ▾');
        }
        if(!before||m.me.sector!==before.sector||m.me.site!==before.site||m.me.raid!==before.raid||m.me.rebuild!==before.rebuild||!!m.me.paired!==!!before.paired){
          this.sector=m.me.sector;this.point=m.me.site;this.focus=null;
          if(!before){
            const url=new URL(location.href),s=Number(url.searchParams.get('sector')??-1);
            if(Number.isInteger(s)&&s>=0&&s<=m.meta.frontier&&!m.me.rebuild&&!m.me.raid&&!m.me.paired){
              this.sector=s;if(s!==m.me.sector)this.point='home';
              url.searchParams.delete('sector');history.replaceState(null,'',url.href);
            }
          }
          this.switchTab(m.me.rebuild&&!this.world?.meta.winner?'lands':'map');
          el('panel').scrollTop=0;
        }
        if(incoming&&!m.me.paired){
          const q=this.world?.players.find(t=>t.id===incoming.other);
          this.toast((q?.name||'附近船長')+' 邀你共同打撈，請查閱近距雷達。');
          this.locate(m.me.sector,m.me.site);
        }
        if(m.me.paired&&!before?.paired||incoming||m.me.rebuild&&!before?.rebuild){
          el('dialog').close();
          if(innerWidth<=800&&!m.me.rebuild)el('panel').scrollIntoView({block:'start'});
        }
        const a=m.raid;
        const key=a?.me?[a.stage,a.round,a.until].join('/'):'';
        if(this.orderKey!==key){
          if(this.plotTurn&&this.plotTurn===this.orderKey){el('dialog').close();this.plotTurn=null}
          this.orderKey=key;
          const next=a?.members.find(q=>q.id!==m.me.id&&q.live);
          this.orders={role:a?.members.find(q=>q.id===m.me.id)?.blocked==='link'?'fire':'link',bid:'share',move:'shot',target:next?.id,...a?.me?.order};
          if(a?.me){el('panel').scrollTop=0;el('panel').querySelector('.roundScroll')?.scrollTo(0,0);if(this.stacked)el('orders').scrollIntoView({block:'start'})}
        }
        this.render();return;
      }
      case 'error':{
        this.busy=false;
        if(m.request==='resume'||m.request==='enroll'){
          if(!this.entered){
            this.restoring='';el('entry').hidden=false;el('entryNote').textContent=m.text;
          }else if(m.request==='resume')this.modal('無法接回原船',`<p>${esc(m.text)}</p>${button('logout','','回到登入頁') }`);
        }
        this.toast(m.text,true);return;
      }
      case 'ok':this.toast(m.text);return;
    }
  }

  openHud(label){
    this.entered=true;el('entry').hidden=true;el('start').hidden=true;el('hud').hidden=false;
    el('nav').hidden=false;el('pilot').hidden=false;el('pilot').textContent=label;
    document.body.classList.add('active');el('chart').prepend(el('sky'));
  }
  render(){
    if(!this.entered||!this.world||!this.me)return;
    const m=el('chart'),p=this.me;
    const combatant=p.raid&&this.state.raid?.members.find(m=>m.id===p.id);
    put('stores',this.memorial?memorialMetrics(this):metrics(combatant?{...p,hp:combatant.hp}:p));
    const {lanes,markers,title}=sectorMap(this,m.clientWidth,m.clientHeight);
    const flight=this.flying,battle=this.fighting,land=this.landing;
    m.classList.toggle('inTransit',flight||battle||land);
    el('deck').hidden=!flight&&!battle&&!land;
    if(land)put('deck',arrivalDeck(this));
    if(flight)put('deck',deck(this));
    if(battle)put('deck',battlefield(this,m.clientWidth));
    put('maphead',land?`<span class="eyebrow">雲岬　/　著陸完成</span>${button('showMap','','返回星圖','align')}`:
      this.world.meta.winner?title+button('bridge','','結局','secondary'):battle?battleTitle(this):p.raid&&!this.world.meta.winner?
      `<span class="eyebrow">首領事件中</span>${button('bridge','','返回戰場','align')}`:flight?`<span class="eyebrow">${code(p.sector)}　→　${code(p.job.sector)}</span>${button('showMap','','星圖','align')}`:
      p.job?.route&&!this.world.meta.winner?`<span class="eyebrow">航行中</span>${button('bridge','','返回航道','align')}`:title);
    put('lanes',lanes);put('markers',markers);
    const back=`<div class="mobileMap">${button('returnMap','','↑ 回到星圖','secondary')}
      <span>${code(p.sector)}　船殼 ${p.hp}%　電力 ${p.power}</span></div>`;
    put('orders',orders(this));put('panel',(this.memorial?'':back)+briefing(this)+(flight?bridge(this):(this.away&&!p.rebuild&&!p.paired&&!p.raid&&!p.job&&p.site===this.point&&p.sector===this.sector?awayCard(this):'')+inspect(this)));
    put('news',headlines(this));
    if(this.tab!=='map'){
      if(!el('items'))put('archive',archiveFrame(this));
      put('items',archiveRows(this));
    }
    this.clocks();
  }
  clocks(){
    const now=this.world?.meta.finish||this.now();
    for(const time of document.querySelectorAll('[data-end]')){
      const next=countdown(+time.dataset.end-now);
      if(next!==time.textContent)time.textContent=next;
    }
    const p=this.me,j=p.job;
    el('craft').hidden=true;
    if(j&&!this.world.meta.winner){
      const q=Math.max(0,Math.min(1,(now-j.start)/(j.end-j.start)));
      el('travelBar')?.style.setProperty('--p',(100*q)+'%');
      if(j.type==='go'&&p.sector===this.sector){
        const points=pathPoints(this.sector),a=points[p.site],b=points[j.dest],craft=el('craft');
        craft.hidden=false;craft.style.top=100*(a.y+(b.y-a.y)*q)+'%';craft.style.left=100*(a.x+(b.x-a.x)*q)+'%';
        craft.style.transform='translate(-50%,-50%) rotate('+(Math.atan2((b.y-a.y)*el('chart').clientHeight,(b.x-a.x)*el('chart').clientWidth)+Math.PI*.5)+'rad)';
      }
    }
  }
  tick(){
    if(!this.entered||document.hidden)return;
    this.cabin.tick(this.me,!this.auth||!!this.world.meta.winner);
    const sec=Math.floor(this.now()/1000);
    if(sec!==this.lastFrame){this.lastFrame=sec;this.render()}
    else this.clocks();
  }
  switchTab(tab,keep=false){
    this.tab=tab;this.paging++;this.past=null;this.pending=null;this.stack=[];this.chunk=0;
    if(!keep){this.query='';this.filter='all'}
    if(tab==='events')el('unread').hidden=true;
    for(const b of el('nav').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.v===tab);
    el('archive').hidden=tab==='map';
    for(const id of ['maphead','chart','orders'])el(id).inert=tab!=='map';
    el('archive').replaceChildren();
    if(tab!=='map'){
      put('archive',archiveFrame(this));
      if(this.stacked&&scrollY>el('stores').offsetTop)scrollTo(0,0);
    }
    this.render();
  }
  locate(s,id,focus=null){
    if(!site(s,id)||s<0||s>this.world.meta.frontier)return;
    if(this.flying||this.fighting||this.landing)this.mapOverride=true;
    this.sector=s;this.point=id;this.focus=focus;this.switchTab('map');
    el('panel').scrollTop=0;
    if(this.stacked&&scrollY>el('chart').offsetHeight)el('maphead').scrollIntoView();
  }
  click(k,v){
    const p=this.me,dialog=el('dialog');
    if(k==='memorial'&&!this.entered&&!this.auth&&!this.busy&&this.world?.meta.winner){
      // This camera anchor exists in the visitor's browser only. Never
      // register a placeholder captain, issue a badge or start a play clock.
      this.memorial=true;this.sector=GOAL;this.point='garden';
      this.state={me:{id:0,sector:GOAL,site:'garden'},relationships:[],watch:[],posts:[],wrecks:[]};
      this.openHud('結束觀禮');el('stores').classList.add('memorial');
      this.switchTab('map');scrollTo(0,0);return;
    }
    if(k==='replayLanding'){
      this.mapOverride=false;
      if(this.sky?.arrival)this.sky.arrival.start=this.sky.v.time;
      this.switchTab('map');scrollTo(0,0);return;
    }
    if(this.memorial&&k==='identity'){location.reload();return}
    if(k==='sound'){this.cabin.toggle();return}
    this.cabin.play('tap');
    if(k==='returnMap'){if(p.raid||p.job?.route)this.mapOverride=false;this.switchTab('map');scrollTo(0,0);return}
    if(k==='close'){dialog.close();return}
    if(k==='lessons'||this.training&&k==='identity'){this.modal('單人演習',menu(this));dialog.classList.add('wide');return}
    if(k==='manual'){this.modal('遠征手冊',manual);return}
    if(webEdition&&k==='identity'&&p){
      this.modal('個人遠征',`<p>船長　<strong class="gold">${esc(p.name)}</strong></p>
        <p>領地、船貨和航程保存在這個瀏覽器。回到本頁可以繼續航行。清除網站資料或結束無痕瀏覽，會一併刪除進度。</p>
        <p>想體驗護航、密約或背叛，可以挑一場演習。與其他玩家共用宇宙需要多人主機，存檔分開。</p>
        <div class="stack">${button('lessons','','挑戰演習','mild')}<a href="guide.html#multiplayer" class="secondary">多人連線說明 ↗</a>${button('close','','返回遠征','main')}</div>`);return;
    }
    if(webEdition&&['restore','resume','forget','logout','backup','downloadKey'].includes(k))return;
    if(k==='identity'&&p){
      this.modal('船長身分',`<p>永久名稱　<strong class="gold">${esc(p.name)}</strong>　#${p.id}</p>
        <p>憑證只用於返回同一個世界。請私下備份，拿到憑證的人可以控制你的船。清除瀏覽器資料或換裝置需要這組憑證。</p>
        <div class="stack">${button('downloadKey','','下載私人憑證檔案','mild')}<div id="backup">${button('backup','','顯示我的憑證')}</div></div>
        <p id="savedKey" class="gold" aria-live="polite">檔案未加密，請勿分享或上傳。</p>
        <p>若從這台裝置登出，船長、領地與資源仍會保留。請先備份。</p>
        <div class="stack">${button('forget','','登出此裝置','ghost')}${button('close','','返回遠征','main')}</div>`);return;
    }
    if(k==='downloadKey'){
      saveCredential(this);return;
    }
    if(k==='backup'){
      el('backup').innerHTML='<input type="text" readonly aria-label="船長憑證" id="copyKey">';
      el('copyKey').value=this.badge;el('copyKey').select();return;
    }
    if(k==='forget'){
      this.modal('確認已備份',`<p>清除本機憑證後，必須用備份才能接回原船。船長名稱不能重複登記。</p><div class="stack">${button('logout','','已備份，確認登出','hostile')}${button('close','','取消')}</div>`);return;
    }
    if(k==='logout'){localWrite(badgeKey,'');location.reload();return}
    if(k==='restore'){
      this.modal('接回原船',`<p>確認這是你信任的主機，再選擇私人憑證檔案，或貼上同一世界的憑證。</p>
        <input type="file" id="credentialFile" aria-label="私人憑證檔案" accept=".json,application/json">
        <p id="fileInfo" class="gold" aria-live="polite"></p>
        <input id="original" type="password" aria-label="船長憑證" autocomplete="off" placeholder="船長憑證"><div class="stack">${button('resume','','接回原船','main')}</div>`);return;
    }
    if(k==='resume'||k==='enroll'){
      if(this.busy)return;
      let msg={type:'enroll',name:this.enrolling,permanent:true};
      if(k==='resume'){this.restoring=el('original').value.trim();msg={type:'resume',badge:this.restoring}}
      this.busy=this.send({...msg,visible:!document.hidden});dialog.close();
      if(!this.busy)this.toast('等待伺服器連線。',true);
      return;
    }
    if(!p)return;
    if(k==='lane'&&p.job?.route){
      if(+v!==p.job.route.heading)this.command('steer',{lane:+v,gate:p.job.route.gate,start:p.job.start});return;
    }
    if(k==='showMap'||k==='bridge'){this.mapOverride=k==='showMap';this.render();return}
    if(k==='refit'){
      this.modal('船塢改裝',`<div class="brief"><b class="mint">${rig(p).label}</b><span>倉庫 ${p.bank}</span></div>
       <p>每艘船只有一個改裝位。換裝會拆除原設備，損毀時也會失去改裝。設備費用不退還。</p>
       ${Object.entries(rigs).filter(([id])=>id!==(p.rig||'standard')).map(([id,r])=>`<div class="hangarRow"><div><b>${r.label}</b><p>${r.note}</p></div>${button('fitPrice',id,r.cost?'−'+r.cost+' 物資':'卸除','secondary',p.bank<r.cost)}</div>`).join('')}`);return;
    }
    if(k==='fitPrice'&&Object.hasOwn(rigs,v)){
      const r=rigs[v];
      this.purchase={source:landId(p.sector,p.site),fee:r.cost,previous:p.rig||'standard'};
      this.modal('裝設'+r.label,`<p>${r.note}</p><p>拆除${rig(p).label}，支付 ${r.cost} 物資。改裝後倉庫剩下 ${p.bank-r.cost}。</p>
        <div class="stack">${button('fitRig',v,'確認改裝','main')}${button('refit','','返回船塢')}</div>`);return;
    }
    if(k==='fitRig'){dialog.close();this.command('refit',{rig:v,expected:this.purchase});return}
    if(k==='fullPrice'){
      const plan=supplyPlan(p,site(p.sector,p.site));
      const source=landId(p.sector,p.site);
      if(!plan.fee)return;
      this.purchase={source,fee:plan.fee,previous:this.world.estates.find(n=>n.key===source)?.owner};
      this.modal('星港全補給',`<p>同時補滿燃料、糧食、船殼與電力。船貨入庫 ${p.cargo}，整備費 ${plan.fee}，結餘 ${p.bank+p.cargo-plan.fee} 物資。</p>
        <p>使用其他領主的港口時，四分之一的整備費歸領主，捨去小數。</p>
        <div class="stack">${button('buyAll','','確認補給','main')}${button('close','','取消')}</div>`);return;
    }
    if(k==='buyAll'){dialog.close();this.command('restock',{expected:this.purchase});return}
    if(k==='readAway'){this.away=null;this.render();return}
    if(k==='plan'){this.modal('航行計畫',voyagePlan(this));return}
    if(k==='atlas'){
      if(!Number.isInteger(+v)||+v<0||+v>this.world.meta.frontier)return;
      this.modal('遠征總圖',atlas(this,+v));dialog.classList.add('wide');return;
    }
    if(k==='myLog'||k==='access'){
      this.away=null;dialog.close();this.switchTab(k==='access'?v:'events');
      if(k==='myLog'){this.filter='my';this.switchTab('events',true)}return;
    }
    if(k==='chunk'){
      this.chunk=Math.max(0,+v);this.render();el('items').scrollTop=0;return;
    }
    if(k==='past'||k==='newer'||k==='today'){
      readPage(this,k==='past'?+v:k==='newer'?this.stack.at(-2):0,k==='newer');
      el('items').scrollTop=0;return;
    }
    if(k==='report'){
      const entry=v?record(this,+v):lastReport(this);
      if(entry?.recap){this.modal('首領戰報',afterAction(this,entry));dialog.classList.add('wide')}
      return;
    }
    if(k==='story'){const e=record(this,+v);if(e){dialog.close();this.locate(e.sector,e.site,e)}return}
    if(k==='planPoint'){
      const [s,id]=v.split('-');dialog.close();this.locate(+s,id);
      if(innerWidth<=800)el('panel').scrollIntoView({block:'start'});return;
    }
    if(k==='radioPanel'){this.modal('宇宙公頻',radioPanel(this));this.clocks();return}
    if(k==='transmit'){dialog.close();this.command('signal',{kind:v});return}
    if(ledgerClick(this,k,v)||boxClick(this,k,v)||watchClick(this,k,v)||plotClick(this,k,v))return;
    if(this.training&&(k==='flight'||k==='takeoff')){
      this.modal('前往'+voyageLabel,`<p>登月任務會綁定船長。離開演習後，請由${voyageLabel}的地球發射港出發。</p><a class="main" href="voyage/">返回${voyageLabel}</a>`);return;
    }
    if(k==='flight'){
      if(document.body.classList.contains('flat')){
        this.modal('改用星圖前往月球',`<p>此裝置目前無法載入 3D 天體。你仍可從星圖前往月球南極，精煉水冰並佔領月球。</p>
          <div class="stack">${button('moonRoute','','在星圖選擇月球','main')}${button('close','','返回','secondary')}</div>`);return;
      }
      this.modal('從地球飛往月球',`<p>在博卡奇卡發射場整備飛船，穿越大氣層，降落月球南極精煉水冰。約需 3 分鐘，能隨時中止並回港。${webEdition?'若意外中斷，請在兩分鐘內接回。':''}</p>
        <p class="gold">完成採冰可帶回 12 至 36 貨物，每過一個導航環多 2 份，最多裝滿貨艙。首次完成另得維修核心。</p>
        <p>按 Q 上車，F 啟動導航，抵達 07 發射台後按 E 登船。觸控裝置請使用畫面按鈕。</p>
        <div class="stack">${button('takeoff','','前往發射場','main')}${button('moonRoute','','改用星圖前往月球','secondary')}</div>`);return;
    }
    if(k==='moonRoute'){dialog.close();this.locate(0,'moon');return}
    if(k==='takeoff'){
      if(!this.badge||(!webEdition&&localRead(badgeKey)!==this.badge)){this.toast('請先備份船長憑證，再用同一瀏覽器接回原船。',true);return}
      location.assign('index.html?flight=moon');return;
    }
    if(k==='endFlight'){
      this.modal('中止飛行？',`<p>若已關閉飛行分頁，中止後會回到地球，未完成的飛行進度將清除。</p><div class="stack">${button('abortFlight','','確認中止','hostile')}${button('close','','取消')}</div>`);return;
    }
    if(k==='abortFlight'){dialog.close();this.send({type:'abortFlight'});return}
    if(k==='tab'){this.switchTab(v);if(this.stacked)scrollTo(0,0);return}
    if(k==='filter'){
      if(this.tab==='ranking')this.board=v;else this.filter=v;
      this.switchTab(this.tab,true);return;
    }
    if(k==='point'){
      this.locate(this.sector,v);
      if(this.stacked)el('orders').scrollIntoView({block:'start'});return;
    }
    if(k==='self'){this.locate(p.sector,p.site);return}
    if(k==='sector'){this.locate(+v,+v===p.sector?p.site:'home');return}
    if(k==='pin'){const e=record(this,+v);if(e)this.locate(e.sector,e.site,e);return}
    if(k==='help'||k==='cancelOffer'){this.command(k,{target:+v});return}
    if(k==='decide'){this.command(k,{decision:v});return}
    if(k==='post'||k==='fund'){
      const [target,amount]=v.split('-').map(Number);
      const q=this.world.players.find(m=>m.id===target);
      if(!q)return;
      if(k==='post'){
        const row=this.state.relationships.find(t=>t.actor===target&&t.other===p.id);
        if(!row?.grievance){dialog.close();this.toast('這次恩怨已結束');return}
        this.bounty={revision:row.revision,received:row.compensation};
        this.modal('確認懸賞',`<p>從倉庫支付 <strong class="gold">${amount} 物資</strong>，公開懸賞 ${esc(q.name)}。</p>
          ${row.compensation?'<p class="gold">你已收下 '+row.compensation+' 物資。此舉會公開拒絕和解，賠償仍歸你。</p>':''}<p>下一位擊毀這名船長的玩家將獲得全部懸賞。委託無法撤回，若目標一直存活，物資也不退還。</p>
          <div class="stack">${button('fund',v,'確認出資　−'+amount,'hostile',amount>p.bank)}${button('close','','取消')}</div>`);
      }else{dialog.close();this.command('post',{target,amount,...this.bounty})}
      return;
    }
    if(k==='offer'||k==='agree'){
      const q=this.world.players.find(m=>m.id===+v);
      if(!q)return;
      const sent=k==='offer';
      this.modal(sent?'邀請共同打撈':'接受共同打撈',`<p>與 <b class="gold">${esc(q.name)}</b> 各付 8 電，連艙後 30 秒內秘密決定如何分貨。期間無法航行或交火。</p>
       ${stakes}<p>${sent?'邀請 60 秒內有效，對方接受才扣電。':'接受後立刻扣電。'}雙方都要預留 60 格貨艙。逾時無收穫，兩人 30 分鐘內不能再次合作。</p>
       <div class="stack">${button(sent?'sendOffer':'acceptOffer',v,sent?'送出邀請':'接受並連艙','main')}${button('close','','取消')}</div>`);
      return;
    }
    if(k==='sendOffer'||k==='acceptOffer'){
      dialog.close();this.command(k==='sendOffer'?'offer':'agree',{target:+v});return;
    }
    if(k==='captain'&&escortName(+v)){
      this.modal(escortName(+v),'<p>本場補位的電腦船。這艘船在每輪開始時選好指令，也可能接受密約或背叛。它看不到你的私藏能源與攻擊命令。</p><p>電腦不會加入船長名冊，擊毀它不影響摧毀玩家數。</p>');return;
    }
    if(k==='captain'||k==='track'){
      const q=this.world.players.find(m=>m.id===+v);
      if(!q)return;
      if(k==='captain')this.modal(esc(q.name)+'　<small>#'+q.id+'</small>',biography(this,q));
      else{
        dialog.close();this.locate(q.sector,q.site);
        this.toast(q.name+'　·　'+systemName(q.sector)+'　·　'+q.phase);
      }
      return;
    }
    if(k==='locate'){
      const n=this.world.estates.find(m=>m.key===v);
      if(n)this.locate(n.sector,n.place);
      return;
    }
    if(k==='shorter'){
      const target=jumpTarget(p.sector,this.world.meta.frontier);
      const legs=[];
      for(let s=p.sector+1;s<=target;s++){
        const {fuel,food}=drive(s-p.sector,p);
        legs.push(button('leg',s,code(s)+'　·　−'+fuel+' 油　−'+food+' 糧','secondary',
          !p.charges||p.fuel<fuel||p.food<food||p.jumpLock>this.now()||p.job));
      }
      this.modal('選擇航段',`<p>每次消耗一格躍遷，最遠可抵達 ${code(target)}。提早停靠能省下燃料，也可就近接應朋友。</p>
        <div class="stack">${legs.join('')}</div>`);return;
    }
    if(k==='leg'||k==='act'&&(v==='jump'||v==='rift')){
      dialog.close();
      const warp=v==='rift',to=k==='leg'?+v:jumpTarget(p.sector,this.world.meta.frontier,warp);
      const {fuel,food}=drive(to-p.sector,p);
      this.command(warp?'rift':'jump',{to,expected:{source:landId(p.sector,p.site),fee:fuel,previous:food}});return;
    }
    if(k==='fillRaid'){this.command(k,{size:+v,turn:this.orderKey});return}
    if(k==='act'&&v==='beginRaid'&&this.state.raid?.me){
      this.command(v,{seats:seats(this.state.raid.members),turn:this.orderKey});return;
    }
    if(k==='act'&&v==='mine'){
      const load=extraction(p,site(p.sector,p.site),this.world.meta,p.scanUntil>this.now());
      this.command('mine',{survey:{source:landId(p.sector,p.site),amount:Math.min(MAX_CARGO-p.cargo,load.amount),risk:load.risk}});return;
    }
    if(k==='act'){this.command(v);return}
    if(k==='go'){this.command('go',{to:v});return}
    if(k==='salvage'){this.command('salvage',{wreck:+v});return}
    if(k==='attack'){this.command('attack',{target:+v});return}
    if(k==='raid'){
      this.modal('只有一個生還席位',`<p>至少兩艘飛船一起挑戰。集結後可以同意電腦補位。人數足夠時，任何隊友都可封艙開戰，倒數結束也會自動開戰。擊敗首領後，隊友必須互相對抗，最後僅一人能逃出，或全員覆滅。</p>
        <p class="red">落敗預設退回上個生存點。只保留兩成船貨，改裝全失，斷線後回合仍繼續。</p><div class="stack">${button('joinRaid','','我接受，加入集結','hostile')}${button('close','','離開')}</div>`);return;
    }
    if(k==='joinRaid'){dialog.close();this.command('joinRaid',{consent:true});return}
    if(k==='target'&&!['pierce','shot'].includes(this.orders.move))this.orders.move='shot';
    if(['role','bid','move','target'].includes(k)){this.orders[k]=k==='target'?+v:v;this.render();return}
    if(k==='promise'){this.command('promise',{cells:+v,turn:this.orderKey});return}
    if(k==='order'){this.command('order',{...this.orders,turn:this.orderKey});return}
    if(k==='transfer'){
      const n=this.world.estates.find(m=>m.key===v);
      if(!n)return;
      const plan=transferPlan(p,n),dst=site(n.sector,n.place);
      if(!plan)return;
      this.purchase={source:landId(p.sector,p.site),fee:plan.cost};
      this.modal('星際轉移',`<p>前往 ${systemName(n.sector)} · ${dst.title}</p><b class="coords">${loc(dst)}</b>
        <p>跨越 ${plan.stages} 星區，航距 ${plan.distance} 單位。<br>將扣除 <strong class="gold">${plan.cost} 份倉庫物資</strong>，抵達後剩 ${p.bank-plan.cost}。</p>
        <div class="stack">${button('pay',v,'確認轉移','main',p.bank<plan.cost)}${button('close','','取消')}</div>`);return;
    }
    if(k==='pay'){dialog.close();this.command('transfer',{land:v,expected:this.purchase});return}
    if(k==='respawn'&&v!=='previous'){
      const n=this.world.estates.find(m=>m.key===v);
      if(!n)return;
      if(n.sector!==p.sector){
        this.reconstruction=p.revive;
        this.modal('遠端重建',`<p>前往 ${code(n.sector)} · ${site(n.sector,n.place).title}。不扣轉移費，倉庫和領地保留。</p>
          <p class="red">剩餘 ${p.cargo} 份船貨將清空，躍遷引擎需校準 ${resetTime(this.world.meta.period)}。校準時仍能在當地行動。</p>
          <div class="stack">${button('resetShip',v,'確認在此重建','main')}${button('close','','取消')}</div>`);
        return;
      }
    }
    if(k==='resetShip'||k==='respawn'){
      dialog.close();this.command('respawn',{land:v,revive:k==='resetShip'?this.reconstruction:p.revive});return;
    }
  }
}
new World();
