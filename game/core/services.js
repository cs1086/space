import {WORLDS,NODE,choices,isFinal,has,maxFuel,maxPower,clamp,fmtTime,MODES} from './world.js';
import {passageTo} from './course.js';
export const PLANET_DATA=[
  {tag:'可長期移居',text:'重力 0.97 g　·　淡水穩定　·　輻射低',verdict:true},
  {tag:'有毒大氣',text:'強酸性降雨，地表生物具有神經毒素。',verdict:false},
  {tag:'強烈輻射',text:'失去磁場屏蔽，恆星風持續剝蝕大氣。',verdict:false}
];
export const PROMPTS={
  moon:['月球南極','用電力精煉水冰，出發前確認下一段航程的燃料。'],
  mars:['火星中繼站','維修車在沙暴前開放。繞到補給臂可以換取額外燃料。'],
  titan:['泰坦精煉廠','橘霧下有甲烷湖，軌道站提供氧化劑。留意接下來的維生時間。'],
  echo:['重複的訊號','求救語音每 11 秒重播，船體卻沒有熱源。艙內可能有其他生命。'],
  haven:['翠海星生物站','採樣補足糧食與電力。檢查候選星的光譜，避免飛錯終點。'],
  void:['黑洞外緣','航道在事件視界之外。走外環時間穩定，裂隙可能省 4 分鐘，或多花 2 分鐘。']
};
export const MODAL_ACTIONS=['launch','extract','supply','repair','recycle','isolate','drone','raid','scan','probe','sample','sun','tender','depart','rift','orbit','life','fix','begin','respawn','interact','guide','pack','mount'];
export function options(p,state){
  const {node:n}=p, list=[];
  const spent=id=>p.done.includes(id);
  const opt=(id,title,body,time,extra={})=>{
    const locked=extra.disabled;
    list.push({id,title,body,time,...extra,disabled:locked||''});
  };
  const m=has(p,'miner'),lab=has(p,'lab'),radar=has(p,'scan');
  const landingReserve=p.node==='void'?8:0;
  if(n==='moon'&&!spent('extract')){
    opt('extract','精煉月面水冰',m?'燃料 +54　電力 −9':'燃料 +39　電力 −17',m?14:22,{disabled:p.power<(m?9:17)?'電力不足':'',important:true});
  }
  if(n==='moon'&&state.mode==='practice'){
    if(spent('extract'))opt('complete','完成試飛','記錄月面補給成果',0,{important:true});
  }
  if(['mars','titan'].includes(n)&&!spent('supply')){
    const base=n==='titan'?43:23;
    opt('supply',n==='titan'?'精煉甲烷':'取得燃料箱','燃料 +'+(base+(m?15:0))+'　電力 −'+(m?4:8),n==='titan'?27:17,
      {disabled:p.power<(m?4:8)?'電力不足':'',important:true});
  }
  if(n==='echo'){
    if(!spent('drone')&&!spent('raid')&&!lab)opt('drone','派遣無人機','電力 −6　辨識附著物',18,{disabled:p.power<6?'電力不足':''});
    if(!spent('raid')){
      const safe=lab||spent('drone');
      opt('raid',safe?'隔離後回收物資':'直接進入失聯船','燃料 +16　維生 +4 分　'+(safe?'安全回收':'未知生物風險'),safe?19:9,{danger:!safe,important:safe});
    }
  }
  if(n==='haven'){
    if(!spent('sample'))opt('sample',lab?'培養活性原料':'隔離培養食物','維生 +18 分　電力 +25',lab?18:39,{important:true});
    if(!spent('recycle'))opt('recycle','分解含水礦物','燃料 +'+(m?33:22)+'　電力 −'+(m?4:9),24,{disabled:p.power<(m?4:9)?'電力不足':''});
  }
  if((n==='haven'||n==='void')&&p.scans<2){
    opt('scan',p.scans===0?'分析候選星':'交叉比對光譜',(p.scans===0?'排除一處不適宜地點':'確認移居目標')+'　電力 −'+(radar?5:9),radar?14:28,
      {disabled:p.power<(radar?5:9)+landingReserve?'需保留降落電力':''});
  }
  if(n==='void'&&!p.routeMode){
    if(!spent('probe'))opt('probe','發射裂隙探測器','電力 −10　準確率 85%',39,{disabled:p.power<18?'降落需另留 8 電':''});
    opt('orbit','沿外環繞飛','保留原定航程，不穿越裂隙',0,{important:true});
    opt('rift','切入時空裂隙','近路機率 '+(p.signal===null?'37%':p.signal?'76.9%':'9.4%')+'　·　出口全房共用',6,{danger:true});
  }
  if(state.mode!=='practice'&&(n!=='void'||p.routeMode)){
    for(const to of choices(p)){
      const data=passageTo(p,to);
      const bad=p.known[to]>0, good=p.known[to]===0;
      if(bad)continue;
      const cost=data.fuel+data.landing;
      const risky=n==='void'&&p.routeMode==='rift';
      const info=good?'確認可移居':isFinal(to)?'待核實':data.note;
      const dur=Math.round(Math.max(78,data.t+(risky?p.shift:0))*state.factor);
      const minPower=8+(p.assisted?2.5:1.3);
      const blocked=p.fuel+.0001<cost?'燃料不足':isFinal(to)&&p.power<minPower?'建議先充至 '+Math.ceil(minPower)+' 電':'';
      const display=(data.spare<0?'差 ':'餘 ')+Math.abs(data.spare).toFixed(0);
      opt('depart','飛往'+NODE[to].name,info,0,{to,legTime:dur,projected:data,tripLabel:(risky?'約 ':'')+fmtTime(dur)+'　耗油 '+Math.ceil(cost)+'　'+display,
        disabled:blocked,important:good});
    }
  }
  if(p.hull<95&&!spent('repair')){
    const real=n==='mars';
    opt('repair',real?'維修站大修':'緊急修補','船殼 +'+(real?68:32)+'　電力 −'+(real?3:7),real?12:23,{disabled:p.power<(real?3:7)?'電力不足':''});
  }
  if(p.power<maxPower(p)-1){
    opt('sun','展開充電板','電力 +28　消耗停靠時間',48);
  }
  if(state.mode!=='practice'&&p.fuel<65)opt('tender','呼叫燃料補給船','燃料 +28　需等待補給船',104);
  if(state.mode!=='practice'&&p.life<=420&&(!['haven','echo'].includes(n)||p.done.includes(n==='echo'?'raid':'sample'))){
    opt('life','領取緊急維生包','維生 +6 分　等待救援',56,{disabled:p.life<57?'維生時間不足':''});
  }
  return list;
}
export function actionDuration(option,factor){
  return option.time?Math.max(1.8,option.time*factor):0;
}
export function setLimits(p){
  p.fuel=clamp(p.fuel,0,maxFuel(p));
  p.power=clamp(p.power,0,maxPower(p));
  p.life=clamp(p.life,0,45*60);
  p.hull=clamp(p.hull,0,100);
}
export function primaryOption(list){
  const available=list.filter(o=>!o.disabled);
  const priority=available.find(o=>o.id==='sample')||available.find(o=>o.id==='scan');
  if(priority)return priority;
  return available.find(o=>o.important)||available.find(o=>o.id==='depart')||available[0];
}

