import {button,nameOf} from './components.js';

const tag=(g,id)=>'<b>'+nameOf(g,id)+'</b>';
const status={refused:'對方已婉拒',exposed:'提案已曝光',pending:'等候回覆'};
export function privateChannel(g){
  const a=g.state.raid,p=g.me,team=a.members.filter(m=>m.live),mine=a.me.plots||[];
  if(a.stage!=='duel'||team.length<3)return '';
  const active=mine.find(d=>d.status==='signed');
  const notices=(a.alerts||[]).map(line=>'<p class="red">'+line+'</p>').join('');
  if(active){
    const other=active.from===p.id?active.to:active.from;
    const following=['pierce','shot'].includes(g.orders.move)&&g.orders.target===active.target;
    return notices+`<div class="whisper">與 ${tag(g,other)} 約定集火 ${tag(g,active.target)}
      <p class="${following?'mint':'red'}">${following?'已瞄準約定目標，記得送出指令。':'這樣會失信，對方可出資懸賞。'}</p>
      ${!following?button('target',active.target,'瞄準約定目標','mild'):''}</div>`;
  }
  const invite=mine.filter(d=>d.to===p.id&&d.status==='pending');
  const out=mine.find(d=>d.from===p.id);
  const pages=invite.map(d=>`<div class="whisper">密訊　${tag(g,d.from)} 邀你一起打 ${tag(g,d.target)}
    <div class="responses">${button('plotYes',d.from,'答應','mild')}${button('plotNo',d.from,'婉拒','secondary')}${button('plotExpose',d.from,'揭穿','hostile')}</div></div>`).join('');
  if(out)return notices+pages+`<p class="gold">邀 ${nameOf(g,out.to)} 圍攻 ${nameOf(g,out.target)}　·　${status[out.status]}</p>`;
  return notices+pages+button('plotMenu','','提議聯手攻擊　·　本輪密約','secondary');
}
export function plotClick(g,key,v){
  if(!key.startsWith('plot'))return false;
  const a=g.state.raid,p=g.me,d=document.getElementById('dialog');
  if(!a?.me||a.stage!=='duel'){d.close();return true}
  const turn=g.orderKey;
  const options=a.members.filter(m=>m.live&&m.id!==p.id);
  const choices=(kind,ignore=0)=>`<div class="responses">${options.filter(t=>t.id!==ignore).map(t=>button(kind,ignore?ignore+'.'+t.id:t.id,nameOf(g,t.id))).join('')}</div>`;
  const tell=`<p>每輪限一份密約。雙方都要另外送出開火或穿盾炮，瞄準同一人。改打別人、防禦、搶艙或沒出手，都會留下失信紀錄，對方可以懸賞。</p>`;
  const offer=a.me.plots.find(r=>r.from===+v&&r.to===p.id&&r.status==='pending');
  if(key==='plotMenu'){
    g.plotTurn=turn;
    g.modal('選擇密談對象',`<p>誰值得你信任？對方能答應、婉拒，或把提案公開給所有人。</p>${choices('plotWith')}${tell}`);
  }else if(key==='plotWith'&&g.plotTurn===turn){
    g.modal('邀請 '+nameOf(g,+v)+' 集火',`<p>選擇本輪的攻擊目標，點擊後立刻送出密訊。</p>${choices('plotAim',+v)}${tell}`);
  }else if(key==='plotAim'&&g.plotTurn===turn){
    const [ally,target]=v.split('.').map(Number);
    d.close();g.command('conspire',{with:ally,target,turn});
  }else if(key==='plotYes'&&offer){
    g.plotTurn=turn;
    g.modal('約定攻擊 '+nameOf(g,offer.target),tell+`<div class="stack">${button('plotSign',v,'同意密約，另行下令','main')}${button('close','','取消')}</div>`);
  }else if(key==='plotExpose'&&offer){
    g.plotTurn=turn;
    g.modal('當眾揭穿',`<p>宇宙廣播會公布 ${tag(g,+v)} 邀請你攻擊 ${tag(g,offer.target)}，目標將收到通知。</p>
      <div class="stack">${button('plotShow',v,'公開這封密訊','hostile')}${button('close','','取消')}</div>`);
  }else if(offer&&(key==='plotNo'||g.plotTurn===turn)){
    d.close();g.command('replyPlot',{from:+v,answer:key==='plotSign'?'agree':key==='plotShow'?'expose':'pass',turn});
  }else{d.close();g.toast('本輪邀約已結束。')}
  return true;
}
