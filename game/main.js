import {webEdition,voyageLabel} from './edition.js';
import {anchors} from './voyage/anchors.js';
import {Screen} from './graphics/render.js';
import {menu,updateMode} from './ui/menu.js';
import {Observatory} from './ui/observatory.js';
import {Sound} from './audio.js';
import {Inputs} from './input.js';
import {Connection,networkURL} from './connection.js';
import {Cockpit} from './ui/hud.js';
import {byId,ico,esc} from './ui/icons.js';
import * as sheets from './ui/windows.js';
import {mapWindow,updateMap} from './ui/map.js';
import {attachPreview} from './preview.js';
import {createGame,viewFor,command,advance,setInput,cleanName} from './core/game.js';
import {clamp,STEP,PRESETS,MODULES,emptyInput,MODES} from './core/world.js';

const key='lw.settings.v1';
function loadPrefs(){
  const p={name:'船長',mode:'sprint',count:8,quality:'auto',audio:true,music:true,volume:.61,sensitivity:1,reduce:matchMedia('(prefers-reduced-motion:reduce)').matches};
  try{
    const cached=JSON.parse(localStorage.getItem(key));
    if(cached){
      p.name=cleanName(cached.name);
      if(Object.hasOwn(MODES,cached.mode))p.mode=cached.mode;
      if(Number.isInteger(cached.count))p.count=clamp(cached.count,1,8);
      if(['low','high','auto'].includes(cached.quality))p.quality=cached.quality;
      for(const id of ['audio','reduce','music'])if(typeof cached[id]==='boolean')p[id]=cached[id];
      if(Number.isFinite(cached.volume))p.volume=clamp(cached.volume,0,1);
      if(Number.isFinite(cached.sensitivity))p.sensitivity=clamp(cached.sensitivity,.35,2.4);
    }
  }catch{}
  return p;
}
function errorScreen(err){
  document.body.classList.remove('ready');
  const load=byId('loading');
  load.innerHTML=`<div class="loadError"><img src="play/orbit.svg" alt=""><b>無法建立飛行畫面</b>
    <p>${esc(err?.message||err)}</p>
    <p>${webEdition?'3D 飛行需要 WebGL 2。你也可以在簡易星圖上探索宇宙、採礦和佔領星球。':'請使用支援 WebGL 2 的瀏覽器，並確認 play 資料夾與 index.html 在一起。'}</p>
    <div class="fallbackActions">${webEdition?'<a class="primary" href="voyage/">進入個人遠征</a>':''}
    <button class="${webEdition?'secondary':'primary'}" id="reload">重新載入</button></div></div>`;
  byId('reload').onclick=()=>location.reload();
  console.error(err);
}
class App{
  constructor(){
    this.prefs=loadPrefs();this.root=byId('screen');this.over=byId('over');
    this.audio=new Sound(this.prefs);this.input=new Inputs(this);
    this.hud=new Cockpit(this.root,this);this.stack=[];
    this.conn=new Connection((...args)=>this.message(...args));
    this.v=new Screen(byId('space'),this.prefs.quality);
    this.overlay='';this.local=null;this.online=false;this.state=null;
    this.invite=new URLSearchParams(location.search).get('join')?.toUpperCase().replace(/[^A-Z2-9]/g,'').slice(0,5)||'';
    this.debt=0;this.seq=0;this.previousPhase='';this.loadId=0;
    this.input.parts=['tank','cell'];this.input.assist=false;
    this.chart='route';this.frozen=false;
    this.reference=Number(new URLSearchParams(location.search).get('reference')??-1);
    this.direction=anchors[this.reference]||null;
    this.sortie=(webEdition||!!networkURL)&&new URLSearchParams(location.search).get('flight')==='moon';
  }
  get host(){return !!this.conn.room&&this.conn.room.me===this.conn.room.host}
  async init(){
    await this.v.init();
    this.save();
    addEventListener('resize',()=>this.v.resize());
    document.addEventListener('visibilitychange',()=>{
      this.last=performance.now();
      this.audio.volume();
      if(this.sortie)this.conn.send('visible',{value:!document.hidden});
      if(document.hidden){
        this.input.clear();
        if(this.local&&!this.state.ended&&!this.overlay&&!this.frozen)this.open('pause');
      }
    });
    this.v.renderer.domElement.addEventListener('webglcontextlost',e=>{
      e.preventDefault();this.input.clear();this.open('lost',true);
    });
    this.v.renderer.domElement.addEventListener('webglcontextrestored',()=>{
      if(this.v.transit){this.v.transit.planets.lens=null;this.v.transit.lastWorld=''}
      this.clearWindows();
    });
    if(webEdition&&this.sortie)addEventListener('pageshow',e=>{if(e.persisted)location.replace('voyage/')});
    this.home(false);
    document.body.classList.add('ready');
    if(__PREVIEW__)attachPreview(this);
    if(this.sortie){
      let badge=webEdition?'single':'';
      if(!webEdition)try{badge=localStorage.getItem('last-window.captain.v1')}catch{}
      this.open('loading',true);
      if(!badge)this.flightError('請先進入'+voyageLabel+'登記船長。');
      else this.prepare().then(()=>this.conn.start({type:'fly',badge})).catch(errorScreen);
    }else if(Number.isInteger(this.reference)&&this.reference>=0&&this.reference<=anchors.length){
      this.act('observe',this.direction?({star:'catalog',galaxy:'far',quasar:'deep'})[this.direction[0]]:this.reference?'deep':'model');
    }else if(this.conn.restore()){
      this.open('connecting');this.conn.start();
    }else if(this.invite)this.open('lobby');
    this.last=performance.now();this.frames=0;this.slow=0;this.adjust=this.last;
    const loop=now=>{
      const dt=Math.max(.001,(now-this.last)*.001);this.last=now;
      try{
        if(!document.hidden){
          this.simulate(dt);this.paint(Math.min(dt,.095));this.autoQuality(dt,now);
        }
        requestAnimationFrame(loop);
      }catch(e){errorScreen(e)}
    };
    requestAnimationFrame(loop);
  }
  flightError(text){
    this.overlay='sortieError';
    this.over.innerHTML=sheets.modal('任務暫停','FLIGHT DECK',`<p>${esc(text)}</p>
      <button class="primary" data-act="home">返回${voyageLabel}</button>`,'',false);
  }
  save(){
    try{localStorage.setItem(key,JSON.stringify(this.prefs))}catch{}
    this.v.reduce=this.prefs.reduce;
    document.body.classList.toggle('quiet',this.prefs.reduce);
    document.body.classList.toggle('noScreen',!document.fullscreenEnabled);
  }
  autoQuality(dt,now){
    if(this.prefs.quality!=='auto'||!this.state||this.overlay)return;
    this.slow+=Math.min(.15,dt);this.frames++;
    if(now-this.adjust<3200||this.frames<29)return;
    const fps=this.frames/this.slow,limit=this.v.limit;
    if(fps<28&&limit>640000)this.v.limit=Math.max(608000,Math.floor(limit*.69));
    if(fps>54&&limit<1840000)this.v.limit=Math.min(Math.floor(limit*1.11),1930000);
    if(limit!==this.v.limit)this.v.resize();
    this.frames=0;this.slow=0;this.adjust=now;
  }
  async prepare(){
    if(this.loaded)return;
    if(!this.work)this.work=(async()=>{
      await this.v.loadSurface();
      const draft=createGame({mode:'practice',humans:[this.prefs.name]});
      this.v.draw(viewFor(draft,0),.016,this.input);
      this.loaded=true;
    })();
    await this.work;
  }
  async start(){
    if(this.overlay==='loading'||this.state)return;
    this.open('loading',true);
    const id=++this.loadId;
    try{
      await this.prepare();
      if(id!==this.loadId)return;
      this.beginLocal(createGame({mode:this.prefs.mode,humans:[this.prefs.name],count:this.prefs.count}));
    }catch(e){errorScreen(e)}
  }
  home(disconnect=true){
    this.loadId++;
    if(disconnect)this.conn.stop(true);
    this.local=null;this.state=null;this.online=false;this.frozen=false;
    this.previousPhase='';this.seq=0;this.debt=0;
    this.input.clear();this.clearWindows();this.input.resetCamera();
    this.root.classList.remove('hiddenHUD');
    this.root.innerHTML=menu(this.prefs);byId('toast').replaceChildren();
  }
  beginLocal(g){
    this.local=g;this.online=false;this.seq=0;this.debt=0;
    this.previousPhase='';this.state=null;this.frozen=false;
    this.clearWindows();this.hud.reset();this.input.resetCamera();
    byId('toast').replaceChildren();
    this.sync();this.last=performance.now();
  }
  sync(){
    if(!this.local)return;
    const s=viewFor(this.local,0,this.seq);this.seq=s.seq;
    this.ingest(s);
  }
  ingest(s){
    this.state=s;
    const p=s.self,old=this.previousPhase;
    if(old!==p.phase){
      this.previousPhase=p.phase;
      this.input.resetCamera();this.input.clear();
      if(p.phase==='fit'){
        this.input.parts=p.parts.slice();this.input.assist=s.mode==='practice'||p.assisted;
      }
      if(p.phase==='station'||p.phase==='fit'||p.phase==='crash')this.root.classList.remove('hiddenHUD');
    }
    for(const e of s.events){
      if(s.ended)continue;
      const mine=e.id===p.id;
      if(!mine&&e.code==='launch')continue;
      if(e.code!=='ring'||!p.nav||p.chain%3===0)this.toast(e.msg,e.tone,e.code==='ring'?1500:3190);
      if(mine)this.audio.play(e.code==='note'&&e.tone==='danger'?'danger':e.code);
    }
    if(s.ended&&!this.ended){
      this.ended=true;this.clearWindows();this.root.classList.remove('hiddenHUD');
      this.audio.play('finish');byId('toast').replaceChildren();
    }else if(!s.ended)this.ended=false;
  }
  simulate(dt){
    if(!this.state||this.state.ended)return;
    const move=this.input.sample(this.state.self.phase);
    if(this.online){this.conn.steer(move);return}
    if(this.overlay||this.frozen||!this.local)return;
    const mult=__PREVIEW__?(window.preview?.rate||1):1;
    this.debt+=Math.min(.46,dt)*mult;
    if(this.debt<STEP)return;
    setInput(this.local,0,move);
    while(this.debt>=STEP){
      const old=this.local.pilots[0].phase;
      advance(this.local);this.debt-=STEP;
      if(old!==this.local.pilots[0].phase)setInput(this.local,0,emptyInput());
      if(this.local.ended){this.debt=0;break}
    }
    this.sync();
  }
  paint(dt){
    const s=this.online&&this.loaded&&this.state?(this.conn.sample()||this.state):this.state;
    if(this.v.renderer.getContext().isContextLost())return;
    if(this.overlay==='observe'){
      this.obs.draw(this.v,dt);this.audio.update(s,true);return;
    }
    this.v.draw(s,dt,this.input);
    if(s){
      this.hud.update(s,this.v,this.input);
      if(this.overlay==='map'&&(!this.nextMap||this.v.time>=this.nextMap)){
        this.nextMap=this.v.time+.13;updateMap(s,this.chart,this.input.yaw,this.v.time);
      }
    }
    this.audio.update(s,!!this.overlay);
  }
  toast(message,tone='info',delay=3100){
    const box=byId('toast'),o=document.createElement('span');
    o.textContent=message;o.className=tone;
    box.appendChild(o);
    while(box.childElementCount>2)box.firstElementChild.remove();
    setTimeout(()=>o.remove(),delay);
  }
  send(type,parts,to,assist){
    const msg={type,parts,to,assist};
    if(this.online){this.conn.command(msg);return}
    if(!this.local)return;
    command(this.local,0,msg);this.sync();
  }

  open(type,replace=false){
    if(this.overlay&&!replace&&type!==this.overlay)this.stack.push(this.overlay);
    this.overlay=type;this.input.clear();this.showWindow();
  }
  showWindow(){
    const p=this.prefs,overlay=this.overlay;
    document.body.classList.toggle('looking',overlay==='observe');
    if(overlay==='observe'){this.obs.mount(this.obs.mode);return}
    let win='';
    switch(overlay){
      case 'report':win=sheets.report(this.state,this.reportId);break;
      case 'settings':win=sheets.settings(p,!!this.state);break;
      case 'crew':win=sheets.configure(p);break;
      case 'help':win=sheets.help();break;
      case 'credits':win=sheets.credits();break;
      case 'pause':win=sheets.pause(this.online,this.sortie);break;
      case 'quit':win=sheets.confirmExit(this.online,this.sortie);break;
      case 'lobby':win=sheets.lobby(p,this.invite);break;
      case 'room':if(this.conn.room)win=sheets.room(this.conn.room,this.loaded);break;
      case 'loading':win=sheets.waiting('前往博卡奇卡發射場…');break;
      case 'connecting':win=sheets.waiting('連接伺服器…');break;
      case 'retry':win=sheets.modal('通訊中斷','RECONNECT',`<p>${this.sortie?'正在接回原船，伺服器暫存飛行進度 2 分鐘。':'正在嘗試接回原船。連線期間，電腦會代你駕駛。'}</p><button class="secondary" data-act="home">${this.sortie?'返回常駐遠征':'離開房間'}</button>`,'',false);break;
      case 'lost':win=sheets.waiting('正在恢復繪圖裝置…');break;
      case 'map':win=mapWindow(this.state,this.online);break;
    }
    this.over.innerHTML=win;
    if(overlay==='map'){
      this.nextMap=0;
      updateMap(this.state,this.chart,this.input.yaw,this.v.time);
    }
  }
  clearWindows(){
    document.body.classList.remove('looking');this.stack=[];this.overlay='';this.over.replaceChildren();this.input.clear();
  }
  close(){
    if(this.overlay==='observe'&&this.reference>=0&&(networkURL||webEdition)){location.replace('voyage/?sector='+this.reference);return}
    if(this.overlay==='sortieError')return this.act('home');
    if(['lost','loading'].includes(this.overlay))return;
    if(['room','retry','connecting'].includes(this.overlay)){this.act('leave');return}
    this.overlay=this.stack.pop()||'';
    if(!this.state)this.root.innerHTML=menu(this.prefs);
    this.showWindow();this.input.clear();this.last=performance.now();
  }
  onInput(el){
    if(el.id==='captain')this.prefs.name=cleanName(el.value);
    if(el.id==='roomCode')el.value=el.value.toUpperCase().replace(/[^A-Z2-9]/g,'').slice(0,5);
    if(el.id==='volume'||el.id==='sensitivity'){
      this.prefs[el.id]=Number(el.value);
      if(el.id==='volume')this.audio.volume();
    }
    this.save();
  }
  onChange(el){
    if(el.id==='count')this.prefs.count=Number(el.value);
    if(el.id==='quality'){
      this.prefs.quality=el.value;this.v.updateQuality(el.value);
    }
    if(el.id==='roundMode'||el.id==='roundCount'){
      this.conn.send('config',{mode:byId('roundMode').value,count:Number(byId('roundCount').value)});
    }
    this.save();
  }
  toggle(id){
    if(!['audio','music','reduce'].includes(id))return;
    this.prefs[id]=!this.prefs[id];this.save();
    if(this.prefs.audio)this.audio.wake();
    this.audio.volume();
    if(this.overlay==='settings')this.showWindow();
    else if(!this.state)this.root.innerHTML=menu(this.prefs);
  }
  message(kind,data,prior){
    if(kind==='error'){
      if(this.sortie){this.flightError(data);return}
      if(!this.conn.room){this.home(false);this.open('lobby')}
      if(byId('netError'))byId('netError').textContent=data;
      else this.toast(data,'danger');
    }else if(kind==='room'){
      if(data.phase==='lobby'){
        this.local=null;this.online=false;this.state=null;this.previousPhase='';
        this.root.innerHTML=menu(this.prefs);
        this.stack=[];this.open('room',true);
        this.prepare().then(()=>{if(this.overlay==='room')this.showWindow()}).catch(errorScreen);
      }else if(data.phase==='playing'||data.phase==='finish'){
        if(!this.online){
          this.hud.reset();this.previousPhase='';this.online=true;
          if(!this.loaded){
            this.open('loading',true);this.prepare().then(()=>{
              if(this.conn.room&&this.conn.room.phase!=='lobby'){
                this.clearWindows();
                if(this.conn.current)this.ingest(this.conn.current);
              }
            }).catch(errorScreen);
          }else this.clearWindows();
        }else if(this.overlay==='retry')this.clearWindows();
      }
    }else if(kind==='frame'){
      if(this.loaded)this.ingest(data);
    }else if(kind==='retry'){this.open('retry',true)}
  }
  act(type,value,to){
    const state=this.state,p=state?.self,input=this.input,prefs=this.prefs;
    if(this.sortie&&['home','leave','rematch'].includes(type)){
      this.conn.stop(true);location.replace('voyage/');return;
    }
    switch(type){
      case 'mode':if(Object.hasOwn(MODES,value)&&!state){prefs.mode=value;this.save();updateMode(prefs)}return;
      case 'start':return this.start();
      case 'audio':return this.toggle('audio');
      case 'toggle':return this.toggle(value);
      case 'fullscreen':{
        if(!document.fullscreenEnabled)return;
        const promise=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
        promise.catch(()=>this.toast('這個環境無法切換全螢幕'));return;
      }
      case 'settings':case 'credits':case 'help':case 'crew':case 'quit':return this.open(type);
      case 'home':return this.home();
      case 'report':
        if(state?.ended&&state.final?.[Number(value)]){
          this.reportId=Number(value);this.open('report',true);
        }
        return;
      case 'rematch':
        if(this.online){if(this.host)this.conn.send('rematch');return}
        if(state?.mode==='practice'){prefs.mode='sprint';this.save()}
        this.home();return this.start();
      case 'close':return this.close();
      case 'escape':
        if(this.overlay)return this.close();
        if(state&&!state.ended)return this.open('pause');
        return;
      case 'pause':if(state&&!state.ended)this.open('pause');return;
      case 'map':
        if(state&&!state.ended){this.chart=p.phase==='ground'?'earth':'route';this.open('map')}return;
      case 'observe':
        this.obs||=new Observatory(this);this.obs.mode=value||'model';this.open('observe');return;
      case 'skyTab':this.obs.mount(value);return;
      case 'pin':this.obs.pin(Number(value));return;
      case 'planetPrev':case 'planetNext':return this.obs.cycle(type==='planetNext'?1:-1);
      case 'find':return this.obs.lookup(value);
      case 'lookup':return this.obs.lookup(byId('findBody').value);
      case 'slice':
        this.obs.slice=!this.obs.slice;
        document.querySelector('[data-act=slice]').textContent=this.obs.slice?'顯示完整球體':'檢視中央切面';
        this.obs.dirty=true;return;
      case 'recenter':
        if(this.obs.mode==='model'){this.obs.body(this.obs.id);return}
        this.obs.tilt=.37;this.obs.yaw=.223;this.obs.dirty=true;return;
      case 'chart':this.chart=value;this.nextMap=0;return;
      case 'lobby':if(!state)this.open('lobby',true);return;
      case 'create':case 'join':{
        if(!networkURL)return;
        const code=byId('roomCode').value,name=cleanName(byId('captain').value);
        const mode=byId('roomMode').value,count=Number(byId('roomCount').value);
        if(type==='join'&&code.length!==5){byId('netError').textContent='請輸入房主的五碼房號';return}
        prefs.name=name;this.save();
        this.open('connecting',true);this.conn.forget();this.conn.start({type,mode,count,code,name});return;
      }
      case 'leave':this.home();this.open('lobby');return;
      case 'invite':{
        const code=this.conn.room?.code;if(!code)return;
        const local=location.hostname==='127.0.0.1'||location.hostname==='localhost';
        const link=local?code:location.origin+'/?join='+code;
        const fallback=()=>{
          const el=document.createElement('input');el.value=link;el.readOnly=true;
          const box=document.querySelector('.roomPanel .dialogBody');
          if(box){box.prepend(el);el.focus();el.select()}
          this.toast('可複製反白文字');
        };
        if(navigator.clipboard?.writeText)navigator.clipboard.writeText(link).then(()=>this.toast(local?'已複製房號':'已複製邀請網址','good')).catch(fallback);
        else fallback();
        return;
      }
      case 'ready':{
        const r=this.conn.room;if(r)this.conn.send('ready',{ready:!r.players[r.me].ready});return;
      }
      case 'begin':this.conn.send('start');return;
    }
    if(!p||state.ended||this.overlay)return;
    switch(type){
      case 'hide':
        if(['ground','ascend','cruise','land'].includes(p.phase))this.root.classList.toggle('hiddenHUD');
        return;
      case 'center':input.resetCamera();return;
      case 'camera':if(p.phase==='cruise')input.close=!input.close;else input.resetCamera();return;
      case 'slot':return this.act('part',Object.keys(MODULES)[Number(value)-1]);
      case 'preset':
        if(p.phase==='fit')input.parts=PRESETS[Number(value)].parts.slice();this.hud.refresh();return;
      case 'part':
        if(p.phase!=='fit'||!MODULES[value])return;
        if(input.parts.includes(value))input.parts=input.parts.filter(k=>k!==value);
        else if(input.parts.length<2)input.parts.push(value);
        else{input.parts.shift();input.parts.push(value)}
        this.hud.refresh();return;
      case 'auto':if(p.phase==='fit'&&state.mode!=='practice'){input.assist=!input.assist;this.hud.refresh()}return;
      case 'launch':if(p.phase==='fit'&&input.parts.length===2)this.send('launch',input.parts.slice(),null,input.assist);return;
      case 'work':this.send(value,undefined,to);return;
      case 'interact':
        if(p.phase==='fit')return this.act('launch');
        if(p.phase==='crash')return this.send('respawn');
        this.send(type);return;
      case 'guide':
        if(p.phase==='fit')return this.act('auto');
        this.send(type);return;
      case 'accept':case 'dismiss':case 'mount':case 'fix':case 'isolate':case 'back':case 'respawn':this.send(type);return;
    }
  }
}
try{new App().init().catch(errorScreen)}catch(e){errorScreen(e)}
