import {button,nameOf,number} from './components.js';
import {loc,site} from './shared.js';
import {esc} from '../ui/icons.js';

const withPeer=(g,id)=>g.state.relationships.find(r=>r.actor===id&&r.other===g.me.id);
const withSelf=(g,id)=>g.state.relationships.find(r=>r.actor===g.me.id&&r.other===id);

export function eventLinks(g,e){
  const ids=new Set([e.actor,e.target,...(e.participants||[])].filter(i=>i>0&&i!==g.me.id));
  return ids.size?'<div class="responses">'+[...ids].map(id=>button('captain',id,nameOf(g,id)+' ↗')).join('')+'</div>':'';
}
export function offerTag(g,id){
  const r=withPeer(g,id);
  if(r?.compensation)return '<small class="gold">　求和 +'+r.compensation+'</small>';
  return withSelf(g,id)?.compensation?'<small class="mint">　已賠償</small>':'';
}

export function reckoning(g,q,me,them){
  const p=g.me,busy=!!p.job||p.raid||p.paired||p.rebuild||g.state.sortie;
  let choices='';
  if(me?.grievance&&!g.world.meta.winner){
    choices+=me.compensation?`<p class="gold">已付給對方 ${me.compensation} 物資。對方可以選擇和解，也可以懸賞你。</p>`:
      `<h3>你願意先賠償嗎？</h3><p>對方有權懸賞你。賠償會立刻匯入對方倉庫，無法收回。對方可以不原諒你。</p>
        <div class="responses">${[12,36,72].map(n=>button('apology',q.id+'-'+n,'付 '+n,'mild',p.bank<n||busy)).join('')}</div>`;
  }
  if(them?.compensation&&!g.world.meta.winner){
    const post=g.state.posts.find(t=>t.mark===q.id);
    choices+=`<div class="resolveDebt"><b class="gold">對方已經付給你 ${them.compensation} 物資</b>
      <p>${post?'這筆錢已入庫。原諒對方也不會撤銷先前的懸賞。':'物資已入庫。你可以放下恩怨，也可以拿這筆錢懸賞他。'}</p>
      <div class="responses">${button('mercy',q.id,'接受和解','mild',busy)}${post?'':button('post',q.id+'-'+them.compensation,'懸賞 '+them.compensation+' 物資','hostile',busy||p.bank<them.compensation)}</div></div>`;
  }
  if(them?.forgiven||me?.forgiven||them?.refused||me?.refused){
    choices+=`<p>累計賠償　你付了 ${number(me?.paid||0)}，對方付了 ${number(them?.paid||0)}。<br>你曾原諒對方 ${them?.forgiven||0} 次，對方原諒過你 ${me?.forgiven||0} 次。</p>`;
  }
  return choices+`<div class="stack">${button('shared',q.id,'我們的共同經歷　↗','secondary')}</div>`;
}

export function showShared(g,m){
  if(!document.getElementById('dialog').open||!document.getElementById('ourHistory')||m.peer!==g.companion)return;
  g.shared=new Map(m.events.map(e=>[e.seq,e]));
  const fmt=new Intl.DateTimeFormat('zh-TW',{dateStyle:'short',timeStyle:'short',hour12:false});
  const rows=m.events.map(e=>`<button class="historyRow" data-k="${e.recap?'report':'sharedPoint'}" data-v="${e.seq}">
    <small>${fmt.format(e.at)}　·　#${e.seq}</small>
    <b>${e.recap?'【戰報】':''}${esc(e.text)}</b>
    <span>${site(e.sector,e.site).title}　${loc(e)}　↗</span></button>`).join('');
  const more=m.events.length===24?button('sharedBefore',m.events.at(-1).seq,'較早的共同經歷'):'';
  g.modal('與 '+nameOf(g,m.peer)+' 的往事',`<div id="ourHistory">
    <p>只列出你們共同參與的公開事件。點選可回到座標或查看戰報。</p>
    ${rows||'<p>還沒有其他共同紀錄。</p>'}
    <div class="stack">${more}${button('captain',m.peer,'返回船長資料','secondary')}</div></div>`);
}
export function ledgerClick(g,key,v){
  const d=document.getElementById('dialog');
  if(key==='shared'||key==='sharedBefore'){
    const peer=key==='shared'?+v:g.companion;
    g.companion=peer;
    g.modal('共同經歷','<p id="ourHistory">正在讀取廣播…</p>');
    if(!g.send({type:'shared',peer,before:key==='shared'?undefined:+v}))d.close();
    return true;
  }
  if(key==='sharedPoint'){
    const e=g.shared?.get(+v);
    if(e){d.close();g.locate(e.sector,e.site,e)}
    return true;
  }
  if(key==='mercy'||key==='apology'){
    const [target,amount]=v.split('-').map(Number),give=key==='apology';
    const contact=give?withSelf(g,target):withPeer(g,target);
    if(!contact?.grievance){d.close();g.toast('這次恩怨已了結。');return true}
    g.intention={cmd:give?'apologize':'forgive',target,amount:give?amount:undefined,revision:contact.revision};
    g.modal(give?'向 '+nameOf(g,target)+' 賠罪':'接受 '+nameOf(g,target)+' 的道歉',
      `<p>${give?'立刻從你的倉庫匯出 '+amount+' 物資，餘額 '+(g.me.bank-amount)+'。對方就算拿這筆錢懸賞你，你也收不回來。':
        '你會放棄這次的懸賞權。'+contact.compensation+' 物資已入庫。舊的公開懸賞、過去的背叛和戰績都會保留。'}</p>
      <div class="stack">${button('confirmTruce','',give?'先付款，請求和解':'確定原諒','main')}${button('close','','再想一下')}</div>`);
    return true;
  }
  if(key==='confirmTruce'&&g.intention){
    const {cmd,...data}=g.intention;g.intention=null;d.close();g.command(cmd,data);return true;
  }
  return false;
}
