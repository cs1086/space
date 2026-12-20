import {voyageLabel} from '../edition.js';
import {exercises,trainingPath,isBoss} from './exercises.js';
import {button} from './components.js';
import {lastReport} from './replay.js';

export function menu(g){
  const entries=Object.entries(exercises);
  const card=([key,lesson])=>`<a class="lesson ${g.training===key?'again':''}" href="${trainingPath(key)}">
     <b>${g.training===key?'重來　':''}${lesson.title}　↗</b><span>${lesson.sub}</span></a>`;
  return `<p>這裡的船長由電腦操控。每次演習都有自己的宇宙和資源，不計入${voyageLabel}。重新整理、離開或斷線會重設演習。</p>
    <div class="lessonGrid">${entries.slice(0,7).map(card).join('')}</div>
    <h3>高難度首領</h3><div class="lessonGrid">${entries.slice(7).map(card).join('')}</div>
    <div class="stack">${g.training?`<a class="main" href="voyage/">返回${voyageLabel}　→</a>`:button('close','','返回','secondary')}</div>`;
}
function outcome(g){
  const p=g.me,k=g.training;
  const last=[...g.book.values()].sort((a,b)=>b.seq-a.seq);
  if(isBoss(k))return lastReport(g)?.text;
  if(k==='pact')return last.find(e=>e.kind==='betray'||e.kind==='trust'||e.kind==='loss')?.text;
  if(k==='watch')return last.find(e=>e.kind==='betray'||e.kind==='trust')?.text;
  if(k==='mercy'){
    const amends=last.find(e=>e.kind==='mercy'||e.kind==='bounty'||e.actor===2&&e.kind==='help');
    if(amends)return amends.text;
  }
  if(k==='convoy'&&g.world.box?.paid===p.id)return '方舟黑盒已送達，酬勞結清。';
  if(k==='ambush'&&p.kills)return '已擊毀海盜。趁殘骸還在，盡快打撈並回港交貨。';
  if(p.deaths)return '這趟飛行已損毀，你可以重建飛船，或重選演習。';
}
export function briefing(g){
  const k=g.training;
  if(!k||g.world.meta.winner||g.me.paired||g.me.raid&&g.state.raid?.stage!=='gather')return '';
  const ex=exercises[k],done=outcome(g);
  const watch=k==='watch'&&!done&&!g.state.watch.some(w=>w.signed);
  return `<section class="exercise"><div class="brief">
      <strong>演習　/　${ex.title}</strong>${button('lessons','','選單','ghost')}</div>
      <p>${done||ex.goal}</p>
      ${k==='mercy'?button('captain',2,done?'回顧與白鯨的經歷':'查看白鯨的賠償','mild'):''}
      ${watch?button('watchList','','查看守港委託','mild'):''}
      ${done?`<div class="responses"><a href="${trainingPath(k)}" class="mild">再來一次</a>
        <a href="voyage/" class="secondary">${voyageLabel} ↗</a></div>`:''}</section>`;
}
