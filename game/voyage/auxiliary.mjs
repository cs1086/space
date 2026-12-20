import {admit,alive,choose,promisePower,snapshot,species} from './encounter.js';
import {contact} from './plot.js';
import {escortName,crewSize} from './auxiliary.js';

export function fillCrew(a){
  const human=alive(a),count=crewSize(human)-human.length;
  for(let i=1;i<=count;i++)admit(a,{id:-i,name:escortName(-i)},0);
}

// Every bot commits as the turn opens, before a human can place an order.
// The policy sees public roles and its own power only, not human bids/aim.
function plan(view,id,roll){
  const self=view.members.find(m=>m.id===id);
  if(view.stage==='together'){
    const base=['link','fire','aid'][(-1-id)%3];
    const role=self.blocked==='link'?'fire':self.blocked==='fire'?'link':base;
    const exact=species(view.sector).exact;
    const hold=!exact&&id===-1&&view.round>1&&roll()<.3;
    return {role,bid:hold?'hold':'share'};
  }
  const others=view.members.filter(t=>t.live&&t.id!==id);
  const r=roll(),target=others[Math.floor(roll()*others.length)].id;
  const move=r<.14?'rush':r<.33?'guard':view.me.energy&&r<.59?'pierce':'shot';
  return {move,target};
}

export function stationCrew(a,roll){
  const team=alive(a),bots=team.filter(t=>t.id<0);
  for(const q of bots){
    const task=plan(snapshot(a,q.id),q.id,roll);
    if(a.stage==='together')promisePower(a,q.id,2);
    choose(a,q.id,task);
  }
  if(a.stage==='duel'&&a.round===1&&team.length>=3&&bots.length){
    // Invite one pilot. Other computers do not see the invitation.
    const bot=bots[0],humans=team.filter(t=>t.id>0);
    if(!humans.length)return;
    const ally=humans[Math.floor(roll()*humans.length)];
    const targets=team.filter(t=>t!==bot&&t!==ally);
    contact(a,bot.id,{cmd:'conspire',with:ally.id,target:targets[Math.floor(roll()*targets.length)].id});
  }
}

export function reactToPlot(a,pilot,msg,roll){
  // A signed pact can alter the bot's earlier decision. This still occurs
  // without reading either the partner's or target's sealed instructions.
  const id=msg.cmd==='conspire'?msg.with:msg.from;
  if(id>=0)return;
  let reply=null;
  if(msg.cmd==='conspire'){
    const n=roll();
    reply=contact(a,id,{cmd:'replyPlot',from:pilot,answer:n<.16?'expose':n<.31?'pass':'agree'});
  }
  const signed=snapshot(a,id)?.me?.plots.find(t=>t.status==='signed');
  if(signed){
    const honor=roll()<.73;
    choose(a,id,{move:honor?'shot':'rush',target:signed.target});
  }
  return reply;
}
