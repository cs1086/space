import {voyageLabel} from '../edition.js';
import {
  NODE,SITES,COLOURS,MODES,phaseName,fmtTime,norm,maxFuel,maxPower,clamp,isFinal,launchWindow,
  launchLeft,waterAt,tideClosed,closestSite,noticeOfFlood,boundary,describe
} from '../core/world.js';
import {terrainLevel,positionTarget,PAD_RADIUS,SIDE_SPEED,LAND_SPEED} from '../core/course.js';
import {SIGNALS,costOf} from '../core/signals.js';
import {GATE} from '../graphics/debris.js';
import {drawRadar} from './radar.js';
import {ico,keycap,esc,iconButton,num,byId} from './icons.js';
import {fitting,station,stationKey,crash,results,updatePanel} from './panels.js';

const vertical=()=>innerWidth/innerHeight<.91;
const change=(id,text)=>{const n=byId(id);if(n&&n.textContent!==text)n.textContent=text};
const render=(id,html)=>{const n=byId(id);if(n&&n.lastHTML!==html){n.innerHTML=html;n.lastHTML=html}};
const vis=(id,visible)=>{const n=byId(id);if(n&&n.hidden===!!visible)n.hidden=!visible};
const km=m=>m<1000?Math.max(0,Math.round(m))+' m':(m*.001).toFixed(1)+' km';
const resources=[['fuel','燃料'],['power','電力'],['shield','船殼'],['life','維生']];
const phaseHints={
  ground:['步行或開車前往 07 號發射台','拖曳環顧　·　靠近站點可取得補給'],
  ascend:['穿越火山灰層','左右修正，保持在雷達綠色區間'],
  cruise:['穿環補給，閃避隕石','看雷達上的白點，移動到發光圓環內'],
  land:['對準地面信標','接近地面時減速，穩定落在光圈內']
};
function action(key,icon,label,type,style=''){
  return `<button class="act ${style}" data-act="${type}">${keycap(key)}${ico(icon)}<span>${label}</span></button>`;
}
function base(){
  return `<div class="hud" id="hud">
    <div class="tint"></div><div class="hit"></div><div class="dust"></div>
    <header class="status">
      <div class="stage"><span class="hudLogo">${ico('nav')}</span>
        <div class="stageText"><small id="eyeline" class="code"></small><strong id="loc"></strong></div></div>
      <div class="legTime"><div><i></i><b id="rank"></b> <small id="roster"></small></div><span class="code" id="elapsed"></span></div>
      <div class="topButtons">
        <button class="mapBtn" data-act="map">${ico('map')}<span>星圖</span> ${keycap('M')}</button>
        ${iconButton('pause','pause','暫停或設定（Esc）')}
      </div>
    </header>
    <div class="routeStrip" id="routeStrip"><span id="from"></span><div><i id="travel"></i><b id="travelIcon">${ico('nav')}</b></div><span id="to"></span></div>
    <div id="window"></div>
    <div id="goals"><b id="goal"></b><p id="hint"></p></div>
    <div class="phaseTip" id="phaseTip"></div>
    <div id="telemetry"></div><div id="encounter"></div><div id="boostBar" hidden></div>
    <div class="instrument" id="instrument">
      <div class="resources">${resources.map(([key,name])=>`<div class="meter ${key}" id="met-${key}">
        <label>${ico(key)}${name}</label><div class="bar"><i></i></div><strong>0</strong></div>`).join('')}</div>
    </div>
    <aside class="radarBlock"><canvas id="radar" width="360" height="360"></canvas><span id="radarNote"></span></aside>
    <div id="markers"></div>
    <div id="target"><div class="targetGlyph"><b></b></div><div id="targetTxt"></div></div>
    <div id="heroAct"></div><div id="commands"></div>
    <div id="steering"><div class="stick touch" data-stick><span></span></div><div id="touchActs"></div></div>
    <div id="pane"></div><div id="sceneFlash"></div>
  </div>`;
}
function grounds(p,g){
  const site=closestSite(p);
  if(site){
    const s=SITES[site];
    const spent=site!=='launch'&&(site==='pack'?p.provisions:p.battery);
    if(tideClosed(site,g.simTime))return `<span class="blocked">${ico('warn')} ${s.name}已淹水</span>`;
    if(spent)return `<span class="collected">${ico('check')} 已攜帶${site==='pack'?'維生包':'備用電池'}</span>`;
    return `<button data-act="interact" class="primary">${keycap('E')} ${site==='launch'?'登船組裝':'領取 '+s.note} ${ico('arrow')}</button>`;
  }
  return '';
}
function controlsFor(p){
  let help='',extra='',left='',right='';
  const guide=action('F','radar',p.nav?'輔助中':'航行輔助','guide',p.nav?'autopilot':'');
  const boost=`<button data-hold="boost">${ico('boost')} 加速</button>`;
  const brake=`<button data-hold="brake">${ico('shield')} ${p.phase==='land'?'減速':'護盾'}</button>`;
  if(p.phase==='ground'){
    left=action('Q','car',p.car?'下車':'開車','mount');
    help=keycap('WASD')+(p.car?' 行駛':' 移動　'+keycap('Shift')+' 奔跑');
    right=p.car?'':`<button data-hold="boost">${ico('boost')} 跑步</button>`;
  }else if(p.phase==='ascend'){
    help=keycap('A D')+' 修正　'+keycap('W S')+' 推力　'+keycap('Shift')+' 加速';
    right=boost;
  }else if(p.phase==='cruise'){
    help=keycap('WASD')+' 轉向　'+keycap('Shift')+' 加速　'+keycap('空白')+' 護盾';
    right=boost+brake;
  }else if(p.phase==='land'){
    help=keycap('WASD')+' 水平移動　'+keycap('空白')+' 減速';
    right=brake;
  }
  if(p.hull<=93&&['ascend','cruise'].includes(p.phase)){
    extra=action('R','tool',p.repairTime>0?'修補中':'修補 −8 電','fix','warning');
  }
  if(p.infected)extra=action('I','warn','隔離 −6 電','isolate','warning');
  return [`<div class="helpKeys">${help}</div><div class="shortcuts">${left+extra+guide}</div>`,right];
}
export class Cockpit{
  constructor(root,app){
    this.root=root;this.app=app;this.last='';this.lastPanel='';this.radarTime=0;this.sites=[];
  }
  reset(){this.last='';this.lastPanel='';this.sites=[];this.root.innerHTML=base()}
  refresh(){this.lastPanel=''}
  drawMarks(v,p,g,ground,cruise){
    let count=0;
    const w=v.w,h=v.h,mobile=v.vertical;
    const mark=(x,y,what,cls)=>{
      let tag=this.sites[count++];
      if(!tag){
        tag=document.createElement('div');
        this.sites.push(tag);byId('markers').appendChild(tag);
      }
      tag.style.transform=`translate3d(${Math.round(x)}px,${Math.round(y)}px,0) translate(-50%,-100%)`;
      tag.className='floating '+cls;
      if(tag.prev!==what){tag.innerHTML=what;tag.prev=what}
      tag.hidden=false;
    };
    const within=(o,x=30)=>!o.behind&&o.y>h*.15&&o.x>x&&o.x<w-x&&o.y<h*.82;
    if(ground){
      for(const pt of v.sites||[]){
        const {id}=pt,s=SITES[id],lead=id==='launch';
        if(pt.dist<Math.min(s.r,5))continue;
        const closed=tideClosed(id,g.simTime);
        if(!lead&&(closed||!within(pt,26)))continue;
        const x=clamp(pt.x,lead?74:47,w-(lead?74:47)),y=clamp(pt.y,h*.25,h*.74);
        const name=lead?'07 號發射台':s.code+' · '+s.note;
        const badge=lead?'◇':'＋';
        mark(x,y,`<span>${name} <b>${Math.ceil(pt.dist)} m</b></span><i>${pt.behind||pt.x<0||pt.x>w?pt.x<w*.5?'‹':'›':badge}</i>`,lead?'priority':'');
      }
    }
    for(const pt of (ground?v.crews:cruise?v.allies:[])||[]){
      if(!within(pt,67)||pt.y>h*.70||(!ground&&pt.dist>155))continue;
      mark(pt.x,pt.y,`<small style="color:${COLOURS[pt.id]}">${num(pt.id+1)} · ${esc(pt.name)}</small>`,'wingman');
    }
    for(let i=count;i<this.sites.length;i++)this.sites[i].hidden=true;
    const target=byId('target'),pad=p.phase==='land';
    const next=cruise?v.aim:pad?v.pad:null;
    if(!next){target.hidden=true;return}
    target.hidden=false;
    const distance=pad?norm(p.x,p.z):norm(next.dx,next.dy);
    const fixed=distance<(pad?PAD_RADIUS:8.6);
    const color=pad?'#8eeaff':GATE[next.kind][1];
    const label=pad?fixed?'落點內':'著陸點':fixed?'已對準':GATE[next.kind][0];
    const r=pad?distance:next.dist;
    const x=clamp(next.x,64,w-64),y=clamp(next.y,h*.21,h*.80);
    target.style.setProperty('--ink',fixed?'#89ffd0':color);
    target.className=pad?'padTarget':'';
    target.style.transform=`translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;
    const suffix=x!==next.x?(next.x<x?' ←':' →'):y!==next.y?(next.y<y?' ↑':' ↓'):'';
    if(!pad)target.style.setProperty('--outer',clamp(h*7.3/(next.dist+18),18,h*.26)+'px');
    if(pad)target.style.setProperty('--outer','21px');
    change('targetTxt',label+'　'+km(r)+suffix);
  }
  update(g,v,ctrl){
    if(!byId('hud'))this.reset();
    const p=g.self,phase=p.phase,mode=g.mode,app=this.app;
    const main=phase in phaseHints,stage=g.ended?'end':phase;
    const changeStage=this.last!==stage;
    const hud=byId('hud');
    if(changeStage){
      this.last=stage;this.lastPanel='';
      hud.dataset.phase=stage;
      hud.classList.toggle('panelMode',!main||g.ended);
      this.radarTime=0;
      this.sites.length=0;
      byId('markers').replaceChildren();
      byId('pane').replaceChildren();
      if(!app.prefs.reduce&&phase!=='ground'&&!g.ended){
        byId('sceneFlash').animate([{opacity:.49},{opacity:0}],{duration:510,easing:'ease-out'});
      }
    }
    const key=g.ended?'end'+String(app.host):phase==='station'?stationKey(p):phase;
    if(key!==this.lastPanel){
      this.lastPanel=key;
      const pane=byId('pane');
      const scroll=pane.querySelector('.workList,.hangar')?.scrollTop||0;
      pane.innerHTML=g.ended?results(g,app.online,app.host):
        phase==='fit'?fitting(p,ctrl,mode):phase==='station'?station(p,g):phase==='crash'?crash(p,g):'';
      const node=pane.querySelector('.workList,.hangar');
      if(node&&!changeStage)node.scrollTop=scroll;
    }
    if(g.ended)return;
    change('eyeline',phase==='cruise'?NODE[p.to].en+'　/　TRANSIT':phase==='land'?'FINAL APPROACH':phase==='ascend'?'EARTH　/　ASCENT':phase==='station'?NODE[p.node].en+'　/　PORT':phase==='fit'?'BOCA CHICA　/　07':'BOCA CHICA　/　TX');
    const loc=phase==='cruise'?'飛往'+NODE[p.to].name:phase==='land'?NODE[p.node].name+' · 著陸':phase==='ground'?'地球 · 博卡奇卡':phase==='station'?NODE[p.node].name:phaseName[phase];
    change('loc',loc);
    const place=1+g.map.filter(q=>q.progress>g.map[p.id].progress+.00001).length;
    change('rank',g.sortie?voyageLabel:mode==='practice'?'地月試飛':g.map.length===1?'單人探勘':'第 '+place+' 名');
    change('roster',g.map.length===1?'':'/ '+g.map.length);
    change('elapsed',fmtTime(g.clock));
    const takeoff=phase==='ground'||phase==='fit';
    vis('window',takeoff);
    if(takeoff){
      const countdown=launchWindow(mode)>0,rem=launchLeft(g,p);
      const head=countdown?'撤離倒數':g.sortie?'登月採冰':'試飛 · 無時限';
      const stamp=countdown?`<b class="code">${fmtTime(Math.ceil(rem))}</b>`:'';
      const tide=waterAt(g.simTime).toFixed(1);
      render('window',`<span class="${countdown&&rem<25?'red':''}">${head} ${stamp}</span><i></i> 潮位 ${tide} m`);
    }
    if(!main){
      updatePanel(p);
      if(phase==='crash'){
        const b=byId('recover');b.disabled=p.elapsed<=1.4;
        b.textContent='重返地球　'+Math.max(0,Math.ceil(9-p.elapsed));
      }
      return;
    }
    hud.classList.toggle('damage',p.damage>.66);hud.classList.toggle('boosting',p.boost);
    hud.classList.toggle('braking',p.guard);
    const m=[['fuel',p.fuel,maxFuel(p)],['power',p.power,maxPower(p)],['shield',p.hull,100],['life',p.life,1320]];
    for(const [name,n,max] of m){
      const el=byId('met-'+name);
      const text=name==='life'?fmtTime(n):Math.max(0,Math.floor(n))+(name==='shield'?'%':'');
      const value=el.lastElementChild;
      if(value.textContent!==text)value.textContent=text;
      el.querySelector('i').style.width=clamp(n/max*100,0,100).toFixed(1)+'%';
      el.classList.toggle('low',n/max<.209);
    }
    const [bindings,touch]=controlsFor(p);
    render('commands',bindings);render('touchActs',touch);
    change('radarNote',phase==='ground'?p.car?'地面車':'步行':phase==='ascend'?'灰雲安全帶':phase==='land'?'降落點方位':'航道截面');
    if(v.time-this.radarTime>.048||!this.radarTime){
      drawRadar(byId('radar'),g,ctrl.yaw);this.radarTime=v.time;
    }
    const ground=phase==='ground',asc=phase==='ascend',cruise=phase==='cruise';
    vis('encounter',cruise&&!!p.contact);
    if(cruise&&p.contact){
      const c=p.contact,info=SIGNALS[c.key],cost=costOf(p,c.key),locked=!cost.available||(cost.fuel>0&&cost.risk);
      const detail=cost.body;
      render('encounter',`<div class="choiceBox ${info.danger?'warning':''}">
         <div class="row"><b>${info.name}</b><span id="signalTimer"></span></div>
         <small>${detail}</small><div class="bar"><i id="signalProgress"></i></div>
         <div class="row"><button data-act="accept" ${locked?'disabled':''}>${keycap('B')} ${locked?'儲備不足':info.accept}</button>
         <button data-act="dismiss">${keycap('X')} ${info.decline}</button></div></div>`);
      change('signalTimer',Math.ceil(c.left)+' 秒');
      byId('signalProgress').style.width=clamp(c.left/c.total*100,0,100).toFixed(1)+'%';
    }
    vis('boostBar',cruise&&(p.heat>.02||p.surge>0||p.drag>0));
    if(cruise){
      const t=p.drag>0?'光帆充電':p.surge>0?'引力加速':p.overheat?'過熱冷卻':'推進熱量';
      const detail=p.drag>0?Math.ceil(p.drag)+'s':p.surge>0?Math.ceil(p.surge)+'s':Math.round(p.heat*100)+'%';
      render('boostBar',`<span class="${p.overheat?'red':''}">${t}　${detail}</span>`);
    }
    const display=ground?grounds(p,g):'';
    render('heroAct',display);
    const help=phaseHints[phase];
    let title=help[0],hint=help[1],tip='',emergency=false;
    if(ground){
      if(closestSite(p)==='launch'){title='飛船已就位';hint='登船選擇設備，即可點火'}
      else if(p.car)title='駕車前往 07 號發射台';
      if(boundary(p)){tip='已到發射場邊界，請調頭';emergency=true}
      const nearest=['battery','ridge','pack'].find(k=>noticeOfFlood(k,g.simTime,g.factor)>0);
      if(!tip&&nearest){
        const time=noticeOfFlood(nearest,g.simTime,g.factor);
        if(time<=30)tip=SITES[nearest].code+' 站將在 '+Math.ceil(time)+' 秒後淹水';
      }
      if(g.mode==='practice'&&!display&&!tip&&!p.nav)tip='按 F 自動前往發射台';
      render('telemetry',`<b>${p.speed.toFixed(1)}</b> m/s<small>地面速度</small>`);
    }else if(asc){
      const target=positionTarget(p);
      const off=target.x-p.x;
      if(p.elapsed<2.6){title='點火程序啟動';hint='保持方向，等待推力建立'}
      else if(p.h>=37000){title='突破大氣層';hint='抵達高度 110 km 後，轉入地月航道'}
      else if(p.h>960&&Math.abs(off)>30){
        tip=off<0?'向左修正，避開灰雲':'向右修正，避開灰雲';emergency=true;
      }
      render('telemetry',`<b>${km(p.h)}</b><small>高度　·　${Math.round(p.speed*g.factor)} m/s</small>`);
    }else if(cruise){
      const next=g.course?.[p.cursor];
      const remain=p.length-p.distance;
      if(next){
        const delay=(next.distance-p.distance)/Math.max(20,p.speed);
        if(v.aim?.unsafe&&delay<2.3){
          tip=p.guard?'護盾已開啟':'碰撞警告　·　閃避或開盾';emergency=!p.guard;
        }else if(p.chain>=2&&p.slip>0)tip='連續穿環 × '+p.chain;
        hint='收集'+GATE[next.kind][0]+'　·　'+(p.cursor+1)+' / '+g.course.length+' 環';
      }else{title='航道已淨空';hint='準備接近'+NODE[p.to].name}
      if(p.overheat)tip='推進器過熱　·　放開加速';
      if(p.infected){tip='異形附著　·　消耗電力並拖慢飛行';emergency=true}
      if(isFinal(p.to)&&p.power<11){tip='著陸需保留 8 電　·　請節約電力';emergency=true}
      const need=p.legCost*remain/p.length+(isFinal(p.to)?12:0);
      if(p.fuel<need+3){tip='餘油偏低　·　停止加速並回收燃料';emergency=true}
      render('telemetry',`<b>${fmtTime(remain/Math.max(26,p.speed))}</b>
        <small>估計抵達　·　${Math.round(100*p.distance/p.length)}%</small>`);
    }else{
      const d=norm(p.x,p.z),h=p.h-terrainLevel(p.x,p.z,p.node==='moon');
      const lateral=norm(p.vx,p.vz),aligned=d<PAD_RADIUS&&lateral<SIDE_SPEED;
      const safe=-p.vy<=LAND_SPEED;
      const ok=aligned&&safe;
      title=ok?'符合著陸條件':!aligned?'先對準落點':'已對準，準備減速';
      hint='偏距 < 10 m　·　下降 < 4.6 m/s';
      if(h<32&&(!aligned||!safe)){tip=aligned?'持續減速，準備觸地':'按住減速，移向信標';emergency=true}
      if(p.guard&&d>8&&h<26)tip='懸停中，移回落點後自動下降';
      render('telemetry',`<b>${Math.max(0,h).toFixed(1)} m</b><small>離地高度</small>
        <div class="landingInfo"><span class="${d<PAD_RADIUS?'green':'red'}">偏距　${d.toFixed(1)} m</span>
        <span class="${safe?'green':'red'}">下降　${Math.max(0,-p.vy).toFixed(1)} m/s</span>
        <span class="${lateral<SIDE_SPEED?'green':'red'}">水平　${lateral.toFixed(1)} m/s</span></div>`);
    }
    if(p.life<120){emergency=true;tip='維生物資只剩 '+fmtTime(p.life)+'　·　盡快補給'}
    if(p.phase==='land'&&p.highland&&!emergency)tip='高地著陸　·　注意橫風';
    if(p.nav&&!emergency&&!ground&&!p.highland)tip='輔助駕駛中　·　可隨時修正';
    if(p.contact&&v.vertical)tip='';
    if(ground&&p.nav)tip='正在前往 07 號發射台';
    change('goal',title);change('hint',hint);
    vis('phaseTip',!!tip);change('phaseTip',tip);
    byId('phaseTip').className='phaseTip'+(emergency?' red':'');
    vis('routeStrip',cruise||asc);
    if(cruise||asc){
      const pct=clamp(100*(cruise?p.distance/p.length:p.h/110000),0,100);
      change('from',NODE[p.node].name);change('to',cruise?NODE[p.to].name:'地球軌道');
      byId('travel').style.width=pct.toFixed(2)+'%';byId('travelIcon').style.left=pct.toFixed(2)+'%';
    }
    this.drawMarks(v,p,g,ground,cruise);
  }
}
