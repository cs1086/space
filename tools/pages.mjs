// A static site with its own clearly separated, single-device save. Only
// browser bundles and explicitly allowed assets may enter the public tree.
import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {mkdirSync,cpSync,readFileSync,writeFileSync,rmSync,readdirSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
process.chdir(root);
const out=resolve('.pages/space');
rmSync(out,{recursive:true,force:true});
mkdirSync(out,{recursive:true});
function write(name,body){
  const dest=join(out,name);
  mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,body);
}
function copy(file,to=file){cpSync(file,join(out,to),{recursive:true})}
function html(file,changes){
  let body=readFileSync(file,'utf8');
  for(const [from,to] of changes){
    const next=body.replace(from,to);
    if(next===body)throw Error('Static template changed in '+file+' at '+from);
    body=next;
  }
  write(file,body);
}
const app='https://cs1086.github.io/space/';
const repo='https://github.com/cs1086/space';
write('.nojekyll','');
for(const file of ['play/orbit.svg','play/game.css','voyage/world.css','voyage/study.css','voyage/study.js','voyage/model.js'])copy(file);
for(const [dir,allowed] of [['play/assets',/^[a-z0-9]+\.js$/],['screens',/^[a-z]+\.jpg$/]]){
  for(const f of readdirSync(dir))if(allowed.test(f))copy(dir+'/'+f);
}
for(const f of ['barlow/BarlowCondensed-SemiBold.ttf','barlow/OFL.txt','noto/GameTitle.woff2','noto/OFL.txt','three-LICENSE.txt','ws-LICENSE.txt'])copy('play/vendor/'+f);
for(const ext of ['js','wasm'])copy('node_modules/sql.js/dist/sql-wasm.'+ext,'play/vendor/sql-wasm.'+ext);
for(const doc of ['LICENSE','AUTHORS'])copy('node_modules/sql.js/'+doc,'play/vendor/sql-'+doc+'.txt');
html('index.html',[['</title>',`</title>
<meta name="description" content="駕駛飛船離開地球。展開 3D 星際競速，或與電腦船長合作、背叛、爭奪最後一個逃生席位。">
<meta property="og:title" content="貓哥星滅 · MAOGE XINGMIE">
<meta property="og:description" content="從地球發射，穿越黑洞。八艘船，一個逃生艙。">
<meta property="og:url" content="${app}">
<meta property="og:image" content="${app}screens/title.jpg">
<meta property="og:image:width" content="1440">
<meta property="og:image:height" content="756">
<meta property="og:image:alt" content="貓哥星滅，逐光號飛越地球軌道">
<meta name="twitter:card" content="summary_large_image">`]]);
html('voyage/index.html',[
  [/常駐遠征/g,'個人遠征'],['LIVE UNIVERSE　 /　常駐世界測試版','SOLO UNIVERSE　 /　單人存檔'],
  ['地球即將毀滅。所有船長共用這片宇宙，<br>第一個抵達移居地的人，將決定人類的未來。','從地球出發，找到人類的新家。<br>進度存在這個瀏覽器，可隨時回來續玩。'],
  ['輸入全服唯一名稱','輸入船長名稱'],
  ['登記後永久保留，無法更名。建議使用暱稱。','取名後無法修改。請避免無痕模式，以免進度消失。'],
  ['<button data-k="restore" class="ghost">已有船長憑證，接回原船</button>','<a href="guide.html#multiplayer" class="ghost">如何和好友共用宇宙　↗</a>'],
  ['正在聯絡地球發射港…','正在準備星圖…'],['>連線中<','>載入中<']
]);
html('voyage/study.html',[[/常駐遠征/g,'個人遠征']]);
html('play/credits.html',[['<footer>',`<section><h2>網頁版存檔</h2><p>個人遠征透過 <a href="https://github.com/sql-js/sql.js">sql.js</a> 在瀏覽器執行 SQLite。<a href="vendor/sql-LICENSE.txt">MIT 授權</a> · <a href="vendor/sql-AUTHORS.txt">作者</a></p></section><footer>`]]);
html('guide.html',[
  ['直接加入共用世界。挑一個你願意用到最後的暱稱，登記後點右上角船長名，下載私人憑證。日後換裝置，需要它才能接回你的船。','網頁版的個人遠征會自動存進這個瀏覽器。清除網站資料或結束無痕視窗，進度會消失。下方多人情境都能先和電腦演習。想與朋友開拓同一個宇宙，請看<a class="accent" href="#multiplayer">多人連線說明</a>。'],
  ['登記或接回船長','開始個人遠征'],['查看常駐星圖','查看星圖範例'],
  [/常駐世界/g,'個人遠征'],
  [/<p id="offline".*?<\/p>/,''],[/<script>[\s\S]*?<\/script>/,''],
  ['</main>',`<section id="multiplayer" class="split rev">
    <figure><a href="screens/convoy.jpg"><img loading="lazy" src="screens/convoy.jpg" alt="兩位船長在同一片宇宙護送方舟黑盒"></a><figcaption>多人主機的護航畫面。網頁版可先進行<a class="accent" href="voyage/?training=convoy">黑盒演習</a>。</figcaption></figure>
    <article><div class="eyebrow">06　 /　MULTIPLAYER</div>
      <h2>和好友共用一片宇宙。</h2>
      <p>目前這個網站提供單機飛行、個人遠征與十場電腦演習。即時交火、公開懸賞與共享排行榜由多人主機負責。主機存檔和網頁版互相獨立。</p>
      <p>同個信任區網內，由一台裝有 Node.js 24 以上的電腦解壓遊戲包，執行「啟動連線.command」或「Start-LAN.cmd」。其他人開啟主機視窗顯示的區網網址即可加入。請保留主機視窗。</p>
      <div class="actions"><a class="button" href="${repo}/archive/refs/heads/main.zip">下載多人主機　↓</a><a href="${repo}#readme">操作說明　↗</a></div>
    </article></section></main>`]
]);
const common={bundle:true,minify:true,legalComments:'eof',target:'es2021',platform:'browser',
  define:{__PAGES__:'true',__PREVIEW__:'false'}};
// Keep a returning player's cached UI and its local world in sync on updates.
const revision=file=>createHash('sha256').update(readFileSync(join(out,file))).digest('hex').slice(0,12);
await build({...common,entryPoints:['game/pages/session.js'],outfile:join(out,'voyage/local.js'),format:'esm'});
common.define.__LOCAL_REV__=JSON.stringify(revision('voyage/local.js'));
await Promise.all([['game/main.js','play/flight.js'],['game/voyage/main.js','voyage/world.js']].map(([src,to])=>
  build({...common,entryPoints:[src],outfile:join(out,to),format:'iife'})));
for(const file of ['index.html','voyage/index.html']){
  const page=readFileSync(join(out,file),'utf8');
  write(file,page.replace(/(src|href)="((?:play|voyage)\/[^"]+\.(?:css|js))"/g,
    (_,attr,path)=>`${attr}="${path}?v=${revision(path)}"`));
}
console.log('GitHub Pages output: '+out);
