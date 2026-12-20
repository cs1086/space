// Each hull has one refit slot. Side effects are included in the route quote
// and combat panel before the player commits. Buying a second rig replaces it.
export const rigs={
  standard:{label:'通用艦體',cost:0,note:'基本炮擊 36，冷卻 4 秒。卸下改裝不退費。'},
  survey:{label:'光譜陣列',cost:18,note:'掃描後採集風險與產量損失各減半。每次掃描多花 2 電。'},
  armour:{label:'複合裝甲',cost:24,note:'炮擊損傷降低約 20%，採集事故損傷降至 40。飛行與躍遷每次多耗 2 油。'},
  rail:{label:'磁軌重炮',cost:30,note:'每炮 52 傷害，消耗 17 電。冷卻 6.5 秒，對方能趁你裝填逃離。'},
  saver:{label:'節流引擎',cost:16,note:'每次飛行與躍遷節省 20% 燃料，向上取整。航行時間增加 20%。'}
};
export const rig=p=>rigs[p.rig]||rigs.standard;
export const burn=(p,base)=>!base?0:p?.rig==='armour'?base+2:p?.rig==='saver'?Math.ceil(base*.8):base;
export const eta=(p,base)=>p?.rig==='saver'?Math.ceil(base*1.2):base;
export const scanPower=p=>p.rig==='survey'?7:5;
export function gun(p){
  return p.rig==='rail'?{amount:52,power:17,cooldown:6500}:{amount:36,power:9,cooldown:4000};
}
export function harm(p,target,guarded,now){
  const amount=gun(p).amount;
  return Math.round(amount*(guarded?.61:1)*(target.shield>now?1/6:1)*(target.rig==='armour'?.8:1));
}
export function supplyPlan(p,n){
  // Existing Solar System infrastructure covers the whole starter region.
  const local=n.sector===0;
  const fuel=local?100:p.fuel,food=local||n.id==='garden'?20:p.food;
  const fee=Math.ceil((100-fuel)/6)+Math.ceil((20-food)*.8);
  const help=local?'補滿物資':n.id==='garden'?'補糧、充電並維修':'充電並維修';
  return {fuel,food,help,fee:fee?fee+4:0,possible:!!p.cargo||p.hp<100||p.power<100||fuel>p.fuel||food>p.food};
}
// Predictable regional economies. All locations use the same source of truth
// for their signs, yields, risk, and for the actual server-side settlement.
const regions=[
  {ice:'霜蓋衛星',garden:'翠海補給星',ore:'脈衝礦帶',wreck:'失聯補給船',fuel:36,haul:42,risk:10,crate:46,bio:10},
  {ice:'藍冰衛星',garden:'苔原穹頂',ore:'鐵鎳礦帶',wreck:'廢棄培養艙',fuel:48,haul:38,risk:7,crate:55,bio:17},
  {ice:'白夜冰原',garden:'珊瑚海星',ore:'高熱礦帶',wreck:'失聯冷凍船',fuel:28,haul:55,risk:18,crate:36,bio:6},
  {ice:'薄霧衛星',garden:'浮島綠洲',ore:'磁暴礦帶',wreck:'無人方舟',fuel:40,haul:46,risk:12,crate:51,bio:14},
  {ice:'凍湖衛星',garden:'風帆農場',ore:'碎星礦帶',wreck:'封鎖醫療艙',fuel:32,haul:51,risk:15,crate:58,bio:20},
  {ice:'長冬冰原',garden:'雨林穹頂',ore:'鈷藍礦帶',wreck:'失聯探測船',fuel:44,haul:40,risk:8,crate:42,bio:8}
];
export const region=s=>regions[(s*5+Math.floor(s/7))%regions.length];
// A run claims this pilot's local survey at departure. Every fresh pulse
// publishes new coordinates. Other pilots and life support are independent.
export const freshRuns=3;
export function workSite(p,n,g){
  if(p.samples?.pulse!==g.pulse)p.samples={pulse:g.pulse,sites:{}};
  const uses=p.samples.sites,k=n.sector+'-'+n.id;
  uses[k]=(uses[k]||0)+1;
}
export function extraction(p,n,g,scanned){
  const zone=region(n.sector),solo=n.id==='moon',vein=n.id==='vein',rich=vein&&g.flare===n.sector;
  const gross=solo?12:vein?rich?60:zone.haul:zone.crate;
  const base=solo?0:vein?zone.risk:zone.bio;
  const survey=scanned&&p.rig==='survey';
  const risk=scanned?Math.round(base*(survey?1.75:3.5))/10:base;
  const runs=p.samples?.pulse===g.pulse?p.samples?.sites[n.sector+'-'+n.id]||0:0;
  const fresh=Math.max(0,freshRuns-runs);
  const standard=Math.floor(gross*(solo||!scanned?1:survey?.9:.8));
  const amount=Math.max(1,Math.floor(standard/2**Math.min(6,Math.max(0,runs-freshRuns+1))));
  return {amount,fresh,standard,risk,loss:p.rig==='armour'?40:55,fuel:solo?zone.fuel:0,food:n.id==='echo'?6:0};
}
