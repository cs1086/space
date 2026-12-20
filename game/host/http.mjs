import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {join} from 'node:path';
import {WebSocketServer} from 'ws';
import {exerciseId} from '../voyage/exercises.js';
import {UniverseWire} from '../voyage/wire.mjs';
import {Rooms} from './rooms.mjs';
import {STEP} from '../core/world.js';

const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',
  jpg:'image/jpeg',ttf:'font/ttf',woff2:'font/woff2',svg:'image/svg+xml',txt:'text/plain; charset=utf-8'};
const allowed=/^\/(?:index\.html|guide\.html|screens\/[a-z]+\.jpg|voyage\/(?:index\.html|study\.html|world\.css|world\.js|model\.js|study\.js|study\.css)|play\/(?:flight\.js|orbit\.svg|game\.css|credits\.html|assets\/[a-z0-9]+\.js|vendor\/(?:barlow|noto)\/[a-zA-Z0-9.-]+\.(?:ttf|woff2|txt)|vendor\/[a-z-]+\.txt))$/;
export function buildServer({root=process.cwd(),manual=false,world=null}={}){
  const universe=world?new UniverseWire(world):null;
  const rooms=new Rooms(),exercises=new Set();
  const http=createServer(async(req,res)=>{
    let name=req.url.split('?')[0];
    if(name==='/'){
      const params=new URL(req.url,'http://localhost').searchParams;
      name=universe&&!params.has('join')&&!params.has('flight')?'/voyage/index.html':'/index.html';
    }
    if(name==='/voyage/'||name==='/voyage')name='/voyage/index.html';
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','no-referrer');
    if(!['GET','HEAD'].includes(req.method)||!allowed.test(name)){
      res.writeHead(404);res.end('Not found');return;
    }
    const path=join(root,name);
    try{
      const file=await stat(path);
      if(!file.isFile())throw Error('Not file');
      const tag='"'+file.size+'-'+Math.floor(file.mtimeMs)+'"';
      res.setHeader('ETag',tag);
      res.setHeader('Cache-Control','no-cache');
      if(req.headers['if-none-match']===tag){res.writeHead(304);res.end();return}
      res.writeHead(200,{'Content-Type':types[name.split('.').pop()],'Content-Length':file.size});
      if(req.method==='HEAD'){res.end();return}
      const stream=createReadStream(path);
      stream.on('error',()=>res.destroy());
      res.on('close',()=>stream.destroy());
      stream.pipe(res);
    }catch{res.writeHead(404);res.end('Not found')}
  });
  const sockets=new WebSocketServer({noServer:true,maxPayload:2320,perMessageDeflate:false});
  http.on('upgrade',(req,sock,head)=>{
    const origin=req.headers.origin;
    const lesson=universe&&req.url.startsWith('/training/')&&exerciseId(req.url.slice('/training/'.length));
    const channel=req.url==='/universe'?universe:req.url==='/room'?rooms:null;
    if(!channel&&!lesson||sockets.clients.size>=96||
        (origin&&origin!=='http://'+req.headers.host&&origin!=='https://'+req.headers.host)){
      sock.destroy();return;
    }
    sockets.handleUpgrade(req,sock,head,ws=>{
      if(!lesson){channel.connect(ws);return}
      // Practice has no access to the main database, names or tokens.
      const game=new UniverseWire({path:':memory:',period:120000,training:lesson});
      exercises.add(game);game.connect(ws);
      ws.once('close',()=>{exercises.delete(game);game.close()});
    });
  });
  let prev=performance.now(),debt=0;
  const run=manual?null:setInterval(()=>{
    const t=performance.now();debt+=Math.min(.5,(t-prev)*.001);prev=t;
    while(debt>=STEP){debt-=STEP;rooms.step();universe?.flights.step()}
  },9);
  const pulse=setInterval(()=>{
    rooms.heartbeat();universe?.heartbeat();
    for(const training of exercises)training.heartbeat();
  },12000);
  const close=()=>new Promise(resolve=>{
    clearInterval(run);clearInterval(pulse);universe?.close();
    for(const training of exercises)training.close();
    for(const s of sockets.clients)s.terminate();
    sockets.close();
    http.close(()=>resolve());http.closeAllConnections();
  });
  return {rooms,http,close,sockets,universe};
}
