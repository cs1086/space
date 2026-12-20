import {distanceMpc,lookbackGyr,horizonGly,cmbGly,mpcToGly} from '../cosmos.js';
import * as T from 'three';
import {loadAsset,readGLB} from '../graphics/assets.js';
import {clamp,approach,rand,norm,fmtTime} from '../core/world.js';
import {esc,byId,ico,iconButton,num} from './icons.js';

const models=[
  ['earth','地球','EARTH',12756,'白晝底圖、夜間燈光與獨立雲層。下方為 2086 年遊戲災情，點擊可轉往該地。'],
  ['moon','月球','MOON',3475,'全球外觀採用 LRO 8K 月面圖。競速中的南極採冰設施為虛構。'],
  ['mercury','水星','MERCURY',4879,'靠近明暗交界，觀察撞擊坑與古老地表的分布。'],
  ['venus','金星','VENUS',12104,'外層由厚雲包覆。這裡看見的是雲頂外觀。'],
  ['mars','火星','MARS',6792,'火星的表面色彩與細節來自 NASA 模型。遊戲裡的維修站設在軌道上。'],
  ['jupiter','木星','JUPITER',142984,'轉動模型尋找大紅斑，觀察不同緯度的雲帶。'],
  ['saturn','土星','SATURN',120536,'帶透明度的環面獨立於行星。上下拖曳，側看環系。'],
  ['titan','泰坦','TITAN',5150,'土星的衛星。遊戲中的精煉站可利用甲烷搭配氧化劑補充推進劑。'],
  ['uranus','天王星','URANUS',51118,'模型的淺藍色外觀呈現行星的大氣。'],
  ['neptune','海王星','NEPTUNE',49528,'這是模型中的藍色雲帶與風暴外觀，顏色經過影像處理。'],
  ['proxima','比鄰星 b','PROXIMA B',null,'系外行星的藝術想像。地表外觀、是否能居住仍未確定。']
];
const disasters=[
  ['博卡奇卡','發射場洪水',-97.15,25.99,'#73dcff'],
  ['墨西哥西部','灰柱上升',-104,19.5,'#ff895d'],
  ['冰島南岸','火山噴發',-19,63.6,'#ff895d'],
  ['北非','沙塵暴',8.3,22,'#ffbc6f'],
  ['菲律賓北部','火山噴發',120,15,'#ff895d'],
  ['安地斯山脈','連鎖噴發',-68,-23,'#ff895d']
];
const DEG=Math.PI/180;
const tabs=[['model','天體觀測'],['catalog','近鄰行星'],['far','遠望星系'],['deep','宇宙尺度']];
function tabBar(tab){
  return `<div class="navTabs lookTabs">${tabs.map(([id,t])=>`<button data-act="skyTab" data-value="${id}" aria-pressed="${tab===id}">${t}</button>`).join('')}</div>`;
}
const decimal=(v,n=1)=>v.toLocaleString('zh-TW',{maximumFractionDigits:n});
const targetSpot=(a,b,r)=>[r*Math.cos(a)*Math.cos(b),r*Math.sin(b),r*Math.sin(a)*Math.cos(b)];
const parsePlanet=(spec,n)=>{
  const [name,ra,dec,pc,temp,bodies]=spec;
  const length=pc*3.261563777;
  return {name,ra,dec,range:length,temp,bodies,point:targetSpot(ra*DEG,dec*DEG,length)};
};
const parseGalaxy=([name,ra,dec,v])=>({name,ra,dec,range:v/70,v,point:targetSpot(ra*DEG,dec*DEG,v/70)});
const parseQuasar=([name,ra,dec,z])=>{
  const range=distanceMpc(z)*mpcToGly*10;
  return {name,ra,dec,z,range,point:targetSpot(ra*DEG,dec*DEG,range)};
};
const boundary=Math.ceil(horizonGly*10);
const renderHead=(tab,app)=>`<div class="lookHeader"><div class="lookBrand"><img src="play/orbit.svg" alt=""><b>觀測甲板</b></div>${tabBar(tab)}
   <div class="lookExit"><small>${app.online?'比賽持續中':app.state?'航程已暫停':'星際資料庫'}</small>${iconButton('close','close','返回（Esc）')}</div>
  </div>`;
const targets=['TRAPPIST-1 e','LHS 1140 b','TOI-700 d','Proxima Cen b'];
export class Observatory{
  constructor(app){
    this.app=app;
    this.mode='model';this.id='earth';this.focus=0;
    this.lat=.22;this.lng=-1.52;this.around=1;
    this.tilt=.37;this.yaw=.223;this.slice=false;
    this.near=75;this.far=300;this.deep=boundary;this.pick=-1;
    this.marks=[];this.projected=[];
    this.userActive=0;
    this.space=new T.Scene();
    this.cam=new T.OrthographicCamera(-1,1,.5,-.5,.1,100);this.cam.position.z=9;
    this.sun=new T.DirectionalLight(0xffeece,3.98);this.sun.position.set(-.74,.45,.37);
    this.space.add(this.sun,new T.HemisphereLight(0xe5eef9,0x5a6778,.28));
    this.cached=new Map();
  }
  mount(mode=this.mode){
    this.mode=mode;this.drag=null;this.projected=[];
    const model=mode==='model',far=mode==='far',deep=mode==='deep';
    this.app.over.innerHTML=`<div class="modal lookMode ${model?'planetView':'dataView'}">
      ${renderHead(mode,this.app)}
      <div class="lookBody">
        <div id="lookField" aria-label="拖曳旋轉，使用滾輪或滑桿調整範圍">
          <canvas id="lookCanvas"></canvas>
          <div id="lookLoading" hidden>正在讀取星圖…</div>
          <div id="lookAim"></div>
        </div>
        <section class="lookReadout" id="readout"></section>
      </div>
      <footer class="lookFoot"><span>拖曳旋轉　·　${model?'滾輪縮放':'點選星點查看資料'}</span>
        <label for="scale">${model?'縮放':far?'範圍 Mpc':deep?'億光年':'範圍（光年）'}</label>
        <input id="scale" type="range" min="${model?57:far?10:6}" max="${model?186:far?300:deep?boundary:213}" value="${model?100:far?this.far:deep?this.deep:this.near}">
        <b id="range"></b> <button class="ghost" data-act="recenter">回正</button>
      </footer>
    </div>`;
    this.attach();
    if(model)this.body(this.id);
    else this.cloud(far,deep);
    this.dirty=true;
  }
  attach(){
    const el=byId('lookField');
    el.onpointerdown=e=>{
      if(e.button!==0)return;
      el.setPointerCapture(e.pointerId);
      this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:e.clientX,v:e.clientY};
    };
    el.onpointermove=e=>{
      const d=this.drag;if(!d||e.pointerId!==d.id)return;
      const dx=e.clientX-d.x,dy=e.clientY-d.y;
      this.userActive=performance.now();this.target=null;
      if(this.mode==='model'){
        this.lng-=dx*.0068/this.around;this.lat=clamp(this.lat+dy*.0068/this.around,-1.48,1.48);
      }else{
        this.yaw+=dx*.0054;this.tilt=clamp(this.tilt+dy*.0056,-1.49,1.49);
      }
      this.dirty=true;d.x=e.clientX;d.y=e.clientY;
    };
    el.onpointerup=e=>{
      const d=this.drag;this.drag=null;
      if(!d||Math.hypot(e.clientX-d.start,e.clientY-d.v)>7)return;
      const box=el.getBoundingClientRect();
      this.choose(e.clientX-box.left,e.clientY-box.top);
    };
    el.onpointercancel=()=>this.drag=null;
    el.onwheel=e=>{
      e.preventDefault();const slider=byId('scale');
      const k=this.mode==='model'?1:-1;slider.value=Number(slider.value)-Math.sign(e.deltaY)*k*7;
      slider.oninput();
    };
    const slider=byId('scale');
    slider.oninput=()=>{
      if(this.mode==='model')this.around=Number(slider.value)*.01;
      else if(this.mode==='catalog')this.near=Number(slider.value);
      else if(this.mode==='deep')this.deep=Number(slider.value);
      else this.far=Number(slider.value);
      this.dirty=true;
    };
  }
  body(id){
    const idx=models.findIndex(q=>q[0]===id);
    if(idx<0)return;
    this.id=id;this.target=null;this.focus=0;this.around=1;this.marks=[];
    this.lat=id==='earth'?.344:id==='saturn'?.386:-.12;
    this.lng=id==='earth'?-1.52:id==='moon'?.107:1.33;
    const a=models[idx];
    byId('scale').value=100;
    const list=models.map(([k,name],i)=>`<option value="${k}" ${id===k?'selected':''}>${num(i+1)}　${name}</option>`).join('');
    const events=id==='earth'?`<div class="crisisList"><strong>全球災情　/　2086</strong>${disasters.map(([n,t,x,y,c],i)=>`<button data-act="pin" data-value="${i}" aria-pressed="${i===this.focus}"><i style="background:${c}"></i>${n}<small>${t}</small></button>`).join('')}</div>`:'';
    byId('readout').innerHTML=`<div class="subhead"><i></i>${a[2]}　·　${num(idx+1)} / 11</div>
      <div class="switchBody">${iconButton('planetPrev','prev','上一個天體')}<select id="bodyPicker" aria-label="選擇天體">${list}</select>${iconButton('planetNext','next','下一個天體')}</div>
      <h2>${a[1]}</h2><div class="measurement">${a[3]?'直徑約 '+decimal(a[3],0)+' km':'NASA 概念模型'}</div>
      <p>${a[4]}</p>${events}
      <div class="source">NASA　/　${id==='moon'?'GSFC · LRO':id==='earth'?'EARTH OBSERVATORY':id==='mars'?'JPL-CALTECH':'VTAD'}</div>`;
    byId('bodyPicker').onchange=e=>this.body(e.target.value);
    const view=byId('lookLoading');
    if(!['earth','moon'].includes(id)&&!this.cached.has(id)){
      view.hidden=false;
      readGLB(id).then(mesh=>{
        const m=mesh.clone();this.cached.set(id,m);
        this.space.add(m);view.hidden=true;
      }).catch(()=>view.textContent='無法讀取天體，請切換其他項目。');
    }else view.hidden=true;
    this.dirty=true;
  }
  cycle(sign){
    const idx=models.findIndex(p=>p[0]===this.id);
    this.body(models[(idx+models.length+sign)%models.length][0]);
  }
  pin(i){
    this.focus=i;
    const q=disasters[i];
    const target=q[2]*DEG;
    this.target={x:this.lng+Math.atan2(Math.sin(target-this.lng),Math.cos(target-this.lng)),y:q[3]*DEG};
    document.querySelectorAll('[data-act=pin]').forEach(e=>e.setAttribute('aria-pressed',String(Number(e.dataset.value)===i)));
  }
  async cloud(far,deep){
    const load=byId('lookLoading');load.hidden=false;
    try{
      if(deep){
        if(!this.quasars)this.quasars=(await loadAsset('quasars')).map(parseQuasar);
      }else if(far){
        if(!this.galaxies)this.galaxies=(await loadAsset('galaxies')).map(parseGalaxy);
      }else if(!this.hosts){
        this.hosts=(await loadAsset('nearby')).map(parsePlanet);
        this.planets=new Map();
        this.hosts.forEach((s,index)=>s.bodies.forEach(world=>this.planets.set(world[0].toLowerCase(),{index,world})));
      }
      if(load!==byId('lookLoading'))return;
      this.data=deep?this.quasars:far?this.galaxies:this.hosts;
      this.pick=deep?this.quasars.length-1:far?this.galaxies.findIndex(q=>q.v>2400):this.planets.get('trappist-1 e').index;
      this.world=far||deep?null:this.planets.get('trappist-1 e').world;
      if(this.app.direction&&!this.directionSet){
        const i=this.data.findIndex(r=>r.name===this.app.direction[1]);
        if(i>=0){
          this.pick=i;this.world=this.data[i].bodies?.[0]||null;
          if(!far&&!deep){this.near=Math.min(213,Math.ceil(this.data[i].range*1.13));byId('scale').value=this.near}
          this.directionSet=true;
        }
      }
      load.hidden=true;
      const form=(far||deep)?`<button class="secondary" data-act="slice">${this.slice?'顯示完整球體':'檢視中央切面'}</button>`:
        `<div class="lookup"><input id="findBody" type="search" list="planetNames" placeholder="輸入行星名稱" autocomplete="off" aria-label="搜尋行星" maxlength="88">
          ${iconButton('lookup','next','尋找行星')}</div><datalist id="planetNames">${Array.from(this.planets.values()).map(({world})=>`<option value="${esc(world[0])}"></option>`).join('')}</datalist>
        <div class="bookmarks">${targets.map(n=>`<button data-act="find" data-value="${n}">${n}</button>`).join('')}</div>`;
      if(deep){
        byId('readout').innerHTML=`<div class="subhead"><i></i>MILLIQUAS　/　v8</div>
          <h2>${decimal(this.data.length,0)} 筆類星體</h2>
          <p>天藍到琥珀代表紅移由低到高。虛線為宇宙微波背景所在的尺度，最外圈標示模型估計的可觀測半徑，約 ${decimal(horizonGly*10)} 億光年。</p>
          ${form}<div id="reading"></div>
          <p class="source">HEASARC　/　Flesch 2023　·　星表抽樣與觀測方向有偏差，空白處不代表沒有天體。單位為今日共動距離。</p>`;
        this.reading();this.dirty=true;return;
      }
      byId('readout').innerHTML=`<div class="subhead"><i></i>${far?'2MASS REDSHIFT SURVEY':'NASA EXOPLANET ARCHIVE'}</div>
        <h2>${far?'42,729 個星系':'1,249 顆行星'}</h2>
        <p>${far?'紅移空間的星系分布。半徑為徑向速度除以 70 的近似值，單位為百萬秒差距。':'以太陽為中心，檢視 816 個已知有行星的近鄰恆星系。亮度僅供辨識。'}</p>
        ${form}<div id="reading"></div>
        <p class="source">${far?'HEASARC · 2MRS　/　近宇宙樣本':'NASA · PSCompPars　/　未確認宜居性'}</p>`;
      if(!far){
        byId('findBody').onkeydown=e=>{if(e.key==='Enter'){e.stopPropagation();this.lookup(e.target.value)}};
        byId('findBody').onchange=e=>this.lookup(e.target.value);
      }
      this.reading();this.dirty=true;
    }catch(e){load.textContent='星表讀取失敗。';console.warn(e)}
  }

  lookup(query){
    const key=query?.toLowerCase().trim();if(!key)return;
    const m=this.planets.get(key)||[...this.planets].find(([k])=>k.includes(key))?.[1];
    if(!m){this.app.toast('目前星表中找不到這顆行星');return}
    this.pick=m.index;this.world=m.world;
    this.near=Math.ceil(clamp(this.hosts[m.index].range*1.34,16,213));
    byId('scale').value=this.near;
    if(byId('findBody'))byId('findBody').value=this.world[0];
    this.reading();this.dirty=true;
  }
  reading(){
    const n=this.data?.[this.pick],far=this.mode==='far',read=byId('reading');
    if(!read||!n)return;
    const w=this.world;
    const pairs=this.mode==='deep'?[['紅移 z',decimal(n.z,4)],['共動距離',decimal(n.range,2)+' 億光年'],['回望時間',decimal(10*lookbackGyr(n.z),2)+' 億年'],['赤經 / 赤緯',decimal(n.ra,2)+'° / '+decimal(n.dec,2)+'°']]:far?[['推估半徑',decimal(n.range,2)+' Mpc'],['徑向速度',decimal(n.v,0)+' km/s'],['赤經',decimal(n.ra,3)+'°'],['赤緯',decimal(n.dec,3)+'°']]:
      [['距離',decimal(n.range,2)+' 光年'],['公轉週期',w[1]?decimal(w[1],2)+' 天':'尚無資料'],['相對地球受光量',w[2]==null?'尚無資料':decimal(w[2],3)+' 倍'],['母星溫度',n.temp?decimal(n.temp,0)+' K':'尚無資料']];
    read.innerHTML=`<strong>${esc(far||this.mode==='deep'?n.name:w[0])}</strong>${pairs.map(([key,value])=>`<div><span>${key}</span><b>${value}</b></div>`).join('')}`;
  }
  choose(x,y){
    let nearest=null,d=22;
    for(const q of this.projected){
      const r=Math.hypot(q.x-x,q.y-y);
      if(r<d){d=r;nearest=q.i}
    }
    if(nearest==null)return;
    if(this.mode==='model'){this.pin(nearest);return}
    this.pick=nearest;this.world=this.data[nearest].bodies?.[0];this.dirty=true;this.reading();
  }
  paint(w,h,c){
    const deep=this.mode==='deep',far=this.mode==='far'||deep;
    const radius=deep?this.deep:far?this.far:this.near;
    const cx=w*.5,cy=h*.5;
    const size=Math.min(w,h)*.437;
    c.clearRect(0,0,w,h);
    const drawCircle=(x,y,r,fill=false)=>{
      c.beginPath();c.arc(x,y,r,0,Math.PI*2);
      if(fill)c.fill();else c.stroke();
    };
    const cos=Math.cos(this.yaw),sin=Math.sin(this.yaw),ct=Math.cos(this.tilt),st=Math.sin(this.tilt);
    c.lineWidth=1;c.strokeStyle='#84cdef35';
    for(const k of [.25,.5,.75,1]){
      drawCircle(cx,cy,k*size);
      c.beginPath();c.ellipse(cx,cy,k*size,k*size*Math.max(.03,Math.abs(st)),0,0,Math.PI*2);c.stroke();
    }
    if(deep&&radius>=cmbGly*10){
      c.strokeStyle='#83cbfd9b';c.setLineDash([3,5]);drawCircle(cx,cy,cmbGly*10*size/radius);c.setLineDash([]);
      if(radius>=horizonGly*10){
        c.strokeStyle='#fbc87da8';drawCircle(cx,cy,horizonGly*10*size/radius);
        c.font='600 11px system-ui';c.fillStyle='#f5c88d';c.textAlign='center';
        c.fillText('可觀測半徑　'+decimal(horizonGly*10)+' 億光年',cx,Math.max(13,cy-size-8));
      }
    }
    if(!this.data||!byId('reading'))return;
    this.projected=[];
    const data=this.data;
    let selected=null;
    for(let i=0;i<data.length;i++){
      const q=data[i];if(q.range>radius)continue;
      const a=q.point,x=a[0]*cos-a[2]*sin,z=a[0]*sin+a[2]*cos;
      const yy=a[1]*ct-z*st,depth=(a[1]*st+z*ct)/radius;
      if(far&&this.slice&&Math.abs(depth)>.08)continue;
      const k=size/radius,px=cx+k*x,py=cy-k*yy;
      this.projected.push({x:px,y:py,i});
      if(this.pick===i)selected=[px,py];
      if(far){
        const s=deep?q.z>=6.2?2.7:.78+(.5+depth*.5)*.46:.89+(.5+depth*.5)*.73;
        c.globalAlpha=.72+depth*.19;
        c.fillStyle=deep?q.z>=6.2?'#fff6c2':q.z>3?'#ffa357':q.z>1.95?'#abc9ee':'#63c9ff':depth<-.13?'#6688b4':depth>.14?'#ffe0ac':'#bde5ff';
        c.fillRect(px,py,s,s);
      }else{
        const size=1.32+depth*.68;
        c.fillStyle=(q.temp||4400)<3990?'#ffbe89':(q.temp||4400)>5700?'#b5dbff':'#ffeec2';
        c.globalAlpha=.1;drawCircle(px,py,3.1*size,true);
        c.globalAlpha=.86;drawCircle(px,py,1.07*size,true);
      }
    }
    c.globalAlpha=1;c.textAlign='left';
    c.fillStyle='#ffd99b';drawCircle(cx,cy,3.21,true);
    c.font='600 12px system-ui';
    c.fillStyle='rgba(3,14,24,.8)';c.fillRect(cx+4,cy+2,far?45:30,16);
    c.fillStyle='#ffe4a8';c.fillText(far?'本星系':'太陽',cx+7,cy+14);
    if(selected){
      const [x,y]=selected;
      c.strokeStyle='#ffd491';c.lineWidth=1.35;drawCircle(x,y,7);
      c.setLineDash([5,3]);c.beginPath();c.moveTo(cx,cy);c.lineTo(x,y);c.stroke();c.setLineDash([]);
      const name=far?data[this.pick].name:this.world[0],fontWidth=c.measureText(name).width;
      const left=x+fontWidth+20>w&&x>=w*.5;
      c.textAlign=left?'right':'left';
      const x0=left?Math.max(fontWidth+7,x-11):Math.min(w-fontWidth-7,x+11),y0=clamp(y-15,17,h-16);
      c.fillStyle='rgba(3,14,24,.84)';c.fillRect(x0-(left?fontWidth+6:6),y0-13,fontWidth+12,19);
      c.fillStyle='#ffce82';c.fillText(name,x0,y0);
    }
    c.font='600 12px system-ui';c.textAlign='center';c.fillStyle='#a1c6de';
    c.fillText((far&&this.slice?'中央切面　·　':'')+decimal(this.projected.length,0)+(deep?' 筆類星體':far?' 個星系':' 個恆星系')+(selected?'':'　·　所選目標在範圍外'),cx,h-3);
  }
  drawPlanet(v,u,t,dt,b,c){
    const w=b.width,h=b.height,id=this.id,r=Math.min(w,h)*.403*(id==='saturn'?.604:1)*this.around;
    if(this.target){
      this.lng=approach(this.lng,this.target.x,5,dt);this.lat=approach(this.lat,this.target.y,5,dt);
    }else if(!this.drag&&id!=='earth'&&performance.now()-this.userActive>4400)this.lng+=.036*dt;
    const x=(b.left+w*.5-v.w*.5)/v.h,y=(v.h*.5-b.top-h*.5)/v.h;
    const drawAt=u.worldPos.value;
    u.gaze.value.set(this.lng*.11,this.lat*.13);
    u.sunDir.value.set(-.81,.48,.54);
    u.spin.value.set(this.lng/(2*Math.PI),0);
    u.latitude.value=-this.lat;
    if(id==='earth'){
      drawAt.set(x,y,r/v.h);u.crisis.value=1;
    }
    if(id==='moon'){
      u.satellite.value.set(x,y,r/v.h);
      u.moonSpin.value.set(this.lng/(2*Math.PI),-this.lat);
    }
    v.sky.draw(v.renderer);
    for(const [key,obj] of this.cached){
      obj.visible=key===id;if(!obj.visible)continue;
      const cam=this.cam;cam.left=-v.aspect/2;cam.right=v.aspect/2;cam.updateProjectionMatrix();
      obj.position.set(x,y,0);obj.scale.setScalar(r/v.h);
      obj.rotation.set(this.lat,-this.lng,id==='saturn'?.22:0,'ZXY');
      v.renderer.clearDepth();v.renderer.render(this.space,cam);
    }
    c.clearRect(0,0,w,h);this.projected=[];
    if(id!=='earth')return;
    const points=disasters.map(([name,cause,lon,lat,color],i)=>{
      const a=lon*DEG-this.lng,b=lat*DEG;
      const x=Math.sin(a)*Math.cos(b),y=Math.sin(b),z=Math.cos(a)*Math.cos(b);
      const visible=z*Math.cos(this.lat)+y*Math.sin(this.lat);
      const px=w*.5+x*r,py=h*.5-r*(y*Math.cos(this.lat)-z*Math.sin(this.lat));
      return {i,name,cause,color,x:px,y:py,visible};
    });
    for(const q of points.filter(q=>q.visible>.01)){
      this.projected.push({x:q.x,y:q.y,i:q.i});
      const on=q.i===this.focus;
      const pulse=.54+.45*Math.sin(t*2.4+q.i);
      c.strokeStyle=q.color;c.fillStyle=q.color;c.lineWidth=1.48;
      c.globalAlpha=.84;c.beginPath();c.arc(q.x,q.y,on?5.1:3.01,0,Math.PI*2);c.fill();
      c.globalAlpha=1.-pulse*.54;
      c.beginPath();c.arc(q.x,q.y,(on?11:5)+pulse*7,0,Math.PI*2);c.stroke();
      c.globalAlpha=1.;
      if(on){
        const x2=clamp(q.x+84,70,w-70),y2=clamp(q.y-47,23,h-20);
        c.moveTo(q.x,q.y);c.lineTo(x2,y2);c.stroke();
        c.fillStyle='#040d1aeb';c.fillRect(x2-62,y2-13,124,26);
        c.fillStyle=q.color;c.font='600 12px system-ui';c.textAlign='center';
        c.fillText(q.name+' · '+q.cause,x2,y2+4);
      }
    }
  }
  draw(v,dt){
    const el=byId('lookField'),canvas=byId('lookCanvas');
    if(!el||!canvas)return;
    const b=el.getBoundingClientRect(),w=b.width,h=b.height;
    const ratio=Math.min(devicePixelRatio,1.69);
    if(w<1||h<1)return;
    const c=canvas.getContext('2d');
    if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)){
      canvas.width=w*ratio;canvas.height=h*ratio;this.dirty=true;
    }
    c.setTransform(ratio,0,0,ratio,0,0);
    const t=v.time+=dt;
    const renderer=v.renderer;renderer.info.reset();renderer.clear();
    const u=v.sky.prepare(renderer,t);
    if(this.mode==='model'){
      this.drawPlanet(v,u,t,dt,b,c);
    }else{
      u.haze.value=.77;u.gaze.value.set(this.yaw*.34,-this.tilt*.25);v.sky.draw(renderer);
      if(this.dirty)this.paint(w,h,c);
    }
    const range=this.mode==='model'?Math.round(this.around*100)+'%':String(this.mode==='deep'?this.deep:this.mode==='far'?this.far:this.near);
    if(byId('range').textContent!==range)byId('range').textContent=range;
    this.dirty=false;
  }
}

