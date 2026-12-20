// Only the live edge and one historical page are retained in a browser.
// The host keeps all events. Paging uses sequence numbers, never offsets, so
// new broadcasts cannot shuffle the rows while somebody reads a past battle.
export const GLOBAL_PAGE=80,PERSONAL_PAGE=60;
export const noteworthy=['first','rare','claim','bad','loss','kill','pulse','boss','duel','loot','attack','win','betray','help','bounty','trust','box','watch','plot','apology','mercy'];
export const groups={
  major:noteworthy,combat:['kill','attack','loot','loss'],
  explore:['first','rare','claim','gain','jump','win','pulse'],
  boss:['boss','duel'],box:['box'],
  people:['betray','help','bounty','trust','kill','radio','watch','plot','apology','mercy']
};
export const eventOK=(e,key)=>key==='all'||key==='my'||key==='boss'&&!!e.recap||groups[key]?.includes(e.kind);
export function newest(map,incoming,capacity){
  for(const e of incoming)map.set(e.seq,e);
  const list=[...map.values()].sort((a,b)=>b.seq-a.seq);
  for(const e of list.slice(capacity))map.delete(e.seq);
  return list.slice(0,capacity);
}
export function record(g,seq){
  return g.bySeq.get(seq)||g.book.get(seq)||g.past?.events.find(e=>e.seq===seq)||g.shared?.get(seq);
}
export function readPage(g,before,previous=false){
  const id=++g.paging;
  if(!before){
    g.past=null;g.stack=[];g.render();return;
  }
  const path=previous?g.stack.slice(0,-1):[...g.stack,before];
  g.pending={id,path};
  if(!g.send({type:'page',id,before,filter:g.filter}))g.toast('請稍候，正在重新連線。');
}
export function receivePage(g,m){
  if(m.id!==g.paging||g.pending?.id!==m.id||g.tab!=='events')return;
  g.stack=g.pending.path;g.past=m;g.pending=null;
  g.render();
  const list=document.getElementById('items');
  if(list)list.scrollTop=0;
}
