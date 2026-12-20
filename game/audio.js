import {clamp} from './core/world.js';
// Mix quiet cabin noise, drive harmonics and short UI tones without audio downloads.
export class Sound{
  constructor(prefs){
    this.prefs=prefs;this.lastFoot=0;this.nextNote=0;this.chord=0;this.bet=0;this.muted=false;
  }
  wake(){
    if(!this.prefs.audio)return;
    try{
      if(!this.ctx){
        const AudioEngine=globalThis.AudioContext||globalThis.webkitAudioContext;
        if(!AudioEngine)return;
        const c=this.ctx=new AudioEngine();
        this.main=c.createGain();this.main.connect(c.destination);
        this.main.gain.value=0;
        const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate);
        const values=b.getChannelData(0);let l=0;
        for(let i=0;i<values.length;i++){
          const w=Math.random()*2-1;l=l*.75+w*.25;values[i]=l;
        }
        this.buf=b;
        const noise=c.createBufferSource();noise.buffer=b;noise.loop=true;
        this.filter=c.createBiquadFilter();this.filter.type='lowpass';this.filter.frequency.value=180;
        this.wind=c.createGain();this.wind.gain.value=0;
        noise.connect(this.filter);this.filter.connect(this.wind);this.wind.connect(this.main);noise.start();
        this.tones=[];
        for(const f of [46,91.7,137.58]){
          const wave=c.createOscillator();wave.type='sine';wave.frequency.value=f;
          const amp=c.createGain();amp.gain.value=0;wave.connect(amp);amp.connect(this.main);wave.start();
          this.tones.push({wave,amp,f});
        }
      }
      if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});
      this.volume();
    }catch{this.muted=true}
  }
  volume(){
    if(!this.ctx||this.muted)return;
    const k=(this.prefs.audio&&!document.hidden?this.prefs.volume*.51:0);
    this.main.gain.setTargetAtTime(k,this.ctx.currentTime,.046);
  }
  tone(hz,length,amp,delay=0,end=hz,shape='sine',attack=.016){
    const c=this.ctx;if(!c||!this.prefs.audio||this.muted)return;
    const source=c.createOscillator(),gain=c.createGain();
    const t=c.currentTime+delay,stop=t+Math.max(.03,length);
    source.type=shape;source.frequency.setValueAtTime(hz,t);
    source.frequency.exponentialRampToValueAtTime(Math.max(1,end),stop);
    gain.gain.setValueAtTime(.00005,t);gain.gain.exponentialRampToValueAtTime(Math.max(amp,.0001),t+attack);
    gain.gain.exponentialRampToValueAtTime(.00004,stop);
    source.connect(gain);gain.connect(this.main);source.start(t);source.stop(stop+.02);
  }
  noise(duration,freq,amp){
    const c=this.ctx;if(!c||!this.prefs.audio||this.muted)return;
    const t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain();
    s.buffer=this.buf;f.type='lowpass';f.frequency.value=freq;
    v.gain.value=amp;v.gain.exponentialRampToValueAtTime(.0001,t+duration);
    s.connect(f);f.connect(v);v.connect(this.main);s.start(t);s.stop(t+duration);
  }
  play(code){
    switch(code){
      case 'tap':this.tone(487,.073,.097,0,382);break;
      case 'ring':this.tone(586,.177,.145,0,884);this.tone(1174,.33,.087,.076);break;
      case 'warp':case 'rift':
        this.tone(44,1.6,.25,0,190);this.tone(91,1,.19,.14,660);this.noise(1.44,1171,.48);break;
      case 'launch':
        this.tone(81,.8,.26,0,26);this.tone(120,.7,.14,.05,53);
        this.noise(1.37,1600,1.43);break;
      case 'guard':this.tone(506,.37,.14,0,82,'triangle');break;
      case 'supply':case 'scan':case 'dock':
        [369.99,493.88,739.99].forEach((f,i)=>this.tone(f,.39,.118,.08*i));break;
      case 'impact':case 'wreck':
        this.noise(.81,2113,1.29);this.tone(127,.76,.37,0,19,'triangle');break;
      case 'danger':
        for(let i=0;i<2;i++)this.tone(313,.218,.121,i*.24,224,'triangle');
        break;
      case 'approach':this.tone(370,.58,.12,0,261);break;
      case 'finish':[293.66,369.99,440,587.33,739.99,880].forEach((f,i)=>this.tone(f,1.64,.124,.124*i));break;
      default:this.tone(635,.113,.063);
    }
  }
  update(g,stop){
    if(!this.ctx||this.muted||!this.prefs.audio)return;
    const t=this.ctx.currentTime;
    if(this.bet>t)return;this.bet=t+.063;
    const p=stop?null:g?.self,phase=p?.phase;
    const force=phase==='ascend'?.65+p.engine*.35:phase==='ground'?p.car?.31:.19:phase==='cruise'?p.boost?.59:.33:phase==='land'?p.guard?.50:.22:.063;
    this.filter.frequency.setTargetAtTime(phase==='ground'?(p.car?412:1356):phase==='ascend'?720:p?.boost?728:360,t,.15);
    this.wind.gain.setTargetAtTime(Math.min(.55,force*force*.8),t,.15);
    const freq=phase==='cruise'?.6+p.speed*.015:phase==='ascend'?1+p.engine:phase==='ground'?p.car?.6+p.speed*.071:.22:1;
    for(const {wave,amp,f} of this.tones){
      wave.frequency.setTargetAtTime(f*freq,t,.23);
      amp.gain.setTargetAtTime(force*.057*60/f,t,.16);
    }
    if(p&&phase==='ground'&&!p.car&&p.speed>1.3&&t>=this.lastFoot){
      this.lastFoot=t+clamp(1.67/p.speed,.27,.57);
      this.noise(.138,494,.294);this.tone(87,.168,.055,0,33);
    }
    if(!stop&&this.prefs.music&&t>this.nextNote){
      this.nextNote=t+3.87;
      const chords=[[110,164.81,246.94,329.63],[98,146.83,220,293.66],[73.42,146.83,185,329.63],[82.41,123.47,185,246.94]];
      const chord=chords[(Math.floor(this.chord/2))%4];
      chord.forEach((n,i)=>this.tone(n,8.1,.024+i*.0029,i*.24,n*(i%2?1.003:.996),'sine',1.28));
      this.tone(chord[(this.chord++)%4]*2,4.32,.036,1.6);
    }
  }
}
