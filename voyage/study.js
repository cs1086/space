const $=id=>document.getElementById(id);
const {sample,season,hotspot}=globalThis.FlightStudy;
const controls=['goal','ships','late','days','income','spacing','loss','boost','gap','calendar','rift'];
const getOpts=()=>Object.fromEntries(controls.map(k=>[k,$(k).type==='checkbox'?$(k).checked:Number($(k).value)]));
function field(value,title,note){return '<div><span>'+title+'</span><strong>'+value+'</strong><small>'+note+'</small></div>'}
function lineChart(row,goal,late){
  const small=innerWidth<620,w=small?432:780,h=small?300:352,p=42,top=23;
  const last=row.at(-1)[0];
  const x=day=>Math.round((p+day/last*(w-2*p))*10)/10;
  const y=v=>Math.round((h-33-(h-top-33)*v/goal)*10)/10;
  let tag=`<svg id="lines" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="前線進度與加入日比較"><g font-family="D,system-ui" font-size="16" fill="#8cafc6">`;
  for(let i=0;i<=4;i++){
    const val=goal*i/4,t=Math.round(last*i/4);
    tag+=`<path stroke="#a6dfff26" d="M ${p} ${y(val)} H ${w-p}"/><text x="${p-9}" y="${y(val)+5}" text-anchor="end">${val}</text>
      <text x="${x(t)}" y="${h-8}" text-anchor="middle">${t} d</text>`;
  }
  if(late>0&&late<last)tag+=`<path stroke="#7bfaff92" stroke-dasharray="3 5" d="M ${x(late)} ${top} V ${h-33}"/>
    <text x="${x(late)+(late/last>.75?-8:8)}" y="${top+24}" text-anchor="${late/last>.75?'end':'start'}" font-size="13" fill="#82e9f4">第 ${late+1} 天加入</text>`;
  for(const [j,color] of [[4,'#a08bda'],[1,'#ffbb6c'],[3,'#76e3eb']]){
    const points=row.filter(v=>v[j]!=null).map(v=>x(v[0])+','+y(v[j]));
    if(points.length)tag+=`<polyline fill="none" stroke="${color}" stroke-width="2.4" points="${points.join(' ')}"/>`;
  }
  $('lineChart').innerHTML=tag+'</g></svg>';
}
let timer;
function update(){
  const cfg=getOpts();
  const s=sample(cfg,40),v=season(cfg,64217,true);
  const arrived=s.finished>0;
  const future=cfg.late>=s.first;
  const formatDay=d=>d?'第 '+d+' 天':'未到達';
  $('numbers').innerHTML=field(arrived?s.first:'—','首位抵達 · 天',arrived?'中間八成 '+s.p10+'–'+s.p90+' 天':'觀察期內未完成')+
    field(future?'—':s.latePos??'—','新人最終航段','終點 '+cfg.goal+' 段')+
    field(s.catchDay??'—','追近前線 · 第幾天',s.catchCount+' / '+s.runs+' 次試算追近');
  lineChart(v.log,cfg.goal,cfg.late);
  const transfer=s.transferCount?'有 '+s.transferCount+' 次成功使用星港轉移，'+formatDay(s.transferDay)+'、費用 '+s.fare+' 份為全部完成樣本的中位數。':
    cfg.income?'沒有在完賽前備妥轉移費或遇到合適的轉移點。':'新船長全程自行飛行。';
  const answer=!arrived?'這組條件下，觀察期內沒有船長抵達。':future?'新船長預計加入時，過半數試算已分出勝負。請提前加入或拉長航程。':
    '出發日的前線基準為第 '+s.day180+' 段。新船長在首位抵達時走完 '+(s.latePos*100/cfg.goal).toFixed(1)+'% 的航程。'+transfer;
  $('interpret').textContent=answer+'　統計取 40 次試算的中位數，實際遊戲的出生、交易、封鎖與勝負仍由船長行動決定。';
}
function queue(){
  $('when').textContent=$('late').value+' 天';$('week').textContent=$('days').value+' 天';
  clearTimeout(timer);timer=setTimeout(update,80);
}
function economy(){
  $('raids').textContent=$('pirates').value+' / 40';$('salvage').textContent=$('share').value+'%';
  const v=hotspot({pirates:+$('pirates').value/40,share:+$('share').value/100,rounds:3000});
  const names={silent:'安全航線',greedy:'滿載採集',scout:'偵察採集',raider:'海盜獵殺'};
  const ids=Object.keys(names).filter(k=>k!=='raider'||+$('pirates').value>0);
  $('riskTable').innerHTML='<div class="risk"><span>策略</span><span>收益比較</span><span>平均淨值</span><span>損失率</span></div>'+ids.map(k=>{
    const d=v[k],f=Math.min(100,Math.abs(d.mean)*2.25);
    return `<div class="risk"><span>${names[k]}</span><i style="--width:${f}%;--tone:${d.mean<0?'#ff826b':k==='silent'?'#b0c0ce':'#6ee3ee'}"></i><b>${d.mean.toFixed(2)}</b><span>${d.loss.toFixed(1)}%</span></div>`;
  }).join('');
  const top=ids.sort((a,b)=>v[b].mean-v[a].mean)[0];
  $('explain').textContent='3,000 場模擬中，平均收益最高的是「'+names[top]+'」。'+
    (v.greedy.loss>v.scout.loss?'先偵察可讓礦工的遇難率降低 '+(v.greedy.loss-v.scout.loss).toFixed(1)+' 個百分點。':'')+
    '海盜的損失率指回程遭反截的次數占出勤次數的比例。';
}
$('controls').oninput=queue;$('controls').onreset=()=>setTimeout(queue,0);
$('share').oninput=economy;$('pirates').oninput=economy;
window.addEventListener('resize',queue);queue();economy();
