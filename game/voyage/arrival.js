import {webEdition,voyageLabel} from '../edition.js';
import {textures} from '../graphics/assets.js';
import {Weather} from '../graphics/weather.js';
import {Landing} from '../graphics/landing.js';
import {expeditionFlag} from '../graphics/standard.js';
import {pilot} from '../graphics/crew.js';
import {clamp} from '../core/world.js';
import {nameOf,button,pair,number,section} from './components.js';
import {GOAL,DAY,code,playTime} from './shared.js';
import {lastReport} from './replay.js';

export class Arrival{
  constructor(v){
    this.v=v;
    textures('surface',true).then(data=>{
      this.land=new Landing(v,false,{data,weather:new Weather()});
    }).catch(()=>{});
  }
  paint(g,t,dt){
    const v=this.v,renderer=v.renderer,u=v.sky.prepare(renderer,t);
    if(!this.land){
      u.mode.value=3;u.planet.value.set(.19,-.36,.72);
      u.high.value=.71;v.sky.draw(renderer);return;
    }
    const id=(g.world.meta.winner-1)%8;
    if(!this.walker){
      const m=this.walker=pilot(id);
      this.land.scene.add(m);this.start=t;
      this.flag=expeditionFlag(this.land.scene,id);
    }
    const elapsed=v.reduce?16:t-this.start;
    const x=clamp(elapsed/6.5,0,1);
    const p={id,phase:x<1?'land':'dock',x:0,z:0,h:53*(1-x)**2,vx:0,vz:0,guard:true,parts:['tank','cell']};
    const walk=clamp((elapsed-6.6)/4.3,0,1);
    const m=this.walker;
    m.visible=walk>0;m.position.set(1.51+walk*6.27,.04,-3.62-1.94*walk);
    m.rotation.y=-1.27+.42*clamp((elapsed-13.1)/1.32,0,1);
    const reach=clamp((elapsed-10.38)/.47,0,1)*clamp((13.66-elapsed)/.68,0,1);
    m.animate(elapsed*.71,walk<1?3.1*Math.min(1,18*(1-walk),18*walk):0,reach);
    this.flag(elapsed,elapsed,m.position.x,m.position.z);
    const ceremony={sweep:clamp(elapsed/13,0,1),time:elapsed};
    this.land.show({self:p},dt,u,{ceremony});
  }
}
function duration(g){
  const {epoch,finish,period}=g.world.meta;
  return 1+Math.floor((finish-epoch)/period);
}
export function memorialMetrics(g){
  const team=g.world.players,total=key=>team.reduce((s,r)=>s+(r[key]||0),0);
  return [['遠征天數',duration(g)],['船長',team.length],['領地',total('lands')],['擊毀',total('kills')],['重建',total('deaths')],['公開失信',total('broken')]]
    .map(([title,v])=>`<div class="metric"><span>${title}</span><div><b>${number(v)}</b></div></div>`).join('');
}
export function arrivalDeck(g){
  const id=g.world.meta.winner;
  return `<div class="commemoration">
    <small>${g.training?'演習完成':('遠征第 '+number(duration(g))+' 天')}　/　${code(GOAL)}</small>
    <h2>雲岬，<br>人類的新家。</h2>
    ${button('captain',id,'首位著陸　'+nameOf(g,id)+' ↗','ghost')}
  </div>`;
}
export function finale(g){
  const m=g.world.meta,champ=m.winner,me=champ===g.me.id;
  const fleet=g.world.players,colonies=g.world.estates.filter(n=>n.owner).length;
  const record=fleet.find(q=>q.id===champ);
  const links=g.state.relationships.filter(t=>t.actor===champ||t.other===champ);
  const them=links.find(q=>q.actor===champ),you=links.find(q=>q.other===champ);
  let trace='';
  if(!me&&you?.helps)trace='你曾救過這位開拓者 '+you.helps+' 次。';
  else if(!me&&them?.helps)trace='這位開拓者曾在危急時出手救你。';
  if(!me&&them?.steals)trace+='你們也曾因背叛決裂。';
  if(!me&&them?.kills)trace+='你的飛船曾被對方擊毀 '+them.kills+' 次。';
  return `<div class="eyebrow">${g.training?'演習結果':webEdition?'個人結局':'全服結局'}　/　${code(GOAL)}</div>
    <h2>${me?'你率先著陸了':'移居地已確認'}</h2>
    <p>${nameOf(g,champ)} 在第 ${number(duration(g))} 天降落雲岬。座標已傳回每艘船，這次遠征到此結束。</p>
    ${trace?`<p class="note">${trace}</p>`:''}
    <div class="summaryGrid">${pair('參與船長',fleet.length+' 人')}${pair('人類領地',colonies+' 顆')}
      ${pair('救援行動',number(fleet.reduce((t,p)=>t+(p.history?.helps||0),0))+' 次')}
      ${pair('摧毀飛船',number(fleet.reduce((t,p)=>t+p.kills,0))+' 艘')}</div>
    ${g.memorial?section(`<b>開拓者紀錄</b>${pair('遊玩時數',playTime(record?.played||0))}
      ${pair('持有領地',number(record?.lands||0)+' 顆')}${pair('公開失信',number(record?.broken||0)+' 次')}`):section(`<b>${me?'你的航行紀錄':'你最遠抵達 '+code(g.me.best)}</b>
      ${pair('遊玩時數',playTime(fleet.find(p=>p.id===g.me.id)?.played||0))}
      ${pair('重建飛船',g.me.deaths+' 次')}
      ${pair('開拓者的公開失信',number(record?.broken||0)+' 次')}`)}
    <div class="stack">
      ${!g.memorial&&champ!==g.me.id?button('shared',champ,'我和開拓者的往事　↗','mild'):''}
      ${button('tab','ranking','查看最終排行榜','main')}
      ${button('tab','events','回顧宇宙廣播')}
      ${button('captain',champ,'查看開拓者檔案')}
      ${lastReport(g)?button('report','','回顧首領戰報'):''}
      ${g.training?`<a href="voyage/" class="mild">返回${voyageLabel}</a>`:''}</div>`;
}
