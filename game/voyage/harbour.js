import {DAY,site,systemName,code,mission} from './shared.js';
import {button,clock,nameOf,pair} from './components.js';
import {onDuty} from './recorder.js';

const locked=g=>g.me.rebuild||g.me.paired||g.me.raid||g.me.job||g.state.sortie||onDuty(g)||g.world.meta.winner;
const mine=g=>g.world.estates.filter(n=>n.owner===g.me.id&&!n.defended&&!g.state.watch.some(w=>w.land===n.key));
const details=`<p>你得親自到港完成當地任務。守約可領酬，替領主多守 24 小時。若支付佔領費，也能直接奪港，公開留下背叛紀錄，對方可懸賞。</p>`;
export function invitation(g,target){
  if(target===g.me.id||g.world.meta.winner)return '';
  const plan=g.state.watch.find(c=>c.pilot===target&&c.owner===g.me.id||c.owner===target&&c.pilot===g.me.id);
  if(plan)return `<div class="stack">${button('watchList','','查看彼此的守港委託','secondary')}</div>`;
  if(!mine(g).length)return '';
  return `<div class="stack">${button('watchPick',target,'邀請對方守港','mild',locked(g))}</div>`;
}
export function watchDecision(g,n,m){
  const p=g.me,r=g.state.watch.find(w=>w.land===n?.key&&w.pilot===p.id);
  if(!r||g.world.meta.winner)return '';
  if(!r.signed)return `<div class="stack">${button('watchList','','有邀請　·　查看守港委託','mild')}</div>`;
  const busy=locked(g)||!m.done||r.expires<=g.now();
  return `<div class="recorder">
     <div class="brief"><b>受託守港</b>${clock(r.expires)}</div>
     <p>${m.done?'✓':'○'} ${m.goal}。完成後決定要不要履約。守約免交佔領費，領主延長一天保護期。</p>
     <div class="stack">${button('watchHonor',r.id,'履約協防　+'+r.fee+' 物資','mild',busy)}
       ${button('watchBetray',r.id,'背叛並奪港　−'+m.needed+' 物資','hostile',busy||!m.enough)}
       ${button('watchList','','查看委託','ghost')}</div>
   </div>`;
}
export function watchList(g,query){
  const p=g.me,watch=g.state.watch,accepted=watch.some(w=>w.signed&&w.pilot===p.id);
  const rows=watch.map(w=>{
    const n=g.world.estates.find(k=>k.key===w.land);
    if(!n)return '';
    const node=site(n.sector,n.place),sent=w.owner===p.id,id=sent?w.pilot:w.owner;
    const owner=nameOf(g,id);
    if(!(owner+code(n.sector)+systemName(n.sector)+node.title).toLowerCase().includes(query))return '';
    const busy=locked(g)||w.expires<=g.now();
    const desc=sent?(w.signed?'已接下協防':'等對方答覆'):(w.signed?'你已承諾':'邀你守港');
    return `<section class="watchCard"><div class="brief"><b class="gold">${sent?'委託 ':'來自 '}${button('captain',id,owner+' ↗','profileLink')}　${desc}</b>${clock(w.expires)}</div>
       <p>${code(n.sector)}　${node.title}　·　酬勞 ${w.fee} 物資</p>
       ${!sent?pair('港口任務',mission(p,node).goal):''}
       <div class="responses">${button('planPoint',n.key,'定位星港 ↗','secondary')}
       ${!sent&&!w.signed?button('watchAccept',w.id,'接下委託','main',busy||accepted):''}
       ${!sent||!w.signed?button('watchDecline',w.id,sent?'撤回':w.signed?'辭退':'婉拒','ghost',busy):''}</div></section>`;
  }).join('');
  return `<p class="subtle">每次可接一份委託。從發出起算 72 小時，領主提供八小時的產量作為報酬。逾期或辭退，酬勞全數退回，不記背叛。</p>
    ${rows||'<p>目前沒有符合的守港委託。</p>'}
    <div class="section"><b>交給誰守港？</b><p>點選其他船長的名字，就能私下邀請對方守港。每次佔領只可延長一次保護期。接約後對方有權攻佔這座港口。</p>
    ${button('tab','roster','前往船長進度','mild')}</div>`;
}
export function openWatches(g){
  document.getElementById('dialog').close();g.query='';g.filter='watch';g.switchTab('lands',true);
}
export function watchClick(g,key,value){
  if(!key.startsWith('watch'))return false;
  const d=document.getElementById('dialog'),p=g.me,watch=g.state.watch;
  if(key==='watchList'){openWatches(g);return true}
  const confirm=(title,content,action,label,style='main')=>{
    g.modal(title,content+`<div class="stack">${button(action,value,label,style)}${button('close','','取消')}</div>`);
  };
  if(key==='watchPick'){
    const choices=mine(g);
    g.modal('託付星港給 '+nameOf(g,+value),`<p>從倉庫預付八小時產量。對方完成當地任務，若守約便領走酬勞，港口多受保護一天。若背叛則可無視保護期奪港，酬勞退還。</p>
      <p class="gold">倉庫 ${p.bank} 物資　·　你同時可委託五座星港</p>
      ${choices.map(n=>button('watchTerms',[value,n.claimed,n.key].join('/'),
      '<b>'+code(n.sector)+'　'+site(n.sector,n.place).title+'</b><span>託管 '+(8*n.rate)+' 物資</span>','advice',p.bank<n.rate*8)).join('')||'<p>尚無可託付的星港。</p>'}`);
    return true;
  }
  if(key==='watchTerms'||key==='watchOffer'){
    const [target,at,land]=value.split('/');
    const n=g.world.estates.find(t=>t.key===land&&t.claimed===+at&&t.owner===p.id);
    if(!n){d.close();g.toast('領地已經易主',true);return true}
    if(key==='watchOffer'){d.close();g.command(key,{land,claimed:n.claimed,target:+target});return true}
    confirm('確認託付'+site(n.sector,n.place).title,`<p>邀請 ${nameOf(g,+target)} 守港。從現在起 72 小時內有效，對方接受後你不能撤回。12 小時內不可重複邀請同一人。</p>
      <p class="red">對方有機會背叛你，繞過保護期奪取這座星港。</p>`,'watchOffer','託管 '+8*n.rate+' 物資，送出邀請');return true;
  }
  const id=Number(value),job=watch.find(w=>w.id===id);
  if(!job){d.close();g.toast('這份委託已經結束',true);return true}
  const n=g.world.estates.find(t=>t.key===job.land);
  if(!n){d.close();return true}
  const node=site(n.sector,n.place);
  switch(key){
    case 'watchAccept':
      confirm('承諾協防'+node.title,`<p>接下 ${nameOf(g,job.owner)} 的守港委託會公開廣播，剩餘時間 ${clock(job.expires)}。航費由你負擔。</p>${details}`,'watchSign','公開承諾');return true;
    case 'watchHonor':
      confirm('確定履約',`<p>${nameOf(g,job.owner)} 繼續持有${node.title}，保護期延長至 ${clock(Math.max(n.claimed+DAY,g.now())+DAY)} 後，完成紀錄將公開。</p>`,'watchServe','守約並領取 '+job.fee+' 物資');return true;
    case 'watchBetray':
      confirm('確定奪取'+node.title+'？',`<p>背叛 ${nameOf(g,job.owner)}，放棄 ${job.fee} 物資的酬勞。你會成為領主，失信紀錄永久公開，對方可出資懸賞。</p>`,'watchTurn','背叛並支付 '+mission(p,node).needed+' 物資','hostile');return true;
    case 'watchDecline':
      confirm('結束守港委託',`<p>託管的 ${job.fee} 物資將退回領主。若已接受會公開通報解除協防，不記背叛。</p>`,'watchCancel','確認解除');return true;
    case 'watchSign':case 'watchTurn':case 'watchServe':case 'watchCancel':
      d.close();g.command(key,{contract:id});return true;
  }
  return false;
}
