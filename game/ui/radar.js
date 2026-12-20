import {COLOURS,NODE,WORLDS,SITES,norm,maxFuel,clamp,mix,tideClosed,waterAt} from '../core/world.js';
import {positionTarget,MAX_X,MAX_Y} from '../core/course.js';
import {GATE} from '../graphics/debris.js';

const TAU=Math.PI*2;
function dot(ctx,x,y,r,c,line=false){
  ctx.beginPath();ctx.arc(x,y,r,0,TAU);
  if(line){ctx.strokeStyle=c;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}
}
function line(ctx,x,y,x1,y1,c,w=1){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke();
}
function label(ctx,text,x,y,c,font='bold 12px Barlow, sans-serif'){
  ctx.fillStyle=c;ctx.font=font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,y);
}
function compass(ctx,heading){
  ctx.save();ctx.rotate(heading);
  ctx.fillStyle='#c6edff17';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,79,-2.24,-.91);ctx.fill();
  ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(5,6);ctx.lineTo(0,3);ctx.lineTo(-5,6);ctx.closePath();
  ctx.fillStyle='#fff';ctx.fill();ctx.restore();
}
export function drawRadar(canvas,g,yaw){
  const c=canvas.getContext('2d');if(!c)return;
  const p=g.self,stage=p.phase;
  const scale=canvas.width/188;
  c.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
  c.clearRect(-94,-94,188,188);
  const green='#8ae9ca',faint='#95bfd33f',gold='#ffc275',white='#eaf6ff',alert='#ff855f';
  c.lineWidth=1;
  dot(c,0,0,83,'#04101ed9');dot(c,0,0,83,'#bce5ff96',true);
  dot(c,0,0,55,faint,true);dot(c,0,0,26,faint,true);
  for(let j=0;j<48;j++){
    const a=TAU*j/48,x=Math.cos(a),y=Math.sin(a),d=j%6?78:74;
    line(c,x*82,y*82,x*d,y*d,j%6?'#e8f6ff82':'#e9fbffcd',j%6?1:1.6);
  }
  line(c,0,-73,0,73,faint);line(c,-73,0,73,0,faint);
  if(stage==='ground'){
    const focus=(x,z)=>{
      const k=clamp(71/Math.max(1,norm(x-p.x,z-p.z)),.01,.79);
      return [(x-p.x)*k,(z-p.z)*k];
    };
    c.save();
    c.beginPath();c.arc(0,0,80,0,TAU);c.clip();
    c.fillStyle='#527d9938';
    c.fillRect((-p.x-6)*.79,(15-p.z)*.79,12*.79,60*.79);
    c.fillRect((-p.x-17)*.79,(-p.z-18)*.79,34*.79,36*.79);
    c.restore();
    for(const [id,s] of Object.entries(SITES)){
      const [x,y]=focus(s.x,s.z),closed=tideClosed(id,g.simTime);
      const ink=closed?'#ffa08a':id==='launch'?gold:green;
      dot(c,x,y,8.6,closed?'#4e2420':'#102f43');
      dot(c,x,y,8.1,ink,true);
      label(c,closed?'×':s.code,x,y+.5,ink);
    }
    for(const q of g.map){
      if(q.id!==p.id&&['ground','fit'].includes(q.phase))dot(c,...focus(q.x,q.z),2.6,COLOURS[q.id]);
    }
    compass(c,-yaw);label(c,'N',0,-89,white);
  }else if(stage==='land'){
    const scale=clamp(68/Math.max(1,norm(p.x,p.z)),.1,2.34);
    const x=-p.x*scale,y=-p.z*scale;
    line(c,0,0,x,y,'#ffc975aa',1.6);dot(c,x,y,10*scale,gold,true);
    line(c,x-6,y,x+6,y,gold,1.7);line(c,x,y-6,x,y+6,gold,1.7);
    line(c,0,0,p.vx*scale*1.6,p.vz*scale*1.6,green,2.3);dot(c,0,0,3.7,white);
    label(c,'N',0,-89,white);
  }else if(stage==='ascend'){
    const target=positionTarget(p);
    const offset=target.x*1.16;
    c.fillStyle='#63dfb625';c.fillRect(offset-42,-20,84,40);
    line(c,offset,-24,offset,24,green,1.4);dot(c,p.x*1.16,0,5,white);
    for(const x of [-64,64])line(c,x,-14,x,14,'#ffc559',1.8);
    label(c,'A',-55,23,white);label(c,'D',55,23,white);
  }else if(stage==='cruise'){
    const next=g.course?.[p.cursor],k=1.145;
    if(next){
      const x=next.x*k,y=-next.y*k,col=GATE[next.kind][1];
      for(const h of next.rocks){
        dot(c,h.x*k,-h.y*k,h.radius*k,'#a1573c90');
        dot(c,h.x*k,-h.y*k,h.radius*k,'#ff9472ac',true);
      }
      line(c,p.x*k,-p.y*k,x,y,col,1.4);
      dot(c,x,y,10,col,true);dot(c,x,y,2.6,col);
    }
    dot(c,p.x*k,-p.y*k,4.2,white);
    c.lineWidth=1;
    c.strokeStyle='#dff5ff3a';c.strokeRect(-MAX_X*k,-MAX_Y*k,MAX_X*2*k,MAX_Y*2*k);
    for(const [key,x,y] of [['W',0,-60],['A',-71,0],['S',0,60],['D',71,0]])label(c,key,x,y,white);
  }
}
