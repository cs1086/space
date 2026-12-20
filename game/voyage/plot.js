// Only parties to an invitation receive its terms. Sealed orders are
// independent of promises. They are compared only at simultaneous resolution.
const involved=(d,id)=>d.from===id||d.to===id;
const signed=(a,id)=>(a.plots||[]).find(d=>d.status==='signed'&&involved(d,id));
export const privatePlots=(a,id)=>(a.plots||[]).filter(d=>involved(d,id));
export const nameIn=(a,id)=>a.group.find(t=>t.id===id)?.name;
export function contact(a,id,msg){
  if(a.stage!=='duel'||!a.group.some(m=>m.id===id&&m.live))return null;
  const alive=a.group.filter(m=>m.live),plots=a.plots??=[];
  if(alive.length<3||signed(a,id))return null;
  if(msg.cmd==='conspire'){
    const ids=[id,msg.with,msg.target];
    if(new Set(ids).size!==3||!ids.every(k=>alive.some(m=>m.id===k)))return null;
    if(plots.some(d=>d.from===id))return null;
    plots.push({from:id,to:msg.with,target:msg.target,status:'pending'});
    return {text:'密約已送出，瞄準目標及實際開火需另行選擇'};
  }
  const d=plots.find(r=>r.from===msg.from&&r.to===id&&r.status==='pending');
  if(!d)return null;
  if(msg.answer==='expose'){
    const line=nameIn(a,id)+' 公開密訊 · '+nameIn(a,d.from)+' 提議聯手攻擊 '+nameIn(a,d.target);
    d.status='exposed';(a.alerts??=[]).push(line);
    return {text:'你已公開這份提案',line,from:d.from,target:d.target};
  }
  if(msg.answer==='pass'){
    d.status='refused';return {text:'已私下婉拒'};
  }
  if(msg.answer!=='agree'||signed(a,d.from))return null;
  d.status='signed';
  for(const other of plots){
    if(other.status==='pending'&&(involved(other,d.from)||involved(other,d.to)))other.status='refused';
  }
  return {text:'雙方已約定集火，本輪仍須各自送出決鬥指令'};
}
export function settlePlots(a,broken,lines){
  for(const d of a.plots||[]){
    if(d.status!=='signed')continue;
    const mark=nameIn(a,d.target);
    const partners=[d.from,d.to];
    const defectors=partners.filter(id=>a.orders[id]?.target!==d.target);
    if(!defectors.length)lines.push(nameIn(a,d.from)+' 與 '+nameIn(a,d.to)+' 遵守密約，聯手攻擊 '+mark);
    for(const id of defectors){
      const ally=partners.find(p=>p!==id);
      const line=nameIn(a,id)+' 背棄與 '+nameIn(a,ally)+' 的密約，沒有向 '+mark+' 開火';
      lines.push(line);broken.push({id,line,others:[ally]});
    }
  }
  a.plots=[];a.alerts=[];
}
