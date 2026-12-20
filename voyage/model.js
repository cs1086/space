// One simulated day = one stored jump, capped at 3. Distances are navigation
// stages, never literal light-years. Shared by the report and the offline chart.
(function(){
  const defaults={goal:384,ships:500,late:180,days:5,boost:3,gap:12,spacing:1,loss:.025,store:3,rift:true,calendar:true,income:0};
  const random=seed=>()=>{
    let z=seed=(seed+0x6D2B79F5)|0;
    z=Math.imul(z^z>>>15,1|z);
    z^=z+Math.imul(z^z>>>7,61|z);
    return ((z^z>>>14)>>>0)/4294967296;
  };
  function advance(pos,day,target,boost,gap,published,bonus=0){
    // Public corridors can accelerate only as far as yesterday's certified limit.
    const standard=pos+1;
    return Math.min(target,Math.max(standard,Math.min(published-gap,pos+boost))+bonus);
  }
  function season(settings={},seed=127,trace=false){
    const cfg={...defaults,...settings},n=cfg.ships;
    const {late,days,goal,boost,gap,store,loss,rift,spacing}=cfg;
    const rng=random(seed),all=new Int32Array(n+1),bank=new Uint8Array(n+1),odds=new Float64Array(n+1);
    const log=[],probe=n,home=n-1;
    for(let i=0;i<n;i++){
      // Five percent fly daily. Other launch-day captains average six, four or two days a week.
      const f=(i+.5)/n;
      odds[i]=i===0||f<.05?1:f<.25?6/7:f<.7?4/7:2/7;
    }
    odds[probe]=days/7;
    let first=0,record=0,aboard=0,crashes=0,maxLoss=0,catchDay=0,winners=0,lead180=0;
    let behind=0,online=0,funds=0,transferDay=0,fare=0;
    if(trace)log.push([0,0,0,null,0]);
    const horizon=goal*2+180;
    for(let day=1;day<=horizon;day++){
      const start=record;
      const frontier=cfg.calendar?Math.min(goal,4+Math.floor((day-1)*1.08)):goal;
      let lead=0,active=0;
      for(let i=0;i<=n;i++){
        // The probe is absent until the chosen start day.
        if(i===probe&&day<=late)continue;
        bank[i]=Math.min(store,bank[i]+1);
        const check=rng(),dice=rng();
        if(day===1||day===late+1&&i===probe||check<odds[i]){
          active++;
          if(i===probe){
            aboard++;
            funds+=cfg.income;
            // Optional strategy: one paid transfer to the last published port.
            // Assume a home port exists one sector behind the leading pilot.
            const ahead=start-1-all[i],cost=4+4*ahead;
            if(!transferDay&&ahead>=12&&funds>=cost){
              transferDay=day;fare=cost;all[i]=start-1;funds-=cost;
            }
          }
          const jumps=bank[i];bank[i]=0;
          for(let k=0;k<jumps;k++){
            const roll=k===0?dice:rng();
            if(roll<loss){
              const old=all[i];
              all[i]=spacing===0?0:Math.floor(old/spacing)*spacing;
              if(i===probe){crashes++;maxLoss=Math.max(maxLoss,old-all[i])}
              continue;
            }
            const hole=rift&&day%14===0&&k===0&&advance(all[i],day,goal,boost,gap,start,3)<=frontier;
            if(hole&&(roll-loss)/(1-loss)>=.37)continue;
            all[i]=Math.min(frontier,advance(all[i],day,goal,boost,gap,start,hole?3:0));
            if(all[i]>=goal){winners++;break}
          }
        }
        lead=Math.max(lead,all[i]);
      }
      record=Math.max(record,lead);
      if(day===late){
        lead180=record;
        for(let i=0;i<n;i++)if(all[i]>=record*.75)behind++;
      }
      if(day>late&&!catchDay&&all[probe]>=start-gap-1)catchDay=day;
      if(trace)log.push([day,record,all[0],day>late?all[probe]:null,all[home]]);
      if(lead>=goal){first=day;online=active;break}
    }
    return {first,record,transferDay,fare,percent:all[probe]*100/goal,latePos:all[probe],lead180,catchDay,crashes,maxLoss,aboard,behind,online,winners,log};
  }
  function quantile(values,q){
    const a=[...values].sort((a,b)=>a-b);
    return a[Math.floor((a.length-1)*q)];
  }
  function sample(settings={},runs=50,seed=64217){
    const stats=[];
    for(let i=0;i<runs;i++)stats.push(season(settings,seed+i*7919));
    const ends=stats.filter(s=>s.first);
    const med=(k,q=.5)=>ends.length?quantile(ends.map(v=>v[k]),q):null;
    const count=(k)=>ends.filter(x=>x[k]).length;
    return {runs,finished:ends.length,first:med('first'),p10:med('first',.1),p90:med('first',.9),
      day180:med('lead180'),ahead:med('behind'),latePos:med('latePos'),lateP10:med('latePos',.1),lateP90:med('latePos',.9),
      catchCount:count('catchDay'),catchDay:count('catchDay')?quantile(ends.filter(x=>x.catchDay).map(x=>x.catchDay),.5):null,
      lateDeaths:med('crashes'),lateMaxLoss:med('maxLoss'),transferCount:count('transferDay'),transferDay:med('transferDay'),fare:med('fare'),ties:ends.filter(x=>x.winners>1).length};
  }
  function hotspot({pirates=.25,share=.6,careful=.4,rounds=10000,seed=64217}={}){
    // 40 visits per simulated rush. Each raider pursues one of the miners still
    // on site. Contested wrecks are divided, never duplicated.
    const rng=random(seed);
    const total=40,n=Math.round(total*pirates),pilots=total-n;
    const stats={greedy:{net:0,n:0,dead:0},scout:{net:0,n:0,dead:0},raider:{net:0,n:0,caught:0}};
    let destroyed=0,claimed=0,insured=0;
    for(let run=0;run<rounds;run++){
      const ships=[];
      for(let i=0;i<pilots;i++){
        const prep=rng()<careful,value=prep?48:60,cost=prep?16:14,row=prep?stats.scout:stats.greedy;
        row.n++;row.net-=cost;
        if(rng()<(prep?.035:.10)){row.net+=value*.2-12;row.dead++;continue}
        ships.push({prep,value,row,attack:0});
      }
      const hunters=stats.raider;
      hunters.n+=n;hunters.net-=n*7;
      if(ships.length)for(let k=0;k<n;k++)ships[Math.floor(rng()*ships.length)].attack++;
      for(const s of ships){
        if(!s.attack){s.row.net+=s.value;continue}
        if(rng()<1-Math.pow(1-(s.prep?.34:.69),s.attack)){
          s.row.dead++;s.row.net+=s.value*.2-12;
          const haul=s.value*share;
          destroyed+=s.value;claimed+=haul;insured+=s.value*.2;
          // A bounty hunter can intercept the carrier on the trip home.
          if(rng()<.16){hunters.caught++;hunters.net-=8}
          else hunters.net+=haul;
        }else{hunters.net-=s.attack*4;s.row.net+=s.value}
      }
    }
    const result={};
    for(const [k,v] of Object.entries(stats)){
      result[k]={mean:+(v.net/Math.max(1,v.n)).toFixed(2),loss:+(((v.dead||v.caught||0)/Math.max(1,v.n))*100).toFixed(2)};
    }
    result.silent={mean:16,loss:0};
    result.cargo={destroyed,claimed:Math.round(claimed),insured:Math.round(insured)};
    return result;
  }
  globalThis.FlightStudy={defaults,season,sample,hotspot,advance,quantile};
})();
