import {spawn} from 'node:child_process';
import {networkInterfaces} from 'node:os';
import {resolve,dirname} from 'node:path';
import {buildServer} from './http.mjs';
const args=process.argv.slice(2),lan=args.includes('--lan');
const file=process.argv[1];
const root=resolve(dirname(file),file.endsWith('.cjs')?'..':'../..');
const port=Number((args.find(a=>a.startsWith('--port='))||'').slice(7)||process.env.PORT||4178);
const trial=args.includes('--trial');
const path=process.env.VOYAGE_DB||resolve(root,'.universe',trial?'trial.sqlite':'world.sqlite');
const world=args.includes('--classic')?null:{path,period:trial?120000:86400000};
const server=buildServer({root,world});
server.http.on('error',e=>{
  console.error(e.code==='EADDRINUSE'?'連線埠 '+port+' 已占用，請改用 --port=4179':e.message);process.exit(1);
});
server.http.listen(port,lan?'0.0.0.0':'127.0.0.1',()=>{
  const p=server.http.address().port;
  console.log('最後航窗　http://127.0.0.1:'+p+'/index.html　3D 試飛與短局');
  if(world){
    console.log('常駐宇宙　http://127.0.0.1:'+p+'/voyage/　'+(server.universe.store.period===120000?'測試時鐘，每 2 分鐘蓄能':'實時蓄能，每 24 小時一格'));
    console.log('世界存檔　'+path);
  }
  if(lan){
    for(const group of Object.values(networkInterfaces()))for(const a of group||[]){
      if(!a.internal&&a.family==='IPv4')console.log('區網連線　http://'+a.address+':'+p+(world?'/voyage/':'/'));
    }
  }else console.log('目前限本機使用。加入 --lan 可開放同一網路的玩家。');
  console.log('關閉伺服器請按 Control + C。');
  if(args.includes('--open')){
    const target='http://127.0.0.1:'+p+(world?'/voyage/':'/index.html');
    const [app,...parameters]=process.platform==='darwin'?['/usr/bin/open',target]:
      process.platform==='win32'?['rundll32.exe','url.dll,FileProtocolHandler',target]:['xdg-open',target];
    const browser=spawn(app,parameters,{stdio:'ignore',windowsHide:true,detached:true});
    browser.on('error',()=>console.log('請用瀏覽器開啟 '+target));
    browser.unref();
  }
});
for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>server.close().then(()=>process.exit(0)));
