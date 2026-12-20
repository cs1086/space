import {roles,moves} from './encounter.js';
import {site,code} from './shared.js';
import {nameOf,button} from './components.js';
import {esc} from '../ui/icons.js';
export const linked=(e,id)=>e.target===id||e.actor===id||e.participants?.includes(id);
export function lastReport(g){
  let newest=null;
  for(const e of g.book.values())if(e.recap&&(!newest||e.seq>newest.seq))newest=e;
  return newest;
}
export function afterAction(g,e){
  const flight=site(e.sector,e.site);
  return `<div class="brief"><b class="blue">${code(e.sector)}　${flight.title}</b>
    <span>廣播 #${e.seq}</span></div>
    <p>${esc(e.text)}</p>${e.assisted?'<small>含電腦補位，擊毀電腦不列入排行榜。</small>':''}
    <div class="responses">${e.participants.map(id=>button('captain',id,
      (id===e.winner?'★ ':'')+nameOf(g,id)+' ↗',id===e.winner?'mild':'secondary')).join('')}</div>
    ${e.recap.map(round=>{
      const fight=round.stage==='duel';
      const actions=round.actions.map(row=>{
        const fail=row.pledge!=null&&row.supplied<row.pledge;
        const title=fight?(moves[row.move]||'未出手')+(row.target?' → '+nameOf(g,row.target):''):
          (roles[row.role]||'未出手')+(row.pledge!=null?'　承諾 '+row.pledge:'')+'　交付 '+row.supplied;
        return `<div class="debrief"><b class="${row.id===g.me.id?'gold':''}">${nameOf(g,row.id)}</b>
          <span class="${fail?'red':''}">${title}${fail?'　失信':''}</span>
          <small class="${row.after?'':'red'}">${row.before} → ${row.after?row.after+'%':'損毀'}</small></div>`;
      }).join('');
      return `<section class="section"><div class="eyebrow">${fight?'逃生艙決鬥':'合作破盾'}　/　第 ${round.round} 輪</div>
        ${actions}${round.lines.map(line=>'<p>'+esc(line)+'</p>').join('')}</section>`;
    }).join('')}
    <div class="stack">${button('planPoint',e.sector+'-'+e.site,'回到事件座標　↗','secondary')}</div>`;
}
