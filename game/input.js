import {clamp,emptyInput} from './core/world.js';
const keys={
  KeyB:'accept',KeyX:'dismiss',KeyM:'map',KeyQ:'mount',KeyE:'interact',KeyR:'fix',KeyI:'isolate',KeyF:'guide',KeyH:'hide',KeyV:'camera',
  KeyP:'pause',Escape:'escape',KeyC:'center',KeyL:'lobby'
};
const directions=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight'];
export class Inputs{
  constructor(app){
    this.app=app;
    this.held=new Set();this.fingers=new Map();this.touch=matchMedia('(pointer:coarse)').matches;
    this.x=0;this.z=0;this.resetCamera();
    document.body.classList.toggle('touchMode',this.touch);
    addEventListener('keydown',e=>this.key(e));
    addEventListener('keyup',e=>this.held.delete(e.code));
    addEventListener('blur',()=>this.clear());
    addEventListener('pointerdown',e=>this.down(e),{passive:false});
    addEventListener('pointermove',e=>this.move(e),{passive:false});
    for(const k of ['pointerup','pointercancel','lostpointercapture'])addEventListener(k,e=>this.up(e));
    addEventListener('contextmenu',e=>{if(app.state&&!app.overlay)e.preventDefault()});
    addEventListener('click',e=>{
      const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
      app.audio.wake();app.audio.play('tap');
      app.act(b.dataset.act,b.dataset.value,b.dataset.to);
      if(e.detail>0)b.blur();
    });
    addEventListener('input',e=>app.onInput(e.target));
    addEventListener('change',e=>app.onChange(e.target));
  }
  resetCamera(){this.yaw=0;this.pitch=.104;this.orbit=0;this.close=false}
  clear(){
    this.held.clear();this.fingers.clear();this.drag=null;this.x=this.z=0;
    const thumb=document.querySelector('.stick span');if(thumb)thumb.style.transform='';
    for(const b of document.querySelectorAll('.pushed'))b.classList.remove('pushed');
  }
  key(e){
    const app=this.app;
    if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
    const tag=e.target.tagName;
    if(tag==='INPUT'||tag==='SELECT'||tag==='TEXTAREA'){
      if(e.key==='Escape')app.act('escape');
      if(e.key==='Enter'&&e.target.id==='roomCode')app.act('join');
      return;
    }
    if((e.code==='Space'||e.code==='Enter')&&tag==='BUTTON')return;
    if(e.code==='Tab')return;
    const key=keys[e.code],hotkey=/^Digit[1-6]$/.test(e.code);
    if(!(key||directions.includes(e.code)||hotkey||e.code==='Enter'))return;
    if(app.state&&directions.includes(e.code)&&!app.overlay)e.preventDefault();
    if(e.repeat)return;
    app.audio.wake();
    if(key==='escape'){app.act('escape');return}
    if(app.overlay){
      if(key==='map'&&app.overlay==='map')app.act('close');
      if(key==='pause'&&app.overlay==='pause')app.act('close');
      return;
    }
    if(!app.state){
      if(e.code==='Enter')app.act('start');
      if(key==='lobby')app.act('lobby');
      if(hotkey&&['1','2','3'].includes(e.key))app.act('mode',['practice','sprint','expedition'][Number(e.key)-1]);
      return;
    }
    const p=app.state.self;
    if(key)app.act(key);
    else if(hotkey&&p.phase==='fit')app.act('slot',e.code.at(-1));
    else if(e.code==='Enter'&&!app.state.ended){
      if(p.phase==='fit')app.act('launch');
      if(p.phase==='crash')app.act('respawn');
      if(p.phase==='ground'||p.phase==='station')app.act('interact');
    }else this.held.add(e.code);
  }
  down(e){
    const el=e.target,app=this.app;
    if(e.pointerType==='touch'&&!this.touch){this.touch=true;document.body.classList.add('touchMode')}
    app.audio.wake();
    const stick=el.closest('[data-stick]'),hold=el.closest('[data-hold]');
    const capture=target=>{try{target.setPointerCapture(e.pointerId)}catch{}};
    if(stick||hold){
      e.preventDefault();capture(stick||hold);
      if(stick){
        const box=stick.getBoundingClientRect();
        this.fingers.set(e.pointerId,{key:'stick',el:stick.children[0],ox:box.x+box.width*.5,oy:box.y+box.height*.5,r:box.width*.342});
        this.move(e);
      }else{
        this.fingers.set(e.pointerId,{key:hold.dataset.hold,el:hold});hold.classList.add('pushed');
      }
      return;
    }
    if(app.overlay||!app.state||app.state.ended||el.closest('button,input,select,a,.pane,.modal')||e.button!==0)return;
    const phase=app.state.self.phase;
    if(!['ground','fit','station','ascend'].includes(phase))return;
    this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,phase};capture(el);
  }
  move(e){
    const app=this.app;
    if(app.v){app.v.pointerX=e.clientX/app.v.w-.5;app.v.pointerY=e.clientY/app.v.h-.5}
    const q=this.fingers.get(e.pointerId);
    if(q?.key==='stick'){
      e.preventDefault();
      const x=e.clientX-q.ox,z=q.oy-e.clientY,r=Math.max(q.r,Math.hypot(x,z));
      this.x=x/r;this.z=z/r;
      q.el.style.transform=`translate(${this.x*q.r}px,${-this.z*q.r}px)`;
      return;
    }
    const d=this.drag;if(!d||e.pointerId!==d.id)return;
    const rate=app.prefs.sensitivity*.0041;
    const x=e.clientX-d.x,y=e.clientY-d.y;
    if(d.phase==='ground'){
      this.yaw-=x*rate;
      this.pitch=clamp(this.pitch-y*rate,-1.03,1.32);
    }else if(d.phase==='fit'||d.phase==='station')this.orbit-=x*rate;
    else this.orbit=clamp(this.orbit-x*rate,-.67,.67);
    d.x=e.clientX;d.y=e.clientY;
  }
  up(e){
    if(this.drag?.id===e.pointerId)this.drag=null;
    const q=this.fingers.get(e.pointerId);
    if(!q)return;
    if(q.key==='stick'){this.x=this.z=0;q.el.style.transform=''}
    else q.el.classList.remove('pushed');
    this.fingers.delete(e.pointerId);
  }
  sample(phase){
    if(this.app.overlay||!this.app.state||this.app.state.ended)return emptyInput();
    const down=code=>Number(this.held.has(code)),press=key=>[...this.fingers.values()].some(f=>f.key===key);
    let x=this.x+down('KeyD')+down('ArrowRight')-down('KeyA')-down('ArrowLeft');
    let z=this.z+down('KeyW')+down('ArrowUp')-down('KeyS')-down('ArrowDown');
    if(phase==='ground'){
      const a=this.yaw;
      [x,z]=[Math.cos(a)*x-Math.sin(a)*z,Math.sin(a)*x+Math.cos(a)*z];
    }
    const toValue=k=>Math.abs(k)<.076?0:Math.round(clamp(k,-1,1)*100)/100;
    return {x:toValue(x),z:toValue(z),boost:!!(down('ShiftLeft')||down('ShiftRight')||press('boost')),brake:!!(down('Space')||press('brake'))};
  }
}
