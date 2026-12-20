import * as T from 'three';
import {Landing} from './landing.js';
import {Earth} from './earth.js';
import {Orbit} from './orbit.js';
import {textures,textureBudget} from './assets.js';
import {makeShip} from './ship.js';
import {clamp,approach,mix} from '../core/world.js';

import {lighting} from './kit.js';
import {DeepSpace} from './space.js';
function softbox(){
  const c=document.createElement('canvas');c.width=256;c.height=128;
  const ct=c.getContext('2d'),g=ct.createLinearGradient(0,0,0,128);
  g.addColorStop(0,'#26314c');g.addColorStop(.49,'#232842');g.addColorStop(.52,'#070919');
  g.addColorStop(.75,'#7a9ebb');g.addColorStop(1,'#283041');ct.fillStyle=g;ct.fillRect(0,0,256,128);
  ct.fillStyle='#b3d9ff';ct.fillRect(10,42,55,12);ct.fillRect(120,30,46,4);
  ct.fillStyle='#ffeed7';ct.fillRect(192,16,17,21);ct.fillRect(173,18,9,21);
  const tex=new T.CanvasTexture(c);tex.mapping=T.EquirectangularReflectionMapping;tex.colorSpace=T.SRGBColorSpace;
  return tex;
}
export class Screen{
  constructor(canvas,quality='auto',viewport=null){
    this.viewport=viewport;
    this.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'});
    const r=this.renderer;
    r.outputColorSpace=T.SRGBColorSpace;r.autoClear=false;
    r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.03;
    r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
    r.info.autoReset=false;
    this.limit=1950000;this.quality=quality;this.resize();
    this.cam=new T.PerspectiveCamera(38,this.aspect,.1,3000);
    this.env=softbox();
    this.titleScene=new T.Scene();this.titleScene.environment=this.env;
    this.titleScene.environmentIntensity=.84;
    this.titleLight=lighting(this.titleScene);
    this.titleShip=makeShip();this.titleScene.add(this.titleShip);
    const k=this.titleLight.key;
    k.position.set(-22,16,-8);k.castShadow=true;k.shadow.mapSize.set(1024,1024);
    Object.assign(k.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:5,far:58});
    k.shadow.normalBias=.03;k.shadow.bias=-.00016;
    this.titleLight.hemi.intensity=.95;this.titleLight.edge.intensity=1.4;
    this.titleShip.setParts(['tank','cell']);
    this.time=0;this.last='';this.loaded=false;
    this.pointerX=0;this.pointerY=0;
    this.panX=0;this.panY=0;
  }
  async init(){
    this.configureTextures();
    const maps=await textures('earth');
    this.sky=new Orbit(maps);
    this.sky.ready.catch(console.warn);
    if(this.highRes())this.sky.detail(true).catch(console.warn);
    this.loaded=true;
  }
  loadSurface(){
    if(!this.shore)this.shore=new Earth(this);
    return this.shore.ready;
  }
  land(moon){
    if(moon)return this.luna||=new Landing(this,true);
    return this.arrival||=new Landing(this,false);
  }
  space(){
    if(!this.transit)this.transit=new DeepSpace(this,this.shore.data);
    return this.transit;
  }
  highRes(){
    return this.quality==='high'||(this.quality==='auto'&&this.w>800&&!matchMedia('(pointer:coarse)').matches);
  }
  resize(){
    const w=this.viewport?.clientWidth||innerWidth,h=Math.max(1,this.viewport?.clientHeight||innerHeight);
    this.w=w;this.h=h;this.aspect=w/h;this.vertical=w/h<.91;
    const pixels=this.quality==='high'?3700000:this.quality==='low'?720000:this.limit;
    this.dpr=Math.min(devicePixelRatio,2,Math.sqrt(pixels/(w*h)));
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(w,h,false);
  }
  configureTextures(){
    const compact=matchMedia('(pointer:coarse)').matches||this.w<760;
    this.compact=this.quality==='low'||(compact&&this.quality!=='high');
    const max=this.compact?2048:compact?4096:8192;
    textureBudget(Math.min(this.renderer.capabilities.maxTextureSize,max));
  }
  updateQuality(q){
    this.quality=q;this.resize();this.configureTextures();
    if(this.sky)this.sky.detail(this.highRes()).catch(console.warn);
  }
  // px/py specify the desired screen position of the camera's optical axis.
  camera(fov,px=.5,py=.5,near=.12,far=3500){
    const c=this.cam;
    c.near=near;c.far=far;c.fov=fov;
    c.setViewOffset(this.w,this.h,this.w*(.5-px),this.h*(.5-py),this.w,this.h);
    return c;
  }
  title(u,t,dt){
    const s=this.titleShip,v=this.vertical,a=this.aspect;
    const x=this.panX=approach(this.panX,this.pointerX,3,dt);
    const y=this.panY=approach(this.panY,this.pointerY,3,dt);
    const wide=clamp(a,1.14,2.06);
    u.worldPos.value.set(v?.23:wide*.323+x*.011,v?.136:-.166-y*.01,v?.35:.633);
    u.spin.value.set(-.255-t*.00058,-.13);
    u.sunDir.value.set(-.91,.52,.025);
    u.high.value=v?.42:.79;
    u.gaze.value.set(x*.033+t*.00095,-y*.023);
    if(this.sky.moon)u.satellite.value.set(v?-.152:.003*wide,v?.32:.333,v?.026:.042);
    s.scale.setScalar(1);
    s.rotation.set(.038+Math.sin(t*.37)*.024,0,.224+Math.sin(t*.32)*.026);
    s.position.set(0,.26*Math.sin(t*.53),0);
    const c=this.camera(v?46:36,v?.557:.695,v?.286:.474);
    const r=(v?24.8/Math.max(.4,a):30.7*1.57/wide);
    const angle=-.93+Math.sin(t*.16)*.085+x*.10;
    c.position.set(Math.sin(angle)*r,r*(.41+.046*Math.sin(t*.31)+y*.08),Math.cos(angle)*r);
    c.lookAt(0,0,0);
    s.run(t,.78);
    this.sky.draw(this.renderer);this.foreground(this.titleScene);
  }
  foreground(scene){
    this.renderer.clearDepth();this.renderer.render(scene,this.cam);
  }
  draw(state,dt,controls={}){
    if(!this.loaded)return;
    const t=this.time+=dt;
    const r=this.renderer;
    r.info.reset();r.clear();
    const u=this.sky.prepare(r,t);
    if(!state)this.title(u,t,dt);
    else if(state.self.phase==='land'||state.self.phase==='winner'||(state.self.phase==='station'&&state.self.node==='moon'))this.land(state.self.node==='moon').show(state,dt,u,controls);
    else if(state.self.phase==='cruise'||state.self.phase==='station')this.space().show(state,dt,u,controls);
    else if(this.shore?.site)this.shore.show(state,dt,u,controls);
    this.last=state?.self.phase||'';
  }
}

