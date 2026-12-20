// Included only by an explicit --preview build. These presets never alter an online game.
import {createGame,command,advance,viewFor,setInput} from './core/game.js';
import {track} from './core/course.js';
import {NODE} from './core/world.js';

export function attachPreview(app){
  const v=app.v;
  window.preview={
    app,v,rate:1,
    freeze(f=true){app.frozen=!!f},
    advance(seconds,input=null){
      const g=app.local;if(!g||app.online)return;
      setInput(g,0,input||{});
      for(let i=0;i<seconds*30;i++)advance(g);
      app.sync();app.paint(.033);
      return [g.pilots[0].phase,g.clock];
    },
    async show(kind,value=0,yaw=0){
      if(app.online)return;
      await v.loadSurface();
      const g=createGame({seed:581,mode:'sprint',count:['solo','ground','site','car'].includes(kind)?1:8});
      app.beginLocal(g);app.frozen=true;
      const p=g.pilots[0],n=+value;
      if(kind==='land'){
        p.phase='land';p.node=value;p.startH=168;p.h=+yaw;p.z=Math.min(45,+yaw*.45);p.x=p.z*.33;p.vy=-4.5;
        yaw=0;
      }
      if(kind==='dock'||kind==='fly'){
        p.phase=kind==='dock'?'station':'cruise';p.node=value;p.to=null;p.z=0;
        await v.space().ready(value);
        if(kind==='fly'){
          p.node=({moon:'earth',mars:'moon',titan:'moon',echo:'titan',haven:'echo',void:'haven'})[value]||'void';
          p.to=value;p.length=2400;p.trackId='test';p.legCost=11;
          const course=track(4561,p.node,p.to,p.length,g.factor);
          g.courses.set('test',course);
          let dst=+yaw||137;
          if(dst<0){p.cursor=Math.floor(course.length*.7);dst=-dst}
          if(p.cursor===0&&course[0].distance<dst)p.cursor=Math.max(0,course.findIndex(q=>q.distance>dst));
          p.distance=Math.max(0,course[p.cursor].distance-dst);p.speed=48;
          if(kind==='fly'&&+yaw===333)p.contact={key:'flare',left:9,total:11};
          if(dst<=90){p.x=course[p.cursor].x+2;p.y=course[p.cursor].y+1;p.vx=1.1}
          yaw=0;
        }
      }
      p.car=kind==='car';if(kind==='fit')p.phase='fit';
      if(kind==='ascend'){p.h=n;p.phase='ascend';p.elapsed=6;p.engine=1}
      if(kind==='ground'&&n)p.z=n;
      if(kind==='site'){p.x=-45;p.z=48}
      g.simTime=kind==='site'?n:8;
      if(kind==='crew')for(let j=0;j<n*30;j++)advance(g);
      if(kind==='crash'){p.phase='crash';p.lastReason='隕石撞擊';p.elapsed=2}
      if(kind==='finish'){
        p.node='b';p.x=p.z=0;p.h=0;p.phase='winner';p.completed=['earth','moon','titan','echo','haven','void','b'];p.passed=37;
        g.clock=452;g.ended=true;g.winners=[0];g.result='已在暮灣安全著陸';g.winnerTime=452.7;
      }
      app.sync();app.input.yaw=+yaw;app.paint(.05);
    }
  }
}
