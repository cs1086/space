import {Sound} from '../audio.js';
import {ico} from '../ui/icons.js';

const key='lw.settings.v1';
function read(){
  try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
// The cockpit and the launch site share the same mute and music preferences.
export class Cabin{
  constructor(){
    const p=read();
    this.sound=new Sound({audio:p.audio!==false,music:p.music!==false,volume:Number.isFinite(p.volume)?Math.max(0,Math.min(1,p.volume)):.61});
    this.button=document.getElementById('sound');
    this.reflect();
    document.addEventListener('pointerdown',()=>this.wake(),{passive:true});
    document.addEventListener('keydown',()=>this.wake());
    document.addEventListener('visibilitychange',()=>this.sound.volume());
  }
  wake(){
    if(!this.sound.ctx||this.sound.ctx.state==='suspended')this.sound.wake();
  }
  reflect(){
    const on=this.sound.prefs.audio,b=this.button;
    b.setAttribute('aria-pressed',on);
    b.title=on?'關閉音效':'開啟音效';
    b.setAttribute('aria-label',b.title);
    b.innerHTML=ico(on?'audio':'silent');
  }
  toggle(){
    const p=this.sound.prefs;
    p.audio=!p.audio;
    try{localStorage.setItem(key,JSON.stringify({...read(),audio:p.audio}))}catch{}
    this.wake();this.sound.volume();this.reflect();this.play('ring');
  }
  play(id){
    if(document.hidden)return;
    this.sound.play(id);
  }
  tick(p,muted){
    const forward=p?.job,cruise=!!forward&&['jump','rift','go'].includes(forward.type);
    this.sound.update({self:{phase:cruise?'cruise':'cabin',speed:forward?.route?39:13,boost:!!forward?.route}},muted);
  }
  observe(prev,next){
    const a=prev?.me,b=next?.me;
    if(!a||!b||document.hidden)return;
    if(!prev.meta.winner&&next.meta.winner)return this.play('finish');
    if(b.rebuild&&!a.rebuild)return this.play('wreck');
    if(b.hp<a.hp)return this.play('impact');
    if(next.raid?.me&&prev.raid?.me&&next.raid.stage!==prev.raid.stage)
      return this.play(next.raid.stage==='duel'?'danger':'launch');
    if(next.raid?.me&&next.raid.round!==prev.raid?.round)return this.play('guard');
    if(b.job?.route&&a.job?.start!==b.job.start)return this.play('warp');
    if(b.job?.route?.hits>a.job?.route?.hits)return this.play('ring');
    if(b.paired&&!a.paired)return this.play('approach');
    if(a.job&&!b.job||b.site!==a.site)return this.play('dock');
    if(b.cargo>a.cargo||b.core>a.core)return this.play('supply');
    if(b.scanUntil>a.scanUntil)return this.play('scan');
    if(b.shield>a.shield)return this.play('guard');
    if(b.shoot>a.shoot){this.sound.noise(.31,1600,.8);this.sound.tone(369,.25,.34,0,44,'triangle')}
  }
}
