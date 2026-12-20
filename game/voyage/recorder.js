import {button,act,pair,clock,nameOf} from './components.js';
import {site,quote,code} from './shared.js';

export const onDuty=(g,id=g.me.id)=>!!g.world?.box&&[g.world.box.carrier,g.world.box.guard].includes(id);
export const atBox=(g,n)=>g.world.box&&!g.world.box.paid&&g.world.box.place===n.id&&g.world.box.sector===n.sector;
export const rules=`<p>全服只有一個黑盒。回收消耗 8 電，位置將公開，持有人與護航者離線仍會被攻擊。第 20 秒受到離子脈衝，第 30 秒才能起飛。</p>
  <div class="pact"><div>單獨交付<b class="gold">獲得 180 物資</b></div>
    <div>守約護航<b class="mint">你拿 120，護航者拿 90</b></div>
    <div>送達生態站<b>運送者另得維修核心</b></div></div>
  <p>護航可降低傷害，雙方仍可互相開火。遭擊毀會掉落黑盒，其他船長能接手。未在時限內送達則失效。</p>`;
export function recorderPanel(g,n,here){
  if(!atBox(g,n))return '';
  const b=g.world.box,p=g.me,now=g.now(),me=b.carrier===p.id,ally=b.guard===p.id;
  const safe=site(b.sector,'garden');
  const controls=[];
  let note='';
  const pulse=!!b.burst&&b.burst>now;
  const disabled=!!p.job||p.shieldNext>now||p.power<12;
  if(!b.carrier){
    note=`<p>帶往${safe.title}，單獨交付 180 物資，找人護航可合得 210。黑盒位置公開，可能遭到攔截。</p>`;
    if(here)controls.push(button('boxInfo',b.serial,b.expires-now<63000?'回收時間不足':'回收黑盒　−8 電','main',!!p.job||p.power<8||b.expires-now<=63000));
  }else{
    note=pair('運送者',nameOf(g,b.carrier))+pair('護航者',b.guard?nameOf(g,b.guard):'無掩護');
    if(pulse)note+=pair('離子脈衝　·　−'+(b.guard?35:65)+' 船殼',clock(b.burst));
    if(me){
      const q=quote(p,safe,g.world.meta.frontier);
      const ok=b.ready<=now,near=b.expires-now<=32000;
      if(pulse){
        note+='<p>護盾維持 8 秒，能把脈衝損傷降到 8。注意啟動時機。</p>';
        controls.push(act('shield',p.shield>now?'護盾中　·　'+clock(p.shield):'啟動護盾　−12 電','secondary',disabled));
      }
      if(!ok)note+=pair('穩定黑盒',clock(b.ready));
      if(!b.guard&&!p.job)for(const offer of g.state.guardOffers.filter(x=>x.until>now)){
        controls.push(button('escortAccept',offer.id+'-'+b.serial,'接受 '+nameOf(g,offer.id)+' 護航 · '+clock(offer.until),'mild'));
      }
      controls.push(button('go','garden',p.job?'運送途中':near?'訊號即將消失':ok?'送往'+safe.title+(p.fuel<q.fuel?' · 拖船':'　−'+q.fuel+' 油'):'正在穩定黑盒','main',!!p.job||!ok||near));
      if(!p.job)controls.push(button('dropBox',b.serial,'放下黑盒','ghost'));
    }else if(ally){
      note+='<p>保持位置，掩護對方直到送達。守約能領 90 物資。交火時小心辨認目標。</p>';
      controls.push(button('quitGuard',b.serial,'解除護航','secondary'));
    }else if(here&&!b.guard){
      const pending=g.state.guardOffers.find(x=>x.id===p.id&&x.until>now);
      controls.push(button('escortOffer',b.carrier+'-'+b.serial,pending?'等候同意　'+clock(pending.until):'提出護航　·　可得 90','mild',!!p.job||p.power<10||!!pending));
    }
  }
  return `<div class="recorder"><div class="titleline"><b>方舟黑盒</b>${clock(b.expires)}</div>
    ${note}${controls.length?`<div class="stack">${controls.join('')}</div>`:''}</div>`;
}
export function boxClick(g,key,value){
  const d=document.getElementById('dialog');
  const [id,serial]=value?.split('-').map(Number)||[];
  const confirm=(heading,description,cmd,label,style='main')=>g.modal(heading,description+`<div class="stack">${button(cmd,value,label,style)}${button('close','','取消')}</div>`);
  switch(key){
    case 'boxPin':{
      const b=g.world.box;if(b)g.locate(b.sector,b.place);return true;
    }
    case 'boxInfo':
      confirm('回收方舟黑盒',rules,'recoverBox','確認回收　−8 電');return true;
    case 'dropBox':
      confirm('要放下黑盒嗎？','<p>其他船長可立刻回收，你與護航者將失去這趟報酬。</p>','releaseBox','放下黑盒','hostile');return true;
    case 'quitGuard':
      confirm('解除護航？','<p>不會退還電力，你也無法領取這趟報酬。</p>','endGuard','解除護航','hostile');return true;
    case 'escortOffer':
      confirm('為 '+nameOf(g,id)+' 護航',`<p>對方接受時才會消耗 10 電。你要留在此處掩護，直到對方送達。報酬為 90 物資。離線仍可被攻擊，雙方都能背叛。</p>`,'offerGuard','提出 20 秒護航邀約');return true;
    case 'escortAccept':
      confirm('接受 '+nameOf(g,id)+' 護航',`<p>船殼受炮擊從 36 降至 22，離子脈衝從 65 降至 35，仍可用護盾減傷。送達後你拿 120，護航者拿 90。對方仍可背叛你。</p>`,'guardBox','同意護航');return true;
    case 'releaseBox':case 'recoverBox':case 'endGuard':
      d.close();g.command(key,{serial:id});return true;
    case 'offerGuard':case 'guardBox':
      d.close();g.command(key,{serial,target:id});return true;
  }
  return false;
}
