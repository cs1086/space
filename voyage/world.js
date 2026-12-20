(()=>{var ln=typeof __PAGES__<"u"&&__PAGES__,jn=ln?"\u500B\u4EBA\u9060\u5F81":"\u5E38\u99D0\u9060\u5F81";function pf(i={}){let t={readyState:0,close(){this.readyState=3,this.release?.()},send(n){this.readyState===1&&this.receive?.(n)}},e=new URL("voyage/local.js",document.baseURI);return typeof __LOCAL_REV__<"u"&&(e.search="v="+__LOCAL_REV__),import(e.href).then(n=>n.openWorld(t,i)).catch(n=>{t.readyState>1||(console.warn("Unable to start local game",n),t.close(),t.onerror?.({message:n.explain||"\u7121\u6CD5\u958B\u555F\u500B\u4EBA\u904A\u6232\u3002\u8ACB\u78BA\u8A8D\u53EF\u4F7F\u7528\u7DB2\u7AD9\u5132\u5B58\u7A7A\u9593\uFF0C\u4E26\u91CD\u65B0\u8F09\u5165\u3002"}))}),t}var Ch=["first","rare","claim","bad","loss","kill","pulse","boss","duel","loot","attack","win","betray","help","bounty","trust","box","watch","plot","apology","mercy"],_1={major:Ch,combat:["kill","attack","loot","loss"],explore:["first","rare","claim","gain","jump","win","pulse"],boss:["boss","duel"],box:["box"],people:["betray","help","bounty","trust","kill","radio","watch","plot","apology","mercy"]},mf=(i,t)=>t==="all"||t==="my"||t==="boss"&&!!i.recap||_1[t]?.includes(i.kind);function fo(i,t,e){for(let s of t)i.set(s.seq,s);let n=[...i.values()].sort((s,r)=>r.seq-s.seq);for(let s of n.slice(e))i.delete(s.seq);return n.slice(0,e)}function Da(i,t){return i.bySeq.get(t)||i.book.get(t)||i.past?.events.find(e=>e.seq===t)||i.shared?.get(t)}function gf(i,t,e=!1){let n=++i.paging;if(!t){i.past=null,i.stack=[],i.render();return}let s=e?i.stack.slice(0,-1):[...i.stack,t];i.pending={id:n,path:s},i.send({type:"page",id:n,before:t,filter:i.filter})||i.toast("\u8ACB\u7A0D\u5019\uFF0C\u6B63\u5728\u91CD\u65B0\u9023\u7DDA\u3002")}function xf(i,t){if(t.id!==i.paging||i.pending?.id!==t.id||i.tab!=="events")return;i.stack=i.pending.path,i.past=t,i.pending=null,i.render();let e=document.getElementById("items");e&&(e.scrollTop=0)}var vf=["\u7070\u7FBD","\u8D64\u72D0","\u7375\u6236","\u5357\u5341\u5B57","\u5DE1\u96BC","\u77F3\u7AF9","\u4FE1\u5929\u7FC1"],po=i=>i<0&&i>=-vf.length?"\u96FB\u8166\xB7"+vf[-1-i]:"",yf=i=>Math.max(i.length,Math.min(8,...i.map(t=>t.fill||0))),_f=i=>i.map(t=>t.id+":"+(t.fill||0)).join("/"),bf=[0,2,3,4,5,6,7,8],Rh=32,Mf=60;var b1={audio:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',silent:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5"/>',fullscreen:'<path d="M3 9V4h6m6 0h6v5M3 15v5h6m6 0h6v-5"/>',settings:'<path d="M4 7h6m4 0h6M4 17h10m4 0h2"/><circle cx="12" cy="7" r="2.4"/><circle cx="16" cy="17" r="2.4"/>',group:'<path d="M2 20v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M15 5a3.5 3.5 0 1 1 0 7m2 2a5 5 0 0 1 5 5v1"/><circle cx="8.5" cy="7.5" r="3.5"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',prev:'<path d="m14 6-6 6 6 6"/>',next:'<path d="m10 6 6 6-6 6"/>',nav:'<path d="m4 20 8-17 8 17-8-4Z"/><path d="M12 11v5"/>',guide:'<path d="M3 4q6-1 9 2 3-3 9-2v15q-6-1-9 1-3-2-9-1ZM12 6v14"/>',map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6l3 1"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',fuel:'<path d="m12 2 6 9a7 7 0 1 1-12 0ZM9 14q0 3 3 3"/>',power:'<path d="M14 2 4 14h7l-1 8 10-13h-7z"/>',life:'<path d="M2 12h5l3-7 4 14 3-7h5"/><path d="M3 9a9.5 9.5 0 0 1 18 0M3 15a9.5 9.5 0 0 0 18 0" opacity=".54"/>',shield:'<path d="M12 2 4 5v6q.2 6.5 8 11 7.8-4.5 8-11V5ZM8 11l3 3 5-6"/>',radar:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7"/><circle cx="12" cy="12" r="1.1"/>',warn:'<path d="M12 3 1 21h22ZM12 9v5m0 3v.5"/>',check:'<path d="m4 12 5 5L20 6"/>',hold:'<circle cx="12" cy="12" r="7"/><path d="M12 2v6m0 8v6M2 12h6m8 0h6"/>',car:'<path d="M4 19v-7l2-6h12l2 6v7M4 12h16M5 17h14M6 14h2m8 0h2 0"/>',boost:'<path d="m5 18 7-6 7 6M5 11l7-6 7 6"/>',tool:'<path d="m10 15 8-8 2-1 1-3a6 6 0 0 0-8 7l-9 8a2 2 0 0 0 3 3l8-8a6 6 0 0 0 7-6"/>',person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2q.5-5.5 8-5.5t8 5.5Z"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/>',link:'<path d="M9 15l6-6M11 6l2-2a5 5 0 0 1 7 7l-2 2M6 11l-2 2a5 5 0 0 0 7 7l2-2"/>'};function Sf(i){return`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b1[i]||""}</svg>`}var oe=i=>String(i??"").replace(/[&"'<>]/g,t=>({"&":"&amp;",'"':"&quot;","'":"&#39;","<":"&lt;",">":"&gt;"})[t]);var F=(i,t,e,n="secondary",s=!1)=>`<button data-k="${i}" data-v="${oe(t)}" class="${n}" ${s?"disabled":""}>${e}</button>`,Ln=(i,t,e="main",n=!1)=>F("act",i,t,e,n),Dt=(i,t)=>`<div class="pair"><span>${i}</span><b>${t}</b></div>`,Dn=i=>`<div class="section">${i}</div>`,ae=i=>`<time data-end="${i}"></time>`,ee=(i,t)=>oe(po(t)||i.world?.players?.find(e=>e.id===t)?.name||"\u4EBA\u985E\u5171\u7528"),M1=new Intl.NumberFormat("zh-TW"),Je=i=>M1.format(i);var rr={standard:{label:"\u901A\u7528\u8266\u9AD4",cost:0,note:"\u57FA\u672C\u70AE\u64CA 36\uFF0C\u51B7\u537B 4 \u79D2\u3002\u5378\u4E0B\u6539\u88DD\u4E0D\u9000\u8CBB\u3002"},survey:{label:"\u5149\u8B5C\u9663\u5217",cost:18,note:"\u6383\u63CF\u5F8C\u63A1\u96C6\u98A8\u96AA\u8207\u7522\u91CF\u640D\u5931\u5404\u6E1B\u534A\u3002\u6BCF\u6B21\u6383\u63CF\u591A\u82B1 2 \u96FB\u3002"},armour:{label:"\u8907\u5408\u88DD\u7532",cost:24,note:"\u70AE\u64CA\u640D\u50B7\u964D\u4F4E\u7D04 20%\uFF0C\u63A1\u96C6\u4E8B\u6545\u640D\u50B7\u964D\u81F3 40\u3002\u98DB\u884C\u8207\u8E8D\u9077\u6BCF\u6B21\u591A\u8017 2 \u6CB9\u3002"},rail:{label:"\u78C1\u8ECC\u91CD\u70AE",cost:30,note:"\u6BCF\u70AE 52 \u50B7\u5BB3\uFF0C\u6D88\u8017 17 \u96FB\u3002\u51B7\u537B 6.5 \u79D2\uFF0C\u5C0D\u65B9\u80FD\u8D81\u4F60\u88DD\u586B\u9003\u96E2\u3002"},saver:{label:"\u7BC0\u6D41\u5F15\u64CE",cost:16,note:"\u6BCF\u6B21\u98DB\u884C\u8207\u8E8D\u9077\u7BC0\u7701 20% \u71C3\u6599\uFF0C\u5411\u4E0A\u53D6\u6574\u3002\u822A\u884C\u6642\u9593\u589E\u52A0 20%\u3002"}},Ds=i=>rr[i.rig]||rr.standard,Ih=(i,t)=>t?i?.rig==="armour"?t+2:i?.rig==="saver"?Math.ceil(t*.8):t:0,mo=(i,t)=>i?.rig==="saver"?Math.ceil(t*1.2):t,go=i=>i.rig==="survey"?7:5;function Ph(i){return i.rig==="rail"?{amount:52,power:17,cooldown:6500}:{amount:36,power:9,cooldown:4e3}}function Tf(i,t,e,n){let s=Ph(i).amount;return Math.round(s*(e?.61:1)*(t.shield>n?1/6:1)*(t.rig==="armour"?.8:1))}function Na(i,t){let e=t.sector===0,n=e?100:i.fuel,s=e||t.id==="garden"?20:i.food,r=Math.ceil((100-n)/6)+Math.ceil((20-s)*.8),o=e?"\u88DC\u6EFF\u7269\u8CC7":t.id==="garden"?"\u88DC\u7CE7\u3001\u5145\u96FB\u4E26\u7DAD\u4FEE":"\u5145\u96FB\u4E26\u7DAD\u4FEE";return{fuel:n,food:s,help:o,fee:r?r+4:0,possible:!!i.cargo||i.hp<100||i.power<100||n>i.fuel||s>i.food}}var wf=[{ice:"\u971C\u84CB\u885B\u661F",garden:"\u7FE0\u6D77\u88DC\u7D66\u661F",ore:"\u8108\u885D\u7926\u5E36",wreck:"\u5931\u806F\u88DC\u7D66\u8239",fuel:36,haul:42,risk:10,crate:46,bio:10},{ice:"\u85CD\u51B0\u885B\u661F",garden:"\u82D4\u539F\u7A79\u9802",ore:"\u9435\u93B3\u7926\u5E36",wreck:"\u5EE2\u68C4\u57F9\u990A\u8259",fuel:48,haul:38,risk:7,crate:55,bio:17},{ice:"\u767D\u591C\u51B0\u539F",garden:"\u73CA\u745A\u6D77\u661F",ore:"\u9AD8\u71B1\u7926\u5E36",wreck:"\u5931\u806F\u51B7\u51CD\u8239",fuel:28,haul:55,risk:18,crate:36,bio:6},{ice:"\u8584\u9727\u885B\u661F",garden:"\u6D6E\u5CF6\u7DA0\u6D32",ore:"\u78C1\u66B4\u7926\u5E36",wreck:"\u7121\u4EBA\u65B9\u821F",fuel:40,haul:46,risk:12,crate:51,bio:14},{ice:"\u51CD\u6E56\u885B\u661F",garden:"\u98A8\u5E06\u8FB2\u5834",ore:"\u788E\u661F\u7926\u5E36",wreck:"\u5C01\u9396\u91AB\u7642\u8259",fuel:32,haul:51,risk:15,crate:58,bio:20},{ice:"\u9577\u51AC\u51B0\u539F",garden:"\u96E8\u6797\u7A79\u9802",ore:"\u9237\u85CD\u7926\u5E36",wreck:"\u5931\u806F\u63A2\u6E2C\u8239",fuel:44,haul:40,risk:8,crate:42,bio:8}],Lh=i=>wf[(i*5+Math.floor(i/7))%wf.length],or=3;function ar(i,t,e,n){let s=Lh(t.sector),r=t.id==="moon",o=t.id==="vein",a=o&&e.flare===t.sector,l=r?12:o?a?60:s.haul:s.crate,c=r?0:o?s.risk:s.bio,h=n&&i.rig==="survey",u=n?Math.round(c*(h?1.75:3.5))/10:c,d=i.samples?.pulse===e.pulse&&i.samples?.sites[t.sector+"-"+t.id]||0,f=Math.max(0,or-d),p=Math.floor(l*(r||!n?1:h?.9:.8));return{amount:Math.max(1,Math.floor(p/2**Math.min(6,Math.max(0,d-or+1)))),fresh:f,standard:p,risk:u,loss:i.rig==="armour"?40:55,fuel:r?s.fuel:0,food:t.id==="echo"?6:0}}var ke=384,Kn=864e5,S1=12;var lr=120,F3=18*6e4,O3=20*6e4,Nn=(i,t=3)=>String(i).padStart(t,"0"),fn=i=>i===0?"\u592A\u967D\u7CFB":i===ke?"\u65B0\u5BB6\u5712":["\u5929\u9D5D","\u7375\u6236","\u8239\u5E95","\u5929\u7434","\u4ED9\u540E","\u5357\u9B5A","\u5929\u9DF9","\u671B\u9060\u93E1","\u9CF3\u51F0","\u5929\u9F8D","\u767D\u9CE5","\u5C0F\u718A"][Math.floor((i-1)/32)]+"\u5EA7\u5340 "+Nn((i-1)%32+1,2),Gt=i=>"S"+Nn(i),Dh=i=>(i<0?"\u2212":"+")+Nn(Math.abs(i),2),Oh=i=>"X "+Dh(i.x)+"\u3000Y "+Dh(i.y)+"\u3000Z "+Dh(i.z),Ai=i=>Gt(i.sector)+"\u3000"+Oh(i),Fh=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z),Nh=new Map;function Ns(i){if(!Number.isInteger(i)||i<0||i>ke)return[];if(Nh.has(i))return Nh.get(i);let t=i,e=Lh(t),n=t%2?-1:1,s=t*17%21,r=(a,l,c)=>{if(!t)return{x:a,y:l-4,z:c};let h=Math.abs(t*7177+31*a+53*l+97*c);return{x:(a+h%7-3)*n,y:l+s-4+Math.floor(h/7)%7-3,z:c+Math.floor(h/49)%39-19}},o=[{id:"home",title:t?"\u7B2C "+t+" \u4E2D\u7E7C\u6E2F":"\u5730\u7403\u767C\u5C04\u6E2F",...r(-56,4,2),safe:!0,type:"port",note:t?"\u53EF\u4EA4\u8CA8\u3001\u5145\u96FB\u3001\u7DAD\u4FEE\u3002\u63A1\u51B0\u53D6\u5F97\u71C3\u6599\uFF0C\u751F\u614B\u7AD9\u63D0\u4F9B\u7CE7\u98DF\u3002":"\u505C\u6CCA\u5B58\u8CA8\uFF0C\u7DAD\u4FEE\u53CA\u88DC\u5145\u71C3\u6599\u3001\u96FB\u529B\u548C\u7CE7\u98DF\u3002"},{id:"moon",title:t?e.ice:"\u6708\u7403\u5357\u6975",...r(-24,-30,8),safe:!0,type:"ice",note:"\u5B89\u5168\u63A1\u51B0\uFF0C\u71C3\u6599 +"+e.fuel+"\u3002"},{id:"garden",title:t===ke?"\u96F2\u5CAC\u6B96\u6C11\u5730":t?e.garden:"\u706B\u661F\u751F\u614B\u7AD9",...r(27,29,-13),safe:!0,type:"bio",note:"\u53EF\u91CD\u5EFA\u98DB\u8239\u3001\u88DC\u5145\u7DAD\u751F\u8207\u4EA4\u8CA8\u3002"},{id:"vein",title:t?e.ore:"\u5C0F\u884C\u661F\u5BCC\u7926\u5E36",...r(17,-13,16),type:"ore",risk:!0,note:"\u9AD8\u50F9\u7926\u77F3\uFF0C\u53EF\u80FD\u9047\u5230\u9695\u77F3\u6216\u906D\u5176\u4ED6\u8239\u9577\u8972\u64CA\u3002"},{id:"echo",title:e.wreck,...r(-32,34,-7),type:"ruin",risk:!0,note:"\u8259\u5167\u6709\u88DC\u7D66\u7BB1\u548C\u7570\u5F62\u3002\u5148\u6383\u63CF\u53EF\u964D\u4F4E\u98A8\u96AA\u3002"},{id:"boss",title:["\u541E\u661F\u8005","\u88C2\u6F6E\u738B","\u6C38\u591C\u6BCD\u5DE2","\u6DF1\u6DF5\u5DE8\u9BE8"][t%4],...r(61,-28,-18),type:"boss",risk:!0,note:"2\u20138 \u4EBA\u5408\u529B\u7834\u76FE\u3002\u50C5\u4E00\u500B\u9003\u751F\u5E2D\u4F4D\uFF0C\u4E5F\u53EF\u80FD\u5168\u6EC5\u3002\u843D\u6557\u9000\u56DE\u5165\u5834\u524D\u7684\u751F\u5B58\u9EDE\u3002"},{id:"rift",title:t?"\u9ED1\u6D1E\u5916\u7DE3":"\u9060\u7AEF\u88C2\u9699\u5165\u53E3",...r(66,6,24),type:"gate",risk:!0,note:"\u62FF\u4E00\u683C\u8E8D\u9077\u80FD\u91CF\u4E0B\u6CE8\u300237% \u6210\u529F\u591A\u524D\u9032\u4E09\u6BB5\uFF0C\u5426\u5247\u539F\u5730\u53D7\u640D\u3002"}].map(a=>Object.freeze({...a,sector:t,risk:!!a.risk,safe:!!a.safe}));return Nh.set(t,Object.freeze(o)),o}var Zt=(i,t)=>Ns(i).find(e=>e.id===t);function cs(i,t,e=!1){let n=Math.max(i+1,Math.min(i+3,t-S1));return Math.min(ke,n+(e?3:0))}function Ua(i,t,e=i.sector){let n=Zt(i.sector,i.site),s=Zt(t.sector,t.id);if(!n||!s)return null;let r=Fh(n,s),o=t.sector!==i.sector,a=t.sector<i.sector,l=o?s.id==="home"||a?0:Fh(Zt(t.sector,"home"),s):r,c=Ih(i,Math.ceil(l/8)),h=0,u=i.sector,d=0,f=0;for(;u<t.sector;){let p=Math.min(t.sector,cs(u,e)),x=cr(p-u,i);d||(f=p),c+=x.fuel,h+=x.food,u=p,d++}return{seconds:mo(i,l?Math.ceil(3+l*.085):0)+d*mo(i,30),fuel:c,food:h,legs:d,first:f,distance:Math.ceil(r),back:a,far:o}}function Fa(i){let t=Math.max(0,Math.ceil(i/1e3)),e=Math.floor(t/3600),n=Math.floor(e/24);return n?n+" \u5929 "+e%24+" \u5C0F\u6642":(e?Nn(e,2)+":":"")+Nn(Math.floor(t%3600/60),2)+":"+Nn(t%60,2)}function Af(i){if(typeof i!="string"||i.length>96)return null;let t=i.normalize("NFKC").trim().replace(/ +/g," ");return/^[\p{L}\p{N}][\p{L}\p{N} _-]{0,11}$/u.test(t)?{name:t,key:t.toUpperCase().toLowerCase().normalize("NFKC")}:null}var Uh=i=>Math.min(9e5,i/8),xo=i=>Uh(i)>=6e4?Uh(i)/6e4+" \u5206\u9418":Math.ceil(Uh(i)/1e3)+" \u79D2",Qn=(i,t)=>i+"-"+t;function vo(i,t){let e=Zt(i.sector,i.place||i.site||i.id),n=Zt(t.sector,t.place||t.site||t.id);if(!e?.safe||!n?.safe)return null;let s=Math.abs(e.sector-n.sector),r=Math.ceil(Fh(e,n)),o=s*200+r;return{distance:o,stages:s,local:r,cost:4+Math.ceil(o/50)}}var Ef=(i,t)=>vo(i,t)?.cost??1/0;function cr(i,t){return i<=0?{fuel:0,food:0}:{fuel:Ih(t,18+6*(i-1)),food:2+Math.floor((i-1)/2)}}var hr={lands:"\u4F54\u9818\u661F\u7403",played:"\u904A\u73A9\u6642\u6578",resources:"\u8CC7\u6E90\u6578",kills:"\u6467\u6BC0\u73A9\u5BB6\u6578"};function Cf(i,t="lands"){if(!Object.hasOwn(hr,t))return[];let e=[...i].sort((r,o)=>o[t]-r[t]||r.id-o.id),n=0,s=null;return e.map((r,o)=>{let a=t==="played"?Math.floor(r.played/1e3):r[t];return s!==a&&(n=o+1),s=a,{...r,rank:n}})}function Us(i){let t=Math.max(0,Math.floor(i/1e3));return[Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(e=>Nn(e,2)).join(":")}var yo=(i,t)=>Math.min(ke,4+Math.floor(Math.max(0,t-i.epoch)/i.period*1.08));function hs(i,t){if(!t.safe)return null;let e=i.tasks?.[Qn(t.sector,t.id)]||{},n=1,s=0,r,o,a,l;if(t.id==="moon")l="mine",n=t.sector?1+t.sector%3:1,r=n===1?"\u91CD\u555F\u51B0\u7926\u4E95":"\u4FEE\u5FA9\u4F4E\u6EAB\u7BA1\u7DDA",s=Number(e.mine||0),a=12*n,o="\u5728\u6B64\u63A1\u51B0 "+Math.min(s,n)+" / "+n+" \u6B21";else if(t.id==="home"){let h=t.sector%3;l=["scan","vein","echo"][h],r=["\u67B6\u8A2D\u6E2C\u7E6A\u53F0","\u6E2C\u7E6A\u9AD8\u80FD\u7926\u8108","\u8FFD\u67E5\u5931\u806F\u8A0A\u865F"][h],s=Number(e[l]||0),a=h?18:8,o=h?"\u524D\u5F80"+Zt(t.sector,l).title+"\u6383\u63CF\uFF0C\u518D\u56DE\u5230\u672C\u6E2F":"\u5728\u6B64\u5B8C\u6210\u4E00\u6B21\u6383\u63CF"}else l="resupply",n=1+t.sector%3*12,r=["\u6062\u5FA9\u751F\u614B\u7A79\u9802","\u91CD\u5EFA\u4F9B\u6C34\u7CFB\u7D71","\u4FEE\u88DC\u6EAB\u5BA4\u5916\u6BBC"][t.sector%3],s=Number(e[l]||0),a=24+t.sector%3*6,o=n===1?"\u5728\u6B64\u5B8C\u6210\u4E00\u6B21\u88DC\u7D66\u5165\u5EAB":"\u5728\u6B64\u4EA4\u8CA8 "+Math.min(s,n)+" / "+n+" \u4EFD";let c=2+(t.sector*11+(t.id==="moon"?1:t.id==="home"?2:3))%4;return{title:r,goal:o,needed:a,rate:c,key:l,done:s>=n,enough:i.bank+i.cargo>=a}}var Bh={sos:{title:"\u8ACB\u6C42\u6551\u63F4",line:"\u6211\u7684\u8239\u9700\u8981\u96FB\u529B\u6216\u4FEE\u7406\uFF0C\u8ACB\u6C42\u652F\u63F4\u3002",duration:120},peace:{title:"\u627F\u8AFE\u505C\u706B",line:"\u63A5\u4E0B\u4F86 60 \u79D2\uFF0C\u6211\u4FDD\u8B49\u4E0D\u958B\u706B\u3002",duration:60},share:{title:"\u627F\u8AFE\u5E73\u5206",line:"90 \u79D2\u5167\u5171\u540C\u6253\u6488\uFF0C\u6211\u6703\u5E73\u5206\u8CA8\u7269\u3002",duration:90},escort:{title:"\u5FB5\u6C42\u8B77\u822A",line:"\u9700\u8981\u6709\u4EBA\u63A9\u8B77\u6211\u904B\u9001\u9ED1\u76D2\uFF0C\u5831\u916C\u7167\u7D04\u5B9A\u3002",duration:60},rally:{title:"\u96C6\u7D50\u6311\u6230",line:"\u6709\u4EBA\u8981\u4E00\u8D77\u6311\u6230\u9996\u9818\u55CE\uFF1F\u6211\u4F86\u8CA0\u8CAC\u4F9B\u80FD\u3002",duration:120},hunt:{title:"\u901A\u5831\u57CB\u4F0F",line:"\u9019\u88E1\u53EF\u80FD\u6709\u57CB\u4F0F\u3002\u9760\u8FD1\u6642\u8ACB\u5148\u6383\u63CF\u3002",duration:90}};var Rf=(i,t)=>i.state.relationships.find(e=>e.actor===t&&e.other===i.me.id),If=(i,t)=>i.state.relationships.find(e=>e.actor===i.me.id&&e.other===t);function Pf(i,t){let e=new Set([t.actor,t.target,...t.participants||[]].filter(n=>n>0&&n!==i.me.id));return e.size?'<div class="responses">'+[...e].map(n=>F("captain",n,ee(i,n)+" \u2197")).join("")+"</div>":""}function kh(i,t){let e=Rf(i,t);return e?.compensation?'<small class="gold">\u3000\u6C42\u548C +'+e.compensation+"</small>":If(i,t)?.compensation?'<small class="mint">\u3000\u5DF2\u8CE0\u511F</small>':""}function Lf(i,t,e,n){let s=i.me,r=!!s.job||s.raid||s.paired||s.rebuild||i.state.sortie,o="";if(e?.grievance&&!i.world.meta.winner&&(o+=e.compensation?`<p class="gold">\u5DF2\u4ED8\u7D66\u5C0D\u65B9 ${e.compensation} \u7269\u8CC7\u3002\u5C0D\u65B9\u53EF\u4EE5\u9078\u64C7\u548C\u89E3\uFF0C\u4E5F\u53EF\u4EE5\u61F8\u8CDE\u4F60\u3002</p>`:`<h3>\u4F60\u9858\u610F\u5148\u8CE0\u511F\u55CE\uFF1F</h3><p>\u5C0D\u65B9\u6709\u6B0A\u61F8\u8CDE\u4F60\u3002\u8CE0\u511F\u6703\u7ACB\u523B\u532F\u5165\u5C0D\u65B9\u5009\u5EAB\uFF0C\u7121\u6CD5\u6536\u56DE\u3002\u5C0D\u65B9\u53EF\u4EE5\u4E0D\u539F\u8AD2\u4F60\u3002</p>
        <div class="responses">${[12,36,72].map(a=>F("apology",t.id+"-"+a,"\u4ED8 "+a,"mild",s.bank<a||r)).join("")}</div>`),n?.compensation&&!i.world.meta.winner){let a=i.state.posts.find(l=>l.mark===t.id);o+=`<div class="resolveDebt"><b class="gold">\u5C0D\u65B9\u5DF2\u7D93\u4ED8\u7D66\u4F60 ${n.compensation} \u7269\u8CC7</b>
      <p>${a?"\u9019\u7B46\u9322\u5DF2\u5165\u5EAB\u3002\u539F\u8AD2\u5C0D\u65B9\u4E5F\u4E0D\u6703\u64A4\u92B7\u5148\u524D\u7684\u61F8\u8CDE\u3002":"\u7269\u8CC7\u5DF2\u5165\u5EAB\u3002\u4F60\u53EF\u4EE5\u653E\u4E0B\u6069\u6028\uFF0C\u4E5F\u53EF\u4EE5\u62FF\u9019\u7B46\u9322\u61F8\u8CDE\u4ED6\u3002"}</p>
      <div class="responses">${F("mercy",t.id,"\u63A5\u53D7\u548C\u89E3","mild",r)}${a?"":F("post",t.id+"-"+n.compensation,"\u61F8\u8CDE "+n.compensation+" \u7269\u8CC7","hostile",r||s.bank<n.compensation)}</div></div>`}return(n?.forgiven||e?.forgiven||n?.refused||e?.refused)&&(o+=`<p>\u7D2F\u8A08\u8CE0\u511F\u3000\u4F60\u4ED8\u4E86 ${Je(e?.paid||0)}\uFF0C\u5C0D\u65B9\u4ED8\u4E86 ${Je(n?.paid||0)}\u3002<br>\u4F60\u66FE\u539F\u8AD2\u5C0D\u65B9 ${n?.forgiven||0} \u6B21\uFF0C\u5C0D\u65B9\u539F\u8AD2\u904E\u4F60 ${e?.forgiven||0} \u6B21\u3002</p>`),o+`<div class="stack">${F("shared",t.id,"\u6211\u5011\u7684\u5171\u540C\u7D93\u6B77\u3000\u2197","secondary")}</div>`}function Df(i,t){if(!document.getElementById("dialog").open||!document.getElementById("ourHistory")||t.peer!==i.companion)return;i.shared=new Map(t.events.map(r=>[r.seq,r]));let e=new Intl.DateTimeFormat("zh-TW",{dateStyle:"short",timeStyle:"short",hour12:!1}),n=t.events.map(r=>`<button class="historyRow" data-k="${r.recap?"report":"sharedPoint"}" data-v="${r.seq}">
    <small>${e.format(r.at)}\u3000\xB7\u3000#${r.seq}</small>
    <b>${r.recap?"\u3010\u6230\u5831\u3011":""}${oe(r.text)}</b>
    <span>${Zt(r.sector,r.site).title}\u3000${Ai(r)}\u3000\u2197</span></button>`).join(""),s=t.events.length===24?F("sharedBefore",t.events.at(-1).seq,"\u8F03\u65E9\u7684\u5171\u540C\u7D93\u6B77"):"";i.modal("\u8207 "+ee(i,t.peer)+" \u7684\u5F80\u4E8B",`<div id="ourHistory">
    <p>\u53EA\u5217\u51FA\u4F60\u5011\u5171\u540C\u53C3\u8207\u7684\u516C\u958B\u4E8B\u4EF6\u3002\u9EDE\u9078\u53EF\u56DE\u5230\u5EA7\u6A19\u6216\u67E5\u770B\u6230\u5831\u3002</p>
    ${n||"<p>\u9084\u6C92\u6709\u5176\u4ED6\u5171\u540C\u7D00\u9304\u3002</p>"}
    <div class="stack">${s}${F("captain",t.peer,"\u8FD4\u56DE\u8239\u9577\u8CC7\u6599","secondary")}</div></div>`)}function Nf(i,t,e){let n=document.getElementById("dialog");if(t==="shared"||t==="sharedBefore"){let s=t==="shared"?+e:i.companion;return i.companion=s,i.modal("\u5171\u540C\u7D93\u6B77",'<p id="ourHistory">\u6B63\u5728\u8B80\u53D6\u5EE3\u64AD\u2026</p>'),i.send({type:"shared",peer:s,before:t==="shared"?void 0:+e})||n.close(),!0}if(t==="sharedPoint"){let s=i.shared?.get(+e);return s&&(n.close(),i.locate(s.sector,s.site,s)),!0}if(t==="mercy"||t==="apology"){let[s,r]=e.split("-").map(Number),o=t==="apology",a=o?If(i,s):Rf(i,s);return a?.grievance?(i.intention={cmd:o?"apologize":"forgive",target:s,amount:o?r:void 0,revision:a.revision},i.modal(o?"\u5411 "+ee(i,s)+" \u8CE0\u7F6A":"\u63A5\u53D7 "+ee(i,s)+" \u7684\u9053\u6B49",`<p>${o?"\u7ACB\u523B\u5F9E\u4F60\u7684\u5009\u5EAB\u532F\u51FA "+r+" \u7269\u8CC7\uFF0C\u9918\u984D "+(i.me.bank-r)+"\u3002\u5C0D\u65B9\u5C31\u7B97\u62FF\u9019\u7B46\u9322\u61F8\u8CDE\u4F60\uFF0C\u4F60\u4E5F\u6536\u4E0D\u56DE\u4F86\u3002":"\u4F60\u6703\u653E\u68C4\u9019\u6B21\u7684\u61F8\u8CDE\u6B0A\u3002"+a.compensation+" \u7269\u8CC7\u5DF2\u5165\u5EAB\u3002\u820A\u7684\u516C\u958B\u61F8\u8CDE\u3001\u904E\u53BB\u7684\u80CC\u53DB\u548C\u6230\u7E3E\u90FD\u6703\u4FDD\u7559\u3002"}</p>
      <div class="stack">${F("confirmTruce","",o?"\u5148\u4ED8\u6B3E\uFF0C\u8ACB\u6C42\u548C\u89E3":"\u78BA\u5B9A\u539F\u8AD2","main")}${F("close","","\u518D\u60F3\u4E00\u4E0B")}</div>`),!0):(n.close(),i.toast("\u9019\u6B21\u6069\u6028\u5DF2\u4E86\u7D50\u3002"),!0)}if(t==="confirmTruce"&&i.intention){let{cmd:s,...r}=i.intention;return i.intention=null,n.close(),i.command(s,r),!0}return!1}var Uf="last-window.captain.v1",Ff=i=>typeof i=="string"&&/^[a-zA-Z0-9_-]{43}$/.test(i);function Of(i){if(i.training||!i.auth||!i.me||!Ff(i.badge))return;let t={type:Uf,epoch:i.world.meta.epoch,host:location.host,name:i.me.name,badge:i.badge},e=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),n=document.createElement("a");n.download="\u8C93\u54E5\u661F\u6EC5-"+i.me.name+"-\u79C1\u4EBA\u6191\u8B49.json",n.href=e,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),3e4)}async function Bf(i,t){let e=document.getElementById("fileInfo"),n=document.getElementById("original"),s=t.files[0];if(!(!n||!s)){n.value="",e.textContent="";try{if(s.size>2048)throw new Error;let r=JSON.parse(await s.text());if(r.type!==Uf||!Ff(r.badge)||typeof r.name!="string"||r.name.length>24)throw new Error;if(!n.isConnected||s!==t.files[0])return;if(r.epoch!==i.world?.meta.epoch){e.textContent="\u9019\u4EFD\u5099\u4EFD\u4F86\u81EA\u53E6\u4E00\u500B\u4E16\u754C\uFF0C\u8ACB\u78BA\u8A8D\u4E3B\u6A5F\u548C\u7DB2\u5740\u3002";return}n.value=r.badge,e.textContent="\u5DF2\u8B80\u53D6 "+r.name+" \u7684\u6191\u8B49\u3002"+(r.host!==location.host?"\u4E3B\u6A5F\u7DB2\u5740\u8207\u5099\u4EFD\u6642\u4E0D\u540C\uFF0C\u8ACB\u78BA\u8A8D\u9019\u662F\u4F60\u8A8D\u8B58\u7684\u4E3B\u6A5F\u3002":"")}catch{e.textContent="\u7121\u6CD5\u8B80\u53D6\u9019\u4EFD\u5099\u4EFD\uFF0C\u8ACB\u9078\u64C7\u904A\u6232\u532F\u51FA\u7684\u79C1\u4EBA\u6191\u8B49\u6A94\u6848\u3002"}}}var ur=(i,t)=>"<b>"+ee(i,t)+"</b>",w1={refused:"\u5C0D\u65B9\u5DF2\u5A49\u62D2",exposed:"\u63D0\u6848\u5DF2\u66DD\u5149",pending:"\u7B49\u5019\u56DE\u8986"};function kf(i){let t=i.state.raid,e=i.me,n=t.members.filter(h=>h.live),s=t.me.plots||[];if(t.stage!=="duel"||n.length<3)return"";let r=s.find(h=>h.status==="signed"),o=(t.alerts||[]).map(h=>'<p class="red">'+h+"</p>").join("");if(r){let h=r.from===e.id?r.to:r.from,u=["pierce","shot"].includes(i.orders.move)&&i.orders.target===r.target;return o+`<div class="whisper">\u8207 ${ur(i,h)} \u7D04\u5B9A\u96C6\u706B ${ur(i,r.target)}
      <p class="${u?"mint":"red"}">${u?"\u5DF2\u7784\u6E96\u7D04\u5B9A\u76EE\u6A19\uFF0C\u8A18\u5F97\u9001\u51FA\u6307\u4EE4\u3002":"\u9019\u6A23\u6703\u5931\u4FE1\uFF0C\u5C0D\u65B9\u53EF\u51FA\u8CC7\u61F8\u8CDE\u3002"}</p>
      ${u?"":F("target",r.target,"\u7784\u6E96\u7D04\u5B9A\u76EE\u6A19","mild")}</div>`}let a=s.filter(h=>h.to===e.id&&h.status==="pending"),l=s.find(h=>h.from===e.id),c=a.map(h=>`<div class="whisper">\u5BC6\u8A0A\u3000${ur(i,h.from)} \u9080\u4F60\u4E00\u8D77\u6253 ${ur(i,h.target)}
    <div class="responses">${F("plotYes",h.from,"\u7B54\u61C9","mild")}${F("plotNo",h.from,"\u5A49\u62D2","secondary")}${F("plotExpose",h.from,"\u63ED\u7A7F","hostile")}</div></div>`).join("");return l?o+c+`<p class="gold">\u9080 ${ee(i,l.to)} \u570D\u653B ${ee(i,l.target)}\u3000\xB7\u3000${w1[l.status]}</p>`:o+c+F("plotMenu","","\u63D0\u8B70\u806F\u624B\u653B\u64CA\u3000\xB7\u3000\u672C\u8F2A\u5BC6\u7D04","secondary")}function zf(i,t,e){if(!t.startsWith("plot"))return!1;let n=i.state.raid,s=i.me,r=document.getElementById("dialog");if(!n?.me||n.stage!=="duel")return r.close(),!0;let o=i.orderKey,a=n.members.filter(u=>u.live&&u.id!==s.id),l=(u,d=0)=>`<div class="responses">${a.filter(f=>f.id!==d).map(f=>F(u,d?d+"."+f.id:f.id,ee(i,f.id))).join("")}</div>`,c="<p>\u6BCF\u8F2A\u9650\u4E00\u4EFD\u5BC6\u7D04\u3002\u96D9\u65B9\u90FD\u8981\u53E6\u5916\u9001\u51FA\u958B\u706B\u6216\u7A7F\u76FE\u70AE\uFF0C\u7784\u6E96\u540C\u4E00\u4EBA\u3002\u6539\u6253\u5225\u4EBA\u3001\u9632\u79A6\u3001\u6436\u8259\u6216\u6C92\u51FA\u624B\uFF0C\u90FD\u6703\u7559\u4E0B\u5931\u4FE1\u7D00\u9304\uFF0C\u5C0D\u65B9\u53EF\u4EE5\u61F8\u8CDE\u3002</p>",h=n.me.plots.find(u=>u.from===+e&&u.to===s.id&&u.status==="pending");if(t==="plotMenu")i.plotTurn=o,i.modal("\u9078\u64C7\u5BC6\u8AC7\u5C0D\u8C61",`<p>\u8AB0\u503C\u5F97\u4F60\u4FE1\u4EFB\uFF1F\u5C0D\u65B9\u80FD\u7B54\u61C9\u3001\u5A49\u62D2\uFF0C\u6216\u628A\u63D0\u6848\u516C\u958B\u7D66\u6240\u6709\u4EBA\u3002</p>${l("plotWith")}${c}`);else if(t==="plotWith"&&i.plotTurn===o)i.modal("\u9080\u8ACB "+ee(i,+e)+" \u96C6\u706B",`<p>\u9078\u64C7\u672C\u8F2A\u7684\u653B\u64CA\u76EE\u6A19\uFF0C\u9EDE\u64CA\u5F8C\u7ACB\u523B\u9001\u51FA\u5BC6\u8A0A\u3002</p>${l("plotAim",+e)}${c}`);else if(t==="plotAim"&&i.plotTurn===o){let[u,d]=e.split(".").map(Number);r.close(),i.command("conspire",{with:u,target:d,turn:o})}else t==="plotYes"&&h?(i.plotTurn=o,i.modal("\u7D04\u5B9A\u653B\u64CA "+ee(i,h.target),c+`<div class="stack">${F("plotSign",e,"\u540C\u610F\u5BC6\u7D04\uFF0C\u53E6\u884C\u4E0B\u4EE4","main")}${F("close","","\u53D6\u6D88")}</div>`)):t==="plotExpose"&&h?(i.plotTurn=o,i.modal("\u7576\u773E\u63ED\u7A7F",`<p>\u5B87\u5B99\u5EE3\u64AD\u6703\u516C\u5E03 ${ur(i,+e)} \u9080\u8ACB\u4F60\u653B\u64CA ${ur(i,h.target)}\uFF0C\u76EE\u6A19\u5C07\u6536\u5230\u901A\u77E5\u3002</p>
      <div class="stack">${F("plotShow",e,"\u516C\u958B\u9019\u5C01\u5BC6\u8A0A","hostile")}${F("close","","\u53D6\u6D88")}</div>`)):h&&(t==="plotNo"||i.plotTurn===o)?(r.close(),i.command("replyPlot",{from:+e,answer:t==="plotSign"?"agree":t==="plotShow"?"expose":"pass",turn:o})):(r.close(),i.toast("\u672C\u8F2A\u9080\u7D04\u5DF2\u7D50\u675F\u3002"));return!0}var Sp=0,Tu=1,wp=2;var $s=1,Tp=2,Wr=3,Ni=0,kn=1,He=2,qs=0,$r=1,bn=2,Au=3,Eu=4,Ap=5;var Xs=100,Ep=101,Cp=102,Rp=103,Ip=104,Pp=200,Lp=201,Dp=202,Np=203,Cu=204,Ru=205,Up=206,Fp=207,Op=208,Bp=209,kp=210,zp=211,Gp=212,Vp=213,Hp=214,fl=0,pl=1,ml=2,Pr=3,gl=4,xl=5,vl=6,yl=7,Yl=0,Wp=1,$p=2,Ui=0,Iu=1,Pu=2,Lu=3,aa=4,Du=5,Nu=6,Uu=7;var Fu=300,Js=301,qr=302,Xr=303,Zl=304,Lr=1e3,Ci=1001,_l=1002,mn=1003,qp=1004;var la=1005;var Fn=1006,jl=1007;var ss=1008;var Vn=1009,Ou=1010,Bu=1011,Jr=1012,Kl=1013,yi=1014,si=1015,_i=1016,Ql=1017,tc=1018,Ys=1020,ku=35902,zu=35899,Gu=1021,Vu=1022,bi=1023,Qi=1026,rs=1027,ec=1028,nc=1029,Ms=1030,ic=1031;var sc=1033,ca=33776,ha=33777,ua=33778,da=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37488,fc=37489,fa=37490,pc=37491,mc=37808,gc=37809,xc=37810,vc=37811,yc=37812,_c=37813,bc=37814,Mc=37815,Sc=37816,wc=37817,Tc=37818,Ac=37819,Ec=37820,Cc=37821,Rc=36492,Ic=36494,Pc=36495,Lc=36283,Dc=36284,pa=36285,Nc=36286;var Do=2300,bl=2301,ul=2302,du=2303,fu=2400,pu=2401,mu=2402;var Xp=3200;var ma=0,Jp=1,ri="",Ye="srgb",No="srgb-linear",Uo="linear",Le="srgb";var dl=7680;var Yp=519,Zp=512,jp=513,Kp=514,Hu=515,Qp=516,tm=517,Wu=518,$u=519,qu=35044;var Xu="300 es",ei=2e3,Dr=2001;function T1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function A1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function em(){let i=Fo("canvas");return i.style.display="block",i}var Gf={},Nr=null;function Oo(...i){let t="THREE."+i.shift();Nr?Nr("log",t,...i):console.log(t,...i)}function nm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=nm(i);let t="THREE."+i.shift();if(Nr)Nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=nm(i);let t="THREE."+i.shift();if(Nr)Nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Io(...i){let t=i.join(" ");t in Gf||(Gf[t]=!0,Yt(...i))}function im(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sm={[fl]:fl,[ml]:vl,[gl]:gl,[Pr]:xl,[pl]:pl,[vl]:ml,[yl]:yl,[xl]:Pr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zh=Math.PI/180,Ml=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function E1(i,t){return(i%t+t)%t}function Gh(i,t,e){return(1-e)*i+e*t}function rm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function om(i,t){if(t.constructor===Float32Array)return i;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function am(i,t){if(t.constructor===Float32Array)return i;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Qu=class Qu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qu.prototype.isVector2=!0;var it=Qu,Ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},td=class td{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vh.copy(this).projectOnVector(t),this.sub(Vh)}reflect(t){return this.sub(Vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};td.prototype.isVector3=!0;var P=td,Vh=new P,Vf=new Ii,ed=class ed{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],w=s[2],T=s[5],v=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*m+a*M+l*T,r[6]=o*g+a*_+l*v,r[1]=c*x+h*y+u*w,r[4]=c*m+h*M+u*T,r[7]=c*g+h*_+u*v,r[2]=d*x+f*y+p*w,r[5]=d*m+f*M+p*T,r[8]=d*g+f*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return Io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return Io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ed.prototype.isMatrix3=!0;var te=ed,Hh=new te,Hf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C1(){let i={enabled:!0,workingColorSpace:No,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[No]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:Hf,fromXYZ:Wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Hf,fromXYZ:Wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var _e=C1();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,Sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{dr===void 0&&(dr=Fo("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},R1=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var I1=0,$h=new P,_n=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Fn,o=ss,a=bi,l=Vn,c=i.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=Ss(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($h).x}get height(){return this.source.getSize($h).y}get depth(){return this.source.getSize($h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Fu;_n.DEFAULT_ANISOTROPY=1;var nd=class nd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,w=(g+1)/2,T=(h+d)/4,v=(u+x)/4,b=(p+m)/4;return M>_&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=v/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nd.prototype.isVector4=!0;var ze=nd,wl=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bo=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jl=class Jl{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),o=1/fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P1,t,L1)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),us.crossVectors(n,Wn),us.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),us.crossVectors(n,Wn)),us.normalize(),Oa.crossVectors(Wn,us),s[0]=us.x,s[4]=Oa.x,s[8]=Wn.x,s[1]=us.y,s[5]=Oa.y,s[9]=Wn.y,s[2]=us.z,s[6]=Oa.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],M=n[7],_=n[11],w=n[15],T=s[0],v=s[4],b=s[8],R=s[12],C=s[1],D=s[5],O=s[9],V=s[13],I=s[2],z=s[6],q=s[10],H=s[14],st=s[3],X=s[7],tt=s[11],nt=s[15];return r[0]=o*T+a*C+l*I+c*st,r[4]=o*v+a*D+l*z+c*X,r[8]=o*b+a*O+l*q+c*tt,r[12]=o*R+a*V+l*H+c*nt,r[1]=h*T+u*C+d*I+f*st,r[5]=h*v+u*D+d*z+f*X,r[9]=h*b+u*O+d*q+f*tt,r[13]=h*R+u*V+d*H+f*nt,r[2]=p*T+x*C+m*I+g*st,r[6]=p*v+x*D+m*z+g*X,r[10]=p*b+x*O+m*q+g*tt,r[14]=p*R+x*V+m*H+g*nt,r[3]=y*T+M*C+_*I+w*st,r[7]=y*v+M*D+_*z+w*X,r[11]=y*b+M*O+_*q+w*tt,r[15]=y*R+M*V+_*H+w*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*d,M=a*f-c*u,_=a*d-l*u,w=o*f-c*h,T=o*d-l*h,v=o*u-a*h;return e*(x*y-m*M+g*_)-n*(p*y-m*w+g*T)+s*(p*M-x*w+g*v)-r*(p*_-x*T+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-n*o,M=e*l-s*o,_=e*c-r*o,w=n*l-s*a,T=n*c-r*a,v=s*c-r*l,b=h*x-u*p,R=h*m-d*p,C=h*g-f*p,D=u*m-d*x,O=u*g-f*x,V=d*g-f*m,I=y*V-M*O+_*D+w*C-T*R+v*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(a*V-l*O+c*D)*z,t[1]=(s*O-n*V-r*D)*z,t[2]=(x*v-m*T+g*w)*z,t[3]=(d*T-u*v-f*w)*z,t[4]=(l*C-o*V-c*R)*z,t[5]=(e*V-s*C+r*R)*z,t[6]=(m*_-p*v-g*M)*z,t[7]=(h*v-d*_+f*M)*z,t[8]=(o*O-a*C+c*b)*z,t[9]=(n*C-e*O-r*b)*z,t[10]=(p*T-x*_+g*y)*z,t[11]=(u*_-h*T-f*y)*z,t[12]=(a*R-o*D-l*b)*z,t[13]=(e*D-n*R+s*b)*z,t[14]=(x*M-p*w-m*y)*z,t[15]=(h*w-u*M+d*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,M=l*h,_=l*u,w=n.x,T=n.y,v=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+_)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(p+M)*v,s[9]=(m-y)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fr.set(s[0],s[1],s[2]).length(),a=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);let c=1/o,h=1/a,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ei)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Dr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ei)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Dr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jl.prototype.isMatrix4=!0;var ge=Jl,fr=new P,ui=new ge,P1=new P(0,0,0),L1=new P(1,1,1),us=new P,Oa=new P,Wn=new P,$f=new ge,qf=new Ii,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qf.setFromEuler(this),this.setFromQuaternion(qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},D1=0,Xf=new P,pr=new Ii,qi=new ge,Ba=new P,_o=new P,N1=new P,U1=new Ii,Jf=new P(1,0,0),Yf=new P(0,1,0),Zf=new P(0,0,1),jf={type:"added"},F1={type:"removed"},mr={type:"childadded",child:null},qh={type:"childremoved",child:null},Ge=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Pi,n=new Ii,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new te}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis(Zf,t)}translateOnAxis(t,e){return Xf.copy(t).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis(Zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(_o,Ba,this.up):qi.lookAt(Ba,_o,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(qi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jf),mr.child=t,this.dispatchEvent(mr),mr.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(F1),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jf),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,t,N1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,U1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ge.DEFAULT_UP=new P(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ft=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},O1={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Xh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=E1(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xh(o,r,t+1/3),this.g=Xh(o,r,t),this.b=Xh(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=lm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return _e.workingToColorSpace(An.copy(this),t),Math.round(me(An.r*255,0,255))*65536+Math.round(me(An.g*255,0,255))*256+Math.round(me(An.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Ye){_e.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(ka);let n=Gh(ds.h,ka.h,e),s=Gh(ds.s,ka.s,e),r=Gh(ds.l,ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ct;Ct.NAMES=lm;var Gs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var De=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new P,Xi=new P,Jh=new P,Ji=new P,gr=new P,xr=new P,Kf=new P,Yh=new P,Zh=new P,jh=new P,Kh=new ze,Qh=new ze,tu=new ze,ji=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Xi.subVectors(n,e),Jh.subVectors(t,e);let o=di.dot(di),a=di.dot(Xi),l=di.dot(Jh),c=Xi.dot(Xi),h=Xi.dot(Jh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kh.setScalar(0),Qh.setScalar(0),tu.setScalar(0),Kh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(tu,r.z),o}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Xi.subVectors(t,e),di.cross(Xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),di.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),Yh.subVectors(t,n);let l=gr.dot(Yh),c=xr.dot(Yh);if(l<=0&&c<=0)return e.copy(n);Zh.subVectors(t,s);let h=gr.dot(Zh),u=xr.dot(Zh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(gr,o);jh.subVectors(t,r);let f=gr.dot(jh),p=xr.dot(jh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(xr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Kf.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Kf,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),Ga.subVectors(this.max,bo),vr.subVectors(t.a,bo),yr.subVectors(t.b,bo),_r.subVectors(t.c,bo),fs.subVectors(yr,vr),ps.subVectors(_r,yr),Fs.subVectors(vr,_r);let e=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Fs.z,Fs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Fs.z,0,-Fs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Fs.y,Fs.x,0];return!eu(e,vr,yr,_r,Ga)||(e=[1,0,0,0,1,0,0,0,1],!eu(e,vr,yr,_r,Ga))?!1:(Va.crossVectors(fs,ps),e=[Va.x,Va.y,Va.z],eu(e,vr,yr,_r,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new P,new P,new P,new P,new P,new P,new P,new P],fi=new P,za=new Li,vr=new P,yr=new P,_r=new P,fs=new P,ps=new P,Fs=new P,bo=new P,Ga=new P,Va=new P,Os=new P;function eu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new P,Ha=new it,B1=0,Ue=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qu,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var zo=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Go=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},k1=new Li,Mo=new P,nu=new P,ts=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):k1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let e=Mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(nu)),this.expandByPoint(Mo.copy(t.center).sub(nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},z1=0,ti=new ge,iu=new Ge,br=new P,$n=new Li,So=new Li,pn=new P,we=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T1(t)?Go:zo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors($n.min,So.min),$n.expandByPoint(pn),pn.addVectors($n.max,So.max),$n.expandByPoint(pn)):($n.expandByPoint(So.min),$n.expandByPoint(So.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(t,c),pn.add(br)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;let h=new P,u=new P,d=new P,f=new it,p=new it,x=new it,m=new P,g=new P;function y(R,C,D){c[R]=c[C]=c[D]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(O),a[R].add(m),a[C].add(m),a[D].add(m),l[R].add(g),l[C].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,C=M.length;R<C;++R){let D=M[R],O=D.start,V=D.count;for(let I=O,z=O+V;I<z;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new P,w=new P,T=new P,v=new P;function b(R){T.fromBufferAttribute(s,R),v.copy(T);let C=a[R];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),w.crossVectors(v,C);let O=w.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,O)}for(let R=0,C=n.count;R<C;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Ue(d,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qu,this.updateRanges=[],this.version=0,this.uuid=Ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new P,Or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.data.array)}},su=new P,G1=new P,V1=new te,pi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=su.subVectors(n,e).cross(G1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||V1.getNormalMatrix(t),s=this.coplanarPoint(su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H1=0,mi=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=$r,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Ru,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gs=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mr,wo=new P,Sr=new P,wr=new P,Tr=new it,To=new it,cm=new ge,Wa=new P,Ao=new P,$a=new P,tp=new it,ru=new it,ep=new it,Vs=class extends Ge{constructor(t=new gs){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vo(e,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Or(n,3,0,!1)),Mr.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Mr,this.material=t,this.center=new it(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),cm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;qa(Wa.set(-.5,-.5,0),wr,o,Sr,s,r),qa(Ao.set(.5,-.5,0),wr,o,Sr,s,r),qa($a.set(.5,.5,0),wr,o,Sr,s,r),tp.set(0,0),ru.set(1,0),ep.set(1,1);let a=t.ray.intersectTriangle(Wa,Ao,$a,!1,wo);if(a===null&&(qa(Ao.set(-.5,.5,0),wr,o,Sr,s,r),ru.set(0,1),a=t.ray.intersectTriangle(Wa,$a,Ao,!1,wo),a===null))return;let l=t.ray.origin.distanceTo(wo);l<t.near||l>t.far||e.push({distance:l,point:wo.clone(),uv:ji.getInterpolation(wo,Wa,Ao,$a,tp,ru,ep,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function qa(i,t,e,n,s,r){Tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(To.x=r*Tr.x-s*Tr.y,To.y=s*Tr.x+r*Tr.y):To.copy(Tr),i.copy(t),i.x+=To.x,i.y+=To.y,i.applyMatrix4(cm)}var Zi=new P,ou=new P,Xa=new P,Ja=new P,Ho=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ou.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(ou);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xa),a=Ja.dot(this.direction),l=-Ja.dot(Xa),c=Ja.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ou).addScaledVector(Xa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(l),w=Math.abs(c),T=Math.abs(h),v,b,R,C,D,O,V,I,z,q,H,st;if(_>=w&&_>=T?(R=l,O=u,z=p,st=g,l>=0?(v=c,b=h,C=d,D=f,V=x,I=m,q=y,H=M):(v=h,b=c,C=f,D=d,V=m,I=x,q=M,H=y)):w>=T?(R=c,O=d,z=x,st=y,c>=0?(v=h,b=l,C=f,D=u,V=m,I=p,q=M,H=g):(v=l,b=h,C=u,D=f,V=p,I=m,q=g,H=M)):(R=h,O=f,z=m,st=M,h>=0?(v=l,b=c,C=u,D=d,V=p,I=x,q=g,H=y):(v=c,b=l,C=d,D=u,V=x,I=p,q=y,H=g)),R===0)return null;let X=v/R,tt=b/R,nt=1/R,It=C-X*O,Xt=D-tt*O,Y=V-X*z,bt=I-tt*z,Pt=q-X*st,Ht=H-tt*st,Mt=Pt*bt-Ht*Y,Wt=It*Ht-Xt*Pt,$e=Y*Xt-bt*It;if(s){if(Mt<0||Wt<0||$e<0)return null}else if((Mt<0||Wt<0||$e<0)&&(Mt>0||Wt>0||$e>0))return null;let Jt=Mt+Wt+$e;if(Jt===0)return null;let he=nt*(Mt*O+Wt*z+$e*st);return(Jt>0?he<0:he>0)?null:this.at(he/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},np=new ge,Bs=new Ho,Ya=new ts,ip=new P,Za=new P,ja=new P,Ka=new P,au=new P,Qa=new P,sp=new P,tl=new P,Ze=class extends Ge{constructor(t=new we,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(au.fromBufferAttribute(u,t),o?Qa.addScaledVector(au,h):Qa.addScaledVector(au.sub(e),h))}e.add(Qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(Ya.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ya,ip)===null||Bs.origin.distanceToSquared(ip)>(t.far-t.near)**2))&&(np.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(np),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=M;_<w;_+=3){let T=a.getX(_),v=a.getX(_+1),b=a.getX(_+2);s=el(this,g,t,n,c,h,u,T,v,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=el(this,o,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=M;_<w;_+=3){let T=_,v=_+1,b=_+2;s=el(this,g,t,n,c,h,u,T,v,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,_=m+2;s=el(this,o,t,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function W1(i,t,e,n,s,r,o,a){let l;if(t.side===kn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;tl.copy(a),tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tl);return c<e.near||c>e.far?null:{distance:c,point:tl.clone(),object:i}}function el(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Za),i.getVertexPosition(l,ja),i.getVertexPosition(c,Ka);let h=W1(i,t,e,n,Za,ja,Ka,sp);if(h){let u=new P;ji.getBarycoord(sp,Za,ja,Ka,u),s&&(h.uv=ji.getInterpolatedAttribute(s,a,l,c,u,new it)),r&&(h.uv1=ji.getInterpolatedAttribute(r,a,l,c,u,new it)),o&&(h.normal=ji.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};ji.getNormal(Za,ja,Ka,d.normal),h.face=d,h.barycoord=u}return h}var Wo=class extends _n{constructor(t=null,e=1,n=1,s,r,o,a,l,c=mn,h=mn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new ge,rp=new ge,nl=[],op=new Li,$1=new ge,Eo=new Ze,Co=new ts,gi=class extends Ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),op.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(op)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Co.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),rp.multiplyMatrices(n,Ar),Eo.matrixWorld=rp,Eo.raycast(t,nl);for(let o=0,a=nl.length;o<a;o++){let l=nl[o];l.instanceId=r,l.object=this,e.push(l)}nl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wo(new Float32Array(s*this.count),s,this.count,ec,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new ts,q1=new it(.5,.5),il=new P,xs=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,g-p,w-y).normalize(),s[1].setComponents(c+o,f+h,g+p,w+y).normalize(),s[2].setComponents(c+a,f+u,g+x,w+M).normalize(),s[3].setComponents(c-a,f-u,g-x,w-M).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,g-m,w-_).normalize();else if(s[4].setComponents(c-l,f-d,g-m,w-_).normalize(),e===ei)s[5].setComponents(c+l,f+d,g+m,w+_).normalize();else if(e===Dr)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=q1.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ap=new ge,Al=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ap.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(ap,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var El=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lp=new ge,gu=new Ho,sl=new ts,rl=new P,$o=class extends Ge{constructor(t=new we,e=new El){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;lp.copy(s).invert(),gu.copy(t.ray).applyMatrix4(lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);rl.fromBufferAttribute(u,m),cp(rl,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)rl.fromBufferAttribute(u,p),cp(rl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cp(i,t,e,n,s,r,o){let a=gu.distanceSqToPoint(i);if(a<e){let l=new P;gu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qo=class extends _n{constructor(t=[],e=Js,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bn=class extends _n{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends _n{constructor(t,e,n=yi,s,r,o,a=mn,l=mn,c,h=Qi,u=1){if(h!==Qi&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xo=class extends es{constructor(t,e=yi,n=Js,s,r,o=mn,a=mn,l,c=Qi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jo=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function p(x,m,g,y,M,_,w,T,v,b,R){let C=_/v,D=w/b,O=_/2,V=w/2,I=T/2,z=v+1,q=b+1,H=0,st=0,X=new P;for(let tt=0;tt<q;tt++){let nt=tt*D-V;for(let It=0;It<z;It++){let Xt=It*C-O;X[x]=Xt*y,X[m]=nt*M,X[g]=I,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(It/v),u.push(1-tt/b),H+=1}}for(let tt=0;tt<b;tt++)for(let nt=0;nt<v;nt++){let It=d+nt+z*tt,Xt=d+nt+z*(tt+1),Y=d+(nt+1)+z*(tt+1),bt=d+(nt+1)+z*tt;l.push(It,Xt,bt),l.push(Xt,Y,bt),st+=6}a.addGroup(f,st,R),f+=st,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ns=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function y(){let _=new P,w=new P,T=0,v=(e-t)/n;for(let b=0;b<=r;b++){let R=[],C=b/r,D=C*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,I=V*l+a,z=Math.sin(I),q=Math.cos(I);w.x=D*z,w.y=-C*n+m,w.z=D*q,u.push(w.x,w.y,w.z),_.set(z,v,q).normalize(),d.push(_.x,_.y,_.z),f.push(V,1-C),R.push(p++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let C=x[R][b],D=x[R+1][b],O=x[R+1][b+1],V=x[R][b+1];(t>0||R!==0)&&(h.push(C,D,V),T+=3),(e>0||R!==r-1)&&(h.push(D,O,V),T+=3)}c.addGroup(g,T,0),g+=T}function M(_){let w=p,T=new it,v=new P,b=0,R=_===!0?t:e,C=_===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let I=O/s*l+a,z=Math.cos(I),q=Math.sin(I);v.x=R*q,v.y=m*C,v.z=R*z,u.push(v.x,v.y,v.z),d.push(0,C,0),T.x=z*.5+.5,T.y=q*.5*C+.5,f.push(T.x,T.y),p++}for(let O=0;O<s;O++){let V=w+O,I=D+O;_===!0?h.push(I,I+1,V):h.push(I+1,I,V),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cl=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new P,_=new P,w=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],_),f(e[T+2],w),l(M,_,w,y)}function l(y,M,_,w){let T=w+1,v=[];for(let b=0;b<=T;b++){v[b]=[];let R=y.clone().lerp(_,b/T),C=M.clone().lerp(_,b/T),D=T-b;for(let O=0;O<=D;O++)O===0&&b===T?v[b][O]=R:v[b][O]=R.clone().lerp(C,O/D)}for(let b=0;b<T;b++)for(let R=0;R<2*(T-b)-1;R++){let C=Math.floor(R/2);R%2===0?(d(v[b][C+1]),d(v[b+1][C]),d(v[b][C])):(d(v[b][C+1]),d(v[b+1][C+1]),d(v[b+1][C]))}}function c(y){let M=new P;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new P;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(_,1-w)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],w=o[y+4],T=Math.max(M,_,w),v=Math.min(M,_,w);T>.9&&v<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new P,M=new P,_=new P,w=new P,T=new it,v=new it,b=new it;for(let R=0,C=0;R<r.length;R+=9,C+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),T.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),w.copy(y).add(M).add(_).divideScalar(3);let D=m(w);x(T,C+0,y,D),x(v,C+2,M,D),x(b,C+4,_,D)}}function x(y,M,_,w){w<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new ge;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var hp=new P,up=new P,lu=new Ju,cu=new Ju,hu=new Ju,zr=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(up.subVectors(s[0],s[1]).add(s[0]),c=up);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),lu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),cu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),hu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),cu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),hu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(lu.calc(l),cu.calc(l),hu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function X1(i,t){let e=1-i;return e*e*t}function J1(i,t){return 2*(1-i)*i*t}function Y1(i,t){return i*i*t}function Po(i,t,e,n){return X1(i,t)+J1(i,e)+Y1(i,n)}function Z1(i,t){let e=1-i;return e*e*e*t}function j1(i,t){let e=1-i;return 3*e*e*i*t}function K1(i,t){return 3*(1-i)*i*i*t}function Q1(i,t){return i*i*i*t}function Lo(i,t,e,n,s){return Z1(i,t)+j1(i,e)+K1(i,n)+Q1(i,s)}var Yo=class extends qn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(t,s.x,r.x,o.x,a.x),Lo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends qn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Lo(t,s.x,r.x,o.x,a.x),Lo(t,s.y,r.y,o.y,a.y),Lo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends qn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends qn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends qn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends qn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y),Po(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(dp(a,l.x,c.x,h.x,u.x),dp(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:zr,CubicBezierCurve:Yo,CubicBezierCurve3:Il,EllipseCurve:kr,LineCurve:Zo,LineCurve3:Pl,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Ll,SplineCurve:Ko}),Dl=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qo=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zo(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jo(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Yo(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ko(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new kr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vs=class extends Qo{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qo().fromJSON(s))}return this}};function tg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=rg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ta(r,o,e,a,l,c,0),o}function hm(i,t,e,n,s){let r;if(s===gg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=fp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=fp(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(na(r),r=r.next),r}function Hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,o){if(!i)return;!o&&r&&hg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ng(i,n,s,r):eg(i)){t.push(l.i,i.i,c.i),na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ig(Hs(i),t),ta(i,t,e,n,s,r,2)):o===2&&sg(i,t,e,n,s,r):ta(Hs(i),t,e,n,s,r,1);break}}}function eg(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ro(s,a,r,l,o,c,p.x,p.y)&&Ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ng(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=vu(f,p,t,e,n),y=vu(x,m,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ro(a,h,l,u,c,d,M.x,M.y)&&Ke(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Ro(a,h,l,u,c,d,_.x,_.y)&&Ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ro(a,h,l,u,c,d,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Ro(a,h,l,u,c,d,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ig(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gr(n,s)&&dm(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return Hs(e)}function sg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fg(o,a)){let l=fm(o,a);o=Hs(o,o.next),l=Hs(l,l.next),ta(o,t,e,n,s,r,0),ta(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function rg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=hm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dg(c))}s.sort(og);for(let r=0;r<s.length;r++)e=ag(s[r],e);return e}function og(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ag(i,t){let e=lg(i,t);if(!e)return t;let n=fm(e,i);return Hs(n,n.next),Hs(e,e.next)}function lg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,e))return e;do{if(Gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&um(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&cg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function cg(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function hg(i,t,e,n){let s=i;do s.z===0&&(s.z=vu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ug(s)}function ug(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function um(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ro(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&um(i,t,e,n,s,r,o,a)}function fg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pg(i,t)&&(ea(i,t)&&ea(t,i)&&mg(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||Gr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gr(i,t){return i.x===t.x&&i.y===t.y}function dm(i,t,e,n){let s=al(Ke(i,t,e)),r=al(Ke(i,t,n)),o=al(Ke(e,n,i)),a=al(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&ol(i,e,t)||r===0&&ol(i,n,t)||o===0&&ol(e,i,n)||a===0&&ol(e,t,n))}function ol(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function al(i){return i>0?1:i<0?-1:0}function pg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function mg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fm(i,t){let e=yu(i.i,i.x,i.y),n=yu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fp(i,t,e,n){let s=yu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _u=class{static triangulate(t,e,n=2){return tg(t,e,n)}},zs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];pp(t),mp(n,t);let o=t.length;e.forEach(pp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mp(n,e[l]);let a=_u.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function mp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ws=class i extends we{constructor(t=new vs([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:xg,M,_=!1,w,T,v,b;if(g){M=g.getSpacedPoints(h),_=!0,d=!1;let et=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,et),T=new P,v=new P,b=new P}d||(m=0,f=0,p=0,x=0);let R=a.extractPoints(c),C=R.shape,D=R.holes;if(!zs.isClockWise(C)){C=C.reverse();for(let et=0,dt=D.length;et<dt;et++){let ct=D[et];zs.isClockWise(ct)&&(D[et]=ct.reverse())}}function V(et){let ct=10000000000000001e-36,Et=et[0];for(let yt=1;yt<=et.length;yt++){let ie=yt%et.length,Bt=et[ie],pe=Bt.x-Et.x,xe=Bt.y-Et.y,Ce=pe*pe+xe*xe,U=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Et.x),Math.abs(Et.y)),sn=ct*U*U;if(Ce<=sn){et.splice(ie,1),yt--;continue}Et=Bt}}V(C),D.forEach(V);let I=D.length,z=C;for(let et=0;et<I;et++){let dt=D[et];C=C.concat(dt)}function q(et,dt,ct){return dt||jt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,ct)}let H=C.length;function st(et,dt,ct){let Et,yt,ie,Bt=et.x-dt.x,pe=et.y-dt.y,xe=ct.x-et.x,Ce=ct.y-et.y,U=Bt*Bt+pe*pe,sn=Bt*Ce-pe*xe;if(Math.abs(sn)>Number.EPSILON){let de=Math.sqrt(U),Fe=Math.sqrt(xe*xe+Ce*Ce),gt=dt.x-pe/de,Qe=dt.y+Bt/de,$t=ct.x-Ce/Fe,Qt=ct.y+xe/Fe,E=(($t-gt)*Ce-(Qt-Qe)*xe)/(Bt*Ce-pe*xe);Et=gt+Bt*E-et.x,yt=Qe+pe*E-et.y;let S=Et*Et+yt*yt;if(S<=2)return new it(Et,yt);ie=Math.sqrt(S/2)}else{let de=!1;Bt>Number.EPSILON?xe>Number.EPSILON&&(de=!0):Bt<-Number.EPSILON?xe<-Number.EPSILON&&(de=!0):Math.sign(pe)===Math.sign(Ce)&&(de=!0),de?(Et=-pe,yt=Bt,ie=Math.sqrt(U)):(Et=Bt,yt=pe,ie=Math.sqrt(U/2))}return new it(Et/ie,yt/ie)}let X=[];for(let et=0,dt=z.length,ct=dt-1,Et=et+1;et<dt;et++,ct++,Et++)ct===dt&&(ct=0),Et===dt&&(Et=0),X[et]=st(z[et],z[ct],z[Et]);let tt=[],nt,It=X.concat();for(let et=0,dt=I;et<dt;et++){let ct=D[et];nt=[];for(let Et=0,yt=ct.length,ie=yt-1,Bt=Et+1;Et<yt;Et++,ie++,Bt++)ie===yt&&(ie=0),Bt===yt&&(Bt=0),nt[Et]=st(ct[Et],ct[ie],ct[Bt]);tt.push(nt),It=It.concat(nt)}let Xt;if(m===0)Xt=zs.triangulateShape(z,D);else{let et=[],dt=[];for(let ct=0;ct<m;ct++){let Et=ct/m,yt=f*Math.cos(Et*Math.PI/2),ie=p*Math.sin(Et*Math.PI/2)+x;for(let Bt=0,pe=z.length;Bt<pe;Bt++){let xe=q(z[Bt],X[Bt],ie);Wt(xe.x,xe.y,-yt),Et===0&&et.push(xe)}for(let Bt=0,pe=I;Bt<pe;Bt++){let xe=D[Bt];nt=tt[Bt];let Ce=[];for(let U=0,sn=xe.length;U<sn;U++){let de=q(xe[U],nt[U],ie);Wt(de.x,de.y,-yt),Et===0&&Ce.push(de)}Et===0&&dt.push(Ce)}}Xt=zs.triangulateShape(et,dt)}let Y=Xt.length,bt=p+x;for(let et=0;et<H;et++){let dt=d?q(C[et],It[et],bt):C[et];_?(v.copy(w.normals[0]).multiplyScalar(dt.x),T.copy(w.binormals[0]).multiplyScalar(dt.y),b.copy(M[0]).add(v).add(T),Wt(b.x,b.y,b.z)):Wt(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<H;dt++){let ct=d?q(C[dt],It[dt],bt):C[dt];_?(v.copy(w.normals[et]).multiplyScalar(ct.x),T.copy(w.binormals[et]).multiplyScalar(ct.y),b.copy(M[et]).add(v).add(T),Wt(b.x,b.y,b.z)):Wt(ct.x,ct.y,u/h*et)}for(let et=m-1;et>=0;et--){let dt=et/m,ct=f*Math.cos(dt*Math.PI/2),Et=p*Math.sin(dt*Math.PI/2)+x;for(let yt=0,ie=z.length;yt<ie;yt++){let Bt=q(z[yt],X[yt],Et);Wt(Bt.x,Bt.y,u+ct)}for(let yt=0,ie=D.length;yt<ie;yt++){let Bt=D[yt];nt=tt[yt];for(let pe=0,xe=Bt.length;pe<xe;pe++){let Ce=q(Bt[pe],nt[pe],Et);_?Wt(Ce.x,Ce.y+M[h-1].y,M[h-1].x+ct):Wt(Ce.x,Ce.y,u+ct)}}}Pt(),Ht();function Pt(){let et=s.length/3;if(d){let dt=0,ct=H*dt;for(let Et=0;Et<Y;Et++){let yt=Xt[Et];$e(yt[2]+ct,yt[1]+ct,yt[0]+ct)}dt=h+m*2,ct=H*dt;for(let Et=0;Et<Y;Et++){let yt=Xt[Et];$e(yt[0]+ct,yt[1]+ct,yt[2]+ct)}}else{for(let dt=0;dt<Y;dt++){let ct=Xt[dt];$e(ct[2],ct[1],ct[0])}for(let dt=0;dt<Y;dt++){let ct=Xt[dt];$e(ct[0]+H*h,ct[1]+H*h,ct[2]+H*h)}}n.addGroup(et,s.length/3-et,0)}function Ht(){let et=s.length/3,dt=0;Mt(z,dt),dt+=z.length;for(let ct=0,Et=D.length;ct<Et;ct++){let yt=D[ct];Mt(yt,dt),dt+=yt.length}n.addGroup(et,s.length/3-et,1)}function Mt(et,dt){let ct=et.length;for(;--ct>=0;){let Et=ct,yt=ct-1;yt<0&&(yt=et.length-1);for(let ie=0,Bt=h+m*2;ie<Bt;ie++){let pe=H*ie,xe=H*(ie+1),Ce=dt+Et+pe,U=dt+yt+pe,sn=dt+yt+xe,de=dt+Et+xe;Jt(Ce,U,sn,de)}}}function Wt(et,dt,ct){l.push(et),l.push(dt),l.push(ct)}function $e(et,dt,ct){he(et),he(dt),he(ct);let Et=s.length/3,yt=y.generateTopUV(n,s,Et-3,Et-2,Et-1);fe(yt[0]),fe(yt[1]),fe(yt[2])}function Jt(et,dt,ct,Et){he(et),he(dt),he(Et),he(dt),he(ct),he(Et);let yt=s.length/3,ie=y.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);fe(ie[0]),fe(ie[1]),fe(ie[3]),fe(ie[1]),fe(ie[2]),fe(ie[3])}function he(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function fe(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xu[s.type]().fromJSON(s)),new i(n,t.options)}},xg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(d,1-p),new it(x,1-g)]:[new it(a,1-l),new it(h,1-u),new it(f,1-p),new it(m,1-g)]}};function vg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ia=class i extends Cl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xe=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,_=y+c*(g+1),w=y+1+c*(g+1),T=y+1+c*g;f.push(M,_,T),f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var is=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=o+M*a,w=t*Math.cos(_),T=Math.sqrt(t*t-w*w),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let R=b/e,C=s+R*r;u.x=-T*Math.cos(C),u.y=w,u.z=T*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],w=h[g+1][y],T=h[g+1][y+1];(g!==0||o>0)&&f.push(M,_,T),(g!==n-1||l<Math.PI)&&f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sa=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,p=new P;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gp(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function gp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var pm={clone:Zs,merge:Cn},_g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nl=class extends Ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gn=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xn=class extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ul=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pu:r=t,a=2*e-n;break;case mu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:o=t,l=2*n-e;break;case mu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+y*o[c+w]+M*o[l+w]+_*o[u+w];return r}},Bl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},kl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zl=class extends ys{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,y=u[g],M=u[g+1],_=t*d+p*2,w=h[_],T=h[_+1],v=Sg(n,e,y,w,s);r[p]=mm(v,x,M,T,m)}return r}};function mm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=mm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Mg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ll(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case ul:e=this.InterpolantFactoryMethodSmooth;break;case du:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ll(this.settings)&&(xp(this.settings.inTangents,t),xp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ll(this.settings)&&(vp(this.settings.inTangents,t),vp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&A1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ul,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ll(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=bl;var _s=class extends Jn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Do;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="color";var Vl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="number";var Hl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},ra=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Jn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Do;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="vector";var $l=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gm=new $l,ql=class{constructor(t){this.manager=t!==void 0?t:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},an=class extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uu=new ge,yp=new P,_p=new P,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yp.setFromMatrixPosition(t.matrixWorld),e.position.copy(yp),_p.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_p),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(uu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},cl=new P,hl=new Ii,Ei=new P,ii=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(cl,hl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(cl,hl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new P,bp=new it,Mp=new it,En=class extends ii{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,bp,Mp),e.subVectors(Mp,bp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bu=class extends oa{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},xi=class extends Vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},vi=class extends ii{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mu=class extends oa{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ve=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cr=-90,Rr=1,Hr=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Cr,Rr,t,e);s.layers=this.layers,this.add(s);let r=new En(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let o=new En(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let a=new En(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let l=new En(Cr,Rr,t,e);l.layers=this.layers,this.add(l);let c=new En(Cr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xl=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zu="\\[\\]\\.:\\/",wg=new RegExp("["+Zu+"]","g"),ju="[^"+Zu+"]",Tg="[^"+Zu.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",ju),Eg=/(WCOD+)?/.source.replace("WCOD",Tg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Ig=new RegExp("^"+Ag+Eg+Cg+Rg+"$"),Pg=["material","materials","bones","map"],Su=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(t){let e=Ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Su;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q3=new Float32Array(1);var id=class id{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};id.prototype.isMatrix2=!0;var wu=id;function Ku(i,t,e,n){let s=Lg(n);switch(e){case Gu:return i*t;case ec:return i*t/s.components*s.byteLength;case nc:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case Vu:return i*t*3/s.components*s.byteLength;case bi:return i*t*4/s.components*s.byteLength;case sc:return i*t*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case lc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case ac:return Math.max(i,8)*Math.max(t,8)/2;case cc:case hc:case dc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case fa:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rc:case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pa:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(i){switch(i){case Vn:case Ou:return{byteLength:1,components:1};case Jr:case Bu:case _i:return{byteLength:2,components:1};case Ql:case tc:return{byteLength:2,components:4};case yi:case Kl:case si:return{byteLength:4,components:1};case ku:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ix=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ux=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ox=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$v=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ty=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ey=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ny=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ry=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,oy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ay=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ly=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:kg,alphahash_pars_fragment:zg,alphamap_fragment:Gg,alphamap_pars_fragment:Vg,alphatest_fragment:Hg,alphatest_pars_fragment:Wg,aomap_fragment:$g,aomap_pars_fragment:qg,batching_pars_vertex:Xg,batching_vertex:Jg,begin_vertex:Yg,beginnormal_vertex:Zg,bsdfs:jg,iridescence_fragment:Kg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:tx,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ox,color_vertex:ax,common:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:dx,emissivemap_pars_fragment:fx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:xx,envmap_pars_fragment:vx,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Ix,envmap_vertex:_x,fog_vertex:bx,fog_pars_vertex:Mx,fog_fragment:Sx,fog_pars_fragment:wx,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:Cx,lights_pars_begin:Rx,lights_toon_fragment:Px,lights_toon_pars_fragment:Lx,lights_phong_fragment:Dx,lights_phong_pars_fragment:Nx,lights_physical_fragment:Ux,lights_physical_pars_fragment:Fx,lights_fragment_begin:Ox,lights_fragment_maps:Bx,lights_fragment_end:kx,lightprobes_pars_fragment:zx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Hx,logdepthbuf_vertex:Wx,map_fragment:$x,map_pars_fragment:qx,map_particle_fragment:Xx,map_particle_pars_fragment:Jx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:Zx,morphinstance_vertex:jx,morphcolor_vertex:Kx,morphnormal_vertex:Qx,morphtarget_pars_vertex:tv,morphtarget_vertex:ev,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:sv,normal_pars_vertex:rv,normal_vertex:ov,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:uv,opaque_fragment:dv,packing:fv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:xv,roughnessmap_fragment:vv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:bv,shadowmap_vertex:Mv,shadowmask_pars_fragment:Sv,skinbase_vertex:wv,skinning_pars_vertex:Tv,skinning_vertex:Av,skinnormal_vertex:Ev,specularmap_fragment:Cv,specularmap_pars_fragment:Rv,tonemapping_fragment:Iv,tonemapping_pars_fragment:Pv,transmission_fragment:Lv,transmission_pars_fragment:Dv,uv_pars_fragment:Nv,uv_pars_vertex:Uv,uv_vertex:Fv,worldpos_vertex:Ov,background_vert:Bv,background_frag:kv,backgroundCube_vert:zv,backgroundCube_frag:Gv,cube_vert:Vv,cube_frag:Hv,depth_vert:Wv,depth_frag:$v,distance_vert:qv,distance_frag:Xv,equirect_vert:Jv,equirect_frag:Yv,linedashed_vert:Zv,linedashed_frag:jv,meshbasic_vert:Kv,meshbasic_frag:Qv,meshlambert_vert:ty,meshlambert_frag:ey,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:oy,meshphong_frag:ay,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:dy,points_frag:fy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:xy},wt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Oi={basic:{uniforms:Cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Cn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Cn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Cn([wt.points,wt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Cn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Cn([wt.common,wt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Cn([wt.sprite,wt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Cn([wt.common,wt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Cn([wt.lights,wt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Oi.physical={uniforms:Cn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Fc={r:0,b:0,g:0},vy=new ge,km=new te;km.set(-1,0,0,0,1,0,0,0,1);function yy(i,t,e,n,s,r){let o=new Ct(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(y){let M=!1,_=f(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ze(new Di(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Zs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(km),c.material.toneMapped=_e.getTransfer(_.colorSpace)!==Le,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ze(new Xe(2,2),new Ee({name:"BackgroundMaterial",uniforms:Zs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_e.getTransfer(_.colorSpace)!==Le,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Fc,Yu(i)),e.buffers.color.setClear(Fc.r,Fc.g,Fc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function _y(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,O,V,I,z){let q=!1,H=u(D,I,V,O);r!==H&&(r=H,c(r.object)),q=f(D,I,V,z),q&&p(D,I,V,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(D,O,V,I),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,O,V,I){let z=I.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let H=D.isInstancedMesh===!0?D.id:0,st=q[H];st===void 0&&(st={},q[H]=st);let X=st[V.id];X===void 0&&(X={},st[V.id]=X);let tt=X[z];return tt===void 0&&(tt=d(l()),X[z]=tt),tt}function d(D){let O=[],V=[],I=[];for(let z=0;z<e;z++)O[z]=0,V[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,O,V,I){let z=r.attributes,q=O.attributes,H=0,st=V.getAttributes();for(let X in st)if(st[X].location>=0){let nt=z[X],It=q[X];if(It===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(It=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(It=D.instanceColor)),nt===void 0||nt.attribute!==It||It&&nt.data!==It.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(D,O,V,I){let z={},q=O.attributes,H=0,st=V.getAttributes();for(let X in st)if(st[X].location>=0){let nt=q[X];nt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor));let It={};It.attribute=nt,nt&&nt.data&&(It.data=nt.data),z[X]=It,H++}r.attributes=z,r.attributesNum=H,r.index=I}function x(){let D=r.newAttributes;for(let O=0,V=D.length;O<V;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let V=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;V[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),z[D]!==O&&(i.vertexAttribDivisor(D,O),z[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let V=0,I=O.length;V<I;V++)O[V]!==D[V]&&(i.disableVertexAttribArray(V),O[V]=0)}function M(D,O,V,I,z,q,H){H===!0?i.vertexAttribIPointer(D,O,V,z,q):i.vertexAttribPointer(D,O,V,I,z,q)}function _(D,O,V,I){x();let z=I.attributes,q=V.getAttributes(),H=O.defaultAttributeValues;for(let st in q){let X=q[st];if(X.location>=0){let tt=z[st];if(tt===void 0&&(st==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),st==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let nt=tt.normalized,It=tt.itemSize,Xt=t.get(tt);if(Xt===void 0)continue;let Y=Xt.buffer,bt=Xt.type,Pt=Xt.bytesPerElement,Ht=bt===i.INT||bt===i.UNSIGNED_INT||tt.gpuType===Kl;if(tt.isInterleavedBufferAttribute){let Mt=tt.data,Wt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,$e=tt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Jt=0;Jt<X.locationSize;Jt++)g(X.location+Jt,Mt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Jt=0;Jt<X.locationSize;Jt++)m(X.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Jt=0;Jt<X.locationSize;Jt++)M(X.location+Jt,It/X.locationSize,bt,nt,Wt*Pt,($e+It/X.locationSize*Jt)*Pt,Ht)}else{if(tt.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)g(X.location+Mt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)m(X.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Mt=0;Mt<X.locationSize;Mt++)M(X.location+Mt,It/X.locationSize,bt,nt,It*Pt,It/X.locationSize*Mt*Pt,Ht)}}else if(H!==void 0){let nt=H[st];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(X.location,nt);break;case 3:i.vertexAttrib3fv(X.location,nt);break;case 4:i.vertexAttrib4fv(X.location,nt);break;default:i.vertexAttrib1fv(X.location,nt)}}}}y()}function w(){R();for(let D in n){let O=n[D];for(let V in O){let I=O[V];for(let z in I){let q=I[z];for(let H in q)h(q[H].object),delete q[H];delete I[z]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let V in O){let I=O[V];for(let z in I){let q=I[z];for(let H in q)h(q[H].object),delete q[H];delete I[z]}}delete n[D.id]}function v(D){for(let O in n){let V=n[O];for(let I in V){let z=V[I];if(z[D.id]===void 0)continue;let q=z[D.id];for(let H in q)h(q[H].object),delete q[H];delete z[D.id]}}}function b(D){for(let O in n){let V=n[O],I=D.isInstancedMesh===!0?D.id:0,z=V[I];if(z!==void 0){for(let q in z){let H=z[q];for(let st in H)h(H[st].object),delete H[st];delete z[q]}delete V[I],Object.keys(V).length===0&&delete n[O]}}}function R(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function by(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function My(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==bi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Vn&&v!==si&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:T}}function Sy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,_=g.clippingState||null;l.value=_,_=h(p,d,M,f);for(let w=0;w!==M;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var va=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Di(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:qs});r.uniforms.tEquirect.value=e;let o=new Ze(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=Fn),new Hr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xm=256,wy=3,Ty=20,zm=256,Gm=16,Ay=3,Ey=new P,Cy=new Ct,Bc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new Ze(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ey}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Cy));let m=new Hr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xm,rm(t))}_fromTexture(t,e){t.mapping===Js||t.mapping===qr?this._setSize(t.image.length===0?xm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vm(t,!1,!1),n=Math.log2(t)-wy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Js||t.mapping===qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ry(),this._integrationMaterial=Iy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ay)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(zm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Py());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function vm(i,t,e){return new va(i,{minFilter:ss,generateMipmaps:t,type:_i,colorSpace:No,depthBuffer:e})}function ya(i,t,e){return new Ee({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:kn,blending:qs,depthTest:!1,depthWrite:!1})}function Ry(){return ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Iy(){return ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Py(){return ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ty}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ym(){return ya("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _m(){return ya("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ly(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xr||f===Zl)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new va(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Xr||f===Zl,x=f===Js||f===qr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Bc(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Bc(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Xr?d.mapping=Js:f===Zl&&(d.mapping=qr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Dy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Io("WebGLRenderer: "+n+" extension not supported."),s}}}function Ny(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Go:zo,_=new M(Math.ceil(y/3)*6,1),w=_.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,R=0;b<y;b+=3){let C=v[b+0],D=v[b+1],O=v[b+2];w[R++]=C,w[R++]=D,w[R++]=D,w[R++]=O,w[R++]=O,w[R++]=C}}else{g=m.version;for(let v=0,b=0;v<y;v+=3){let R=v+0,C=v+1,D=v+2;w[b++]=R,w[b++]=C,w[b++]=C,w[b++]=D,w[b++]=D,w[b++]=R}}_.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Uy(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Oy(i,t,e){let n=new WeakMap,s=new ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*w*4*u),v=new Bo(T,_,w,u);v.type=si,v.needsUpdate=!0;let b=M*4;for(let C=0;C<u;C++){let D=m[C],O=g[C],V=y[C],I=_*w*4*C;for(let z=0;z<D.count;z++){let q=z*b;f===!0&&(s.fromBufferAttribute(D,z),T[I+q+0]=s.x,T[I+q+1]=s.y,T[I+q+2]=s.z,T[I+q+3]=0),p===!0&&(s.fromBufferAttribute(O,z),T[I+q+4]=s.x,T[I+q+5]=s.y,T[I+q+6]=s.z,T[I+q+7]=0),x===!0&&(s.fromBufferAttribute(V,z),T[I+q+8]=s.x,T[I+q+9]=s.y,T[I+q+10]=s.z,T[I+q+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new it(_,w)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function By(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ky={[Iu]:"LINEAR_TONE_MAPPING",[Pu]:"REINHARD_TONE_MAPPING",[Lu]:"CINEON_TONE_MAPPING",[aa]:"ACES_FILMIC_TONE_MAPPING",[Nu]:"AGX_TONE_MAPPING",[Uu]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function zy(i,t,e,n,s,r){let o=new On(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new we;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ze(h,u),f=new vi(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],_=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let v=0;v<M.length;v++){let b=M[v];b.setSize&&b.setSize(w,T)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let T=o.width,v=o.height;M.length>0&&a===null&&(a=new On(T,v,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new On(T,v,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new es(T,v),r===!0&&(c.format=rs,c.type=Ys)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<M.length;R++){let C=M[R];C.setSize&&C.setSize(T,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===Ui&&M.length===0)return!1;if(y=T,T!==null){let v=T.width,b=T.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return _===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Ui,!0},this.hasRenderPass=function(){return _},this.end=function(w,T){w.toneMapping=g,m=!0;let v=o,b=a;for(let R=0;R<M.length;R++){let C=M[R];C.enabled!==!1&&(C.render(w,b,v,T),C.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},_e.getTransfer(p)===Le&&(u.defines.SRGB_TRANSFER="");let R=ky[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Vm=new _n,Hm=new es(1,1),Wm=new Xo(1),$m=new Bo,qm=new Tl,Xm=new qo,bm=[],Mm=[],Sm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function Zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bm[s];if(r===void 0&&(r=new Float32Array(s),bm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=Mm[t];e===void 0&&(e=new Int32Array(t),Mm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function $y(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Tm.set(n),i.uniformMatrix2fv(this.addr,!1,Tm),hn(e,n)}}function qy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;wm.set(n),i.uniformMatrix3fv(this.addr,!1,wm),hn(e,n)}}function Xy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Sm.set(n),i.uniformMatrix4fv(this.addr,!1,Sm),hn(e,n)}}function Jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function Ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function t2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function e2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Gc(i){return i.version===0&&(i.compareFunction=$u,i.needsUpdate=!0),i}function n2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gc(Hm):r=Vm,e.setTexture2D(t||r,s)}function i2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qm,s)}function s2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gc(Wm):r=Xm,e.setTextureCube(t||r,s)}function r2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$m,s)}function o2(i){switch(i){case 5126:return Gy;case 35664:return Vy;case 35665:return Hy;case 35666:return Wy;case 35674:return $y;case 35675:return qy;case 35676:return Xy;case 5124:case 35670:return Jy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return jy;case 5125:return Ky;case 36294:return Qy;case 36295:return t2;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}function a2(i,t){i.uniform1fv(this.addr,t)}function l2(i,t){let e=Zr(t,this.size,2);i.uniform2fv(this.addr,e)}function c2(i,t){let e=Zr(t,this.size,3);i.uniform3fv(this.addr,e)}function h2(i,t){let e=Zr(t,this.size,4);i.uniform4fv(this.addr,e)}function u2(i,t){let e=Zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d2(i,t){let e=Zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f2(i,t){let e=Zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p2(i,t){i.uniform1iv(this.addr,t)}function m2(i,t){i.uniform2iv(this.addr,t)}function g2(i,t){i.uniform3iv(this.addr,t)}function x2(i,t){i.uniform4iv(this.addr,t)}function v2(i,t){i.uniform1uiv(this.addr,t)}function y2(i,t){i.uniform2uiv(this.addr,t)}function _2(i,t){i.uniform3uiv(this.addr,t)}function b2(i,t){i.uniform4uiv(this.addr,t)}function M2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gc(Hm):o=Vm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function S2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qm,r[o])}function w2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gc(Wm):o=Xm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function T2(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$m,r[o])}function A2(i){switch(i){case 5126:return a2;case 35664:return l2;case 35665:return c2;case 35666:return h2;case 35674:return u2;case 35675:return d2;case 35676:return f2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return x2;case 5125:return v2;case 36294:return y2;case 36295:return _2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return T2}}var od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o2(e.type)}},ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A2(e.type)}},ld=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function Am(i,t){i.seq.push(t),i.map[t.id]=t}function E2(i,t,e){let n=i.name,s=n.length;for(sd.lastIndex=0;;){let r=sd.exec(n),o=sd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Am(e,c===void 0?new od(a,i,t):new ad(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ld(a),Am(e,u)),e=u}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);E2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Em(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var C2=37297,R2=0;function I2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Cm=new te;function P2(i){_e._getMatrix(Cm,_e.workingColorSpace,i);let t=`mat3( ${Cm.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Uo:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+I2(i.getShaderSource(t),a)}else return r}function L2(i,t){let e=P2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D2={[Iu]:"Linear",[Pu]:"Reinhard",[Lu]:"Cineon",[aa]:"ACESFilmic",[Nu]:"AgX",[Uu]:"Neutral",[Du]:"Custom"};function N2(i,t){let e=D2[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oc=new P;function U2(){_e.getLuminanceCoefficients(Oc);let i=Oc.x.toFixed(4),t=Oc.y.toFixed(4),e=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function O2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xa(i){return i!==""}function Im(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k2=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(k2,z2)}function z2(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cd(e)}var G2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(i){return i.replace(G2,V2)}function V2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var H2={[$s]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function W2(i){return H2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $2={[qr]:"ENVMAP_MODE_REFRACTION"};function q2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X2={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[Wp]:"ENVMAP_BLENDING_MIX",[$p]:"ENVMAP_BLENDING_ADD"};function J2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X2[i.combine]||"ENVMAP_BLENDING_NONE"}function Y2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=W2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=q2(e),u=J2(e),d=F2(e),f=O2(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(x=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?le.tonemapping_pars_fragment:"",e.toneMapping!==Ui?N2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,L2("linearToOutputTexel",e.outputColorSpace),U2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=cd(o),o=Im(o,e),o=Pm(o,e),a=cd(a),a=Im(a,e),a=Pm(a,e),o=Lm(o),a=Lm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,M=g+m+a,_=Em(s,s.VERTEX_SHADER,y),w=Em(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(_)||"",V=s.getShaderInfoLog(w)||"",I=D.trim(),z=O.trim(),q=V.trim(),H=!0,st=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,w);else{let X=Rm(s,_,"vertex"),tt=Rm(s,w,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+X+`
`+tt)}else I!==""?Yt("WebGLProgram: Program Info Log:",I):(z===""||q==="")&&(st=!1);st&&(C.diagnostics={runnable:H,programLog:I,vertexShader:{log:z,prefix:x},fragmentShader:{log:q,prefix:m}})}s.deleteShader(_),s.deleteShader(w),v=new Yr(s,p),b=B2(s,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,C2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var Z2=0,hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ud(t),e.set(t,n)),n}},ud=class{constructor(t){this.id=Z2++,this.code=t,this.usedTimes=0}};function j2(i){return i===Ms||i===fa||i===pa}function K2(i,t,e,n,s,r){let o=new ko,a=new hd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,R,C,D,O){let V=C.fog,I=D.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||z,q),st=d[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Yt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let tt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,nt=tt!==void 0?tt.length:0,It=0;I.morphAttributes.position!==void 0&&(It=1),I.morphAttributes.normal!==void 0&&(It=2),I.morphAttributes.color!==void 0&&(It=3);let Xt,Y,bt,Pt;if(st){let St=Oi[st];Xt=St.vertexShader,Y=St.fragmentShader}else{Xt=v.vertexShader,Y=v.fragmentShader;let St=a.getVertexShaderStage(v),Ne=a.getFragmentShaderStage(v);a.update(v,St,Ne),bt=St.id,Pt=Ne.id}let Ht=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Wt=D.isInstancedMesh===!0,$e=D.isBatchedMesh===!0,Jt=!!v.map,he=!!v.matcap,fe=!!H,et=fe&&H.isPMREMTexture===!0,dt=!!v.aoMap,ct=!!v.lightMap,Et=!!v.bumpMap&&v.wireframe===!1,yt=!!v.normalMap,ie=!!v.displacementMap,Bt=!!v.emissiveMap,pe=!!v.metalnessMap,xe=!!v.roughnessMap,Ce=v.anisotropy>0,U=v.clearcoat>0,sn=v.diffuseRoughness>0,de=v.dispersion>0,Fe=v.retroreflectivity>0,gt=v.iridescence>0,Qe=v.sheen>0,$t=v.transmission>0,Qt=Ce&&!!v.anisotropyMap,E=U&&!!v.clearcoatMap,S=U&&!!v.clearcoatNormalMap,k=U&&!!v.clearcoatRoughnessMap,rt=sn&&!!v.diffuseRoughnessMap,Q=gt&&!!v.iridescenceMap,ht=gt&&!!v.iridescenceThicknessMap,xt=Qe&&!!v.sheenColorMap,Z=Qe&&!!v.sheenRoughnessMap,j=!!v.specularMap,ft=!!v.specularColorMap,L=!!v.specularIntensityMap,K=$t&&!!v.transmissionMap,J=$t&&!!v.thicknessMap,pt=!!v.gradientMap,at=!!v.alphaMap,ut=v.alphaTest>0,kt=!!v.alphaHash,re=!!v.extensions,ot=Ui;v.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Vt=et?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,se={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:Xt,fragmentShader:Y,defines:v.defines,customVertexShaderID:bt,customFragmentShaderID:Pt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:$e,batchingColor:$e&&D._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&D.instanceColor!==null,instancingMorph:Wt&&D.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Jt,matcap:he,envMap:fe,envMapMode:fe&&H.mapping,envMapPMREM:et,envMapMaxLod:et?Vt.length-1:null,envMapSize:et?Vt[0].width:null,aoMap:dt,lightMap:ct,bumpMap:Et,normalMap:yt,displacementMap:ie,emissiveMap:Bt,normalMapObjectSpace:yt&&v.normalMapType===Jp,normalMapTangentSpace:yt&&v.normalMapType===ma,packedNormalMap:yt&&v.normalMapType===ma&&j2(v.normalMap.format),metalnessMap:pe,roughnessMap:xe,anisotropy:Ce,anisotropyMap:Qt,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:sn,diffuseRoughnessMap:rt,dispersion:de,retroreflection:Fe,iridescence:gt,iridescenceMap:Q,iridescenceThicknessMap:ht,sheen:Qe,sheenColorMap:xt,sheenRoughnessMap:Z,specularMap:j,specularColorMap:ft,specularIntensityMap:L,transmission:$t,transmissionMap:K,thicknessMap:J,gradientMap:pt,opaque:v.transparent===!1&&v.blending===$r&&v.alphaToCoverage===!1,alphaMap:at,alphaTest:ut,alphaHash:kt,combine:v.combine,mapUv:Jt&&f(v.map.channel),aoMapUv:dt&&f(v.aoMap.channel),lightMapUv:ct&&f(v.lightMap.channel),bumpMapUv:Et&&f(v.bumpMap.channel),normalMapUv:yt&&f(v.normalMap.channel),displacementMapUv:ie&&f(v.displacementMap.channel),emissiveMapUv:Bt&&f(v.emissiveMap.channel),metalnessMapUv:pe&&f(v.metalnessMap.channel),roughnessMapUv:xe&&f(v.roughnessMap.channel),anisotropyMapUv:Qt&&f(v.anisotropyMap.channel),clearcoatMapUv:E&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:ft&&f(v.specularColorMap.channel),specularIntensityMapUv:L&&f(v.specularIntensityMap.channel),transmissionMapUv:K&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:at&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(yt||Ce),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Jt||at),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&yt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:It,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Jt&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Le,decodeVideoTextureEmissive:Bt&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===He,flipSided:v.side===kn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||$e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)b.push(R),b.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let b=d[v.type],R;if(b){let C=Oi[b];R=pm.clone(C.uniforms)}else R=v.uniforms;return R}function M(v,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new Y2(i,b,v,s),c.push(R),h.set(b,R)),R}function _(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:T}}function Q2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Um(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(d,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(d,f,p,x,m,g){let y=a(d,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||t_),n.length>1&&n.sort(f||Nm),s.length>1&&s.sort(f||Nm)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function e_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Um,i.set(n,[o])):s>=r.length?(o=new Um,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function n_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ct};break;case"SpotLight":e={position:new P,direction:new P,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function i_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s_=0;function r_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function o_(i){let t=new n_,e=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new ge,o=new ge;function a(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,w=0,T=0,v=0,b=0,R=0,C=0;c.sort(r_);for(let O=0,V=c.length;O<V;O++){let I=c[O],z=I.color,q=I.intensity,H=I.distance,st=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ms?st=I.shadow.map.texture:st=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*q,u+=z.g*q,d+=z.b*q;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],q);C++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,nt=e.get(I);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=st;let It=tt.getViewportCount();for(let Xt=0;Xt<It;Xt++)n.sunShadowMatrix[x+Xt]=tt.getMatrix(Xt),n.sunShadowCascade[x+Xt]=tt._cascadeData[Xt];x+=It,p++}n.sun[f]=X,f++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,nt=e.get(I);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=st,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=X,m++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(z).multiplyScalar(q),X.distance=H,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[y]=X;let tt=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,tt.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[y]=tt.matrix,I.castShadow){let nt=e.get(I);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=st,v++}y++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(z).multiplyScalar(q),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=X,M++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let tt=I.shadow,nt=e.get(I);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,nt.shadowCameraNear=tt.camera.near,nt.shadowCameraFar=tt.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(q),X.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[_]=X,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==M||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==T||D.numSpotShadows!==v||D.numSpotMaps!==b||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=y,D.rectAreaLength=M,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=T,D.numSpotShadows=v,D.numSpotMaps=b,D.numLightProbes=C,n.version=s_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(_.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Fm(i){let t=new o_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function a_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fm(i),t.set(s,[a])):r>=o.length?(a=new Fm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],u_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Om=new ge,ga=new P,rd=new P;function d_(i,t,e){let n=new xs,s=new it,r=new it,o=new ze,a=new Ul,l=new Fl,c={},h=e.maxTextureSize,u={[Ni]:kn,[kn]:Ni,[He]:He},d=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let g=this.type;this.render=function(T,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Tp&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(qs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=g!==this.type;V&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=T.length;I<z;I++){let q=T[I],H=q.shadow;if(H===void 0){Yt("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let st=H.getFrameExtents();s.multiply(st),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Wr){if(q.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new On(s.x,s.y,{format:Ms,type:_i,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new es(s.x,s.y,si),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=Qi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn}else q.isPointLight?(H.map=new va(s.x),H.map.depthTexture=new Xo(s.x,yi)):(H.map=new On(s.x,s.y),H.map.depthTexture=new es(s.x,s.y,yi)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=Qi,this.type===$s?(H.map.depthTexture.compareFunction=X?Wu:Hu,H.map.depthTexture.minFilter=Fn,H.map.depthTexture.magFilter=Fn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let tt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,b);let nt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let It=0;It<tt;It++){let Xt=H.getCamera(It);if(q.isPointLight){let Y=H.camera,bt=H.matrix,Pt=q.distance||Y.far;Pt!==Y.far&&(Y.far=Pt,Y.updateProjectionMatrix()),ga.setFromMatrixPosition(q.matrixWorld),Y.position.copy(ga),rd.copy(Y.position),rd.add(h_[It]),Y.up.copy(u_[It]),Y.lookAt(rd),Y.updateMatrixWorld(),bt.makeTranslation(-ga.x,-ga.y,-ga.z),Om.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Om,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,It),i.clear();else{It===0&&(i.setRenderTarget(H.map),i.clear());let Y=H.getViewport(It);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(o)}n=H.getFrustum(It),_(v,b,Xt,q,nt,this.type)}H.isPointLightShadow!==!0&&this.type===Wr&&y(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,C,D)};function y(T,v){let b=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new On(s.x,s.y,{format:Ms,type:_i}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,b,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,b,f,x,null)}function M(T,v,b,R){let C=null,D=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=C.uuid,V=v.uuid,I=c[O];I===void 0&&(I={},c[O]=I);let z=I[V];z===void 0&&(z=C.clone(),I[V]=z,v.addEventListener("dispose",w)),C=z}if(C.visible=v.visible,C.wireframe=v.wireframe,R===Wr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=b}return C}function _(T,v,b,R,C,D){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Wr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let I=t.update(T),z=T.material;if(Array.isArray(z)){let q=I.groups;for(let H=0,st=q.length;H<st;H++){let X=q[H],tt=z[X.materialIndex];if(tt&&tt.visible){let nt=M(T,tt,R,D);T.onBeforeShadow(i,T,v,b,I,nt,X),i.renderBufferDirect(b,null,I,nt,T,X),T.onAfterShadow(i,T,v,b,I,nt,X)}}}else if(z.visible){let q=M(T,z,R,D);T.onBeforeShadow(i,T,v,b,I,q,null),i.renderBufferDirect(b,null,I,q,T,null),T.onAfterShadow(i,T,v,b,I,q,null)}}let V=T.children;for(let I=0,z=V.length;I<z;I++)_(V[I],v,b,R,C,D)}function w(T){T.target.removeEventListener("dispose",w);for(let b in c){let R=c[b],C=T.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function f_(i,t){function e(){let L=!1,K=new ze,J=null,pt=new ze(0,0,0,0);return{setMask:function(at){J!==at&&!L&&(i.colorMask(at,at,at,at),J=at)},setLocked:function(at){L=at},setClear:function(at,ut,kt,re,ot){ot===!0&&(at*=re,ut*=re,kt*=re),K.set(at,ut,kt,re),pt.equals(K)===!1&&(i.clearColor(at,ut,kt,re),pt.copy(K))},reset:function(){L=!1,J=null,pt.set(-1,0,0,0)}}}function n(){let L=!1,K=!1,J=null,pt=null,at=null;return{setReversed:function(ut){if(K!==ut){let kt=t.get("EXT_clip_control");ut?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),K=ut;let re=at;at=null,this.setClear(re)}},getReversed:function(){return K},setTest:function(ut){ut?Mt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(ut){J!==ut&&!L&&(i.depthMask(ut),J=ut)},setFunc:function(ut){if(K&&(ut=sm[ut]),pt!==ut){switch(ut){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=ut}},setLocked:function(ut){L=ut},setClear:function(ut){at!==ut&&(at=ut,K&&(ut=1-ut),i.clearDepth(ut))},reset:function(){L=!1,J=null,pt=null,at=null,K=!1}}}function s(){let L=!1,K=null,J=null,pt=null,at=null,ut=null,kt=null,re=null,ot=null;return{setTest:function(Vt){L||(Vt?Mt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Vt){K!==Vt&&!L&&(i.stencilMask(Vt),K=Vt)},setFunc:function(Vt,se,St){(J!==Vt||pt!==se||at!==St)&&(i.stencilFunc(Vt,se,St),J=Vt,pt=se,at=St)},setOp:function(Vt,se,St){(ut!==Vt||kt!==se||re!==St)&&(i.stencilOp(Vt,se,St),ut=Vt,kt=se,re=St)},setLocked:function(Vt){L=Vt},setClear:function(Vt){ot!==Vt&&(i.clearStencil(Vt),ot=Vt)},reset:function(){L=!1,K=null,J=null,pt=null,at=null,ut=null,kt=null,re=null,ot=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,w=null,T=null,v=null,b=new Ct(0,0,0),R=0,C=!1,D=null,O=null,V=null,I=null,z=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,st=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=st>=1):X.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=st>=2);let tt=null,nt={},It=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),Y=new ze().fromArray(It),bt=new ze().fromArray(Xt);function Pt(L,K,J,pt){let at=new Uint8Array(4),ut=i.createTexture();i.bindTexture(L,ut),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<J;kt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(K+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ut}let Ht={};Ht[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Pr),Et(!1),yt(Tu),Mt(i.CULL_FACE),dt(qs);function Mt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Wt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function $e(L,K){return d[L]!==K?(i.bindFramebuffer(L,K),d[L]=K,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=K),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Jt(L,K){let J=p,pt=!1;if(L){J=f.get(K),J===void 0&&(J=[],f.set(K,J));let at=L.textures;if(J.length!==at.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,kt=at.length;ut<kt;ut++)J[ut]=i.COLOR_ATTACHMENT0+ut;J.length=at.length,pt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,pt=!0);pt&&i.drawBuffers(J)}function he(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let fe={[Xs]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Cp]:i.FUNC_REVERSE_SUBTRACT};fe[Rp]=i.MIN,fe[Ip]=i.MAX;let et={[Pp]:i.ZERO,[Lp]:i.ONE,[Dp]:i.SRC_COLOR,[Cu]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Up]:i.DST_ALPHA,[Np]:i.ONE_MINUS_SRC_COLOR,[Ru]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Gp]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[Hp]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(L,K,J,pt,at,ut,kt,re,ot,Vt){if(L===qs){m===!0&&(Wt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),L!==Ap){if(L!==g||Vt!==C){if((y!==Xs||w!==Xs)&&(i.blendEquation(i.FUNC_ADD),y=Xs,w=Xs),Vt)switch(L){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",L);break}else switch(L){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Au:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",L);break}M=null,_=null,T=null,v=null,b.set(0,0,0),R=0,g=L,C=Vt}return}at=at||K,ut=ut||J,kt=kt||pt,(K!==y||at!==w)&&(i.blendEquationSeparate(fe[K],fe[at]),y=K,w=at),(J!==M||pt!==_||ut!==T||kt!==v)&&(i.blendFuncSeparate(et[J],et[pt],et[ut],et[kt]),M=J,_=pt,T=ut,v=kt),(re.equals(b)===!1||ot!==R)&&(i.blendColor(re.r,re.g,re.b,ot),b.copy(re),R=ot),g=L,C=!1}function ct(L,K){L.side===He?Wt(i.CULL_FACE):Mt(i.CULL_FACE);let J=L.side===kn;K&&(J=!J),Et(J),L.blending===$r&&L.transparent===!1?dt(qs):dt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let pt=L.stencilWrite;a.setTest(pt),pt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function yt(L){L!==Sp?(Mt(i.CULL_FACE),L!==O&&(L===Tu?i.cullFace(i.BACK):L===wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),O=L}function ie(L){L!==V&&(H&&i.lineWidth(L),V=L)}function Bt(L,K,J){L?(Mt(i.POLYGON_OFFSET_FILL),(I!==K||z!==J)&&(I=K,z=J,o.getReversed()&&(K=-K,J=-J),i.polygonOffset(K,J))):Wt(i.POLYGON_OFFSET_FILL)}function pe(L){L?Mt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function xe(L){L===void 0&&(L=i.TEXTURE0+q-1),tt!==L&&(i.activeTexture(L),tt=L)}function Ce(L,K,J){J===void 0&&(tt===null?J=i.TEXTURE0+q-1:J=tt);let pt=nt[J];pt===void 0&&(pt={type:void 0,texture:void 0},nt[J]=pt),(pt.type!==L||pt.texture!==K)&&(tt!==J&&(i.activeTexture(J),tt=J),i.bindTexture(L,K||Ht[L]),pt.type=L,pt.texture=K)}function U(){let L=nt[tt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function sn(){try{i.compressedTexImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function gt(){try{i.texSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function Qt(){try{i.texStorage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function E(){try{i.texStorage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function k(){try{i.texImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function rt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function Q(L,K){u[L]!==K&&(i.pixelStorei(L,K),u[L]=K)}function ht(L){Y.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function xt(L){bt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),bt.copy(L))}function Z(L,K){let J=c.get(K);J===void 0&&(J=new WeakMap,c.set(K,J));let pt=J.get(L);pt===void 0&&(pt=i.getUniformBlockIndex(K,L.name),i.uniformBlockBinding(K,pt,pt),J.set(L,pt))}function j(L,K,J){let at=c.get(K).get(L);l[at]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,J),l[at]=J)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,nt={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,w=null,T=null,v=null,b=new Ct(0,0,0),R=0,C=!1,D=null,O=null,V=null,I=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Wt,bindFramebuffer:$e,drawBuffers:Jt,useProgram:he,setBlending:dt,setMaterial:ct,setFlipSided:Et,setCullFace:yt,setLineWidth:ie,setPolygonOffset:Bt,setScissorTest:pe,activeTexture:xe,bindTexture:Ce,unbindTexture:U,compressedTexImage2D:sn,compressedTexImage3D:de,texImage2D:S,texImage3D:k,pixelStorei:Q,getParameter:rt,updateUBOMapping:Z,uniformBlockBinding:j,texStorage2D:Qt,texStorage3D:E,texSubImage2D:Fe,texSubImage3D:gt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:$t,scissor:ht,viewport:xt,reset:ft}}function p_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return m?new OffscreenCanvas(E,S):Fo("canvas")}function y(E,S,k){let rt=1,Q=Qt(E);if((Q.width>k||Q.height>k)&&(rt=k/Math.max(Q.width,Q.height)),rt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ht=Math.floor(rt*Q.width),xt=Math.floor(rt*Q.height);d===void 0&&(d=g(ht,xt));let Z=S?g(ht,xt):d;return Z.width=ht,Z.height=xt,Z.getContext("2d").drawImage(E,0,0,ht,xt),Yt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ht+"x"+xt+")."),Z}else return"data"in E&&Yt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function M(E){return E.generateMipmaps}function _(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,S,k,rt,Q,ht=!1){if(E!==null){if(i[E]!==void 0)return i[E];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8),k===i.UNSIGNED_SHORT&&xt&&(Z=xt.R16_EXT),k===i.SHORT&&xt&&(Z=xt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),S===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8),k===i.UNSIGNED_SHORT&&xt&&(Z=xt.RG16_EXT),k===i.SHORT&&xt&&(Z=xt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&xt&&(Z=xt.RGB16_EXT),k===i.SHORT&&xt&&(Z=xt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let j=ht?Uo:_e.getTransfer(Q);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=j===Le?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&xt&&(Z=xt.RGBA16_EXT),k===i.SHORT&&xt&&(Z=xt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(E,S){let k;return E?S===null||S===yi||S===Ys?k=i.DEPTH24_STENCIL8:S===si?k=i.DEPTH32F_STENCIL8:S===Jr&&(k=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===yi||S===Ys?k=i.DEPTH_COMPONENT24:S===si?k=i.DEPTH_COMPONENT32F:S===Jr&&(k=i.DEPTH_COMPONENT16),k}function b(E,S){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==mn&&E.minFilter!==Fn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function R(E){let S=new WeakRef(E);n.get(E).__ref=S,p.add(S),x.register(E,S,S)}function C(E){let S=n.get(E).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function D(E){V(E.target)}function O(E){I(E.target)}function V(E){E.removeEventListener("dispose",D),C(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function I(E){E.removeEventListener("dispose",O),C(E),st(E)}function z(){for(let E of p){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):V(S))}p.clear(),u.clear()}function q(E){let S=n.get(E);if(S.__webglInit===void 0)return;let k=E.source,rt=f.get(k);if(rt){let Q=rt[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(E),Object.keys(rt).length===0&&f.delete(k)}n.remove(E)}function H(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let k=E.source,rt=f.get(k);delete rt[S.__cacheKey],o.memory.textures--}function st(E){let S=n.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&V(k),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ht=0;ht<S.__webglFramebuffer[Q].length;ht++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ht]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let rt=E.textures;for(let Q=0,ht=rt.length;Q<ht;Q++){let xt=n.get(rt[Q]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(rt[Q])}n.remove(E)}let X=0;function tt(){X=0}function nt(){return X}function It(E){X=E}function Xt(){let E=X;return E>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,E}function Y(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function bt(E,S){let k=n.get(E);if(E.isVideoTexture&&Qe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let rt=E.image;if(rt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(k,E,S);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function Pt(E,S){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ct(k,E,S);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Ht(E,S){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){ct(k,E,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function Mt(E,S){let k=n.get(E);if(E.version>0&&k.__version!==E.version){Et(k,E,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let Wt={[Lr]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},$e={[mn]:i.NEAREST,[qp]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[jl]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},Jt={[Zp]:i.NEVER,[$u]:i.ALWAYS,[jp]:i.LESS,[Hu]:i.LEQUAL,[Kp]:i.EQUAL,[Wu]:i.GEQUAL,[Qp]:i.GREATER,[tm]:i.NOTEQUAL};function he(E,S){if(S.type===si&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Fn||S.magFilter===jl||S.magFilter===la||S.magFilter===ss||S.minFilter===Fn||S.minFilter===jl||S.minFilter===la||S.minFilter===ss)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Wt[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Wt[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Wt[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,$e[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,$e[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Jt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mn||S.minFilter!==la&&S.minFilter!==ss||S.type===si&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function fe(E,S){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",D),R(S));let rt=S.source,Q=f.get(rt);Q===void 0&&(Q={},f.set(rt,Q));let ht=Y(S);if(ht!==E.__cacheKey){Q[ht]===void 0&&(Q[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[ht].usedTimes++;let xt=Q[E.__cacheKey];xt!==void 0&&(Q[E.__cacheKey].usedTimes--,xt.usedTimes===0&&H(S)),E.__cacheKey=ht,E.__webglTexture=Q[ht].texture}return k}function et(E,S,k){return Math.floor(Math.floor(E/k)/S)}function dt(E,S,k,rt){let ht=E.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,rt,S.data);else{ht.sort((L,K)=>L.start-K.start);let xt=0;for(let L=1;L<ht.length;L++){let K=ht[xt],J=ht[L],pt=K.start+K.count,at=et(J.start,S.width,4),ut=et(K.start,S.width,4);J.start<=pt+1&&at===ut&&et(J.start+J.count-1,S.width,4)===at?K.count=Math.max(K.count,J.start+J.count-K.start):(++xt,ht[xt]=J)}ht.length=xt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,K=ht.length;L<K;L++){let J=ht[L],pt=Math.floor(J.start/4),at=Math.ceil(J.count/4),ut=pt%S.width,kt=Math.floor(pt/S.width),re=at,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,ut,kt,re,ot,k,rt,S.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function ct(E,S,k){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);let Q=fe(E,S),ht=S.source;e.bindTexture(rt,E.__webglTexture,i.TEXTURE0+k);let xt=n.get(ht);if(ht.version!==xt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ot=_e.getPrimaries(_e.workingColorSpace),Vt=S.colorSpace===ri?null:_e.getPrimaries(S.colorSpace),se=S.colorSpace===ri||ot===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let j=y(S.image,!1,s.maxTextureSize);j=$t(S,j);let ft=r.convert(S.format,S.colorSpace),L=r.convert(S.type),K=T(S.internalFormat,ft,L,S.normalized,S.colorSpace,S.isVideoTexture);he(rt,S);let J,pt=S.mipmaps,at=S.isVideoTexture!==!0,ut=xt.__version===void 0||Q===!0,kt=ht.dataReady,re=b(S,j);if(S.isDepthTexture)K=v(S.format===rs,S.type),ut&&(at?e.texStorage2D(i.TEXTURE_2D,1,K,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,K,j.width,j.height,0,ft,L,null));else if(S.isDataTexture)if(pt.length>0){at&&ut&&e.texStorage2D(i.TEXTURE_2D,re,K,pt[0].width,pt[0].height);for(let ot=0,Vt=pt.length;ot<Vt;ot++)J=pt[ot],at?kt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,ft,L,J.data):e.texImage2D(i.TEXTURE_2D,ot,K,J.width,J.height,0,ft,L,J.data);S.generateMipmaps=!1}else at?(ut&&e.texStorage2D(i.TEXTURE_2D,re,K,j.width,j.height),kt&&dt(S,j,ft,L)):e.texImage2D(i.TEXTURE_2D,0,K,j.width,j.height,0,ft,L,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){at&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,K,pt[0].width,pt[0].height,j.depth);for(let ot=0,Vt=pt.length;ot<Vt;ot++)if(J=pt[ot],S.format!==bi)if(ft!==null)if(at){if(kt)if(S.layerUpdates.size>0){let se=Ku(J.width,J.height,S.format,S.type);for(let St of S.layerUpdates){let Ne=J.data.subarray(St*se/J.data.BYTES_PER_ELEMENT,(St+1)*se/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,St,J.width,J.height,1,ft,Ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,j.depth,ft,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,K,J.width,J.height,j.depth,0,J.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,j.depth,ft,L,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,K,J.width,J.height,j.depth,0,ft,L,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{at&&ut&&e.texStorage2D(i.TEXTURE_2D,re,K,pt[0].width,pt[0].height);for(let ot=0,Vt=pt.length;ot<Vt;ot++)J=pt[ot],S.format!==bi?ft!==null?at?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,ft,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,K,J.width,J.height,0,J.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?kt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,J.width,J.height,ft,L,J.data):e.texImage2D(i.TEXTURE_2D,ot,K,J.width,J.height,0,ft,L,J.data)}else if(S.isDataArrayTexture)if(at){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,K,j.width,j.height,j.depth),kt)if(S.layerUpdates.size>0){let ot=Ku(j.width,j.height,S.format,S.type);for(let Vt of S.layerUpdates){let se=j.data.subarray(Vt*ot/j.data.BYTES_PER_ELEMENT,(Vt+1)*ot/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,j.width,j.height,1,ft,L,se)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ft,L,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,j.width,j.height,j.depth,0,ft,L,j.data);else if(S.isData3DTexture)at?(ut&&e.texStorage3D(i.TEXTURE_3D,re,K,j.width,j.height,j.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ft,L,j.data)):e.texImage3D(i.TEXTURE_3D,0,K,j.width,j.height,j.depth,0,ft,L,j.data);else if(S.isFramebufferTexture){if(ut)if(at)e.texStorage2D(i.TEXTURE_2D,re,K,j.width,j.height);else{let ot=j.width,Vt=j.height;for(let se=0;se<re;se++)e.texImage2D(i.TEXTURE_2D,se,K,ot,Vt,0,ft,L,null),ot>>=1,Vt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),j.parentNode!==ot){ot.appendChild(j),u.add(S),ot.onpaint=Vt=>{let se=Vt.changedElements;for(let St of u)se.includes(St.image)&&(St.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let se=i.RGBA,St=i.RGBA,Ne=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,St,Ne,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(at&&ut){let ot=Qt(pt[0]);e.texStorage2D(i.TEXTURE_2D,re,K,ot.width,ot.height)}for(let ot=0,Vt=pt.length;ot<Vt;ot++)J=pt[ot],at?kt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ft,L,J):e.texImage2D(i.TEXTURE_2D,ot,K,ft,L,J);S.generateMipmaps=!1}else if(at){if(ut){let ot=Qt(j);e.texStorage2D(i.TEXTURE_2D,re,K,ot.width,ot.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,L,j)}else e.texImage2D(i.TEXTURE_2D,0,K,ft,L,j);M(S)&&S.mipmapsAutoUpdate===!0&&_(rt),xt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Et(E,S,k){if(S.image.length!==6)return;let rt=fe(E,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let ht=n.get(Q);if(Q.version!==ht.__version||rt===!0){e.activeTexture(i.TEXTURE0+k);let xt=_e.getPrimaries(_e.workingColorSpace),Z=S.colorSpace===ri?null:_e.getPrimaries(S.colorSpace),j=S.colorSpace===ri||xt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,K=[];for(let St=0;St<6;St++)!ft&&!L?K[St]=y(S.image[St],!0,s.maxCubemapSize):K[St]=L?S.image[St].image:S.image[St],K[St]=$t(S,K[St]);let J=K[0],pt=r.convert(S.format,S.colorSpace),at=r.convert(S.type),ut=T(S.internalFormat,pt,at,S.normalized,S.colorSpace),kt=S.isVideoTexture!==!0,re=ht.__version===void 0||rt===!0,ot=Q.dataReady,Vt=b(S,J);he(i.TEXTURE_CUBE_MAP,S);let se;if(S.isDepthTexture){if(ut=v(S.format===rs,S.type),re)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,J.width,J.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,J.width,J.height,0,pt,at,null)}else if(ft){kt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ut,J.width,J.height);for(let St=0;St<6;St++){se=K[St].mipmaps;for(let Ne=0;Ne<se.length;Ne++){let un=se[Ne];S.format!==bi?pt!==null?kt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ne,0,0,un.width,un.height,pt,un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ne,ut,un.width,un.height,0,un.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ne,0,0,un.width,un.height,pt,at,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ne,ut,un.width,un.height,0,pt,at,un.data)}}}else{if(se=S.mipmaps,kt&&re){se.length>0&&Vt++;let St=Qt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ut,St.width,St.height)}for(let St=0;St<6;St++)if(L){kt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,K[St].width,K[St].height,pt,at,K[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,K[St].width,K[St].height,0,pt,at,K[St].data);for(let Ne=0;Ne<se.length;Ne++){let as=se[Ne].image[St].image;kt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ne+1,0,0,as.width,as.height,pt,at,as.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ne+1,ut,as.width,as.height,0,pt,at,as.data)}}else{kt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,pt,at,K[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ut,pt,at,K[St]);for(let Ne=0;Ne<se.length;Ne++){let un=se[Ne];kt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ne+1,0,0,pt,at,un.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ne+1,ut,pt,at,un.image[St])}}}M(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ht.__version=Q.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function yt(E,S,k,rt,Q,ht){let xt=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),j=T(k.internalFormat,xt,Z,k.normalized,k.colorSpace),ft=n.get(S),L=n.get(k);if(L.__renderTarget=S,!ft.__hasExternalTextures){let K=Math.max(1,S.width>>ht),J=Math.max(1,S.height>>ht);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,ht,j,K,J,S.depth,0,xt,Z,null):e.texImage2D(Q,ht,j,K,J,0,xt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Q,L.__webglTexture,0,Fe(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,Q,L.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(E,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let rt=S.depthTexture,Q=rt&&rt.isDepthTexture?rt.type:null,ht=v(S.stencilBuffer,Q),xt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(S),ht,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(S),ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ht,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,E)}else{let rt=S.textures;for(let Q=0;Q<rt.length;Q++){let ht=rt[Q],xt=r.convert(ht.format,ht.colorSpace),Z=r.convert(ht.type),j=T(ht.internalFormat,xt,Z,ht.normalized,ht.colorSpace);gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(S),j,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(S),j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(E,S,k){let rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let ht=rt?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ht.width!==S.width||ht.height!==S.height)&&(ht.width=S.width,ht.height=S.height,S.depthTexture.needsUpdate=!0),rt?Mt(S.depthTexture,0):bt(S.depthTexture,0);let xt=Q.__webglTexture,Z=Fe(S),j=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ft=S.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Qi)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,j,xt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ft,j,xt,0);else if(S.depthTexture.format===rs)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,j,xt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ft,j,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(E){let S=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let rt=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",Q)};rt.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=rt}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let rt=0;rt<6;rt++)Bt(S.__webglFramebuffer[rt],E,rt);else E.texture.mipmaps.length>0?Bt(S.__webglFramebuffer[0],E,0):Bt(S.__webglFramebuffer,E,0);else if(k){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=i.createRenderbuffer(),ie(S.__webglDepthbuffer[rt],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ie(S.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(E,S,k){let rt=n.get(E);S!==void 0&&yt(rt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&pe(E)}function Ce(E){let S=E.texture,k=n.get(E),rt=n.get(S);E.addEventListener("dispose",O),R(E);let Q=E.textures,ht=E.isWebGLCubeRenderTarget===!0,xt=Q.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,o.memory.textures++),ht){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let j=0;j<S.mipmaps.length;j++)k.__webglFramebuffer[Z][j]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(xt)for(let Z=0,j=Q.length;Z<j;Z++){let ft=n.get(Q[Z]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&gt(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let j=Q[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let ft=r.convert(j.format,j.colorSpace),L=r.convert(j.type),K=T(j.internalFormat,ft,L,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),J=Fe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),he(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)yt(k.__webglFramebuffer[Z][j],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else yt(k.__webglFramebuffer[Z],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Z=0,j=Q.length;Z<j;Z++){let ft=Q[Z],L=n.get(ft),K=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,L.__webglTexture),he(K,ft),yt(k.__webglFramebuffer,E,ft,i.COLOR_ATTACHMENT0+Z,K,0),M(ft)&&_(K)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,rt.__webglTexture),he(Z,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)yt(k.__webglFramebuffer[j],E,S,i.COLOR_ATTACHMENT0,Z,j);else yt(k.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,Z,0);M(S)?_(Z):S.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&pe(E)}function U(E){let S=E.textures;for(let k=0,rt=S.length;k<rt;k++){let Q=S[k];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let ht=w(E),xt=n.get(Q).__webglTexture;e.bindTexture(ht,xt),_(ht),e.unbindTexture()}}}let sn=[];function de(E){if(E.samples>0){if(gt(E)===!1){let S=E.textures,k=E.width,rt=E.height,Q=i.COLOR_BUFFER_BIT,ht=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(E),Z=S.length>1;if(Z)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let L=n.get(S[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,k,rt,0,0,k,rt,Q,i.NEAREST),l===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+ft),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&sn.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);let L=n.get(S[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Fe(E){return Math.min(s.maxSamples,E.samples)}function gt(E){let S=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qe(E){let S=o.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function $t(E,S){let k=E.colorSpace,rt=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==No&&k!==ri&&(_e.getTransfer(k)===Le?(rt!==bi||Q!==Vn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",k)),S}function Qt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=tt,this.getTextureUnits=nt,this.setTextureUnits=It,this.setTexture2D=bt,this.setTexture2DArray=Pt,this.setTexture3D=Ht,this.setTextureCube=Mt,this.rebindTextures=xe,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=gt,this.dispose=z}function m_(i,t){function e(n,s=ri){let r,o=_e.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ou)return i.BYTE;if(n===Bu)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===bi)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===hc||n===uc||n===dc||n===fc||n===fa||n===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===hc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===bc||n===Mc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Ic||n===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===pa||n===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:g_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new dd,g={},y=e.getContextAttributes(),M=null,_=null,w=[],T=[],v=new it,b=null,R=null,C=new En;C.viewport=new ze;let D=new En;D.viewport=new ze;let O=[C,D],V=new Xl,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let bt=w[Y];return bt===void 0&&(bt=new Fr,w[Y]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(Y){let bt=w[Y];return bt===void 0&&(bt=new Fr,w[Y]=bt),bt.getGripSpace()},this.getHand=function(Y){let bt=w[Y];return bt===void 0&&(bt=new Fr,w[Y]=bt),bt.getHandSpace()};function q(Y){let bt=T.indexOf(Y.inputSource);if(bt===-1)return;let Pt=w[bt];Pt!==void 0&&(Pt.update(Y.inputSource,Y.frame,c||o),Pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",st);for(let Y=0;Y<w.length;Y++){let bt=T[Y];bt!==null&&(T[Y]=null,w[Y].disconnect(bt))}I=null,z=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,_=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Ht=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=y.stencil?rs:Qi,Ht=y.stencil?Ys:yi);let Wt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new On(d.textureWidth,d.textureHeight,{format:bi,type:Vn,depthTexture:new es(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new On(f.framebufferWidth,f.framebufferHeight,{format:bi,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(Y){for(let bt=0;bt<Y.removed.length;bt++){let Pt=Y.removed[bt],Ht=T.indexOf(Pt);Ht>=0&&(T[Ht]=null,w[Ht].disconnect(Pt))}for(let bt=0;bt<Y.added.length;bt++){let Pt=Y.added[bt],Ht=T.indexOf(Pt);if(Ht===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=T.length){T.push(Pt),Ht=Wt;break}else if(T[Wt]===null){T[Wt]=Pt,Ht=Wt;break}if(Ht===-1)break}let Mt=w[Ht];Mt&&Mt.connect(Pt)}}function X(Y,bt){bt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(bt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let bt=Y.near,Pt=Y.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),V.near=D.near=C.near=bt,V.far=D.far=C.far=Pt,(I!==V.near||z!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,z=V.far),V.layers.mask=Y.layers.mask|6,C.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let Ht=Y.parent,Mt=V.cameras;X(V,Ht);for(let Wt=0;Wt<Mt.length;Wt++)X(Mt[Wt],Ht);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,V,Ht)};function tt(Y,bt,Pt){Pt===null?Y.matrix.copy(bt.matrixWorld):(Y.matrix.copy(Pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(bt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(bt.projectionMatrix),Y.projectionMatrixInverse.copy(bt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ml*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Y){return g[Y]};let nt=null;function It(Y,bt){if(h=bt.getViewerPose(c||o),p=bt,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ht=!1;Pt.length!==V.cameras.length&&(V.cameras.length=0,Ht=!0);for(let Jt=0;Jt<Pt.length;Jt++){let he=Pt[Jt],fe=null;if(f!==null)fe=f.getViewport(he);else{let dt=u.getViewSubImage(d,he);fe=dt.viewport,Jt===0&&(t.setRenderTargetTextures(_,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(_))}let et=O[Jt];et===void 0&&(et=new En,et.layers.enable(Jt),et.viewport=new ze,O[Jt]=et),et.matrix.fromArray(he.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(he.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(fe.x,fe.y,fe.width,fe.height),Jt===0&&(V.matrix.copy(et.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ht===!0&&V.cameras.push(et)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Jt=u.getDepthInformation(Pt[0]);Jt&&Jt.isValid&&Jt.texture&&m.init(Jt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Jt=0;Jt<Pt.length;Jt++){let he=Pt[Jt].camera;if(he){let fe=g[he];fe||(fe=new Jo,g[he]=fe);let et=u.getCameraImage(he);fe.sourceTexture=et}}}}for(let Pt=0;Pt<w.length;Pt++){let Ht=T[Pt],Mt=w[Pt];Ht!==null&&Mt!==void 0&&Mt.update(Ht,bt,c||o)}nt&&nt(Y,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),p=null}let Xt=new Bm;Xt.setAnimationLoop(It),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}},v_=new ge,Jm=new te;Jm.set(-1,0,0,0,1,0,0,0,1);function y_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===kn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===kn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function __(i,t,e,n){let s={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,M){let _=s[y.id];_===void 0&&(p(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(y,w);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let M=i.createBuffer(),_=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,v=_.length;T<v;T++){let b=_[T];if(Array.isArray(b))for(let R=0,C=b.length;R<C;R++)h(b[R],T,R,w);else h(b,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,_,w){if(d(y,M,_,w)===!0){let T=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let R=0;R<v.length;R++){let C=v[R],D=x(C,!0);u(C,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function d(y,M,_,w){let T=y.value,v=M+"_"+_;if(Array.isArray(T)){w[v]===void 0&&(w[v]=[]);let b=w[v],R=!1;for(let C=0;C<T.length;C++)f(T[C],b,C)===!0&&(R=!0);return R}return f(T,w,v)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let w=M[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,w=16;for(let v=0,b=M.length;v<b;v++){let R=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,D=R.length;C<D;C++){let O=R[C],V=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(M[v])||Array.isArray(O.value),z=_;for(let H=0,st=V.length;H<st;H++){let X=V[H],tt=x(X,I),nt=_%w,It=nt%tt.boundary,Xt=nt+It;_+=It,Xt!==0&&w-Xt<tt.storage&&(_+=w-Xt),H===0&&(z=_),_+=tt.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((_-z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=z}}let T=_%w;return T>0&&(_+=w-T),y.__size=_,y.__cache={},this}function x(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var b_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function M_(){return Fi===null&&(Fi=new Wo(b_,16,16,Ms,_i),Fi.name="DFG_LUT",Fi.minFilter=Fn,Fi.magFilter=Fn,Fi.wrapS=Ci,Fi.wrapT=Ci,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var kc=class{constructor(t={}){let{canvas:e=em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Vn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([sc,ic,nc]),g=new Set([Vn,yi,Jr,Ys,Ql,tc]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,T=null,v=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,O=null,V=null,I=null,z=null;this._outputColorSpace=Ye;let q=0,H=0,st=null,X=-1,tt=null,nt=new ze,It=new ze,Xt=null,Y=new Ct(0),bt=0,Pt=e.width,Ht=e.height,Mt=1,Wt=null,$e=null,Jt=new ze(0,0,Pt,Ht),he=new ze(0,0,Pt,Ht),fe=!1,et=new xs,dt=new Al,ct=!1,Et=!1,yt=new ge,ie=new P,Bt=new ze,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ce(){return st===null?Mt:1}let U=n;function sn(A,N){return e.getContext(A,N)}let de,Fe,gt,Qe,$t,Qt,E,S,k,rt,Q,ht,xt,Z,j,ft,L,K,J,pt,at,ut,kt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let N="webgl2";if(U=sn(N,A),U===null)throw sn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(A){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",St,!1),jt("WebGLRenderer: "+A.message),A}function re(){de=new Dy(U),de.init(),at=new m_(U,de),Fe=new My(U,de,t,at),gt=new f_(U,de),Fe.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),V=U.createFramebuffer(),I=U.createFramebuffer(),z=U.createFramebuffer(),Qe=new Fy(U),$t=new Q2,Qt=new p_(U,de,gt,$t,Fe,at,Qe),E=new Ly(C),S=new Bg(U),ut=new _y(U,S),k=new Ny(U,S,Qe,ut),rt=new By(U,k,S,ut,Qe),K=new Oy(U,Fe,Qt),j=new Sy($t),Q=new K2(C,E,de,Fe,ut,j),ht=new y_(C,$t),xt=new e_,Z=new a_(de),L=new yy(C,E,gt,rt,p,l),ft=new d_(C,rt,Fe),kt=new __(U,Qe,Fe,gt),J=new by(U,de,Qe),pt=new Uy(U,de,Qe),Qe.programs=Q.programs,C.capabilities=Fe,C.extensions=de,C.properties=$t,C.renderLists=xt,C.shadowMap=ft,C.state=gt,C.info=Qe}x!==Vn&&(R=new zy(x,e.width,e.height,a,s,r));let ot=new fd(C,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=de.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=de.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(A){A!==void 0&&(Mt=A,this.setSize(Pt,Ht,!1))},this.getSize=function(A){return A.set(Pt,Ht)},this.setSize=function(A,N,W=!0){if(ot.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=A,Ht=N,e.width=Math.floor(A*Mt),e.height=Math.floor(N*Mt),W===!0&&(e.style.width=A+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(Pt*Mt,Ht*Mt).floor()},this.setDrawingBufferSize=function(A,N,W){Pt=A,Ht=N,Mt=W,e.width=Math.floor(A*W),e.height=Math.floor(N*W),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(x===Vn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(nt)},this.getViewport=function(A){return A.copy(Jt)},this.setViewport=function(A,N,W,B){A.isVector4?Jt.set(A.x,A.y,A.z,A.w):Jt.set(A,N,W,B),gt.viewport(nt.copy(Jt).multiplyScalar(Ce()).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,N,W,B){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,N,W,B),gt.scissor(It.copy(he).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){gt.setScissorTest(fe=A)},this.setOpaqueSort=function(A){Wt=A},this.setTransparentSort=function(A){$e=A},this.getClearColor=function(A){return A.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,W=!0){let B=0;if(A){let G=!1;if(st!==null){let vt=st.texture.format;G=m.has(vt)}if(G){let vt=st.texture.type,Lt=g.has(vt),mt=L.getClearColor(),At=L.getClearAlpha(),Ot=mt.r,ne=mt.g,ve=mt.b;Lt?(y[0]=Ot,y[1]=ne,y[2]=ve,y[3]=At,U.clearBufferuiv(U.COLOR,0,y)):(M[0]=Ot,M[1]=ne,M[2]=ve,M[3]=At,U.clearBufferiv(U.COLOR,0,M))}else B|=U.COLOR_BUFFER_BIT}N&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L.dispose(),xt.dispose(),Z.dispose(),Qt.dispose(),$t.dispose(),E.dispose(),rt.dispose(),k.dispose(),ut.dispose(),kt.dispose(),Q.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",sf),ot.removeEventListener("sessionend",rf),Is.stop()};function Vt(A){A.preventDefault(),Oo("WebGLRenderer: Context Lost."),D=!0}function se(){Oo("WebGLRenderer: Context Restored."),D=!1;let A=Qe.autoReset,N=ft.enabled,W=ft.autoUpdate,B=ft.needsUpdate,G=ft.type;re(),Qe.autoReset=A,ft.enabled=N,ft.autoUpdate=W,ft.needsUpdate=B,ft.type=G}function St(A){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ne(A){let N=A.target;N.removeEventListener("dispose",Ne),un(N)}function un(A){as(A),$t.remove(A)}function as(A){let N=$t.get(A).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,W,B,G,vt){N===null&&(N=pe);let Lt=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=x1(A,N,W,B,G);gt.setMaterial(B,Lt);let At=W.index,Ot=1;if(B.wireframe===!0){if(At=k.getWireframeAttribute(W),At===void 0)return;Ot=2}let ne=W.drawRange,ve=W.attributes.position,Nt=ne.start*Ot,ye=(ne.start+ne.count)*Ot;vt!==null&&(Nt=Math.max(Nt,vt.start*Ot),ye=Math.min(ye,(vt.start+vt.count)*Ot)),At!==null?(Nt=Math.max(Nt,0),ye=Math.min(ye,At.count)):ve!=null&&(Nt=Math.max(Nt,0),ye=Math.min(ye,ve.count));let rn=ye-Nt;if(rn<0||rn===1/0)return;ut.setup(G,B,mt,W,At);let Be,Oe=J;if(At!==null&&(Be=S.get(At),Oe=pt,Oe.setIndex(Be)),G.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*Ce()),Oe.setMode(U.LINES)):Oe.setMode(U.TRIANGLES);else if(G.isLine){let Sn=B.linewidth;Sn===void 0&&(Sn=1),gt.setLineWidth(Sn*Ce()),G.isLineSegments?Oe.setMode(U.LINES):G.isLineLoop?Oe.setMode(U.LINE_LOOP):Oe.setMode(U.LINE_STRIP)}else G.isPoints?Oe.setMode(U.POINTS):G.isSprite&&Oe.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Oe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Sn=G._multiDrawStarts,Ut=G._multiDrawCounts,Pn=G._multiDrawCount,Ie=At?S.get(At).bytesPerElement:1,Ps=$t.get(B).currentProgram.getUniforms();for(let wn=0;wn<Pn;wn++)Ps.setValue(U,"_gl_DrawID",wn),Oe.render(Sn[wn]/Ie,Ut[wn])}else if(G.isInstancedMesh)Oe.renderInstances(Nt,rn,G.count);else if(W.isInstancedBufferGeometry){let Sn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ut=Math.min(W.instanceCount,Sn);Oe.renderInstances(Nt,rn,Ut)}else Oe.render(Nt,rn)};function nf(A,N,W,B){O!==null&&A.isNodeMaterial&&O.setObject(B,A),ct===!0&&j.setState(A,W,!1),A.transparent===!0&&A.side===He&&A.forceSinglePass===!1?(A.side=kn,A.needsUpdate=!0,uo(A,N,B),A.side=Ni,A.needsUpdate=!0,uo(A,N,B),A.side=He):uo(A,N,B)}this.compile=function(A,N,W=null){W===null&&(W=A),O!==null&&O.renderStart(A,N,W),T=Z.get(W),T.init(N),b.push(T),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),A!==W&&A.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Et=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Et),ct===!0&&j.setGlobalState(this.clippingPlanes,N),O!==null&&ft.render(T.state.shadowsArray,W,N);let B=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let vt=G.material;if(vt)if(Array.isArray(vt))for(let Lt=0;Lt<vt.length;Lt++){let mt=vt[Lt];nf(mt,W,N,G),B.add(mt)}else nf(vt,W,N,G),B.add(vt)}),T=b.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(A,N,W=null){let B=this.compile(A,N,W);return new Promise(G=>{function vt(){if(B.forEach(function(Lt){let At=$t.get(Lt).currentProgram;(At===void 0||At.isReady())&&B.delete(Lt)}),B.size===0){G(A);return}setTimeout(vt,10)}de.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ah=null;function m1(A){Ah&&Ah(A)}function sf(){Is.stop()}function rf(){Is.start()}let Is=new Bm;Is.setAnimationLoop(m1),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(A){Ah=A,ot.setAnimationLoop(A),A===null?Is.stop():Is.start()},ot.addEventListener("sessionstart",sf),ot.addEventListener("sessionend",rf),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,N);let W=ot.enabled===!0&&ot.isPresenting===!0,B=R!==null&&(st===null||W)&&R.begin(C,st);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,N,st),T=Z.get(A,b.length),T.init(N),T.state.textureUnits=Qt.getTextureUnits(),b.push(T),yt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?dt.setFromArrayCamera(N):et.setFromProjectionMatrix(yt,ei,N.reversedDepth),Et=this.localClippingEnabled,ct=j.init(this.clippingPlanes,Et),w=xt.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Lt=C.xr.getDepthSensingMesh();Lt!==null&&Eh(Lt,N,-1/0,C.sortObjects)}Eh(A,N,0,C.sortObjects),w.finish(),O!==null&&O.updateLights(T.state.lightsArray),C.sortObjects===!0&&w.sort(Wt,$e),xe=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,xe&&L.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&j.beginShadows();let G=T.state.shadowsArray;if(ft.render(G,A,N),ct===!0&&j.endShadows(),(B&&R.hasRenderPass())===!1){let Lt=w.opaque,mt=w.transmissive;if(T.setupLights(),N.isArrayCamera){let At=N.cameras;if(mt.length>0)for(let Ot=0,ne=At.length;Ot<ne;Ot++){let ve=At[Ot];af(Lt,mt,A,ve)}xe&&L.render(A);for(let Ot=0,ne=At.length;Ot<ne;Ot++){let ve=At[Ot];of(w,A,ve,ve.viewport)}}else mt.length>0&&af(Lt,mt,A,N),xe&&L.render(A),of(w,A,N)}st!==null&&H===0&&(Qt.updateMultisampleRenderTarget(st),Qt.updateRenderTargetMipmap(st)),B&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,N),ut.resetDefaultState(),X=-1,tt=null,b.pop(),b.length>0?(T=b[b.length-1],Qt.setTextureUnits(T.state.textureUnits),ct===!0&&j.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,O!==null&&O.renderEnd()};function Eh(A,N,W,B){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Lt=N.isArrayCamera?dt:et;if(!A.frustumCulled||A.intersectsFrustum(Lt)){B&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(yt);let mt=rt.update(A),At=A.material;At.visible&&w.push(A,mt,At,W,Bt.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let Lt=N.isArrayCamera?dt:et;if(!A.frustumCulled||A.intersectsFrustum(Lt)){let mt=rt.update(A),At=A.material;if(B&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Bt.copy(mt.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(yt)),Array.isArray(At)){let Ot=mt.groups;for(let ne=0,ve=Ot.length;ne<ve;ne++){let Nt=Ot[ne],ye=At[Nt.materialIndex];ye&&ye.visible&&w.push(A,mt,ye,W,Bt.z,Nt,N)}}else At.visible&&w.push(A,mt,At,W,Bt.z,null,N)}}}let vt=A.children;for(let Lt=0,mt=vt.length;Lt<mt;Lt++)Eh(vt[Lt],N,W,B)}function of(A,N,W,B){let{opaque:G,transmissive:vt,transparent:Lt}=A;T.setupLightsView(W),ct===!0&&j.setGlobalState(C.clippingPlanes,W),B&&gt.viewport(nt.copy(B)),G.length>0&&Pa(G,N,W),vt.length>0&&Pa(vt,N,W),Lt.length>0&&Pa(Lt,N,W),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function af(A,N,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let Nt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new On(1,1,{generateMipmaps:!0,type:Nt?_i:Vn,minFilter:ss,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let vt=T.state.transmissionRenderTarget[B.id],Lt=B.viewport||nt;vt.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),At=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(Y),bt=C.getClearAlpha(),bt<1&&C.setClearColor(16777215,.5),C.clear(),xe&&L.render(W);let ne=C.toneMapping;C.toneMapping=Ui;let ve=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),ct===!0&&j.setGlobalState(C.clippingPlanes,B),Pa(A,W,B),Qt.updateMultisampleRenderTarget(vt),Qt.updateRenderTargetMipmap(vt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ye=0,rn=N.length;ye<rn;ye++){let Be=N[ye],{object:Oe,geometry:Sn,material:Ut,group:Pn}=Be;if(Ut.side===He&&Oe.layers.test(B.layers)){let Ie=Ut.side;Ut.side=kn,Ut.needsUpdate=!0,lf(Oe,W,B,Sn,Ut,Pn),Ut.side=Ie,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(Qt.updateMultisampleRenderTarget(vt),Qt.updateRenderTargetMipmap(vt))}C.setRenderTarget(mt,At,Ot),C.setClearColor(Y,bt),ve!==void 0&&(B.viewport=ve),C.toneMapping=ne}function Pa(A,N,W){let B=N.isScene===!0?N.overrideMaterial:null;for(let G=0,vt=A.length;G<vt;G++){let Lt=A[G],{object:mt,geometry:At,group:Ot}=Lt,ne=Lt.material;ne.allowOverride===!0&&B!==null&&(ne=B),mt.layers.test(W.layers)&&lf(mt,N,W,At,ne,Ot)}}function lf(A,N,W,B,G,vt){O!==null&&G.isNodeMaterial&&O.setObject(A,G),A.onBeforeRender(C,N,W,B,G,vt),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(C,N,W,B,A,vt),G.transparent===!0&&G.side===He&&G.forceSinglePass===!1?(G.side=kn,G.needsUpdate=!0,C.renderBufferDirect(W,N,B,G,A,vt),G.side=Ni,G.needsUpdate=!0,C.renderBufferDirect(W,N,B,G,A,vt),G.side=He):C.renderBufferDirect(W,N,B,G,A,vt),A.onAfterRender(C,N,W,B,G,vt)}function cf(A){let N=0;for(let W of A)W.texture!==null&&N++;return N}function uo(A,N,W){N.isScene!==!0&&(N=pe);let B=$t.get(A),G=T.state.lights,vt=T.state.shadowsArray,Lt=G.state.version,mt=Q.getParameters(A,G.state,vt,N,W,T.state.lightProbeGridArray),At=Q.getProgramCacheKey(mt),Ot=B.programs;B.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let ne=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;B.envMap=E.get(A.envMap||B.environment,ne),B.envMapRotation=B.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",Ne),Ot=new Map,B.programs=Ot,B.programVariants=new Map);let ve=Ot.get(At);if(ve!==void 0){if(B.currentProgram===ve&&B.lightsStateVersion===Lt)return uf(A,mt),ve}else mt.uniforms=Q.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,W,mt),A.onBeforeCompile(mt,C),ve=Q.acquireProgram(mt,At),Ot.set(At,ve),B.uniforms=mt.uniforms;let Nt=B.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Nt.clippingPlanes=j.uniform),uf(A,mt),B.needsLights=y1(A),B.lightsStateVersion=Lt,B.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.sunLights.value=G.state.sun,Nt.sunLightShadows.value=G.state.sunShadow,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.sunShadowMatrix.value=G.state.sunShadowMatrix,Nt.sunShadowCascade.value=G.state.sunShadowCascade,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=cf(T.state.lightProbeGridArray),B.currentProgram=ve,B.uniformsList=null,ve}function g1(A,N,W,B,G){let vt=$t.get(A),Lt=vt.currentProgram.id+","+B+","+G,mt=vt.programVariants.get(Lt);return mt===void 0?(mt=uo(A,N,W),vt.programVariants.set(Lt,mt)):(vt.currentProgram=mt,vt.uniformsList=null,vt.outputColorSpace=B,vt.toneMapping=G),mt}function hf(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=Yr.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function uf(A,N){let W=$t.get(A);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function x1(A,N,W,B,G){N.isScene!==!0&&(N=pe),Qt.resetTextureUnits();let vt=N.fog,Lt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,mt=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:_e.workingColorSpace,At=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ot=E.get(B.envMap||Lt,At),ne=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ve=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Nt=!!W.morphAttributes.position,ye=!!W.morphAttributes.normal,rn=!!W.morphAttributes.color,Be=Ui;B.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Be=C.toneMapping);let Oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Sn=Oe!==void 0?Oe.length:0,Ut=$t.get(B),Pn=T.state.lights;if(ct===!0&&(Et===!0||A!==tt)){let je=A===tt&&B.id===X;j.setState(B,A,je)}let Ie=!1,Ps=!1;B.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Pn.state.version||G.isBatchedMesh&&Ut.batching===!1||!G.isBatchedMesh&&Ut.batching===!0||G.isBatchedMesh&&Ut.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ut.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ut.instancing===!1||!G.isInstancedMesh&&Ut.instancing===!0||G.isSkinnedMesh&&Ut.skinning===!1||!G.isSkinnedMesh&&Ut.skinning===!0||G.isInstancedMesh&&Ut.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ut.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ut.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ut.instancingMorph===!1&&G.morphTexture!==null||Ut.envMap!==Ot||B.fog===!0&&Ut.fog!==vt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==j.numPlanes||Ut.numIntersection!==j.numIntersection)||Ut.vertexAlphas!==ne||Ut.vertexTangents!==ve||Ut.morphTargets!==Nt||Ut.morphNormals!==ye||Ut.morphColors!==rn||Ut.morphTargetsCount!==Sn||Ut.numLightProbeGrids!==cf(T.state.lightProbeGridArray)?Ie=!0:(Ut.outputColorSpace!==mt||Ut.toneMapping!==Be)&&(Ps=!0):(Ie=!0,Ut.__version=B.version);let wn=Ut.currentProgram;(Ie===!0||Ps===!0)&&(wn=Ps===!0?g1(B,N,G,mt,Be):uo(B,N,G),O&&B.isNodeMaterial&&O.onUpdateProgram(B,wn,Ut));let La=!1,ls=!1,Ls=!1,Ae=wn.getUniforms(),yn=Ut.uniforms;if(gt.useProgram(wn.program)&&(La=!0,ls=!0,Ls=!0),B.id!==X&&(X=B.id,ls=!0),La||tt!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ae.setValue(U,"projectionMatrix",A.projectionMatrix),Ae.setValue(U,"viewMatrix",A.matrixWorldInverse);let dn=Ae.map.cameraPosition;dn!==void 0&&dn.setValue(U,ie.setFromMatrixPosition(A.matrixWorld)),Fe.logarithmicDepthBuffer&&Ae.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ae.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,ls=!0,Ls=!0)}if(Ut.needsLights&&(Pn.state.sunShadowMap.length>0&&Ae.setValue(U,"sunShadowMap",Pn.state.sunShadowMap,Qt),Pn.state.directionalShadowMap.length>0&&Ae.setValue(U,"directionalShadowMap",Pn.state.directionalShadowMap,Qt),Pn.state.spotShadowMap.length>0&&Ae.setValue(U,"spotShadowMap",Pn.state.spotShadowMap,Qt),Pn.state.pointShadowMap.length>0&&Ae.setValue(U,"pointShadowMap",Pn.state.pointShadowMap,Qt)),G.isSkinnedMesh){Ae.setOptional(U,G,"bindMatrix"),Ae.setOptional(U,G,"bindMatrixInverse");let je=G.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ae.setValue(U,"boneTexture",je.boneTexture,Qt))}G.isBatchedMesh&&(Ae.setOptional(U,G,"batchingTexture"),Ae.setValue(U,"batchingTexture",G._matricesTexture,Qt),Ae.setOptional(U,G,"batchingIdTexture"),Ae.setValue(U,"batchingIdTexture",G._indirectTexture,Qt),Ae.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Ae.setValue(U,"batchingColorTexture",G._colorsTexture,Qt));let hi=W.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&K.update(G,W,wn),(ls||Ut.receiveShadow!==G.receiveShadow)&&(Ut.receiveShadow=G.receiveShadow,Ae.setValue(U,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(yn.envMapIntensity.value=N.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=M_()),ls){if(Ae.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&v1(yn,Ls),vt&&B.fog===!0&&ht.refreshFogUniforms(yn,vt),ht.refreshMaterialUniforms(yn,B,Mt,Ht,T.state.transmissionRenderTarget[A.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let je=_,dn=0;for(let $i of T.state.lightProbeGridArray)$i.texture!==null&&(je.textures[dn]=$i.texture,je.min[dn]=$i.boundingBox.min,je.max[dn]=$i.boundingBox.max,je.resolution[dn]=$i.resolution,dn++);for(let $i in je)je[$i].length=dn;yn.probesSH.value=je.textures,yn.probesMin.value=je.min,yn.probesMax.value=je.max,yn.probesResolution.value=je.resolution}Yr.upload(U,hf(Ut),yn,Qt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Yr.upload(U,hf(Ut),yn,Qt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ae.setValue(U,"center",G.center),Ae.setValue(U,"modelViewMatrix",G.modelViewMatrix),Ae.setValue(U,"normalMatrix",G.normalMatrix),Ae.setValue(U,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let je=B.uniformsGroups;for(let dn=0,$i=je.length;dn<$i;dn++){let ff=je[dn];kt.update(ff,wn),kt.bind(ff,wn)}}return wn}function v1(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function y1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(A,N,W){let B=$t.get(A);B.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),$t.get(A.texture).__webglTexture=N,$t.get(A.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let W=$t.get(A);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,W=0){st=A,q=N,H=W;let B=null,G=!1,vt=!1;if(A){let mt=$t.get(A);if(mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,mt.__webglFramebuffer),nt.copy(A.viewport),It.copy(A.scissor),Xt=A.scissorTest,gt.viewport(nt),gt.scissor(It),gt.setScissorTest(Xt),X=-1;return}else if(mt.__webglFramebuffer===void 0)Qt.setupRenderTarget(A);else if(mt.__hasExternalTextures)Qt.rebindTextures(A,$t.get(A.texture).__webglTexture,$t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ne=A.depthTexture;if(mt.__boundDepthTexture!==ne){if(ne!==null&&$t.has(ne)&&(A.width!==ne.image.width||A.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let Ot=$t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[N])?B=Ot[N][W]:B=Ot[N],G=!0):A.samples>0&&Qt.useMultisampledRTT(A)===!1?B=$t.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?B=Ot[W]:B=Ot,nt.copy(A.viewport),It.copy(A.scissor),Xt=A.scissorTest}else nt.copy(Jt).multiplyScalar(Mt).floor(),It.copy(he).multiplyScalar(Mt).floor(),Xt=fe;if(W!==0&&(B=V),gt.bindFramebuffer(U.FRAMEBUFFER,B)&&gt.drawBuffers(A,B),gt.viewport(nt),gt.scissor(It),gt.setScissorTest(Xt),G){let mt=$t.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,W)}else if(vt){let mt=N;for(let At=0;At<A.textures.length;At++){let Ot=$t.get(A.textures[At]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+At,Ot.__webglTexture,W,mt)}}else if(A!==null&&W!==0){let mt=$t.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,W)}X=-1};function df(A){let N=$t.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=Fe.textureFormatReadable(A.format),N.__typeReadable=Fe.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,W,B,G,vt,Lt,mt=0){if(!(A&&A.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=$t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt],Array.isArray(At)&&(At=At[0])),At){gt.bindFramebuffer(U.FRAMEBUFFER,At);try{let Ot=A.textures[mt],ne=Ot.format,ve=Ot.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let Nt=df(Ot);if(Nt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-B&&W>=0&&W<=A.height-G&&U.readPixels(N,W,B,G,at.convert(ne),at.convert(ve),vt)}finally{let Ot=st!==null?$t.get(st).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,N,W,B,G,vt,Lt,mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=$t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt],Array.isArray(At)&&(At=At[0])),At)if(N>=0&&N<=A.width-B&&W>=0&&W<=A.height-G){gt.bindFramebuffer(U.FRAMEBUFFER,At);let Ot=A.textures[mt],ne=Ot.format,ve=Ot.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let Nt=df(Ot);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ye),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),U.readPixels(N,W,B,G,at.convert(ne),at.convert(ve),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let rn=st!==null?$t.get(st).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,rn);let Be=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await im(U,Be,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ye),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ye),U.deleteSync(Be),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,W=0){let B=Math.pow(2,-W),G=Math.floor(A.image.width*B),vt=Math.floor(A.image.height*B),Lt=N!==null?N.x:0,mt=N!==null?N.y:0;Qt.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Lt,mt,G,vt),gt.unbindTexture()},this.copyTextureToTexture=function(A,N,W=null,B=null,G=0,vt=0){let Lt,mt,At,Ot,ne,ve,Nt,ye,rn,Be=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(W!==null)Lt=W.max.x-W.min.x,mt=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,ne=W.min.y,ve=W.isBox3?W.min.z:0;else{let Ae=Math.pow(2,-G);Lt=Math.floor(Be.width*Ae),mt=Math.floor(Be.height*Ae),A.isDataArrayTexture?At=Be.depth:A.isData3DTexture?At=Math.floor(Be.depth*Ae):At=1,Ot=0,ne=0,ve=0}B!==null?(Nt=B.x,ye=B.y,rn=B.z):(Nt=0,ye=0,rn=0);let Oe=at.convert(N.format),Sn=at.convert(N.type),Ut;N.isData3DTexture?(Qt.setTexture3D(N,0),Ut=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Qt.setTexture2DArray(N,0),Ut=U.TEXTURE_2D_ARRAY):(Qt.setTexture2D(N,0),Ut=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Pn=gt.getParameter(U.UNPACK_ROW_LENGTH),Ie=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),Ps=gt.getParameter(U.UNPACK_SKIP_PIXELS),wn=gt.getParameter(U.UNPACK_SKIP_ROWS),La=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Be.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Be.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),gt.pixelStorei(U.UNPACK_SKIP_ROWS,ne),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,ve);let ls=A.isDataArrayTexture||A.isData3DTexture,Ls=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let Ae=$t.get(A),yn=$t.get(N),hi=$t.get(Ae.__renderTarget),je=$t.get(yn.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,hi.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let dn=0;dn<At;dn++)ls&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.get(A).__webglTexture,G,ve+dn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.get(N).__webglTexture,vt,rn+dn)),U.blitFramebuffer(Ot,ne,Ot+Lt,ne+mt,Nt,ye,Nt+Lt,ye+mt,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||$t.has(A)){let Ae=$t.get(A),yn=$t.get(N);gt.bindFramebuffer(U.READ_FRAMEBUFFER,I),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let hi=0;hi<At;hi++)ls?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.__webglTexture,G,ve+hi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ae.__webglTexture,G),Ls?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yn.__webglTexture,vt,rn+hi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yn.__webglTexture,vt),G!==0?U.blitFramebuffer(Ot,ne,Ot+Lt,ne+mt,Nt,ye,Nt+Lt,ye+mt,U.COLOR_BUFFER_BIT,U.NEAREST):Ls?U.copyTexSubImage3D(Ut,vt,Nt,ye,rn+hi,Ot,ne,Lt,mt):U.copyTexSubImage2D(Ut,vt,Nt,ye,Ot,ne,Lt,mt);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ls?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ut,vt,Nt,ye,rn,Lt,mt,At,Oe,Sn,Be.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ut,vt,Nt,ye,rn,Lt,mt,At,Oe,Be.data):U.texSubImage3D(Ut,vt,Nt,ye,rn,Lt,mt,At,Oe,Sn,Be):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vt,Nt,ye,Lt,mt,Oe,Sn,Be.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vt,Nt,ye,Be.width,Be.height,Oe,Be.data):U.texSubImage2D(U.TEXTURE_2D,vt,Nt,ye,Lt,mt,Oe,Sn,Be);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Pn),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ie),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ps),gt.pixelStorei(U.UNPACK_SKIP_ROWS,wn),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,La),vt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Ut),gt.unbindTexture()},this.initRenderTarget=function(A){$t.get(A).__webglFramebuffer===void 0&&Qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qt.setTextureCube(A,0):A.isData3DTexture?Qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qt.setTexture2DArray(A,0):Qt.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){q=0,H=0,st=null,gt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var _a=new Map,pd=new Map,jr=new Map,Hc=8192;function Ym(i){Hc=Math.min(8192,i)}globalThis.flightAssets=(i,t)=>{pd.set(i,t)};function Vc(i){return _a.has(i)||_a.set(i,new Promise((t,e)=>{let n=document.createElement("script");n.src="play/assets/"+i+".js",n.onload=()=>{n.remove(),_a.delete(i);let s=pd.get(i);pd.delete(i),s?t(s):e(new Error("\u7F3A\u5C11\u8CC7\u6599 "+i))},n.onerror=()=>{n.remove(),_a.delete(i),e(new Error("\u7121\u6CD5\u8B80\u53D6 "+i))},document.head.appendChild(n)})),_a.get(i)}function md(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}async function gd(i,t="image/jpeg"){let e=typeof i=="string"?md(i):i,n=new Blob([e],{type:t}),s=URL.createObjectURL(n);try{let r=new Image;r.src=s,await r.decode();let o=Hc/Math.max(r.naturalWidth,r.naturalHeight);if(o>=1)return r;let a=document.createElement("canvas");a.width=Math.max(1,Math.round(r.naturalWidth*o)),a.height=Math.max(1,Math.round(r.naturalHeight*o));let l=a.getContext("2d");return l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(r,0,0,a.width,a.height),a}finally{URL.revokeObjectURL(s)}}function xd(i,t=!1,e=!0){let n=new _n(i);return n.colorSpace=t?Ye:ri,e&&(n.wrapS=n.wrapT=Lr),n.anisotropy=Hc<=2048?2:4,n.needsUpdate=!0,n}function Mi(i,t=!1){let e=i+t;return jr.has(e)||jr.set(e,Vc(i).then(async n=>{let s={};return await Promise.all(Object.entries(n).map(async([r,o])=>s[r]=xd(await gd(o),t))),s})),jr.get(e)}async function Zm(){let[i,t,e,n]=await Promise.all([Vc("coast"),Vc("naip"),Mi("surface",!0),Hc>2048?Mi("relief"):null]),s=md(i);return{heights:new Int16Array(s.buffer,s.byteOffset,s.byteLength/2),aerial:xd(await gd(t),!0,!1),...e,...n}}function Wc(i){return jr.has("glb"+i)||jr.set("glb"+i,Vc(i).then(async t=>{let e=md(t),s=new DataView(e.buffer,e.byteOffset,e.byteLength).getUint32(12,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(20,20+s))),o=s+28,a=await Promise.all(r.images.map(async h=>{let u=r.bufferViews[h.bufferView],d=o+(u.byteOffset||0),f=await gd(e.subarray(d,d+u.byteLength),h.mimeType),p=xd(f,!0,!1);return p.flipY=!1,p})),l=h=>{let u=r.accessors[h],d=r.bufferViews[u.bufferView],f={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[u.componentType];return new f(e.buffer,e.byteOffset+o+(d.byteOffset||0)+(u.byteOffset||0),u.count*{VEC3:3,VEC2:2,SCALAR:1}[u.type]).slice()},c=new Ft;return r.meshes.forEach((h,u)=>{if(!(u>1))for(let d of h.primitives){let f=new we,p=l(d.attributes.POSITION);for(let y=0;y<p.length;y++)p[y]*=.002;f.setAttribute("position",new Ue(p,3)),f.setAttribute("uv",new Ue(l(d.attributes.TEXCOORD_0),2)),f.setIndex(new Ue(l(d.indices),1)),typeof d.attributes.NORMAL=="number"?f.setAttribute("normal",new Ue(l(d.attributes.NORMAL),3)):f.computeVertexNormals();let x=r.materials[d.material],m=r.textures[x.pbrMetallicRoughness.baseColorTexture.index].source,g=new Gn({map:a[m],roughness:1,metalness:0,side:u?He:Ni,transparent:!!u,depthWrite:!u});if(x.normalTexture){let y=a[r.textures[x.normalTexture.index].source];y.colorSpace=ri,g.normalMap=y}c.add(new Ze(f,g))}}),c})),jr.get("glb"+i)}var js=["#ffc677","#77dffd","#ffa590","#a8eda7","#b8a3ff","#f693c5","#e1e98b","#d2e2f7"];var Tt=(i,t,e)=>Math.min(e,Math.max(t,i)),Hn=(i,t,e)=>i+(t-i)*e,ba=(i,t,e,n)=>Hn(i,t,1-Math.exp(-e*n));var gn=(i,t)=>Math.sqrt(i*i+t*t);function We(i){let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var vd=["a","b","c"],yd=i=>vd.includes(i),ws={launch:{name:"07 \u865F\u767C\u5C04\u53F0",x:0,z:1,r:15,y:5,code:"07",note:"\u767B\u8239\u7D44\u88DD"},battery:{name:"\u4F4E\u5730\u96FB\u6C60\u7AD9",x:-48,z:29,r:8,y:.79,code:"A",note:"\u96FB\u529B +10"},ridge:{name:"\u9AD8\u5730\u5099\u63F4\u7AD9",x:77,z:-36,r:9,y:1.66,code:"B",note:"\u96FB\u529B +10"},pack:{name:"\u7DAD\u751F\u5009\u5EAB",x:38,z:62,r:8,y:2.34,code:"C",note:"\u7DAD\u751F +5 \u5206"}};function Bi(i,t){let e=1.35+.41*Math.sin(i*.052+t*.029)+.3*Math.cos(t*.064)+.17*Math.sin(.12*i+.05*t),n=Math.max(Math.abs(i)-17,Math.abs(t)-19),s=Tt(1-n/19,0,1),r=Tt(1-(Math.abs(i)-6)/5,0,1)*Tt(1-(t-76)/14,0,1)*Tt((t-10)/9,0,1),o=Hn(e,5,Math.max(s,r));for(let a of["battery","ridge","pack"]){let l=ws[a],c=gn(i-l.x,t-l.z);o=Hn(o,l.y,Tt((17-c)/9,0,1))}return o}var jm=i=>Math.min(3.75,.2+i*.0093);var Kr=`varying vec2 pos;
void main() {
  pos=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,S_=`
varying vec2 pos;
uniform sampler2D land;
uniform sampler2D night;
uniform sampler2D clouds;
uniform sampler2D starField;
uniform sampler2D moon;
uniform vec2 size;
uniform vec3 worldPos;
uniform vec3 sunDir;
uniform vec3 satellite;
uniform vec3 planet;
uniform vec2 gaze;
uniform vec2 spin;
uniform float clock;
uniform float warp;
uniform float haze;
uniform float latitude;
uniform float crisis;
uniform vec2 moonSpin;
uniform float mode;
uniform float high;
uniform float whiteout;
const float pi=3.14159265;
float hash12(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float smoothNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+1.),f.x),f.y);
}
float fbm(vec2 p){
 mat2 m=mat2(.8,.6,-.6,.8);
 float v=.54*smoothNoise(p);p=m*p*2.17;
 v+=.26*smoothNoise(p);p=m*p*2.13;
 v+=.13*smoothNoise(p);p=m*p*2.21;
 return v+.07*smoothNoise(p);
}
vec2 turn(vec2 p,float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c)*p;}
vec2 uvSphere(vec3 n){
 return vec2(atan(n.x,n.z)*.15915494+.5,asin(clamp(n.y,-1.,1.))*.31830989+.5);
}
vec3 dust(vec2 uv,float density,float threshold){
 vec2 cell=uv*density;
 vec2 g=floor(cell),f=fract(cell);
 float n=hash12(g);vec2 loc=vec2(hash12(g+4.77),hash12(g-8.32))*.68+.16;
 float d=length(f-loc);
 vec3 colour=mix(vec3(.56,.77,1.),vec3(1.,.8,.6),hash12(g+68.));
 float w=(.073+pow(n,42.)*.039)*max(1.,920./size.y);
 float point=exp(-d*d/(w*w))+.15*exp(-d*6.);
 return colour*point*smoothstep(threshold,1.,n)*(.81+.14*cos(clock*1.7+n*2346.));
}
vec3 stars(vec2 uv){
 vec2 grid=turn(uv+gaze*.32,.42);
 vec2 milky=grid*.26+vec2(.55,.50);
 vec3 gal=texture2D(starField,milky).rgb;
 float n=fbm(grid*4.6+.71);
 float band=exp(-abs(grid.y-.09)*3.7);
 vec3 thin=vec3(.015,.038,.076)*(n+.13);
 vec3 sky=vec3(.008,.014,.025)+thin+.33*gal*vec3(.63,.83,1.13);
 sky+=band*(vec3(.056,.073,.123)*max(0.,n-.25)+vec3(.124,.074,.052)*max(0.,.42-n));
 sky+=dust(uv+gaze*.55,124.,.898)*.86+dust(uv+gaze*.55,63.,.961)+dust(uv+gaze*.55,34.,.979)*1.2;
 return sky*.87;
}
vec3 eruption(vec3 rgb,vec2 uv,vec2 focus,float mag,float light){
  vec2 dp=fract(uv-focus/vec2(360.,180.))-.5;
  dp*=vec2(2.,1.)/mag;
  if(abs(dp.x)>.12||abs(dp.y)>.13)return rgb;
  float d=length(dp);
  float ash=fbm(dp*74.+vec2(-clock*.041,clock*.008));
  float column=length(vec2(dp.x-.023,(dp.y-.009-dp.x*.26)*1.66));
  float smoke=(1.-smoothstep(.009,.066,column+(.51-ash)*.052));
  rgb=mix(rgb,vec3(.146,.126,.13)*(.43+max(0.,light))+.106*ash,smoke*.91);
  float lava=exp(-d*117.)*(.91+.18*sin(clock*3.+focus.x));
  float bursts=(1.-smoothstep(.001,.012,d))*smoothstep(.43,.64,fbm(dp*428.+clock*.2));
  rgb+=vec3(1.,.277,.046)*(lava+bursts*1.66);
  return rgb;
}
vec3 earth(vec3 base,vec2 xy,vec3 sun,float r){
 float h=length(xy)-1.;
 float la=clamp(.38+.8*dot(normalize(vec3(xy,.06)),sun),.07,1.);
 float thickness=.013+min(.05,.016/max(.5,r));
 float outer=max(0.,h);
 vec3 scatter=vec3(.18,.53,1.);
 if(h>0.){
   float blue=exp(-outer/thickness)*.60+.16*exp(-outer/(thickness*4.9));
   float rim=exp(-outer/(thickness*.28));
   return base+la*(scatter*blue+vec3(.58,.76,.98)*rim*.89);
 }
 vec3 n=vec3(xy,sqrt(max(0.,1.-dot(xy,xy))));
 vec3 w=n;
 w.xy=turn(w.xy,spin.y);
 w.yz=turn(w.yz,latitude);
 vec2 uv=uvSphere(w)+vec2(spin.x,0.);
 float light=dot(n,sun);
 vec3 surface=texture2D(land,uv).rgb;
 vec2 cuv=uv+vec2(.004+mod(clock*.000045,1.),.0004);
 float cloud=texture2D(clouds,cuv).r;
 float shade=texture2D(clouds,cuv+vec2(-.0013,.0017)).r;
 float bright=smoothstep(-.12,.61,light);
 float ocean=clamp((surface.b-surface.r)*8.-.025,0.,1.);
 float glint=pow(max(0.,dot(reflect(-sun,n),vec3(0.,0.,1.))),26.);
 float fres=1.-n.z;
 vec3 ground=mix(surface*vec3(1.02,1.08,1.12),surface*vec3(.42,.90,1.19)+vec3(.006,.046,.087),ocean*.92);
 ground*=1.-.29*shade;
 ground+=ocean*(vec3(.95,.86,.76)*glint*.57+vec3(.012,.046,.092));
 ground=mix(ground,vec3(.97,.995,1.03),clamp(cloud*1.21,0.,1.));
 vec3 day=ground*mix(vec3(.86,.91,1.06),vec3(1.16,1.13,1.08),bright)*(.125+1.08*pow(max(.0,light),.53));
 vec3 city=texture2D(night,uv).rgb;
 vec3 dark=(vec3(.008,.017,.039)+ground*vec3(.028,.05,.084))+vec3(1.,.679,.30)*pow(max(city.r-.078,0.),1.55)*2.18*(1.-.65*cloud);
 vec3 col=mix(dark,day,smoothstep(-.132,.13,light));
 col+=vec3(.22,.111,.033)*exp(-abs(light+.01)*20.)*max(.18,fres)*.87;
 if(crisis>.01){
   vec3 damaged=eruption(col,uv,vec2(-19.,63.6),.77,light);
   damaged=eruption(damaged,uv,vec2(-68.,-23.),1.05,light);
   damaged=eruption(damaged,uv,vec2(120.,15.),1.,light);
   damaged=eruption(damaged,uv,vec2(-155.,19.4),.68,light);
   damaged=eruption(damaged,uv,vec2(15.,37.7),.75,light);
   damaged=eruption(damaged,uv,vec2(-104.,19.5),.58,light);
   vec2 st=fract(uv-vec2(.023,.122))-.5;
   float dustCloud=1.-smoothstep(.044,.114,length(st*vec2(1.,1.65))+.081*(.53-fbm(st*53.+clock*.008)));
   damaged=mix(damaged,vec3(.92,.648,.314)*(.051+max(0.,light)),dustCloud*.73);
   col=mix(col,damaged,crisis);
 }
 col=mix(col,vec3(.145,.4,.77),.68*pow(fres,2.)*la);
 col+=la*(scatter*.38*pow(fres,4.)+vec3(.72,.77,.89)*pow(fres,11.));
 return col;
}
vec3 distantMoon(vec3 back,vec2 p,vec3 sun){
 if(dot(p,p)>1.)return back;
 vec3 n=vec3(p,sqrt(1.-dot(p,p)));
 vec3 turnMoon=n;turnMoon.yz=turn(n.yz,moonSpin.y);vec2 uv=uvSphere(turnMoon)+vec2(moonSpin.x,0.);
 vec3 detail=texture2D(moon,uv).rgb;
 float d=max(0.,dot(n,sun));
 return vec3(.025,.038,.058)+detail*vec3(1.26,1.25,1.23)*(.074+1.29*sqrt(d));
}
vec3 otherPlanet(vec3 back,vec2 p,vec3 sun){
 float d=length(p);
 vec3 tint=mode<1.5?vec3(.13,.84,.76):mode<2.5?vec3(.32,.66,.94):mode<3.5?vec3(.63,.83,.57):vec3(1.,.54,.23);
 if(d>1.)return back+tint*exp(-(d-1.)*34.)*.47;
 vec3 n=vec3(p,sqrt(max(0.,1.-d*d)));
 vec2 uv=uvSphere(n);
 float light=dot(n,sun);
 float l=fbm(n.xy*3.+n.z*2.17+mode*14.);
 l+=.25*fbm(n.xy*18.5+mode*61.7);
 float sea=smoothstep(.57,.61,l);
 vec3 soil=tint*vec3(.37,.43,.31)+vec3(.26,.147,.065)*smoothstep(.7,.89,l);
 vec3 ocean=tint*vec3(.14,.25,.5);
 vec3 rock=mix(ocean,soil,sea)+vec3(.13,.125,.086)*smoothstep(.591,.60,l)*(1.-smoothstep(.61,.66,l));
 vec3 surf=mix(rock,vec3(.82,.91,1.),.92*texture2D(clouds,uv+vec2(mode*.217+clock*.00011,0.)).r);
 return surf*(.08+max(light,0.)*1.3)+tint*pow(1.-n.z,3.)*(.32+.78*max(light,0.));
}
void main(){
 float aspect=size.x/size.y;
 vec2 plane=(pos-.5)*vec2(aspect,1.);
 vec3 sun=normalize(sunDir);
 vec3 colour=stars(plane)*(1.-haze);
 if(satellite.z>.0001)colour=distantMoon(colour,(plane-satellite.xy)/satellite.z,sun);
 if(planet.z>.0001)colour=otherPlanet(colour,(plane-planet.xy)/planet.z,sun);
 if(worldPos.z>.0001)colour=earth(colour,(plane-worldPos.xy)/worldPos.z,sun,worldPos.z);
 if(high>.001){
   vec2 delta=plane-vec2(-.215,.24);
   float l=max(length(delta),.00015);
   vec3 sunCol=vec3(1.,.737,.47)*.72+vec3(.1,.14,.2);
   colour+=high*sunCol*(.004/l+.2*exp(-l*10.)+1.3*exp(-l*50.)+.09*exp(-abs(delta.y)*260.-abs(delta.x)*4.));
 }
 if(warp>0.){
   float d=length(plane);
   float ang=atan(plane.y,plane.x);
   float s=pow(hash12(vec2(floor(ang*341.),23.)),7.)*smoothstep(.08,.69,d);
   colour+=vec3(.21,.56,.91)*warp*s*(.61+.42*sin(d*14.-clock*44.+ang*124.));
 }
 colour=mix(colour,vec3(.55,.78,1.),whiteout);
 float noise=(hash12(gl_FragCoord.xy)-.5)*.013;
 gl_FragColor=vec4(colour+noise,1.);
}`;function en(i){return{value:i}}var $c=class{constructor(t){this.scene=new De,this.camera=new ii,this.u={land:en(t.earth),night:en(t.night16),clouds:en(t.clouds2),starField:en(t.milky),size:en(new it(1280,800)),clock:en(0),sunDir:en(new P(-.84,.62,.25)),worldPos:en(new P(0,0,0)),moon:en(t.earth),satellite:en(new P(0,0,0)),planet:en(new P),mode:en(1),latitude:en(-.36),crisis:en(0),moonSpin:en(new it(.018,0)),gaze:en(new it),spin:en(new it(-.25,-.1)),warp:en(0),high:en(0),whiteout:en(0),haze:en(0)},this.maps=t;let e=new Ee({vertexShader:Kr,fragmentShader:S_,uniforms:this.u,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new Ze(new Xe(2,2),e);n.frustumCulled=!1,this.scene.add(n),this.ready=Mi("moon").then(s=>{this.u.moon.value=s.moon,this.moon=s.moon})}async detail(t){if(this.high=t,!t){this.u.clouds.value=this.maps.clouds2;return}let e=await Mi("cloud8k");this.high&&(this.u.clouds.value=e.clouds)}prepare(t,e){let n=this.u;t.getDrawingBufferSize(n.size.value),n.clock.value=e;for(let s of["warp","high","whiteout","haze","crisis"])n[s].value=0;for(let s of["worldPos","satellite","planet"])n[s].value.set(0,0,0);return n.moonSpin.value.set(.018,0),n.gaze.value.set(0,0),n.latitude.value=-.36,n.spin.value.set(-.25+.002*Math.sin(e*.07),-.145),n.sunDir.value.set(-.76,.54,.31),n}draw(t){t.render(this.scene,this.camera)}};function Qm(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Km(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Km(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Km(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ue(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ma=new P;function oi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ma.copy(t),Ma[n]=0,Ma.normalize();let c=.5*o/(o+a),h=1-Ma.angleTo(i)/l;return Math.sign(Ma[e])===1?h*c:a/(o+a)+c+c*(1-h)}var qc=class i extends Di{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new P,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[y+0]=oi(x,c,"z","y",r,n),f[y+1]=1-oi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-oi(x,c,"z","y",r,n),f[y+1]=1-oi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-oi(x,c,"x","z",r,t),f[y+1]=oi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-oi(x,c,"x","z",r,t),f[y+1]=1-oi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-oi(x,c,"x","y",r,t),f[y+1]=1-oi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=oi(x,c,"x","y",r,t),f[y+1]=1-oi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Me=2*Math.PI,zt=Math.PI/2,_d=new Map,Qr=new Map;function Rt(i,t=.61,e=.17){if(i?.isMaterial)return i;let n=[i,t,e].join(";");return Qr.has(n)||Qr.set(n,new Gn({color:i,roughness:t,metalness:e})),Qr.get(n)}function be(i,t=1.1){let e=i+"/"+t;return Qr.has(e)||Qr.set(e,new ni({color:new Ct(i).multiplyScalar(t)})),Qr.get(e)}function ce(i,t,e,n=0,s=0,r=0,o=0,a=0,l=0){let c=new Ze(t,Rt(e));return c.position.set(n,s,r),c.rotation.set(o,a,l),i.add(c),c}function Sa(i,t){return _d.has(i)||_d.set(i,t()),_d.get(i)}function $(i,t,e,n,s,r,o,a,l=0,c=0,h=0){let u=ce(i,Sa("cube",()=>new Di(1,1,1)),t,e,n,s,l,c,h);return u.scale.set(r,o,a),u}function Se(i,t,e,n,s,r,o,a,l=.065,c=0,h=0,u=0){return ce(i,Sa([r,o,a,l].join(":"),()=>new qc(r,o,a,1,l)),t,e,n,s,c,h,u)}function _t(i,t,e,n,s,r,o,a,l=16,c=0,h=0,u=0){let d=r/(o||.01),f=ce(i,Sa("c"+l+":"+d,()=>new ns(d,1,1,l)),t,e,n,s,c,h,u);return f.scale.set(o,a,o),f}function Pe(i,t,e,n,s,r,o,a=0,l=0,c=0,h=48){return ce(i,Sa("r"+h+":"+r+":"+o,()=>new sa(r,o,6,h)),t,e,n,s,a,l,c)}function qt(i,t,e,n,s,r,o,a,l=16){let c=ce(i,Sa("s"+l,()=>new is(1,l,Math.max(7,l/2))),t,e,n,s);return c.scale.set(r,o,a),c}var w_=new P(0,1,0);function ue(i,t,e,n,s,r=7){let o=new P(...n).sub(new P(...e)),a=_t(i,t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,s,o.length(),r);return a.quaternion.setFromUnitVectors(w_,o.normalize()),a}function to(i,t,e,n,s,r=.04){let o=new vs;e.forEach(([l,c],h)=>h?o.lineTo(l,-c):o.moveTo(l,-c)),o.closePath();let a=new Ws(o,{depth:s,steps:1,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2});return ce(i,a,t,0,n-s*.5,0,-zt)}function Te(i,t=!0){let e=new Map;i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert();i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(new ge().multiplyMatrices(n,s.matrixWorld));for(let o of Object.keys(r.attributes))["position","normal","uv"].includes(o)||r.deleteAttribute(o);r.attributes.normal||r.computeVertexNormals(),r.attributes.uv||r.setAttribute("uv",new Ue(new Float32Array(2*r.attributes.position.count),2)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(r)}),i.clear();for(let[s,r]of e){let o=Qm(r),a=ce(i,o,s);a.castShadow=t&&!s.transparent&&!s.isMeshBasicMaterial,a.receiveShadow=t;for(let l of r)l.dispose()}return i}function T_(i,t="#e9ecec",e=null,n=512,s=128,r=800){let o=document.createElement("canvas");o.width=n,o.height=s;let a=o.getContext("2d");e&&(a.fillStyle=e,a.fillRect(0,0,n,s)),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle",a.font=r+" "+Math.floor(s*.76)+'px "Arial Narrow",Arial,"PingFang TC",sans-serif',a.fillText(i,n*.5,s*.55,n*.96);let l=new Bn(o);return l.colorSpace=Ye,l.anisotropy=4,l}function ai(i,t,e,n,s,r,o,a,l,c=0,h=0,u=0){let d=T_(t,e,n),f=new ni({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});return ce(i,new Xe(a,l),f,s,r,o,c,h,u)}var Xc,bd;function A_(){if(Xc)return Xc;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.09,.8],[.21,.4],[.42,.13],[.72,.035],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),Xc=new Bn(i),Xc}function Re(i,t,e,n,s,r,o=.65){let a=new gs({map:A_(),color:t,opacity:o,blending:bn,depthWrite:!1,transparent:!0,toneMapped:!1}),l=new Vs(a);return l.scale.set(e,e,1),l.position.set(n,s,r),i.add(l),l}function Jc(i,t,e,n,s,r,o=.62){if(!bd){let a=document.createElement("canvas");a.width=a.height=128;let l=a.getContext("2d"),c=l.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,"#000"),c.addColorStop(.5,"#000b"),c.addColorStop(1,"#0000"),l.fillStyle=c,l.fillRect(0,0,128,128),bd=new Bn(a)}return ce(i,new Xe(s,r),new ni({map:bd,transparent:!0,opacity:o,depthWrite:!1}),t,e,n,-zt)}function Yc(i){let t=new an(13427455,5335171,1.25),e=new Ve(16772302,4.2);e.position.set(-50,60,-55);let n=new Ve(8962815,1.35);n.position.set(30,-18,35);let s=new Ve(11065087,2.55);return s.position.set(40,15,-55),i.add(t,e,n,s),{hemi:t,key:e,fill:n,edge:s}}var Md=`
float rnd(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
float n2(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1)),f.x),f.y);
}
float fbm(vec2 p){
  mat2 m=mat2(.8,.6,-.6,.8);float a=0.,k=.56;
  for(int i=0;i<5;i++){a+=n2(p)*k;p=m*p*2.11+4.7;k*=.49;}
  return a;
}`,eo=class{constructor(){this.scene=new De,this.camera=new ii,this.params={inverse:{value:new ge},look:{value:new ge},clock:{value:0},altitude:{value:0},storm:{value:.3},blue:{value:0},sun:{value:new P(.42,.284,-.793).normalize()}};let t=new Ee({uniforms:this.params,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:Kr,fragmentShader:`
      varying vec2 pos;
      uniform mat4 inverse,look;
      uniform float clock,altitude,storm,blue;
      uniform vec3 sun;
      ${Md}
      // A distant gas giant above the fictional settlement, in a fixed
      // world-space direction. Clouds occlude both the disk and its rings.
      vec3 neighbour(vec3 sky,vec3 ray){
        vec3 center=normalize(vec3(-.947,.242,-.19));
        float eye=dot(center,ray);
        if(eye<.945)return sky;
        vec3 east=normalize(cross(center,vec3(0.,1.,0.))),north=cross(east,center);
        vec2 p=vec2(dot(ray,east),dot(ray,north))/(.119*eye);
        p=mat2(.953,-.303,.303,.953)*p;
        float r=length(p);
        float ring=length(vec2(p.x,p.y*3.91));
        float face=smoothstep(.989,1.008,r);
        float z=sqrt(max(0.,1.-r*r));
        float lat=p.y*.964-z*.267;
        float n=n2(vec2(lat*25.,p.x*1.44))+.44*n2(vec2(lat*105.,p.x*3.));
        vec3 tint=mix(vec3(.56,.54,.53),vec3(1.,.918,.756),smoothstep(.43,.93,n));
        float shine=max(0.,dot(vec3(p,z),normalize(vec3(.46,.76,.14))));
        vec3 body=sky*.63+.66*tint*sqrt(shine)+vec3(.10,.131,.18)*pow(min(r,1.),6.);
        float bands=smoothstep(1.26,1.38,ring)*(1.-smoothstep(2.05,2.22,ring));
        float gap=1.-.91*smoothstep(0.,.022,.043-abs(ring-1.92));
        bands*=gap*(.52+.48*n2(vec2(ring*92.,.8)))*max(face,step(0.,-p.y));
        vec3 col=mix(body,sky,face)+vec3(.49,.39,.27)*bands;
        return mix(sky,col,smoothstep(.04,.29,ray.y)*.94);
      }
      void main(){
        vec3 rd=normalize(mat3(look)*(inverse*vec4(pos*2.-1.,1.,1.)).xyz);
        float e=rd.y;
        float l=max(dot(rd,sun),0.);
        float dusk=storm*(1.-blue);
        vec3 orange=mix(vec3(1.,.658,.398),vec3(.92,.96,1.),blue);
        vec3 top=mix(vec3(.055,.156,.272),vec3(.046,.354,.652),blue);
        vec3 mid=mix(vec3(.46,.55,.60),vec3(.48,.77,.89),blue);
        vec3 hor=mix(vec3(.87,.703,.551),vec3(.96,.91,.80),blue);
        vec3 base=mix(hor,mid,smoothstep(-.03,.19,e));
        base=mix(base,top,clamp(pow(max(0.,e),.46),.0,1.));
        vec3 veryHigh=vec3(.026,.16,.352)*max(.16,1.-e);
        base=mix(base,veryHigh,.91*smoothstep(950.,7900.,altitude));
        base+=orange*(.15*pow(l,4.)+.36*pow(l,19.)+.46*pow(l,100.));
        if(blue>.9&&e>.035)base=neighbour(base,rd);
        if(e>-.047){
          vec2 st=rd.xz*(1.11/max(.105,e+.122));
          vec2 cloud=st+vec2(-.007*clock,.021*clock);
          float h=fbm(cloud*.84+1.3);
          float cloudBase=.40+.138*blue-.049*dusk;
          float sh=fbm(cloud*2.45+vec2(23.62,1.31));
          float density=smoothstep(cloudBase-.036,cloudBase+.184,h+.14*(sh-.48));
          float soft=smoothstep(cloudBase-.014,cloudBase+.29,h+.14*(sh-.48));
          vec3 shadow=mix(vec3(.163,.208,.262),vec3(.58,.725,.827),blue);
          vec3 bright=mix(vec3(.758,.731,.703),vec3(1.),blue);
          vec3 lit=mix(bright,shadow,soft);
          lit+=orange*(1.-soft)*(.31*pow(l,3.)+.72*pow(l,12.));
          lit+=.085*sh-.066;
          float occlusion=density*smoothstep(-.024,.118,e)*(1.-smoothstep(1200.,5000.,altitude));
          base=mix(base,lit,occlusion);
          base+=vec3(1.,.89,.69)*(.73*pow(l,340.)+1.35*smoothstep(.9996,.99985,l))*(1.-occlusion*.87);
          if(dusk>0.){
            float mask=fbm(vec2(rd.x+.74*rd.z+.008*clock,e*.78)*4.+12.);
            float grit=smoothstep(.035,.18,mask*.54-e)*smoothstep(-.23,.19,-rd.x)*dusk;
            base=mix(base,vec3(.664,.469,.306)+.18*mask,grit*.84);
          }
        }
        if(e<.07){
          vec2 st=rd.xz*(1.03/max(.12,abs(e)+.08));
          float farcloud=fbm(st*1.4+clock*.003);
          vec3 haze=mix(vec3(.48,.56,.61),vec3(.84,.84,.77),farcloud);
          base=mix(base,haze,smoothstep(200.,1850.,altitude)*(1.-smoothstep(-.32,.06,e)));
        }
        gl_FragColor=vec4(base+.013*(rnd(gl_FragCoord.xy)-.5),1.);
      }`}),e=ce(this.scene,new Xe(2,2),t);e.frustumCulled=!1}draw(t,e,n,s=0,r=.4,o=0){let a=this.params;e.updateMatrixWorld(),a.inverse.value.copy(e.projectionMatrixInverse),a.look.value.copy(e.matrixWorld),a.clock.value=n,a.altitude.value=s,a.storm.value=r,a.blue.value=o,t.render(this.scene,this.camera)}};function Kc(i,t=!1){let e=new Ee({uniforms:{clock:{value:0},blue:{value:t?1:0}},vertexShader:`varying vec3 wp;
      void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`varying vec3 wp;uniform float clock,blue;
      ${Md}
      void main(){
        vec3 dir=cameraPosition-wp;float dist=length(dir);dir/=dist;
        vec2 p=wp.xz;
        float ripple=1.-.95*smoothstep(65.,970.,dist);
        float a=mix(.5,n2(p*vec2(.22,1.2)-clock*.74),ripple);
        float b=mix(.5,n2(p*vec2(.45,2.2)+vec2(.14,-.73)*clock),ripple);
        float c=mix(.5,n2(p*vec2(.21,.17)+clock*.21),ripple);
        vec3 N=normalize(vec3(.21*(b-.5),1.,(a+c-1.)*.24));
        vec3 rd=reflect(-dir,N),sun=normalize(vec3(.42,.284,-.793));
        float f=pow(1.-clamp(dot(dir,N),0.,1.),3.4);
        float l=max(dot(rd,sun),0.);
        vec3 surf=mix(vec3(.072,.151,.186),vec3(.074,.45,.52),blue);
        vec3 sky=mix(vec3(.69,.602,.477),vec3(.63,.806,.85),blue);
        vec3 col=mix(surf,sky*vec3(.82,.95,1.),.12+.76*f+.17*(a+b-1.));
        col+=vec3(1.,.841,.661)*(.28*pow(l,13.)+.58*pow(l,149.)+1.7*pow(l,712.));
        col+=vec3(.68,.806,.87)*smoothstep(.93,.98,(a*.6+b*.2+c*.2))*.55;
        vec3 reflected=mix(sky,vec3(.41,.56,.64),smoothstep(100.,710.,cameraPosition.y));
        col=mix(col,reflected,1.-exp(-dist*mix(.00073,.00016,smoothstep(85.,745.,cameraPosition.y))));
        col+=.035*(n2(p*.034)+n2(p*.14+clock*.41)-1.);
        col=mix(col,vec3(.80,.695,.59),smoothstep(.76,.98,1.-abs(dir.y))*.77);
        gl_FragColor=vec4(col,1.);
      }`}),n=ce(i,new Xe(26e3,26e3),e,0,0,0,-Math.PI*.5);return n.update=(s,r)=>{n.position.y=r,e.uniforms.clock.value=s},n}var Zc;function E_(){if(Zc)return Zc;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=We(890);for(let n=0;n<280;n++){let s=e()*Me,r=e()*45,o=64+Math.cos(s)*r,a=64+Math.sin(s)*r,l=7+e()*12,c=t.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,"rgba(255,255,255,.27)"),c.addColorStop(.53,"rgba(232,238,242,.16)"),c.addColorStop(1,"rgba(240,247,248,0)"),t.fillStyle=c,t.fillRect(o-l,a-l,l*2,l*2)}return Zc=new Bn(i),Zc}function Qc(i,t,e,n,s,r=!1){let o=We(Math.round(n*321+t*825)),a=r?Re(i,16735518,s*2,t,e,n,1):null,l=[];for(let c=0;c<17;c++){let h=new gs({map:E_(),transparent:!0,opacity:.7,depthWrite:!1,color:r?3157034:13222323,toneMapped:!1,fog:!0}),u=new Vs(h);i.add(u),l.push({o:u,r:o()*2-1,a:o()*2-1,k:c/17})}return(c,h=1)=>{a&&(a.material.opacity=.81+.22*Math.sin(c*11));for(let{o:u,r:d,a:f,k:p}of l){if(u.visible=h>.01,!u.visible)continue;let x=(c*(r?.07:.31)+p)%1,m=(.38+x*1.39)*s;u.position.set(t+s*(x*x*2.3+d*x*.43),e+x*s*(r?2.53:.86),n+s*f*.32),u.scale.setScalar(m),u.material.rotation=f*1.55+x*d,u.material.opacity=h*Tt((1-x)*1.3,0,.89),r&&u.material.color.setRGB(.036+Math.exp(-x*16)*.83,.029+.097*Math.exp(-x*22),.027)}}}var jc=class{constructor(){this.scene=new De,this.camera=new ii;let t=this.uniforms={eye:{value:new P},inverse:{value:new ge},look:{value:new ge},clock:{value:0},layer:{value:0},clipZ:{value:.96}},e=new Ee({uniforms:t,depthTest:!0,depthWrite:!1,transparent:!0,toneMapped:!1,vertexShader:`varying vec2 pos;
        uniform float clipZ;
        void main(){pos=position.xy;gl_Position=vec4(pos,clipZ,1.);}`,fragmentShader:`varying vec2 pos;
        uniform mat4 inverse,look;
        uniform vec3 eye;
        uniform float clock,layer;
        ${Md}
        void main(){
          vec3 rd=normalize(mat3(look)*(inverse*vec4(pos,1.,1.)).xyz);
          float elev=max(.022,-rd.y);
          vec2 g=eye.xz+rd.xz*eye.y/elev;
          vec2 farUV=eye.xz+rd.xz*max(55.,eye.y-480.)/elev;
          vec2 nearUV=eye.xz+rd.xz*max(74.,eye.y-1370.)/elev;
          vec2 drift=vec2(.012,-.005)*clock;
          vec2 p=farUV*.0014+drift;
          float a=fbm(p+2.7);
          float high=fbm(p*2.16+a*.48+17.2);
          float w=a*.85+high*.23;
          vec2 edge=min(vec2(3430.,4930.)-g,g+vec2(4150.,1110.));
          float fog=1.-smoothstep(14.,min(1410.,560.+eye.y*.33),min(edge.x,edge.y)+min(0.,(high-.7)*460.));
          fog=max(fog,1.-smoothstep(.03,.24,-rd.y));
          float base=smoothstep(.54,.74,w);
          float density=1.-(1.-fog)*(1.-base*.91);
          vec3 lit=mix(vec3(.40,.51,.62),vec3(.99,.99,.973),smoothstep(.2,.85,w));
          lit+=.11*(high-.5)+.09*dot(rd,vec3(.5,.3,-.8));
          float upper=fbm(nearUV*.00195+drift*1.53+1.77);
          float mist=smoothstep(.50,.82,upper)*smoothstep(1350.,2180.,eye.y);
          float ice=smoothstep(2470.,3620.,eye.y);
          lit=mix(lit,mix(vec3(.46,.6,.72),vec3(1.),clamp(.75*upper+.55*w,0.,1.)),mist);
          density=1.-(1.-density)*(1.-mist*.87)*(1.-ice);
          float horizon=1.-smoothstep(.025,.292,-rd.y);
          vec3 haze=mix(vec3(.58,.708,.806),vec3(.26,.46,.73),smoothstep(.0,.55,rd.y));
          haze+=.28*exp(-12.*abs(rd.y))+.04*fbm(rd.xz*6.8+drift*.16);
          lit=mix(lit,haze,horizon);
          gl_FragColor=vec4(lit+.012*(rnd(gl_FragCoord.xy)-.5),clamp(density,0.,1.)*layer);
        }`}),n=ce(this.scene,new Xe(2,2),e);n.frustumCulled=!1}draw(t,e,n,s){if(s<110)return;let r=this.uniforms,o=e.projectionMatrix.elements;r.inverse.value.copy(e.projectionMatrixInverse),r.look.value.copy(e.matrixWorld),r.clock.value=n,r.eye.value.copy(e.position),r.layer.value=Tt((s-110)/350,0,1),r.clipZ.value=-o[10]+o[14]/Math.max(158,e.near*12),t.render(this.scene,this.camera)}};function th(i,t){return 1-Math.abs(Math.sin(i+.47*Math.cos(t*.83)+.28*Math.sin(t*1.74-i*.51))*Math.cos(t+.37*Math.sin(i*1.43)))}function t0(i,t,e){if(e<320)return 0;let n=i+53*Math.sin(t*.009)+21*Math.sin(i*.017+t*.014),s=t+72*Math.sin(i*.0067+.13)+11*Math.sin(i*.008-t*.027),r=1.01*th(n*.006,s*.0057)**2+.51*th(s*.012+.6,n*.0128)**2+.215*th(n*.0253,s*.0292)**2+.094*th(s*.062,n*.058)**2,o=Tt((e-320)/570,0,1);return Math.pow(o,1.6)*(86*r-13)}function e0(i){let t=i.getAttribute("position"),e=i.getAttribute("normal"),n=i.getAttribute("color"),s=new Ct(.129,.143,.153),r=new Ct(.036,.09,.054),o=new Ct(.82,.896,.968),a=new Ct,l=We(303);for(let c=0;c<t.count;c++){let h=t.getX(c),u=t.getY(c),d=t.getZ(c);if(u<12)continue;let f=Tt(e.getY(c),0,1),p=u-129+34*Math.sin(h*.009-d*.005)+7*Math.cos(d*.049+h*.08)+10*l(),x=Tt((p+(f-.72)*129)/27,0,1);a.copy(r).lerp(s,Tt(.04*(u-35)+1.4*(.7-f),0,1)).lerp(o,x*Tt(f*1.83-.33,0,1)).multiplyScalar(.81+l()*.33),n.setXYZ(c,a.r,a.g,a.b)}}function C_(i,t){let e=[],n=[],s=[],r=[];function o(c,h,u,d,f,p){e.push(c,h,u),s.push(d,f,p),r.push(c*.7,.9,u*.7)}let a=t?8:12;for(let c=0;c<a;c++){let h=c*2.4+.32*i(),u=Math.sin(h),d=Math.cos(h),f=.02+i()*.16,p=(t?.22:.2)+i()*(t?.18:.38),x=.017+i()*.026,m=p*(.24+.42*i()),g=u*f,y=d*f,M=e.length/3;for(let _ of[-1,1])o(g+_*x*d,-.058,y-_*x*u,.12,.19,.13);for(let _ of[-1,1])o(g+_*x*.55*d+u*m*.31,p*.71,y-_*x*.55*u+d*m*.31,.65,.76,.45);o(g+u*m,p,y+d*m,1.36,1.14,.81),n.push(M,M+1,M+2,M+1,M+3,M+2,M+2,M+3,M+4)}if(t)for(let c=0;c<3;c++){let h=.39+i()*.28,u=i()*.31-.15,d=i()*.29-.14,f=e.length/3;o(u-.013,0,d-.008,.31,.27,.22),o(u+.013,0,d+.008,.31,.27,.22),o(u+.007,h,d,.77,.67,.41),o(u-.007,h,d,.77,.67,.41),n.push(f,f+1,f+2,f+2,f+3,f);for(let p=0;p<5;p++){let x=p*1.257+c,m=e.length/3;o(u,h-.029,d,1.91,.91,.18);for(let g of[-1,1])o(u+.087*Math.cos(x+g*.43),h+.042,d+.087*Math.sin(x+g*.43),5.4,2.2,.81);n.push(m,m+1,m+2)}}let l=new we;return l.setAttribute("position",new Kt(e,3)),l.setIndex(n),l.setAttribute("color",new Kt(s,3)),l.setAttribute("normal",new Kt(r,3)),l}function n0(i,t,e){let n={value:0},s={value:0},r=We(601),o=new Xn({side:He,vertexColors:!0});o.onBeforeCompile=c=>{c.uniforms.meadowTime=n,c.uniforms.exhaust=s,c.vertexShader=`uniform float meadowTime, exhaust;
`+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec2 p=instanceMatrix[3].xz;
      float w=sin(meadowTime*1.9-dot(p,vec2(.77,.45)))+
        .53*sin(-meadowTime*3.2+dot(p,vec2(1.8,.62)));
      vec2 wind=(vec2(-.22,-.053)*(.7+w*.56)+
        normalize(p)*exhaust*max(0.,1.-length(p)*.045)*2.1)*max(0.,position.y)*max(0.,position.y);
      transformed.xz+=vec2(dot(instanceMatrix[0].xz,wind),dot(instanceMatrix[2].xz,wind));
    `)};let a=new Ge,l=new Ct;for(let c of[!1,!0]){let h=c?e?360:820:e?3750:9250,u=new gi(C_(r,c),o,h),d=0;for(let f=0;f<h*4&&d<h;f++){let p=11.2+Math.pow(r(),1.6)*(c?16:28),x=6.283*r(),m=p*Math.sin(x),g=p*Math.cos(x),y=Math.sin(m*.69+.23*g)+Math.cos(g*1.11-m*.19)+.43*Math.cos(m*1.68+g*2.31),M=c?.58:-.93;if(y+.84*(r()-.5)<M&&r()>.18||p<11.45+r()*2.6+.23*y)continue;let _=Math.abs(g+3.6-.88*Math.sin(m*.34))<.68&&m>=0;if(_&&r()>.17)continue;let w=t(m,g),T=(.43+r()*.89)*(.79+.18*y)*(_?.42:1);a.position.set(m,w-.045,g),a.rotation.y=r()*6.28,a.scale.set(T,T,T),a.updateMatrix(),u.setMatrixAt(d,a.matrix);let v=.74+r()*.41,b=.5+.5*Math.sin(m*.31+g*.38);l.setRGB(.115+.16*b,.225+.14*b,.043+.055*r()).multiplyScalar(v),u.setColorAt(d++,l)}u.count=d,u.receiveShadow=!0,i.add(u)}return(c,h,u)=>{n.value=c,s.value=u?Math.max(0,1-h/22):0}}var Sd=Rt(12503250,.52,.44),xn=Rt(3424333,.54,.61),i0=Rt(1054750,.44,.47),no=Rt(9528906,.39,.66),s0=Rt(14186546,.56,.32),wa=be(16740390,2.5),eh=be(6800383,2.74);function wd(i,t,e,n,s,r,o=0,a=0,l=0){let c=new Ft;i.add(c),c.position.set(t,e,n),c.rotation.set(o,a,l),$(c,xn,0,0,0,s+.24,r+.24,.26),$(c,Rt(1318980,.32,.4),0,0,.17,s,r,.15);for(let h=0;h<=8;h++)$(c,h%4?xn:no,s*(h/8-.5),0,.269,.042,r,.069);for(let h=0;h<=6;h++)$(c,h%3?xn:no,0,r*(h/6-.5),.267,s,.047,.067)}function R_(i,t,e,n,s){let r=Math.ceil(t/3.5);for(let o of[-1,1]){$(i,Sd,e,n+.66*o,s,t,.19,.42);for(let a=0;a<r;a++){let l=e-t*.5+a*t/r;ue(i,xn,[l,n-.65*o,s],[l+t/r,n+.65*o,s],.12,5)}}}function nh(i){let t=new Ft,e=new Ft;t.add(e);let n=i?xn:Sd,s=We(3202);_t(e,xn,0,0,-7,4.87,4.38,41,16,zt);for(let l=0;l<5;l++){let c=-21.5+l*6.87;_t(e,n,0,0,c,5.16,5.14,6.19,12,zt),Pe(e,xn,0,0,c+2.93,5.32,.26,0,0,0,20);for(let h=0;h<16;h++){let u=Me*h/16,d=Math.sin(u),f=Math.cos(u);l%2&&$(e,h%4?xn:no,d*5.04,f*5.04,c,.54,.53,5.69,0,0,-u),s()<.69&&$(e,i&&s()<.76?i0:l%3?eh:wa,d*5.2,f*5.2,c+1.21,1.07,.26,.34,0,0,-u)}}_t(e,i0,0,0,11.67,4.71,5.74,3.94,20,zt);for(let[l,c,h]of[[5.1,12.4,xn],[4.88,13.59,n],[4.28,13.68,i?wa:eh],[3.7,13.67,no],[2.1,13.74,xn]])Pe(e,h,0,0,c,l,.19);for(let l of[-1,1]){R_(e,27.4,l*18.5,0,-9),_t(e,n,0,l*10.03,-15,2.41,2.43,13.5,10),$(e,xn,0,l*13.7,-11,5.3,3.9,11.5);for(let c of[-1,1])_t(e,xn,c*2.36,l*13.7,-8,2.01,1.81,12,12,zt),qt(e,no,c*2.36,l*13.7,-1.81,1.91,1.91,1.56),$(e,i?wa:eh,c*2.36,l*13.7,-.52,2.64,.66,.84),I_(e,l*7.78,c*2.1,1);for(let c=0;c<3;c++){let h=l*(13+7.1*c),u=i&&l===1&&c>0?.4*c:.027;if(!(i&&l===1&&c===1)){for(let d of[-1,1])wd(e,h,d*7.91,-9,6.7,13.93,-.206,.16,u);$(e,n,h,0,-9,.65,5,.69)}}ue(e,xn,[0,13.4*l,-18],[21,0,-9],.23),ue(e,xn,[0,13.4*l,-18],[-21,0,-9],.23),qt(e,wa,l*32.2,0,-8.97,.32,.36,.32),Re(t,16415279,6,l*32.2,0,-8.7,.86)}Te(e,!1);let r=new Ft;t.add(r),Pe(r,n,0,0,-21,15,.84,0,0,0,60),Pe(r,xn,0,0,-22,15.4,.75);for(let l=0;l<8;l++){let c=l/8*Me,h=Math.sin(c),u=Math.cos(c);$(r,xn,h*9,u*9,-21,.81,12,1.26,0,0,-c),$(r,n,h*15,u*15,-21,6.31,3.84,4.1,0,0,-c),$(r,l%2?no:s0,h*15,u*15,-18.88,5.2,.73,.41,0,0,-c),$(r,i?wa:eh,h*15,u*15,-18.6,3.9,.24,.33,0,0,-c)}Te(r,!1);let o=Re(t,i?16664616:6277114,9,0,0,14.22,.72);ai(t,i?"05":"09",i?"#ffa15c":"#e7eff2",null,0,0,13.77,3.1,1.9);let a=i?Td(t):null;return t.run=l=>{r.rotation.z=l*(i?.018:.057),o.material.opacity=.42+.37*Math.sin(l*(i?4.15:2.7)),a&&a(l)},t}function I_(i,t,e,n){_t(i,Sd,t,e,n,1.43,1.43,8.65,10,zt),_t(i,s0,t,e,n+1.85,1.47,1.47,.76,12,zt),qt(i,xn,t,e,n+4.36,1.41,1.41,1.32),_t(i,xn,t*.77,e,n,1.16,1.16,4.16,8,0,0,zt)}function Td(i){let t=new Ft;i.add(t),t.position.set(-6,2.8,13.48);let e=Rt(4596277,.33,.42),n=Rt(1578269,.39,.58),s=be(16744765,2.6),r=be(11881983,1.81),o=new Ft;t.add(o),qt(o,n,0,0,0,4.12,3.1,3.15,20),qt(o,e,-.5,.09,1.57,3.14,2.77,2.23,18);for(let c=0;c<14;c++){let h=c/14*Me;qt(o,c%2?n:e,Math.sin(h)*2.73,Math.cos(h)*2.37,1.86,.61,.87,1.66)}qt(o,n,0,0,3.66,2.02,1.28,.81),qt(o,s,-.1,0,4.24,1.21,.75,.36),qt(o,n,-.12,.04,4.54,.21,.77,.13),Te(o,!1);let a=[];for(let c=0;c<11;c++){let h=c/11*Me,u=new Ft;t.add(u),u.rotation.z=h;let d=new Ft;u.add(d);let f=[0,1.71,.11],p=12+c%4*2;for(let x=1;x<=p;x++){let m=x/p,g=[Math.sin(m*4.1+h)*4.16*m,x*.81+1.73,Math.sin(m*5.2+h*.71)*2.93*m+.3],y=.91*(1-m*.91);ue(d,x%4?e:n,f,g,y,8),qt(d,n,...g,y*1.16,y*1.04,y*1.23,9),x%2===1&&qt(d,r,g[0],g[1],g[2]+1.13*y,.33*y,.37*y,.29*y,7),f=g}Te(d,!1),a.push(d)}let l=Re(t,12012031,18,0,0,2,.47);return c=>{a.forEach((h,u)=>{h.rotation.x=.16*Math.sin(c*1.4+u*5),h.rotation.z=.118*Math.cos(u*.72+c)}),l.material.opacity=.48+.12*Math.sin(c*3.17),t.rotation.z=.15*Math.sin(c*.71)}}function r0(i,t,e){let n=Rt(i,t,e).clone();return n.onBeforeCompile=s=>{s.vertexShader=`varying vec3 panelPos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 panelPos=position;`),s.fragmentShader=`varying vec3 panelPos;
      float scramble(vec2 p){
        vec3 u=fract(p.xyx*vec3(.1043,.0972,.1342));
        u+=dot(u,u.yzx+19.9);
        return fract((u.x+u.y)*u.z);
      }
    `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 coord=vec2(panelPos.x*.97-panelPos.y*.72,panelPos.z);
      vec2 p=coord*vec2(1.52,1.08);
      p.y+=.23*floor(p.x);
      vec2 q=abs(fract(p)-.5);
      vec2 fine=fwidth(coord);
      float line=smoothstep(.481,.499,max(q.x,q.y))*.58;
      float grain=scramble(floor(coord*113.));
      float rivet=1.-smoothstep(.004,.017,length(abs(q)-vec2(.448,.465)));
      float weather=.92+.12*scramble(floor(p))+(grain-.54)*.12;
      weather-=max(line,rivet*.57)*(1.-smoothstep(.016,.094,length(fine)));
      diffuseColor.rgb*=weather;
    `)},n}var In=r0(12963283,.5,.42),li=r0(7831949,.43,.55),vn=Rt(1844526,.42,.49),Ad=Rt(725788,.48,.4),Rn=Rt(4805471,.31,.7),ih=Rt(396306,.41,.4),P_=Rt(1059130,.12,.69),so=be(10413823,3.2),Ed=new Map,Cd=new Map;function io(i,t,e,n=10){let s=new we,r=[],o=[],a=[];for(let[l,[c,h,u,d]]of e.entries())for(let f=0;f<=n;f++){let p=(f+.5)*Me/n;if(r.push(Math.sin(p)*h,d+Math.cos(p)*u,c),o.push(f/n,(c+9)/16),l>0&&f<n){let x=(l-1)*(n+1)+f;a.push(x,x+n+1,x+1,x+1,x+n+1,x+n+2)}}return s.setAttribute("position",new Kt(r,3)),s.setAttribute("uv",new Kt(o,2)),s.setIndex(a),s.computeVertexNormals(),ce(i,s.toNonIndexed(),t)}function L_(i){if(Ed.has(i))return Ed.get(i).clone();let t=new Ft,e=Rt(i===0?"#eb812b":js[i],.33,.37),n=We(474);io(t,vn,[[-8.18,.08,.09,.06],[-7.44,.59,.3,.13],[-4.5,1.22,.95,.21],[-2,1.61,1.13,.13],[2.8,1.75,1.22,.03],[5.19,1.49,1.09,.01],[5.8,1.12,.93,.08],[5.83,.03,.03,.06]]),io(t,In,[[-7.84,.3,.18,.12],[-7.26,.67,.37,.18],[-5.11,1.17,.8,.26],[-3.84,1.39,.97,.26],[-3.72,1.39,.94,.26]]),io(t,P_,[[-6.22,.54,.31,.62],[-5.41,.91,.51,.88],[-3.59,1.105,.78,1.11],[-2.59,1.02,.82,1.12],[-2.43,.71,.72,1.13]]),io(t,In,[[-3.21,1.27,.79,.84],[-2.5,1.4,1.05,.92],[-1.61,1.47,1.04,.87],[.57,1.69,.96,.68],[2.23,1.6,.77,.62]]),io(t,Rn,[[-.2,1.61,1.17,.28],[2.5,1.78,1.17,.3],[4.73,1.63,1.08,.22],[5.17,1.38,1.02,.07]]),io(t,e,[[-7.3,.69,.38,.18],[-7.04,.751,.43,.2]]),ue(t,li,[0,.92,-6.03],[0,1.919,-3.28],.044),ue(t,In,[0,1.92,-3.28],[0,1.99,-2.5],.047);for(let s of[-1,1]){ue(t,In,[s*.79,.99,-5.61],[s*1.12,1.29,-3.61],.044),ue(t,vn,[s*1.11,1.3,-3.62],[s*.87,1.78,-3.13],.073);for(let c=0;c<5;c++)$(t,vn,s*(1.3+c*.046),.61,-3.32+c*.16,.11,.25,.09,.08,0,s*-.13);Se(t,In,s*1.537,.17,.41,.46,1.12,4.82,.15,0,-s*.043),Se(t,e,s*1.76,.47,-1.26,.075,.31,.96,.01),to(t,vn,[[s*.9,-4.4],[s*2.1,-2.8],[s*4.02,.46],[s*7.74,3.89],[s*7.95,4.93],[s*5.37,4.64],[s*2.15,3.92],[s*.8,3.81]],-.36,.37,.13),to(t,In,[[s*1.1,-4.3],[s*2.08,-2.8],[s*4.29,.75],[s*7.64,3.92],[s*7.83,4.62],[s*2.03,3.31]],-.073,.17,.05),to(t,e,[[s*4.02,.64],[s*4.56,1.12],[s*6.42,4.22],[s*5.9,4.1]],.048,.031,.01),to(t,Rn,[[s*3.52,3.61],[s*7.71,4.71],[s*7.89,4.93],[s*3.57,4.34]],-.133,.11,.025),to(t,vn,[[s*7.22,3.63],[s*7.74,3.97],[s*7.9,4.66],[s*7.41,4.61]],.11,.13,.03),Se(t,vn,s*7.65,.25,4.13,.22,.55,2.12,.095),Se(t,In,s*7.68,.23,3.85,.24,.61,1.27,.1),$(t,e,s*7.68,.53,3.91,.17,.04,.42),qt(t,be(s<0?16730177:3866575,3),s*7.67,.28,5.18,.095,.1,.09,8),ue(t,Rn,[s*7.61,.23,3.04],[s*7.61,.23,2.39],.046);for(let c=0;c<3;c++){let h=3.9+c*.78;$(t,li,s*h,.074,3,.026,.017,1.4-c*.17,0,s*.13);for(let u=0;u<4;u++)$(t,Rn,s*(h+.105+u*.064),.074,3.46+c*.15,.04,.022,.24,.038)}let r=s*2.68;_t(t,vn,r,.1,1.9,1.14,.827,8.02,12,zt),_t(t,In,r,.11,-1.27,1.061,.77,1.92,12,zt),_t(t,ih,r,.11,-2.22,.725,.724,.13,12,zt),Pe(t,li,r,.11,-2.27,.697,.056,0,0,0,18),_t(t,Rn,r,.11,-2.46,.33,.038,.38,9,zt),_t(t,In,r,.1,1.85,1.23,1.097,3.81,12,zt),_t(t,e,r,.1,.52,1.14,1.137,.54,12,zt);for(let c=0;c<3;c++)_t(t,Rn,r,.1,1.06+c*.22,1.144+c*.01,1.144+c*.01,.06,12,zt);Se(t,li,r,.845,2.62,.39,.98,3.17,.095),Se(t,Ad,r,1.33,2.6,.42,.12,2.39,.064);for(let c=0;c<10;c++)$(t,Rn,r,1.41,1.57+c*.227,.35,.079,.119,-.3);Se(t,In,r+s*.806,.77,2.27,.47,.65,3,.082);for(let c=0;c<5;c++)$(t,vn,r+s*.78,1.101,2.31+c*.152,.3,.026,.087);$(t,so,r+s*.78,1.108,1.64,.28,.036,.081),_t(t,vn,r,.09,4.35,1.17,1.24,1.27,16,zt);for(let c of[3.84,4.13,4.85,5.27,5.7])_t(t,li,r,.09,c,1.16,1.16,.07,16,zt);for(let c=0;c<16;c++){let h=c*Me/16,u=.09+Math.cos(h)*1.122,d=r+Math.sin(h)*1.122;$(t,c%4===0?In:Rn,d,u,5.45,.35,.092,1.4,0,0,-h),$(t,ih,d,u,6.12,.339,.104,.31,0,0,-h)}_t(t,Ad,r,.09,5.96,1.127,1.03,.49,24,zt);for(let[c,h,u]of[[1.12,vn,6.16],[.98,li,6.18],[.84,ih,6.195],[.71,so,6.211],[.55,Rn,6.218]])Pe(t,h,r,.09,u,c,c>.9?.074:.043);_t(t,be(4959999,4),r,.09,6.215,.55,.55,.035,28,zt);let o=new Ft;o.position.set(r+s*.65,.68,2.03),o.rotation.z=-s*.3,t.add(o);let a=[vn,In,e,vn],l=[[[-.85,0],[2.52,2.87],[3.73,2.9],[3.2,0]],[[-.64,.12],[2.52,2.74],[3.59,2.75],[3.09,.12]],[[1.86,2.12],[2.49,2.73],[3.55,2.73],[3.46,2.1]],[[1.46,1],[2.48,1.87],[3.39,1.91],[3.24,1]]];for(let c=0;c<4;c++){let h=new vs(l[c].map(([u,d])=>new it(-u,d)));ce(o,new Ws(h,{depth:.12,bevelSegments:1,bevelSize:.015,bevelThickness:.017}),a[c],c*.034,0,0,0,zt,0),c>0&&ce(o,o.children.at(-1).geometry,a[c],-c*.034,0,0,0,zt,0)}for(let c=0;c<7;c++)$(t,c===2?e:Rn,s*(1.27+.1*n()),1.19,1.53+c*.47,.29,.22,.38);ue(t,li,[s*1.42,.17,-3],[s*1.82,-.2,2.79],.079),ue(t,Rn,[s*1.9,.5,3.64],[s*1.56,.79,5.25],.087);for(let c=0;c<14;c++)_t(t,Rn,s*(2.95+.19*n()),1.098,.91+c*.19,.036,.036,.05,5)}Se(t,In,0,1.27,2.65,2.14,.69,3.75,.144),Se(t,vn,0,1.63,2.62,1.81,.15,2.51,.064);for(let s=0;s<9;s++)Se(t,s===1?e:li,0,1.737,1.49+s*.287,1.63,.11,.19,.035,.05);$(t,e,0,1.781,.13,.49,.12,1.86,.09),_t(t,Ad,0,.035,5.63,1.045,1.032,.96,12,zt),_t(t,Rn,0,.035,6.038,1.033,.83,.4,20,zt),_t(t,ih,0,.035,6.24,.92,.92,.078,24,zt),Pe(t,be(7391487,3),0,.035,6.289,.73,.082),_t(t,so,0,.035,6.287,.625,.625,.057,24,zt),Se(t,Rn,0,-1.02,.1,1.24,.53,7.23,.16),Se(t,e,0,.72,4.92,1.69,.36,.63,.08);for(let s=0;s<3;s++)$(t,so,(s-1)*.35,.971,4.94,.17,.061,.08);return Te(t),ai(t,"MG\u20130"+(i+1),"#192734",null,5.51,.11,3.297,1.39,.46,-zt,0,-.243),ai(t,"07","#263345",null,-5.141,.11,3.045,1.1,.6,-zt,0,.21),Ed.set(i,t),t.clone()}function D_(i){if(Cd.has(i))return Cd.get(i).clone();let t=new Ft;if(i==="tank"){_t(t,li,0,0,0,.47,.47,3.06,14,zt);for(let e=-1;e<=1;e++)_t(t,e===0?14785086:In,0,0,e*.94,.53,.53,.82,14,zt);for(let e of[-1,1])qt(t,vn,0,0,e*1.45,.48,.48,.32)}else if(i==="scan")_t(t,Rn,0,.27,0,.08,.24,1.05),_t(t,In,0,1,0,.82,.21,.28,20,.37),_t(t,vn,0,1.14,.04,.76,.59,.02,20,.37),ue(t,li,[0,1.04,0],[0,1.54,.26],.038),qt(t,so,0,1.55,.27,.1,.1,.1,8);else{Se(t,vn,0,0,0,.92,.73,2.9,.108);for(let e=0;e<4;e++)Se(t,i==="armour"?li:i==="cell"?2449783:i==="miner"?12678961:In,0,.31,-1.04+e*.68,.89,.54,.57,.054),$(t,i==="lab"?be(9956027,2):i==="cell"?so:Rn,0,.59,-1.04+e*.68,.65,.034,.087)}return Te(t),Cd.set(i,t),t.clone()}var N_=()=>new Ee({uniforms:{time:{value:0},heat:{value:0}},transparent:!0,blending:bn,depthWrite:!1,side:He,vertexShader:`varying vec2 vUv;
  void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 vUv;
  uniform float time;uniform float heat;
  void main(){
    float q=vUv.y;
    float turb=sin(q*78.+time*31.+vUv.x*29.)*.05+sin(q*57.-time*27.)*.04;
    float shock=pow(max(0.,cos(q*31.-time*2.)),5.)*.3;
    vec3 blue=mix(vec3(.18,.66,1.),vec3(.21,.27,.99),q);
    vec3 fire=mix(blue,vec3(1.,.51,.19),heat);
    gl_FragColor=vec4(mix(vec3(.79,.97,1.),fire,smoothstep(0.,.19,q)),(.51+turb+shock)*pow(1.-q,1.58));
  }`});function Yn(i=0,t=!0){let e=new Ft,n=L_(i);e.add(n);let s=new Ft;e.add(s);let r=new Ft;for(let[h,u]of[[0,-4.9],[-2.73,2.71],[2.73,2.71]])ue(r,vn,[h,-.65,u+.07],[h,-1.98,u+.49],.15),ue(r,li,[h,-.62,u-.51],[h,-1.81,u+.43],.087),_t(r,vn,h,-1.96,u+.48,.28,.48,.18,8);Te(r),e.add(r);let o=[],a=N_();for(let[h,u]of[[-2.68,6.24],[0,6.38],[2.68,6.24]]){let d=Re(e,5545471,4.1,h,.09,u+.12,.77);if(t){let p=Re(e,12513535,2.69,h,.09,u+.35,1);o.push({light:d,center:p,x:h})}else o.push({light:d,x:h});let f=ce(e,new ns(.24,h?.75:.62,1,18,1,!0),a,h,.09,u,zt);o.at(-1).jet=f,o.at(-1).z=u}let l=t?Re(e,8636671,11,0,.06,6.85,.37):null,c="";return e.userData.type="ship",e.setParts=(h=[])=>{let u=h.join();u!==c&&(c=u,s.clear(),h.forEach((d,f)=>{let p=D_(d);p.position.set((f?1:-1)*1.52,1.24,2.58),s.add(p)}))},e.run=(h,u=0,d=!1,f=0)=>{let p=Math.max(0,u*(2.7+Math.sin(h*37)*.16+Math.cos(h*26)*.25));a.uniforms.time.value=h,a.uniforms.heat.value=d?1:0;for(let x of o){x.jet.visible=u>.06;let m=p*(x.x?1:1.29);x.jet.scale.y=m,x.jet.position.z=x.z+m*.49,x.light.material.opacity=.22+Math.min(.78,u*.85),x.light.scale.setScalar(2.5+u*3.55),x.center&&(x.center.material.opacity=.53+Math.min(.47,u*.66))}l&&(l.material.opacity=u*.33),r.visible=f>.05,r.scale.y=Math.max(.05,f)},e.run(0),e}var a0={slip:["\u5F15\u529B\u52A0\u901F","#ffcd7e"],charge:["\u96FB\u529B","#80e5ff"],fuel:["\u71C3\u6599","#82f8ba"]},Rd=Rt(5068130,.37,.63),o0=Rt(9149348,.42,.68);function U_(i){let t=new Ft,e=new Ft,n=a0[i][1],s=be(n,2.36);t.add(e),Pe(e,Rd,0,0,0,8.96,.31,0,0,0,64),Pe(e,s,0,0,.144,8.62,.135,0,0,0,64),Pe(e,s,0,0,.16,9.27,.061,0,0,0,64);for(let o=0;o<32;o++){let a=o*Me/32,l=Math.sin(a),c=Math.cos(a);o%4===0?($(e,Rd,l*9.33,c*9.33,0,1.53,1.99,.93,0,0,-a),$(e,o0,l*9.54,c*9.54,0,1.77,1.37,.985,0,0,-a),$(e,s,l*9.18,c*9.18,.55,.81,1.5,.138,0,0,-a),Re(t,n,5.8,l*9.4,c*9.4,.95,.73)):($(e,o%2===0?o0:Rd,l*8.97,c*8.97,.028,1.29,.57,.72,0,0,-a),$(e,s,l*8.98,c*8.98,.399,1.19,.24,.087,0,0,-a))}Te(e,!1);let r=new Ee({uniforms:{ink:{value:new Ct(n)},time:{value:0}},transparent:!0,depthWrite:!1,blending:bn,side:He,vertexShader:`varying vec2 v;
    void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform vec3 ink;uniform float time;
    void main(){
      float r=length(v)*3.2;
      float glow=.59*exp(-abs(r-1.)*8.);
      float band=1.-abs(fract(r*4.-time*1.3)*2.-1.);
      float ripple=(.09+.18*pow(band,10.))*smoothstep(.2,1.,r)*(1.-smoothstep(.9,1.,r));
      gl_FragColor=vec4(ink,glow+ripple);
    }`});return ce(t,new Xe(28,28),r,0,0,-.35),t.userData.field=r.uniforms,t}function ki(i,t=7){let e=We(i),n=new ia(1,t),s=n.attributes.position,r=[],o=16*e(),a=e()*14,l=.78+e()*.29,c=.81+e()*.35;for(let f=0;f<s.count;f++){let p=s.getX(f),x=s.getY(f),m=s.getZ(f),g=.935+.113*Math.sin(m*4.6+o)*Math.cos(4*p+1.9*x-a)+.082*Math.cos(m*2.8-3.18*x+o);g+=Math.sin(p*8.9-x*4.8+o)*Math.cos(m*9.1+2.5*x+a)*.079,g+=Math.cos(19*p-m*12+a)*Math.sin(8*m+13*x+o)*.041,g+=Math.sin(p*51+x*43+m*81)*.019,s.setXYZ(f,p*g,x*l*g,m*c*g);let y=.57+.53*Tt((g-.73)*2.84,0,1);r.push(y,y,y)}n.setAttribute("color",new Kt(r,3)),n.computeVertexNormals();let h=n.attributes.normal,u=new P,d=new P;for(let f=0;f<s.count;f++)u.fromBufferAttribute(s,f).normalize(),d.fromBufferAttribute(h,f),d.lerp(u,.47).normalize(),h.setXYZ(f,d.x,d.y,d.z);return n}function F_(i){return new Ee({uniforms:{rock:{value:i}},vertexColors:!0,vertexShader:`varying vec3 p,n,wall;
    varying float tone;
    void main(){
      p=position;wall=normal;tone=color.r;
      vec4 v=vec4(position,1.);
      vec3 localN=normal;
      #ifdef USE_INSTANCING
        v=instanceMatrix*v;localN=normalize(mat3(instanceMatrix)*localN);tone*=.59;
      #endif
      n=normalize(mat3(modelMatrix)*localN);
      gl_Position=projectionMatrix*modelViewMatrix*v;
    }`,fragmentShader:`varying vec3 p,n,wall;
    varying float tone;
    uniform sampler2D rock;
    vec3 albedo(vec2 u){return texture2D(rock,u*.98).rgb*(.65+texture2D(rock,u*5.31).rgb*.98);}
    void main(){
      vec3 mat=abs(normalize(wall));mat=pow(mat,vec3(6.));mat/=dot(mat,vec3(1.));
      vec3 a=albedo(p.zy)*mat.x+albedo(p.xz)*mat.y+albedo(p.xy)*mat.z;
      float sun=dot(n,normalize(vec3(-.614,.80,.218)));
      float bounce=max(0.,dot(n,normalize(vec3(.53,-.32,-.51))));
      float edge=pow(max(0.,1.-abs(n.z)),3.);
      a=mix(a,vec3(dot(a,vec3(.24,.64,.12))),.67);
      vec3 col=(a*vec3(.61,.65,.71)*tone);
      col*=vec3(.096,.118,.19)+vec3(.31,.5,.86)*bounce+vec3(1.38,1.19,1.03)*max(0.,sun);
      col+=edge*vec3(.038,.047,.067);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}var ro=class{constructor(t,e){this.group=new Ft,t.add(this.group),this.stones=Array.from({length:6},(h,u)=>ki(1587+u*315,13));let n=this.mat=F_(e.gravel);this.objects=Array.from({length:5},()=>{let h=new Ft;this.group.add(h);let u=Array.from({length:9},(f,p)=>ce(h,this.stones[p%6],n)),d=new Ft;return h.add(d),{g:h,rocks:u,holder:d,key:""}}),this.rings=Object.fromEntries(Object.keys(a0).map(h=>[h,U_(h)]));let s=We(32336),r=[],o=[];for(let h=0;h<530;h++){let u=185*(s()-.5),d=105*(s()-.5),f=s()*350,p=.29+.56*s();r.push(u,d,-f),o.push(p*.67,p*.81,p)}let a=new we;a.setAttribute("position",new Kt(r,3)),a.setAttribute("color",new Kt(o,3));let l=new Ee({vertexColors:!0,uniforms:{distance:{value:0},boost:{value:0}},transparent:!0,depthWrite:!1,blending:bn,vertexShader:`uniform float distance,boost;varying vec4 tint;
        void main(){
          vec3 p=position;
          p.z=mod(p.z+distance,350.)-329.;
          vec4 v=modelViewMatrix*vec4(p,1.);
          tint=vec4(color,smoothstep(0.,2.,-v.z)*(1.-smoothstep(100.,326.,-v.z)));
          gl_PointSize=clamp(165./max(-v.z,1.),1.,5.);
          gl_Position=projectionMatrix*v;
        }`,fragmentShader:"varying vec4 tint;void main(){gl_FragColor=tint*(1.-smoothstep(.1,.51,distance(gl_PointCoord,vec2(.5))));}"});this.dust=new $o(a,l),this.dust.frustumCulled=!1,this.group.add(this.dust),this.field=new gi(ki(991,5),n,83);let c=new Ge;for(let h=0;h<this.field.count;h++){let u=s()*Me,d=107+s()*200;c.position.set(Math.cos(u)*d,Math.sin(u)*d,-s()*1170),c.rotation.set(s()*6,s()*6,s()*6),c.scale.setScalar(2+s()**2*15),c.updateMatrix(),this.field.setMatrixAt(h,c.matrix)}this.group.add(this.field)}update(t,e,n){this.group.visible=!0,this.dust.material.uniforms.distance.value=e.distance,this.field.position.z=e.distance*.029%220,this.field.rotation.z=t*.0032;for(let r of Object.values(this.rings))r.userData.field.time.value=t;let s=0;for(let r=Math.max(e.cursor-1,0);r<n.length;r++){let o=n[r],a=e.distance-o.distance;if(a>47)continue;if(a<-1220||s>=this.objects.length)break;let{g:l,rocks:c,holder:h}=this.objects[s++];l.visible=!0,l.position.z=a,h.name!==o.kind&&(h.clear(),h.name=o.kind,h.add(this.rings[o.kind].clone())),h.rotation.z=t*.154,h.position.set(o.x,o.y,0);for(let[u,d]of c.entries()){let f=o.rocks[u];d.visible=!!f,f&&(d.geometry=this.stones[f.shape],d.position.set(f.x,f.y,0),d.scale.setScalar(f.radius),d.rotation.set(f.rot+f.spin*t,f.rot*.69-f.spin*t,f.rot*1.45))}}for(;s<this.objects.length;s++)this.objects[s].g.visible=!1}};var As=Rt(15177009,.66,.16),Ts=Rt(12302764,.82,.21),oh=Rt(13488846,.49,.23),nn=Rt(5528674,.35,.46),Gi=Rt(9606291,.3,.56),Zn=Rt(2831418,.53,.43),Es=Rt(1449509,.74,.13),Vi=Rt(12146987,.63,.19),ao=Rt(8620424,.71,.13),zi=be(16763504,2.7),sh=be(16730396,3.6),Id=be(9101311,3);function O_(i,t){function e(f,p){let x=[];for(let m=f;m<-352;m+=48)x.push(m);for(let m=-352;m<-176;m+=8)x.push(m);for(let m=-176;m<176;m+=1.6)x.push(m);for(let m=176;m<352;m+=8)x.push(m);for(let m=352;m<=p;m+=48)x.push(m);return x}let n=e(-4192,3472),s=e(-1160,4976),r=n.length,o=s.length,a=new Float32Array(r*o*3),l=new Float32Array(r*o*2),c=[],h=new we;for(let f=0;f<o;f++)for(let p=0;p<r;p++){let x=n[p],m=s[f],g=f*r+p,y=524+x/8,M=145+m/8,_=t.heights[Tt(Math.round(y),0,959)+960*Tt(Math.round(M),0,767)]*.01;_<-100&&(_=-.6);let w=gn(x,m),T=Hn(Bi(x,m),_,Tt((w-190)/130,0,1));a.set([x,T,m],g*3),l.set([(y+.5)/960,1-(M+.5)/768],g*2),p<r-1&&f<o-1&&c.push(g,g+r,g+1,g+r,g+r+1,g+1)}h.setAttribute("position",new Ue(a,3)),h.setAttribute("uv",new Ue(l,2)),h.setIndex(c),h.computeVertexNormals();let u=new Gn({map:t.aerial,roughness:.87,metalness:.03});u.onBeforeCompile=f=>{f.vertexShader=`varying vec3 groundPos;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPos=position;`),f.uniforms.paving={value:t.asphalt},f.uniforms.slab={value:t.concrete},f.uniforms.beach={value:t.gravel},t.asphalt_n&&(f.uniforms.grit={value:t.asphalt_n},f.fragmentShader=`uniform sampler2D grit;
`+f.fragmentShader.replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec2 gritNormal=texture2D(grit,groundPos.xz/7.).rg*2.-1.;
        normal=normalize(normal+mat3(viewMatrix)*vec3(gritNormal.x,0.,gritNormal.y)*(.31*track));
      `)),f.fragmentShader=`uniform sampler2D paving;uniform sampler2D slab;uniform sampler2D beach;varying vec3 groundPos;
    `+f.fragmentShader.replace("#include <map_fragment>",`
      vec2 p=groundPos.xz;
      float d=length(p);
      vec3 farCol=texture2D(map,vMapUv).rgb;
      vec3 rock=texture2D(beach,p/5.54).rgb;
      vec3 veg=texture2D(beach,p/28.4).rgb;
      float track=1.-smoothstep(5.54,5.67,abs(p.x));
      track*=smoothstep(13.5,14.,p.y)*(1.-smoothstep(76.,77.,p.y));
      float pad=1.-smoothstep(17.,17.25,max(abs(p.x),abs(p.y)*.91));
      float path=1.-smoothstep(15.4,16.,abs(p.x));path*=smoothstep(10.,26.,p.y)*(1.-smoothstep(75.,78.,p.y));
      vec3 gravel=rock*mix(vec3(.57,.55,.54),vec3(.31,.39,.23),smoothstep(.06,.40,veg.g));
      vec3 tarmac=texture2D(paving,p/7.).rgb*.86+.007;
      vec3 cement=texture2D(slab,p/7.4).rgb*.84;
      vec2 lines=abs(fract(p*.192)-.5);
      float grating=smoothstep(.494,.499,max(lines.x,lines.y));
      vec3 runway=mix(gravel,mix(cement*(1.-grating*.45),tarmac,track),max(path,pad));
      vec3 col=mix(runway,farCol,smoothstep(121.,306.,d));
      diffuseColor.rgb*=col;
    `)};let d=ce(i,h,u);return d.receiveShadow=!0,d}function Ld(i,t,e,n,s,r,o,a=nn){let l=r*.5,c=s/o;for(let h of[-l,l])for(let u of[-l,l])$(i,a,t+h,n+s*.5,e+u,r*.065,s,r*.065),$(i,Zn,t+h,n+.8,e+u,r*.107,1.65,r*.107);for(let h=0;h<=o;h++){let u=n+c*h;for(let d of[-l,l])$(i,a,t,u,e+d,r,.18,.19),$(i,a,t+d,u,e,.19,.17,r),h<o&&(ue(i,a,[t-l,u,e+d],[t+l,u+c,e+d],r*.017,5),ue(i,a,[t+l,u,e+d],[t-l,u+c,e+d],r*.017,5),ue(i,a,[t+d,u,e-l],[t+d,u+c,e+l],r*.017,5),ue(i,a,[t+d,u,e+l],[t+d,u+c,e-l],r*.017,5));if(h%3===0||h===o){$(i,Zn,t,u,e,r*1.22,.37,r*1.1),$(i,As,t,u+.2,e+r*.59,r*1.23,.16,.17);for(let d of[-1,1])$(i,zi,t+d*l,u+.38,e+r*.61,.22,.15,.2)}}}function l0(i,t,e,n,s,r=B_){let o=Bi(t,e)+s*.5-1.2;_t(i,r,t,o,e,n,n,s+1.1,24),qt(i,r,t,o+s*.5+.42,e,n,n*.58,n,24),_t(i,Zn,t,o-s*.5+.9,e,n*1.03,n*1.04,3.78,24);for(let a of[.71,.78])_t(i,Vi,t,o+s*(a-.5),e,n*1.014,n*1.012,.39,24);for(let a=0;a<4;a++)Pe(i,Gi,t,o+s*(a/4-.4),e,n,.052,zt,0,0,28);_t(i,nn,t,o+s*.5+.95,e,.33,.44,2.97,12);for(let a of[-1,1])_t(i,Gi,t+n*.88,o,e+n*.65+a*.18,.082,.082,s,6);for(let a=0;a<Math.ceil(s);a++)$(i,nn,t+n*.88,o-s*.5+a,e+n*.65,.08,.055,.42)}var B_=oh;function Pd(i,t,e,n=.033,s=2.7){let r=t;for(let o=1;o<=10;o++){let a=o*.1,l=[Hn(t[0],e[0],a),Hn(t[1],e[1],a)-Math.sin(a*Math.PI)*s,Hn(t[2],e[2],a)];ue(i,Es,r,l,n,5),r=l}}function k_(i,t,e){Ld(i,-25.9,-18.7,2.7,76,6.76,13),$(i,Zn,-26,42,-18.15,3.12,76,3.1);for(let a=0;a<3;a++)_t(i,a===0?As:Gi,-29+a*.56,40,-15,.205,.205,78,8);for(let a of[18.1,47.3,66.7])for(let l=0;l<2;l++){let c=-17.4+l*7.38;$(i,nn,-21.7,a,c,12.53,1.37,1.26),ue(i,nn,[-26,a-4.9,c],[-16.2,a,c],.28),$(i,Vi,-16.8,a+.7,c,2.35,.47,1.55)}_t(i,ao,-25.8,82,-18.5,.036,.26,8,8),qt(i,sh,-25.8,86.2,-18.5,.25,.31,.25);for(let a=0;a<6;a++)$(i,a===4?Vi:nn,-28.32,18+a*6.93,-13.62,2.8,3.2,1.85),$(i,zi,-28.32,18.8+a*6.93,-12.64,2.1,.21,.09);let n=Rt(11121851,.29,.62),s=-19,r=-13;_t(i,Zn,s,5,r,4.17,5.15,5.8,16),_t(i,Gi,s,22.7,r,3.15,3.16,30,32),_t(i,n,s,49.4,r,3.11,3.11,22.1,32);for(let a=0;a<26;a++)Pe(i,nn,s,9.38+a*1.99,r,3.126,.05,zt,0,0,32);for(let a of[9.2,35.7])_t(i,Zn,s,a,r,3.21,3.21,1.18,32);_t(i,n,s,63.3,r,2.35,3.11,5.7,32),_t(i,n,s,68.47,r,.18,2.35,4.7,32);for(let a of[-1,1])$(i,Zn,s+a*3.49,41.55,r,.76,6.98,1.06,0,0,-a*.17),$(i,nn,s+a*3.14,59.94,r,.55,3.21,.84,0,0,a*.21);ai(t,"07","#1b252a",null,s,25,r+3.19,3.22,2.33),Ld(i,23.7,-16.28,3.5,31,6.72,6,Gi);for(let a=0;a<7;a++)$(i,a%3===1?Vi:nn,23.7,5+a*4,-16.2,4.8,2.3,5.5);$(i,Es,23.7,35,-16.28,8.72,2.5,8.76),$(i,ao,23.7,36.5,-16.28,9.26,.51,9.34),$(i,zi,23.7,34.91,-11.83,7.41,.22,.22),_t(i,nn,23.6,42.76,-16.28,.06,.19,13.8,7),qt(i,sh,23.6,49.62,-16.28,.17,.27,.17);for(let a of[-1,1])Pd(i,[23.6,46,-16],[23.6+a*3.7,36.5,-16],.031,.17);Pd(i,[23.6,46,-16],[40,15.8,-19],.069,3.3),Pd(i,[-24,66,-17],[-54,14,-32],.071,4.75);let o=new Ft;o.position.set(23.7,37,-16.28),i.add(o);for(let a of[-1,1])$(o,oh,a*2.95,.8,0,4.9,1.32,.67,0,0,-a*.07),$(o,nn,a*2.95,1.52,0,4.9,.15,.68,0,0,-a*.07)}function z_(i,t,e,n,s){let r=Bi(e,n);_t(i,Zn,e,r+s*.5-.77,n,.095,.22,s+1.54,9),_t(i,Vi,e,r+.77,n,.28,.34,1.81,7),$(i,nn,e,r+s,n,2.54,.25,.74);for(let o=0;o<3;o++)$(i,zi,e+(o-1)*.78,r+s-.11,n+.29,.68,.15,.28);Re(t,16764556,3.64,e,r+s,n+.57,.42)}function oo(i,t,e,n=1,s=1,r=Vi){let o=Bi(t,e);for(let a=0;a<n;a++)for(let l=0;l<s;l++){let c=t+(a-(n-1)*.5)*2.62,h=o+1.24+l*2.56;$(i,r,c,h,e,2.51,2.42,5.25);for(let u of[-1,1]){$(i,Zn,c,h+u*1.206,e,2.61,.13,5.36),$(i,nn,c+u*1.21,h,e+2.63,.126,2.48,.15),$(i,ao,c+u*.51,h,e+2.64,.078,2.25,.085);for(let d=0;d<11;d++)$(i,r,c+u*1.28,h,e-2.34+.45*d,.11,2.29,.26)}$(i,As,c,h+.84,e+2.643,.74,.13,.026)}}function c0(i,t,e,n,s,r){let o=Bi(e,n)-2;$(i,ao,e,o+r*.5,n,s,r,s*.71),$(i,Zn,e,o+r,n,s*1.06,.55,s*.79),$(i,Es,e,o+r*.37,n+s*.356,s*.73,r*.73,.26);for(let a=0;a<7;a++)$(i,nn,e,o+r*.54+a*.032*r,n+s*.362,s*.7,.32,.29);for(let a=0;a<12;a++){let l=e+s*(a/12-.46);$(i,Gi,l,o+r*.875,n+s*.362,s*.061,.95,.55),$(i,a%5?Zn:zi,l,o+r*.875,n+s*.383,s*.053,.74,.24)}for(let a of[-1,1])$(i,Vi,e+a*s*.44,o+r*.39,n+s*.36,s*.08,r*.78,.5),$(i,zi,e+a*s*.35,o+r*.76,n+s*.37,.49,.43,.29)}function G_(i,t,e){k_(i,t,e);for(let n=0;n<3;n++)l0(i,41,-18-11*n,3.72,14+n*1.43);for(let[n,s,r,o]of[[-56,-31,14,10],[-74,-37,16,12],[-81,11,12,10],[28,27,9.75,8.1],[19,80,11,7.1],[-17,75,10,8.2]])c0(i,t,n,s,r,o);for(let[n,s,r]of[[-20,4,14],[25,5,14],[29,15,10.6],[-26,36,10],[51,43,12]])z_(i,t,n,s,r);oo(i,-26,36,2,1,Gi),oo(i,-26,46,2,2),oo(i,51,43,2,2,Gi),oo(i,51,34,2,1),oo(i,29,15,2,1,Vi),oo(i,25,5,2,1,nn);for(let n of[-1,1]){for(let s=0;s<8;s++)l0(i,165*n+s%3*13,-140+s*15,5,12+s*1.7,Gi);for(let s=0;s<6;s++)c0(i,t,(s%2?1.44:1)*158*n,-175+s*49,22+s*2,9+3*(s%3))}for(let[n,s,r]of[[-88,-94,61],[154,-230,91],[77,124,43],[-170,12,56],[-145,-175,51]])Ld(i,n,s,0,r,4.71,7),_t(i,nn,n,r+5,s,.035,.15,10,6),qt(i,sh,n,r+10,s,.26,.32,.26)}function V_(i,t,e){_t(i,nn,0,5.08+.11,0,12.33,12.86,.34,60);let s=new Gn({map:e.steel,color:9016993,roughness:.71,metalness:.53});e.steel.repeat.set(7,7),_t(i,s,0,5.08+.28,0,12.19,12.18,.145,60),Pe(i,As,0,5.08+.37,0,10.54,.096,zt,0,0,72),Pe(i,ao,0,5.08+.37,0,9.89,.049,zt,0,0,72);for(let o=0;o<40;o++){let a=o*Me/40;$(i,o%5===0?zi:Ts,Math.sin(a)*11.45,5.08+.359,Math.cos(a)*11.45,.12,.081,o%5===0?1.02:.57,0,a)}for(let o of[-1,1]){$(i,Ts,o*4.4,5.08-.021,47,.12,.032,55),$(i,As,o*4.92,5.08-.021,47,.28,.042,55),$(i,ao,o*5.72,5.08+.02,46,.65,.28,56),$(i,Es,o*5.72,5.08+.17,46,.47,.025,56);for(let a=0;a<18;a++){let l=18.3+3.07*a;$(i,a%2?oh:As,o*5.72,5.08+.19,l,.31,.05,1.59),a%2===1&&($(i,nn,o*5.62,5.08+.31,l,.36,.31,.44),$(i,zi,o*5.62,5.08+.49,l,.29,.085,.34)),a%2===0&&($(i,Ts,o*2.65,5.08-.04,l,.18,.028,2.73),$(i,Es,o*3.63,5.08-.033,l+.43,.13,.019,3.65))}for(let a=0;a<6;a++)$(i,Ts,o*(3+a*.55),5.08-.028,19,.31,.062,1.55);for(let a of[27,39,52,67])$(i,As,o*.48,5.08-.025,a,.25,.035,1.41,0,-o*.76);for(let a of[16,17,73,74])$(i,Ts,o*1.87,5.08-.018,a,3.55,.047,.13);for(let a=0;a<5;a++){let l=o*(7.08+a*1.95);$(i,Es,l,5.29,14.3,1.96,.44,.67),$(i,Gi,l,5.65,14.3,1.88,.387,.48),$(i,Vi,l,5.65,14.55,1.41,.27,.042)}for(let a of[19.61,30.91,43.87,58.31,71.52])$(i,Vi,o*4.96,5.58,a,.25,1.11,.25),$(i,Ts,o*4.96,5.81,a,.275,.193,.27),$(i,zi,o*4.96,6.1,a,.247,.103,.25);for(let a=0;a<9;a++)$(i,Ts,o*.81,5.08-.026,21.93+a*4.47,.066,.042,1.35);for(let a=0;a<14;a++)$(i,Ts,o*14.54,5.08-.026,-11.2+1.89*a,2.51,.04,.19,0,-o*.56)}for(let o of[24,34,47,62])ai(t,"07","#e5d8b9",null,0,5.08+.013,o,2.1,2.1,-zt);let r=(o,a,l)=>{for(let c of[-1,1])$(i,nn,o+c*1.39,6.29,a,.17,3,.2);$(i,Es,o,7.53,a,3.61,1.53,.25),$(i,As,o,8.32,a,3.65,.096,.21),ai(t,l,"#f8d49b",null,o,7.57,a+.14,3.17,1.06),$(i,zi,o,8.19,a+.17,2.68,.055,.19)};r(-8.66,17.45,"PAD  07"),r(8.66,17.45,"\u2191  LIFT")}function H_(i,t){for(let[e,n]of Object.entries(ws)){if(e==="launch")continue;let s=e==="pack"?Rt(3309937):Rt(3569046),r=n.y;_t(i,Zn,n.x,r+.086,n.z,5.23,5.42,.24,16),Pe(i,Id,n.x,r+.249,n.z,4.72,.056,zt,0,0,32);for(let o of[-1,1])$(i,nn,n.x+o*3.5,r+2.02,n.z-2.35,.31,4.3,.32),$(i,oh,n.x+o*3.5,r+2.32,n.z-2.35,.38,1.12,.38),Se(i,s,n.x+o*2.31,r+.92,n.z-1.56,2.17,1.49,1.76,.096),$(i,Es,n.x+o*2.31,r+1.65,n.z-1.56,2.15,.21,1.85),$(i,Id,n.x+o*2.31,r+1.11,n.z-.67,.97,.12,.09),$(i,s,n.x+o*3.54,r+2.11,n.z-2.35,.39,.37,.42);$(i,Zn,n.x,r+4.36,n.z-2.42,7.85,1.54,.46),$(i,s,n.x,r+4.84,n.z-2.42,7.94,.53,.55),$(i,Id,n.x,r+3.57,n.z-2.42,7.76,.073,.39);for(let o of[-1,1])ai(t,n.code+(e==="pack"?"   BIO":"   CELL"),"#f6fffb",null,n.x,r+4.37,n.z-2.42+o*.282,5.8,1.11,0,o<0?Math.PI:0);_t(i,nn,n.x+3.61,r+5.14,n.z-2.29,.073,.13,3.87,6),qt(i,sh,n.x+3.61,r+7.15,n.z-2.29,.125,.17,.125,8)}}function W_(i){let t=We(863),e=new we,n=[],s=[],r=new Ct;for(let o=0;o<13500;o++){let a=t()*307-153,l=t()*296-134;if(Math.abs(a)<31&&Math.abs(l)<30||Math.abs(a)<13&&l>0&&l<79||Object.values(ws).some(u=>gn(a-u.x,l-u.z)<u.r)||Math.cos(a*.16)*Math.sin(l*.14)+t()<.59)continue;let c=Bi(a,l)-.06,h=t()*.36+.12;r.setHSL(.115+t()*.085,.18+t()*.37,.12+t()*.118);for(let u=0;u<4;u++){let d=t()*Me,f=Math.cos(d)*h*.42,p=Math.sin(d)*h*.42;n.push(a-f,c,l-p,a+f,c,l+p,a+f*.9+.2,c+h*1.57,l+p*.57);for(let x=0;x<3;x++){let m=x===2?1.36:.71;s.push(r.r*m,r.g*m,r.b*m)}}}e.setAttribute("position",new Kt(n,3)),e.setAttribute("color",new Kt(s,3)),e.computeVertexNormals(),ce(i,e,new Xn({side:He,vertexColors:!0}))}var rh=class{constructor(t,e,n=!1){let s=this.scene=new De;s.environment=e,s.environmentIntensity=.44,s.fog=new Gs(12823456,.0027);let r=new Ft,o=new Ft;s.add(r,o),O_(s,t),this.water=Kc(s),W_(s),G_(r,o,e),V_(r,o,t),H_(r,o),Te(r);let a=new an(13427711,12292466,1.17),l=this.key=new Ve(16766891,3.75);l.position.set(65,59,-89),l.castShadow=!0,l.shadow.mapSize.setScalar(n?1024:2048),Object.assign(l.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:5,far:288}),l.shadow.bias=-21e-5,l.shadow.normalBias=.033,l.shadow.radius=2;let c=new Ve(16573896,.74);c.position.set(-26,16,64),s.add(l,a,c,l.target),this.fires=[];for(let[h,u,d]of[[-137,-189,53],[123,-84,34],[177,-250,46],[-167,71,36],[-87,-165,25],[34,-184,22],[41,230,47]]){this.fires.push(Qc(s,h,4,u,d,!0));let f=Re(s,16741658,d*.76,h,6,u,1)}this.vent=Qc(s,-16.48,17.2,-12.75,7.42),this.lift=Qc(s,0,5.88,0,25),this.pulse=Re(s,16743476,16,0,6,1,0),this.shadow=Jc(s,0,5.56,0,22,20,.81)}update(t,e,n,s=0,r=!1){let o=Tt((e-140)/800,0,1);this.scene.fog.density=(.00257+s*.00247)/(1+e*.00873),this.scene.fog.color.set(13153183).lerp(new Ct(10843987),s).lerp(new Ct(9351889),o*.84),this.key.intensity=3.76-s*1.39,this.key.castShadow=e<290,this.key.shadow.autoUpdate=!1,this.key.shadow.needsUpdate=r||!this.lastShadow||t-this.lastShadow>.12,this.key.shadow.needsUpdate&&(this.lastShadow=t),this.water.update(t,n),this.vent(t);for(let l of this.fires)l(t,1);let a=r?Tt((65-e)/53,0,1):0;this.lift(t,.71*a),this.pulse.material.opacity=a*.82,this.shadow.visible=e<28,this.shadow.material.opacity=.83*Tt(1-e/28,0,1)}};var lo=Rt(857114,.87,.16),Ks=Rt(4805722,.41,.59),Hi=Rt(2042158,.5,.51),Nd=be(14217983,2.8),Dd=be(16740908,2.88),Ta=Rt(13160137,.6,.24);function h0(i){let t=Rt(js[i]),e=new Ft,n=1.85;Se(e,Hi,0,.63,0,2.1,.44,3.31,.094),Se(e,t,0,.92,0,n,.42,3.44,.076),Se(e,Hi,0,1.07,-1.46,1.08,.19,.89,.044);for(let s of[-1,1]){for(let r of[-1,1]){let o=s*1.046,a=1.19*r;_t(e,lo,o,.54,a,.54,.54,.39,12,0,0,zt),_t(e,Ks,o+s*.2,.54,a,.32,.32,.09,12,0,0,zt),_t(e,t,o+s*.25,.54,a,.18,.18,.035,9,0,0,zt),$(e,Ks,o,1.1,a,.6,.086,1.13),$(e,r>0?Dd:Nd,s*.72,.94,r*1.73,.49,.13,.12),ue(e,Hi,[s*.87,1.13,r*1.31],[s*.77,2.13,r*.87],.077)}ue(e,Ks,[s*.77,2.13,-.87],[s*.77,2.13,.87],.069),$(e,lo,s*.61,1.41,-.19,.56,.58,.45),qt(e,Ta,s*.58,1.77,-.21,.189,.217,.19,9)}return $(e,t,0,2.17,0,1.67,.12,1.93),$(e,Dd,0,2.31,0,.67,.19,.23),Te(e)}function ah(i){let t=Rt(js[i]),e=new Ft,n=new Ft;Se(n,Hi,0,1.03,0,.48,.71,.32,.12),Se(n,Ta,0,1.24,0,.56,.41,.39,.12),Se(n,t,0,1.15,.21,.42,.59,.22,.059),$(n,Hi,0,1.12,.334,.24,.37,.036),$(n,Nd,0,1.19,.36,.13,.043,.025),qt(n,Ta,0,1.641,0,.24,.253,.247,14),qt(n,Rt(1255224,.15,.78),0,1.65,-.122,.21,.165,.187),Pe(n,Hi,0,1.457,0,.183,.053,zt),Te(n),e.add(n);let s=[];for(let r of[-1,1]){let o=new Ft;o.position.set(r*.158,.86,0),Se(o,Ta,0,-.39,0,.231,.69,.255,.053),Se(o,lo,0,-.75,-.031,.246,.17,.362,.055),$(o,Hi,0,-.444,-.098,.167,.19,.14),$(o,t,0,-.64,.003,.237,.078,.27),Te(o),e.add(o);let a=new Ft;a.position.set(r*.32,1.32,0),Se(a,Ta,0,-.262,0,.18,.626,.217,.06),Se(a,t,0,-.022,0,.22,.175,.23,.03),qt(a,lo,0,-.594,0,.092,.122,.119,8),Te(a),e.add(a),s.push({s:r,leg:o,arm:a})}return e.animate=(r,o,a=0)=>{let l=Tt(o/4.2,0,1)*Math.sin(r*10+i*1.17);for(let{s:c,leg:h,arm:u}of s)u.rotation.z=c<0?-a*1.53:0,u.rotation.x=-l*c*.61,h.rotation.x=l*c*.69;n.position.y=Math.abs(l)*.058},e}function u0(){let i=new Ft;for(let t of[-1,1])ue(i,Hi,[t*.625,-.68,-1.3],[t*.79,.99,-.91],.042),ue(i,Ks,[t*.96,-.62,-1.52],[t*.64,-.54,-1.29],.034),$(i,Hi,t*.83,-.412,-1.29,.22,.14,.09,0,-.13*t),$(i,Ks,t*.83,-.412,-1.24,.181,.102,.026,0,-.13*t);Se(i,Rt(13200680),0,-.617,-1.37,1.91,.239,.91,.038),Se(i,lo,0,-.514,-1.54,.84,.09,.364,.034);for(let t=0;t<9;t++)$(i,Ks,t*.08-.32,-.46,-1.54,.034,.025,.24);$(i,Hi,0,-.449,-.67,2,.19,.27,-.24),Se(i,Ks,0,-.41,-.694,.66,.197,.24,.026),Se(i,be(1522001),0,-.386,-.553,.57,.12,.036,.012);for(let t=0;t<14;t++)$(i,t>10?Dd:Nd,t*.03-.197,-.371,-.53,.017,.015,.037);return Pe(i,lo,0,-.35,-.41,.21,.029,-.29),Te(i,!1)}var Qs=(i,t,e,n)=>{let s=new P(t,e,n).applyMatrix4(i.cam.matrixWorldInverse),r=s.z>-.12;return r&&(s.z=-.12),s.applyMatrix4(i.cam.projectionMatrix),{x:i.w*(s.x*.5+.5),y:i.h*(.5-.5*s.y),behind:r}},lh=class{constructor(t){this.screen=t,this.weather=new eo,this.clouds=new jc,this.players=new Map,this.front=new De,this.front.environment=t.env,this.hood=u0(),this.front.add(this.hood),this.front.add(new an(16772063,14789004,1.45)),this.key=new Ve(16769217,2.06),this.key.position.set(5,8,-3),this.front.add(this.key),this.ready=Zm().then(s=>(this.data=s,this.site=new rh(s,t.env,t.compact),this)),this.views=[],this.step=0,this.altitude=0,this.upper=new De,this.upper.environment=t.env,this.upper.add(new an(12967423,6384262,1.11));let e=new Ve(16768689,3.85);e.position.set(-65,28,4),this.upper.add(e);let n=new Ve(10803199,2.32);n.position.set(28,8,-14),this.upper.add(n),this.fadeScene=new De,this.fade=new ni({color:10468570,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.fadeCam=new vi(-1,1,1,-1,0,2),ce(this.fadeScene,new Xe(2,2),this.fade,0,0,-1),this.flame=Re(this.upper,11983615,14,0,-7,.9,.52)}crew(t,e){let n=t.map;this.views.length=0;for(let[s,r]of this.players)r.person.visible=r.car.visible=!1;for(let s of n){if(s.id===t.self.id||!["ground","fit"].includes(s.phase))continue;let r=this.players.get(s.id);r||(r={person:ah(s.id),car:h0(s.id)},this.players.set(s.id,r),this.site.scene.add(r.person,r.car));let o=s.car?r.car:r.person,a=Bi(s.x,s.z);o.position.set(s.x,a+.046,s.z),o.rotation.y=s.yaw,s.car||o.animate(e,s.speed);let l=gn(s.x-t.self.x,s.z-t.self.z);o.visible=l>(s.car?2.3:.79),o.visible&&l<89&&this.views.push({id:s.id,name:s.name,x:s.x,y:a+(s.car?2.94:2.36),z:s.z})}}show(t,e,n,s){let r=this.screen,o=t.self,a=r.time,l=this.site,c=r.renderer,h=o.phase==="ascend"?o.h:0,u=o.phase==="fit",d=o.phase==="ground",f=o.phase==="ascend",p=d&&o.car,x=s.yaw||0;(!this.ship||this.shipId!==o.id)&&(this.ship&&l.scene.remove(this.ship),this.ship=Yn(o.id),this.shipId=o.id,l.scene.add(this.ship));let m=this.ship;if(m.setParts(u?s.parts:o.parts),f&&h>=3800){let b=Tt((h-3800)/106200,0,1),R=Math.sqrt(b);m.parent!==this.upper&&this.upper.add(m),m.run(a,1.63+o.boost*.64,b<.14,0);let C=3.24-2.12*R;n.worldPos.value.set(.038+.39*R-o.x*.00131,-C+.29-.435*R,C),n.spin.value.set(-.261+.041*R,.04+.19*R),n.latitude.value=.62-.47*R,n.crisis.value=.91,n.high.value=.65+.36*b,n.haze.value=.82*(1-R),n.whiteout.value=.45*Tt(1-b*5,0,1),n.sunDir.value.set(-.53,.79,.38),r.sky.moon&&n.satellite.value.set(.189,.298-.065*R,.015+.009*R),n.gaze.value.set(-o.x*82e-5,b*.096),r.sky.draw(c),this.flame.position.set(0,-7*Math.cos(R*1.57),7*Math.sin(R*1.57));let D=r.camera(58,.5+o.x*.00136,.532+b*.116,.17,700),O=(r.vertical?31.6/r.aspect:31.6)+10.3*b,V=.56*(1-R)+(s.orbit||0);D.position.set(O*Math.sin(V),O*(1.14-.91*R),O*Math.cos(V)),D.lookAt(0,0,0),m.position.set(0,0,0),m.rotation.set(zt*(1-b*.96),-.017*o.vx,-o.vx*.011,"YXZ"),r.foreground(this.upper),h<5230&&(this.fade.opacity=Tt((5230-h)/1430,0,.995),c.render(this.fadeScene,this.fadeCam));return}m.parent!==l.scene&&l.scene.add(m);let g=f?.76+1.4*o.engine:0,y=f?Tt((o.elapsed-.26)/2.42,0,1):0;m.run(a,g,f,1-y),m.position.set(f?o.x*.32:0,7.59+h+y*5.72,-.3),m.rotation.order="YXZ",m.rotation.set(y*zt,Math.PI,-o.vx*.003*y),f&&(m.rotation.y=Math.PI);let M=jm(t.simTime),_=Tt(.25+.66*(.5+.5*Math.sin(t.simTime*.014-.72)),0,.96);l.update(a,h,M,_,f);let w=p?82:75,T;if(d){T=r.camera(r.vertical?85:w,.5,.5,.075,12160);let b=Math.max(Bi(o.x,o.z)+(p?1.85:1.71),M+1.09);r.last!=="ground"&&(this.altitude=b),this.altitude=ba(this.altitude,b,16.3,e),this.step+=e*(o.speed*1.93);let R=r.reduce?0:p?.012:Tt(o.speed/5,0,1)*.033;T.position.set(o.x,this.altitude+Math.sin(this.step)*R,o.z),T.rotation.set(s.pitch??.104,x,p?.0015*Math.cos(a*7):Math.cos(this.step*.48)*R*.068,"YXZ"),p&&(this.hood.quaternion.copy(T.quaternion),this.hood.position.copy(T.position)),this.crew(t,a)}else{for(let b of this.players.values())b.person.visible=b.car.visible=!1;if(this.views.length=0,u){T=r.camera(r.vertical?50:45,r.vertical?.5:.695,r.vertical?.224:.49,.16,4400);let b=1.17+.13*Math.sin(a*.36)+(s.orbit||0),R=r.vertical?23.5/r.aspect:24.3*Math.max(1,1.55/r.aspect);T.position.set(Math.sin(b)*R,8+R*(.44+.062*Math.cos(a*.23)),Math.cos(b)*R),T.lookAt(0,7.5,0)}else{T=r.camera(r.vertical?63:60,.5,.53,Math.min(12,1.75+h*.048),26e3);let b=Tt(h/620,0,1),R=r.vertical?31/r.aspect:30.8,D=Hn(.77,1.17,y)+2.5*(1-Math.pow(1-b,2))+(s.orbit||0);T.position.copy(m.position).add(new P(Math.sin(D)*R,Hn(9,5.5,y)+b*29,Math.cos(D)*R)),T.lookAt(m.position.x,m.position.y+1.5,m.position.z)}}let v=f?Tt((h-2840)/960,0,1):0;if(this.weather.draw(c,T,a,h,_),r.foreground(l.scene),f&&this.clouds.draw(c,T,a,h),p&&r.foreground(this.front),v>0&&(this.fade.opacity=v,c.render(this.fadeScene,this.fadeCam)),r.sites=[],d){for(let[b,R]of Object.entries(ws))r.sites.push({id:b,dist:gn(o.x-R.x,o.z-R.z),...Qs(r,R.x,R.y+(b==="launch"?6.1:5.3),R.z)});r.crews=this.views.map(b=>({...b,...Qs(r,b.x,b.y,b.z)}))}return v}};var iT=ws.launch;var d0=10;function os(i,t,e){let n=gn(i,t),s=Tt((n-13)/23,0,1);return(.5-Math.cos(i*.086-t*.064)*.8+Math.sin(t*.109)*.7+Math.cos(i*.18)*Math.sin(t*.14)*.35+Math.sin(i*.024+t*.035)*2.2)*s*(e?.7:.49)}function f0(i,t,e){let n=gn(i,t);return os(i,t,e)+(e?1.2*Tt((13-n)/2,0,1):0)}function $_(i){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.translate(256,484),n.lineCap="round";let s=(a,l,c,h,u,d)=>{n.beginPath(),n.moveTo(a,l),n.lineTo(c,h),n.strokeStyle=d,n.lineWidth=u,n.stroke()};s(0,36,0,-430,13,"#5a5853"),s(-1,-152,3,-444,7,"#806553");function r(a,l,c,h,u,d){let f=4+i()*4,p=i()*13;for(let x=0;x<f;x++){let m=(x/f+.17)*.76,g=h*m*c,y=u*m+(m-.5)**2*81-11+p,M=d+20*i()+x*1.5;s(a,l,a+g,l-y,h*.074*(1-.42*m),"#545149");for(let _=0;_<9;_++){let w=_/9,T=a+g*w,v=l-y*w+16-19*i(),b=.86-w*.56,R=T+c*(i()*.64+.2)*b*h*.37,C=v-12-i()*33,D=Math.round(Tt(M+(i()-.5)*47,30,248));s(T,v,R,C,b*6.7+1.8,`rgb(${D-9},${D},${D-21})`),n.fillStyle=`rgb(${D},${D+8},${D-10})`;for(let O=0;O<23;O++){let V=i(),I=T+(R-T)*V+(i()-.5)*18,z=v+(C-v)*V+(i()-.5)*20;n.fillRect(I,z,2+i()*3,2+i()*4)}}}}for(let a=0;a<48;a++){let l=a/48,c=a%2?1:-1;r(0,-44-l*361,c,(1-l*.91)*197*(.77+i()*.36),i()*19+9,63+107*l+i()*38)}let o=new Bn(e);return o.colorSpace=Ye,o}function q_(){let i=new we,t=[],e=[],n=[],s=[];for(let r=0;r<5;r++){let o=r*Math.PI/5,a=Math.sin(o),l=Math.cos(o),c=1.43,h=3.78,u=r%2?.4:.03;for(let d of[-1,1]){let f=t.length/3,p=.5+d*.5;t.push(0,0,0,a*d*c,0,l*d*c,a*d*c,h,l*d*c,0,h,0),s.push(0,.9,0,a*d*.65,.78,l*d*.65,a*d*.78,.69,l*d*.78,0,.89,0),e.push(.5,0,p,0,p,1,.5,1),n.push(f,f+1,f+2,f,f+2,f+3)}}return i.setAttribute("position",new Kt(t,3)),i.setAttribute("normal",new Kt(s,3)),i.setAttribute("uv",new Kt(e,2)),i.setIndex(n),i}function p0(i,t){let e=We(6009),n=new Xn({color:16777215,map:$_(e),alphaTest:.32,side:He}),s=new gi(q_(),n,4260),r=new Ge,o=new Ct,a=0;for(let l=0;l<15e3&&a<s.count;l++){let c=35+e()*638,h=e()*6.28,u=c*Math.sin(h),d=c*Math.cos(h),f=t(u,d);if(f<-3.1||f>38||Math.sin(u*.047)*Math.cos(d*.023)<-.23)continue;let p=(c<164?1:1.78)*(.52+e()**1.4*1.74),x=.97+e()*.56;r.scale.set(p*x,p*(.92+.25*e()),p*x),r.position.set(u,f-.29*p,d),r.rotation.set(e()*.08-.04,e()*6.28,e()*.081-.04),r.updateMatrix(),s.setMatrixAt(a,r.matrix),o.setHSL(.217+e()*.148,.21+e()*.26,.37+e()*.21),s.setColorAt(a++,o)}s.count=a,s.castShadow=!0,s.receiveShadow=!0,i.add(s)}var wi=Rt(12962763,.63,.27),Cs=Rt(2239027,.62,.46),Si=Rt(6450810,.51,.54),Aa=Rt(14320435,.51,.22),ch=be(16758610,2.93),Ea=be(9039359,2.1);function X_(i,t,e,n){let s=We(i?49365:3477),r=[];for(let w=0;w<67;w++){let T=s()*790-395,v=s()*840-420,b=7+s()*40;gn(T,v)>174+b&&r.push([T,v,b])}function o(w,T){let v=os(w,T,i),b=gn(w,T);if(b<166)return v;let R=Tt((b-166)/290,0,1),C=1.24*Math.sin(w*.0088)*Math.sin(T*.0061-.3)+.56*Math.cos(T*.013+w*.007)+.31*Math.sin(w*.018-T*.022),D=Tt((b-370)/1150,0,1);if(v+=R*(C*10+3.82*Math.sin(T*.018+w*.041)+Math.sin(w*.21-T*.31)*2.63),v+=D*(1.32+.64*Math.sin(w*.004)*Math.sin(T*.006)+.59*C)*(i?51:103),i&&b<655)for(let[O,V,I]of r){if(Math.abs(O-w)>I*1.29||Math.abs(V-T)>I*1.29)continue;let z=gn(O-w,V-T)/I;z<1.29&&(v+=I*.225*(.83*Math.exp(-((z-.88)**2)*58)-Tt(1-(z/.86)**2,0,1)))}return i||(v+=t0(w,T,b)-12*Tt((b-177)/120,0,1)),v}let a=[0];for(let w=1;w<110;w++)a.push(w*1.75);for(let w=0;w<44;w++)a.push(192.5+5.35*w);if(i||n)for(let w=0;w<53;w++)a.push(430+6.5*w+.74*w*w);else for(let w=0;w<110;w++)a.push(430+4.41*w+.147*w*w);let l=a.slice(1).reverse().map(w=>-w).concat(a),c=l.length,h=new Float32Array(c*c*3),u=new Float32Array(h.length),d=new Float32Array(c*c*2),f=[],p=new Ct;for(let w=0;w<c;w++)for(let T=0;T<c;T++){let v=w*c+T,b=l[T],R=l[w];if(!i){let V=a.length-1,I=Math.max(Math.abs(b),Math.abs(R));if(I>215){let z=Tt((I-215)/312,0,1),q=I/Math.max(Math.abs(T-V),Math.abs(w-V));b=Hn(b,(T-V)*q,z),R=Hn(R,(w-V)*q,z)}}let C=o(b,R),D=gn(b,R);h.set([b,C,R],v*3),d.set([b*.076,R*.076],v*2);let O=s()*.17+.827;if(i)p.setRGB(.71,.721,.78).multiplyScalar(O*(.92+.047*Math.sin(b*.23+R*.14)));else{let V=Math.sin(b*.086)*Math.sin(R*.053)+.68*Math.cos(b*.146+R*.086);p.setRGB(.06,.125,.036).lerp(new Ct(.23,.223,.081),Tt(V*.67,0,1)),p.lerp(new Ct(.28,.245,.21),Tt((C-22)/35,0,1)),C>82&&p.lerp(new Ct(.82,.92,.97),Tt((C-82)/47,0,1)),p.multiplyScalar(O)}u.set([p.r,p.g,p.b],v*3),T<c-1&&w<c-1&&f.push(v,v+c,v+1,v+c,v+c+1,v+1)}let x=new we;x.setAttribute("position",new Ue(h,3)),x.setAttribute("uv",new Ue(d,2)),x.setAttribute("color",new Ue(u,3)),x.setIndex(f),x.computeVertexNormals(),i||e0(x);let m=new Gn({vertexColors:!0,map:t.gravel,roughness:1,metalness:0});m.onBeforeCompile=w=>{w.vertexShader=`varying vec3 terrainPoint;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
terrainPoint=position;`),w.fragmentShader=`varying vec3 terrainPoint;
`+w.fragmentShader,w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`
      vec3 fine=texture2D(map,vMapUv*1.78).rgb;
      vec3 grain=texture2D(map,vMapUv*.227).rgb;
      float n=dot(fine,vec3(.28,.55,.17))+.40*dot(grain,vec3(.33));
      if(terrainPoint.y>21.){
        vec2 ridge=vec2(terrainPoint.x*.77+terrainPoint.z*.86,terrainPoint.y+terrainPoint.x*.26);
        vec3 stratum=texture2D(map,ridge*.0087).rgb;
        vec3 detail=texture2D(map,ridge*.036).rgb;
        n=mix(n,.124+dot(stratum+detail*.64,vec3(.37)),smoothstep(21.,48.,terrainPoint.y));
      }
      diffuseColor.rgb*=${i?"(n*.87+.057)":"(.32+n*1.06)"};
    `)},m.customProgramCacheKey=()=>i?"ice":"grass";let g=ce(e,x,m);g.receiveShadow=!0;let y=ki(i?562:91,2),M=new gi(y,new Xn({color:i?8948365:6842199}),i?970:492),_=new Ge;for(let w=0;w<M.count;w++){let T=s()*Me,v=14+452*s()**1.45,b=v*Math.sin(T),R=v*Math.cos(T),C=o(b,R),D=.15+s()**4*(v>164?6.5:1.1);_.position.set(b,C+.18*D,R),_.scale.set(D*1.13,D*.81,D),_.rotation.set(s()*.49,s()*6,s()*.59),_.updateMatrix(),M.setMatrixAt(w,_.matrix)}if(M.castShadow=!0,M.receiveShadow=!0,e.add(M),!i)return p0(e,o),n0(e,o,n)}function J_(i,t,e){let n=e?1.205:.05;e&&(_t(i,Si,0,.55,0,11.42,12.57,1.1,32),_t(i,Cs,0,1.13,0,11.32,11.33,.143,32));let s=e?ch:Ea;Pe(i,s,0,n+.08,0,d0,.093,zt,0,0,64),Pe(i,e?wi:Ea,0,n+.07,0,9.47,.055,zt,0,0,60);for(let r=0;r<32;r++){let o=r*Me/32,a=Math.sin(o),l=Math.cos(o);r%4===0&&($(i,Cs,a*11,n+.14,l*11,.94,.31,.42,0,o),$(i,Ea,a*11,n+.41,l*11,.83,.28,.29,0,o),Re(t,6413050,4.84,a*11,n+.58,l*11,.76)),$(i,r%4===0?s:e?wi:Ea,a*8.51,n+.06,l*8.51,.153,.091,r%4===0?1.57:.54,0,o)}if(e){for(let r of[-1,1])$(i,wi,r*1.7,n+.065,0,.34,.071,6);$(i,wi,0,n+.066,0,3.61,.076,.39),ai(t,"LUNA   07","#ded8bd",null,0,n+.09,5.78,5.42,1.62,-zt)}for(let r of[-1,1]){let o=r*15.5,a=-11,l=os(o,a,e);_t(i,Si,o,l+3,a,.134,.21,6.4,9),_t(i,Aa,o,l+4,a,.196,.19,1.64,10),qt(i,ch,o,l+6.25,a,.21,.25,.21),Re(t,16760676,4.25,o,l+6.25,a,.67)}}function Y_(i,t){for(let n=0;n<4;n++){let s=-32+n*12.5,r=-54.5,o=os(s,r,!0);_t(i,Si,s,o+1.82,r,.31,.68,5.1,9),wd(i,s,o+4.3,r,11.43,6.5,-.56,-.34),ue(i,wi,[s-3,o+4,r],[s,o+1,r],.15)}for(let[n,s]of[[32,-13],[37,-24],[23,-30],[-33,-18]]){let r=os(n,s,!0);_t(i,Si,n,r+1.4,s,4.6,5.47,4.1,12),_t(i,wi,n,r+5.74,s,4.44,4.63,5.2,16),qt(i,wi,n,r+8.12,s,4.46,2.26,4.46);for(let o of[3,7])Pe(i,o===3?Aa:Cs,n,r+o,s,4.61,.29,zt);for(let o=0;o<8;o++){let a=o/8*Me;$(i,Cs,n+Math.sin(a)*4.51,r+6,s+Math.cos(a)*4.51,2.54,1.19,.48,0,a),$(i,Ea,n+Math.sin(a)*4.75,r+6,s+Math.cos(a)*4.75,1.63,.41,.082,0,a)}_t(i,Si,n,r+10.8,s,.36,.38,1.44,8),qt(i,ch,n,r+11.61,s,.17,.31,.17)}for(let[n,s]of[[-22,4],[19,20]]){let r=os(n,s,!0);for(let o=0;o<4;o++){let a=n+o*1.52;_t(i,o%3?wi:Si,a,r+1.43,s,.68,.68,4.73,12),qt(i,wi,a,r+3.8,s,.68,.55,.68),Pe(i,Aa,a,r+2.83,s,.68,.093,zt)}ue(i,Si,[n,r+3.85,s],[n+5.48,r+3.86,s],.19),ue(i,Cs,[n+2.3,r+1.6,s],[n*.5,1,s*.5],.18)}for(let[n,s]of[[24,-24],[-48,-39]]){let r=os(n,s,!0);_t(i,Cs,n,r+9,s,.25,.64,19.7,10),_t(i,wi,n,r+19,s,3.58,.37,1.6,28,1.06),ue(i,Si,[n,r+19,s],[n,r+21,s+3.22],.11),qt(i,ch,n,r+21,s+3.22,.24,.24,.24);for(let o of[-1,1])ue(i,Si,[n,r+13,s],[n+o*6,r-.37,s],.057)}let e=new Ft;i.add(e),e.position.set(-17.81,os(-17.81,-9,!0),-9),e.rotation.y=.72,Se(e,Aa,0,1.29,0,3.14,1.44,5.3,.14),Se(e,wi,0,2.44,.97,2.8,2.46,2.7,.25),$(e,Cs,0,2.8,2.32,2.57,1.17,.22);for(let n of[-1,1])for(let s=0;s<3;s++)_t(e,Cs,n*1.6,.62,-2+2*s,.74,.74,.87,14,0,0,zt);ue(e,Aa,[0,1.87,-1],[.52,4.35,-3.31],.35),ue(e,Si,[.52,4.35,-3.31],[.55,2.13,-5.1],.23),$(e,Si,.55,1.91,-5.3,2.16,1.4,1.29)}var tr=class{constructor(t,e,n=t.shore){this.shore=n,this.screen=t,this.moon=e;let s=this.scene=new De;s.environment=t.env,s.environmentIntensity=e?.31:.67,s.fog=new Gs(e?594459:9615570,e?38e-5:828e-6);let r=new an(e?10134976:13756415,e?7238010:8499565,e?.51:1.32),o=this.key=new Ve(e?16774361:16773069,e?5.45:3.61);o.position.set(-66,e?44:82,-26),o.castShadow=!0,o.shadow.mapSize.setScalar(t.compact?768:1536),Object.assign(o.shadow.camera,{left:-64,right:64,bottom:-64,top:64,near:.1,far:196}),o.shadow.bias=-21e-5,o.shadow.normalBias=.026;let a=new Ve(10341114,e?.66:.37);a.position.set(35,17,15),s.add(o,r,a);let l=new Ft,c=new Ft;s.add(l,c),this.grass=X_(e,n.data,s,t.compact),J_(l,c,e),e?Y_(l,c):this.water=Kc(s,!0),Te(l),this.shadow=Jc(s,0,1.39,0,23,18,.83),this.light=new xi(6344703,145,22),s.add(this.light),this.descenders=[];for(let u of[-2.74,2.74]){let d=Re(s,7593471,5.77,0,0,0,.98);this.descenders.push({x:u,jet:d})}let h=ce(s,new ns(10.21,10.21,36,48,1,!0),new Ee({vertexShader:`varying vec2 tex;
      void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 tex;
      void main(){gl_FragColor=vec4(.27,.82,1.,.39*pow(1.-tex.y,2.));}`,blending:bn,depthWrite:!1,side:He,transparent:!0}),0,e?19.15:18,0);this.halo=h}show(t,e,n,s){let r=t.self,o=this.screen.time,a=this.screen,l=this.scene,c=a.renderer,h=r.phase!=="land",u=this.moon,d=a.vertical,f=f0(r.x,r.z,u),p=h?f:r.h,x=Math.max(0,p-f);this.id!==r.id&&(this.ship&&l.remove(this.ship),this.ship=Yn(r.id),l.add(this.ship),this.id=r.id);let m=this.ship;m.position.set(r.x,p+2.13,r.z),m.setParts(r.parts),m.rotation.set(h?0:r.vz*.009,0,h?0:-r.vx*.019),m.run(o,h?0:r.guard?.47:.18,r.guard,Tt(1-x/80,.03,1)),this.halo.visible=!h&&x>10,this.water&&this.water.update(o,-4.38),this.grass&&this.grass(a.reduce?0:o,x,!h),this.shadow.position.set(r.x,f+.19,r.z),this.shadow.material.opacity=.69*Tt(1-x/39,0,1),this.light.position.set(r.x,p+1.03,r.z),this.light.intensity=h?0:r.guard?253:109;for(let{x:y,jet:M}of this.descenders)M.visible=!h,M.position.set(r.x+y,p+.38,r.z+1.74),M.material.opacity=(r.guard?1:.42)+.09*Math.sin(o*37+y);let g;if(s.ceremony){let{sweep:y,time:M}=s.ceremony,_=1-(1-y)**2,w=.35+1.31*_+.11*Math.sin(M*.18),T=(d?37:26)+(1-_)*21-7*_;g=a.camera(d?60:53,d?.5:.595,.52,.18,8700),g.position.set(2.6*_+Math.sin(w)*T,p+3.03+14.6*(1-_),Math.cos(w)*T),g.lookAt(r.x+3.1*_,p+1.7,r.z-1.13*_)}else if(h){let y=.85+.13*Math.sin(o*.28)+(s.orbit||0);g=a.camera(d?62:54,d?.5:.706,d?.247:.591,.32,8700);let M=d?24.86/a.aspect:27.6;g.position.set(r.x+Math.sin(y)*M,p+M*.137+2.87,r.z+Math.cos(y)*M),g.lookAt(r.x,p+1.91,r.z)}else{let y=Tt((x+3)/97,0,1),M=d?32/Math.max(.54,a.aspect):31,_=s.orbit||0;g=a.camera(d?70:64,.5,.579,.33,8230),g.position.set(r.x+Math.sin(_)*M,p+2.7+M*(.38+.79*y),r.z+M*(1-y*.94)*Math.cos(_)),g.lookAt(r.x,p+2.14,r.z)}if(u){g.updateMatrixWorld();let y=Tt(.32+x*.011-(h?.012:.02),.096,1.29);n.crisis.value=.78,n.worldPos.value.set(d?.1:h?.351:-.374,y,h?.119:.098),n.spin.value.set(.335+o*43e-5,.32),n.high.value=.82,n.gaze.value.set(g.position.x*8e-4,g.position.y*61e-5),a.sky.draw(c)}else this.shore.weather.draw(c,g,o,x,0,1);a.foreground(l),a.pad=Qs(a,0,u?1.58:.34,0)}};function m0(i,t){let e=document.createElement("canvas");e.width=512,e.height=288;let n=e.getContext("2d");n.fillStyle="#102742",n.fillRect(0,0,512,288),n.fillStyle="#f3a642",n.fillRect(0,0,512,14),n.fillStyle=new Ct(js[t]).getStyle(),n.fillRect(0,261,512,27),n.fillStyle="#ffbd5f",n.beginPath(),n.arc(256,141,72,0,Me),n.fill(),n.fillStyle="#102742",n.beginPath(),n.arc(256,141,51,0,Me),n.fill(),n.strokeStyle="#f4fbff",n.lineWidth=11,n.beginPath(),n.ellipse(256,141,163,30,-.45,0,Me),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.arc(373,70,17,0,Me),n.fill();let s=new Bn(e);s.colorSpace=Ye;let r=new Ft,o=Rt(5858682,.36,.51);_t(r,o,0,1.57,0,.039,.063,3.14,10),_t(r,Rt(12174271),0,.55,0,.074,.126,1.1,10),qt(r,be(16761970),0,3.15,0,.068,.068,.068);let a=new Xe(2.2,1.24,30,11),l=ce(r,a,new Xn({side:He,map:s,emissive:16777215,emissiveMap:s,emissiveIntensity:.37}),0,3.08,0,0,Math.PI*.5);l.castShadow=!0,l.receiveShadow=!0,i.add(r);let c=a.getAttribute("position"),h=a.getAttribute("uv");return(u,d,f,p)=>{let x=Tt((d-10.7)/.52,0,1);if(r.visible=x>0,!r.visible)return;let m=Tt((d-11.26)/1.04,0,1),g=Tt((d-11.56)/1.32,0,1);if(r.position.set(f-.348,Math.max(0,1-x)*.32,p-.85),r.scale.y=.413+.587*m*m*(3-2*m),l.visible=g>0,!l.visible)return;let y=g*g*(3-2*g);for(let M=0;M<c.count;M++){let _=h.getX(M),w=1-h.getY(M),T=5.3*_-2.26*u+.31*w,v=.146*Math.sin(T)+.052*Math.sin(T*2.16+w*.78)+.021*Math.sin(16*_-4.2*u);c.setXYZ(M,_*(.06+2.15*y),-w*1.22-.23*_*_+.056*_*Math.sin(T+.39),v*_*y)}c.needsUpdate=!0,a.computeVertexNormals()}}var Rs={link:"\u63A5\u901A\u8B77\u76FE",fire:"\u70AE\u64CA\u6838\u5FC3",aid:"\u652F\u63F4\u968A\u53CB"},Ud={share:"\u5168\u6578\u4F9B\u80FD",hold:"\u79C1\u85CF\u4E00\u683C",steal:"\u622A\u7559\u5169\u683C"},er={shot:"\u958B\u706B",guard:"\u53CD\u5C04\u8B77\u76FE",pierce:"\u7A7F\u76FE\u70AE",rush:"\u6436\u596A\u8259\u9580"},Fd=i=>[{shields:2,rule:"\u8B77\u76FE\u8207\u70AE\u64CA\u7F3A\u4E00\u4E0D\u53EF\u3002\u4F9B\u80FD\u9054\u6A19\u5373\u53EF\u7834\u76FE\uFF0C\u591A\u9918\u80FD\u6E90\u53EF\u4EE5\u7559\u7D66\u81EA\u5DF1\u3002"},{shields:2,switch:!0,rule:"\u6BCF\u6B21\u7834\u76FE\u5F8C\uFF0C\u525B\u624D\u63A5\u76FE\u6216\u958B\u70AE\u7684\u4EBA\u4E0B\u4E00\u8F2A\u5FC5\u9808\u63DB\u5D17\u3002\u652F\u63F4\u8005\u53EF\u7E7C\u7E8C\u652F\u63F4\u3002"},{shields:3,nest:!0,rule:"\u6BCD\u5DE2\u6709\u4E09\u5C64\u8B77\u76FE\u3002\u4E09\u4EBA\u4EE5\u4E0A\u8FCE\u6230\u6642\uFF0C\u9664\u4E86\u8B77\u76FE\u8207\u70AE\u64CA\u9084\u5FC5\u9808\u6709\u4EBA\u652F\u63F4\u3002"},{shields:2,exact:!0,rule:"\u5DE8\u9BE8\u6703\u53CD\u5C04\u904E\u91CF\u80FD\u6E90\u3002\u7E3D\u4F9B\u80FD\u5FC5\u9808\u525B\u597D\u7B49\u65BC\u9700\u6C42\uFF0C\u591A\u4E00\u683C\u4E5F\u6703\u5168\u54E1\u53D7\u50B7\u3002"}][i%4];var hh=(i,t)=>i.target===t||i.actor===t||i.participants?.includes(t);function Ti(i){let t=null;for(let e of i.book.values())e.recap&&(!t||e.seq>t.seq)&&(t=e);return t}function g0(i,t){let e=Zt(t.sector,t.site);return`<div class="brief"><b class="blue">${Gt(t.sector)}\u3000${e.title}</b>
    <span>\u5EE3\u64AD #${t.seq}</span></div>
    <p>${oe(t.text)}</p>${t.assisted?"<small>\u542B\u96FB\u8166\u88DC\u4F4D\uFF0C\u64CA\u6BC0\u96FB\u8166\u4E0D\u5217\u5165\u6392\u884C\u699C\u3002</small>":""}
    <div class="responses">${t.participants.map(n=>F("captain",n,(n===t.winner?"\u2605 ":"")+ee(i,n)+" \u2197",n===t.winner?"mild":"secondary")).join("")}</div>
    ${t.recap.map(n=>{let s=n.stage==="duel",r=n.actions.map(o=>{let a=o.pledge!=null&&o.supplied<o.pledge,l=s?(er[o.move]||"\u672A\u51FA\u624B")+(o.target?" \u2192 "+ee(i,o.target):""):(Rs[o.role]||"\u672A\u51FA\u624B")+(o.pledge!=null?"\u3000\u627F\u8AFE "+o.pledge:"")+"\u3000\u4EA4\u4ED8 "+o.supplied;return`<div class="debrief"><b class="${o.id===i.me.id?"gold":""}">${ee(i,o.id)}</b>
          <span class="${a?"red":""}">${l}${a?"\u3000\u5931\u4FE1":""}</span>
          <small class="${o.after?"":"red"}">${o.before} \u2192 ${o.after?o.after+"%":"\u640D\u6BC0"}</small></div>`}).join("");return`<section class="section"><div class="eyebrow">${s?"\u9003\u751F\u8259\u6C7A\u9B25":"\u5408\u4F5C\u7834\u76FE"}\u3000/\u3000\u7B2C ${n.round} \u8F2A</div>
        ${r}${n.lines.map(o=>"<p>"+oe(o)+"</p>").join("")}</section>`}).join("")}
    <div class="stack">${F("planPoint",t.sector+"-"+t.site,"\u56DE\u5230\u4E8B\u4EF6\u5EA7\u6A19\u3000\u2197","secondary")}</div>`}var uh=class{constructor(t){this.v=t,Mi("surface",!0).then(e=>{this.land=new tr(t,!1,{data:e,weather:new eo})}).catch(()=>{})}paint(t,e,n){let s=this.v,r=s.renderer,o=s.sky.prepare(r,e);if(!this.land){o.mode.value=3,o.planet.value.set(.19,-.36,.72),o.high.value=.71,s.sky.draw(r);return}let a=(t.world.meta.winner-1)%8;if(!this.walker){let x=this.walker=ah(a);this.land.scene.add(x),this.start=e,this.flag=m0(this.land.scene,a)}let l=s.reduce?16:e-this.start,c=Tt(l/6.5,0,1),h={id:a,phase:c<1?"land":"dock",x:0,z:0,h:53*(1-c)**2,vx:0,vz:0,guard:!0,parts:["tank","cell"]},u=Tt((l-6.6)/4.3,0,1),d=this.walker;d.visible=u>0,d.position.set(1.51+u*6.27,.04,-3.62-1.94*u),d.rotation.y=-1.27+.42*Tt((l-13.1)/1.32,0,1);let f=Tt((l-10.38)/.47,0,1)*Tt((13.66-l)/.68,0,1);d.animate(l*.71,u<1?3.1*Math.min(1,18*(1-u),18*u):0,f),this.flag(l,l,d.position.x,d.position.z);let p={sweep:Tt(l/13,0,1),time:l};this.land.show({self:h},n,o,{ceremony:p})}};function Od(i){let{epoch:t,finish:e,period:n}=i.world.meta;return 1+Math.floor((e-t)/n)}function x0(i){let t=i.world.players,e=n=>t.reduce((s,r)=>s+(r[n]||0),0);return[["\u9060\u5F81\u5929\u6578",Od(i)],["\u8239\u9577",t.length],["\u9818\u5730",e("lands")],["\u64CA\u6BC0",e("kills")],["\u91CD\u5EFA",e("deaths")],["\u516C\u958B\u5931\u4FE1",e("broken")]].map(([n,s])=>`<div class="metric"><span>${n}</span><div><b>${Je(s)}</b></div></div>`).join("")}function v0(i){let t=i.world.meta.winner;return`<div class="commemoration">
    <small>${i.training?"\u6F14\u7FD2\u5B8C\u6210":"\u9060\u5F81\u7B2C "+Je(Od(i))+" \u5929"}\u3000/\u3000${Gt(ke)}</small>
    <h2>\u96F2\u5CAC\uFF0C<br>\u4EBA\u985E\u7684\u65B0\u5BB6\u3002</h2>
    ${F("captain",t,"\u9996\u4F4D\u8457\u9678\u3000"+ee(i,t)+" \u2197","ghost")}
  </div>`}function y0(i){let t=i.world.meta,e=t.winner,n=e===i.me.id,s=i.world.players,r=i.world.estates.filter(u=>u.owner).length,o=s.find(u=>u.id===e),a=i.state.relationships.filter(u=>u.actor===e||u.other===e),l=a.find(u=>u.actor===e),c=a.find(u=>u.other===e),h="";return!n&&c?.helps?h="\u4F60\u66FE\u6551\u904E\u9019\u4F4D\u958B\u62D3\u8005 "+c.helps+" \u6B21\u3002":!n&&l?.helps&&(h="\u9019\u4F4D\u958B\u62D3\u8005\u66FE\u5728\u5371\u6025\u6642\u51FA\u624B\u6551\u4F60\u3002"),!n&&l?.steals&&(h+="\u4F60\u5011\u4E5F\u66FE\u56E0\u80CC\u53DB\u6C7A\u88C2\u3002"),!n&&l?.kills&&(h+="\u4F60\u7684\u98DB\u8239\u66FE\u88AB\u5C0D\u65B9\u64CA\u6BC0 "+l.kills+" \u6B21\u3002"),`<div class="eyebrow">${i.training?"\u6F14\u7FD2\u7D50\u679C":ln?"\u500B\u4EBA\u7D50\u5C40":"\u5168\u670D\u7D50\u5C40"}\u3000/\u3000${Gt(ke)}</div>
    <h2>${n?"\u4F60\u7387\u5148\u8457\u9678\u4E86":"\u79FB\u5C45\u5730\u5DF2\u78BA\u8A8D"}</h2>
    <p>${ee(i,e)} \u5728\u7B2C ${Je(Od(i))} \u5929\u964D\u843D\u96F2\u5CAC\u3002\u5EA7\u6A19\u5DF2\u50B3\u56DE\u6BCF\u8258\u8239\uFF0C\u9019\u6B21\u9060\u5F81\u5230\u6B64\u7D50\u675F\u3002</p>
    ${h?`<p class="note">${h}</p>`:""}
    <div class="summaryGrid">${Dt("\u53C3\u8207\u8239\u9577",s.length+" \u4EBA")}${Dt("\u4EBA\u985E\u9818\u5730",r+" \u9846")}
      ${Dt("\u6551\u63F4\u884C\u52D5",Je(s.reduce((u,d)=>u+(d.history?.helps||0),0))+" \u6B21")}
      ${Dt("\u6467\u6BC0\u98DB\u8239",Je(s.reduce((u,d)=>u+d.kills,0))+" \u8258")}</div>
    ${i.memorial?Dn(`<b>\u958B\u62D3\u8005\u7D00\u9304</b>${Dt("\u904A\u73A9\u6642\u6578",Us(o?.played||0))}
      ${Dt("\u6301\u6709\u9818\u5730",Je(o?.lands||0)+" \u9846")}${Dt("\u516C\u958B\u5931\u4FE1",Je(o?.broken||0)+" \u6B21")}`):Dn(`<b>${n?"\u4F60\u7684\u822A\u884C\u7D00\u9304":"\u4F60\u6700\u9060\u62B5\u9054 "+Gt(i.me.best)}</b>
      ${Dt("\u904A\u73A9\u6642\u6578",Us(s.find(u=>u.id===i.me.id)?.played||0))}
      ${Dt("\u91CD\u5EFA\u98DB\u8239",i.me.deaths+" \u6B21")}
      ${Dt("\u958B\u62D3\u8005\u7684\u516C\u958B\u5931\u4FE1",Je(o?.broken||0)+" \u6B21")}`)}
    <div class="stack">
      ${!i.memorial&&e!==i.me.id?F("shared",e,"\u6211\u548C\u958B\u62D3\u8005\u7684\u5F80\u4E8B\u3000\u2197","mild"):""}
      ${F("tab","ranking","\u67E5\u770B\u6700\u7D42\u6392\u884C\u699C","main")}
      ${F("tab","events","\u56DE\u9867\u5B87\u5B99\u5EE3\u64AD")}
      ${F("captain",e,"\u67E5\u770B\u958B\u62D3\u8005\u6A94\u6848")}
      ${Ti(i)?F("report","","\u56DE\u9867\u9996\u9818\u6230\u5831"):""}
      ${i.training?`<a href="voyage/" class="mild">\u8FD4\u56DE${jn}</a>`:""}</div>`}var nr={pact:{title:"\u5169\u500B\u4EBA\uFF0C\u4E00\u8258\u5931\u806F\u8239",sub:"\u627F\u8AFE\u5E73\u5206\uFF0C\u9084\u662F\u6263\u4E0B\u6574\u6279\u8CA8\u7269\uFF1F",goal:"\u6253\u958B\u8FD1\u8DDD\u96F7\u9054\u7684\u9080\u8ACB\uFF0C\u518D\u79D8\u5BC6\u5206\u8CA8\u3002\u4F60\u5011\u90FD\u5DF2\u53D7\u640D\uFF0C\u5982\u679C\u5169\u4EBA\u90FD\u7368\u541E\uFF0C\u5C31\u6703\u4E00\u8D77\u7206\u70B8\u3002"},watch:{title:"\u6708\u7403\u7684\u65B0\u4E3B\u4EBA",sub:"\u9818\u4E3B\u8A17\u4ED8\u4E86\u822A\u6E2F\uFF0C\u4F60\u9084\u6703\u4FE1\u5B88\u627F\u8AFE\u55CE\uFF1F",goal:"\u5230\u300C\u661F\u6E2F \u2192 \u5B88\u6E2F\u59D4\u8A17\u300D\u63A5\u4E0B\u9080\u7D04\u3002\u7CBE\u7149\u4E00\u6B21\u6C34\u51B0\uFF0C\u9078\u64C7\u9818\u916C\u6216\u80CC\u53DB\u3002\u5C0D\u65B9\u6709\u80FD\u529B\u51FA\u8CC7\u61F8\u8CDE\u3002"},raid:{title:"\u6700\u5F8C\u4E00\u500B\u5EA7\u4F4D",sub:"\u5148\u806F\u624B\u7834\u76FE\uFF0C\u518D\u8207\u968A\u53CB\u722D\u596A\u751F\u9084\u5E2D\u4F4D\u3002",goal:"\u5169\u540D\u96FB\u8166\u8239\u9577\u5DF2\u5728\u96C6\u7D50\u3002\u52A0\u5165\u5F8C\u5C01\u8259\u8FCE\u6230\uFF0C\u5148\u770B\u968A\u53CB\u7684\u516C\u958B\u5206\u5DE5\u3002\u7834\u76FE\u5F8C\u53EA\u80FD\u6709\u4E00\u4EBA\u751F\u9084\u3002"},ambush:{title:"\u505C\u706B\u662F\u5047\u6D88\u606F",sub:"\u5728\u5BCC\u7926\u5E36\u53CD\u64CA\u3001\u6436\u6551\u8239\u8CA8\u6216\u9003\u96E2\u3002",goal:"\u6D77\u76DC\u5DF2\u767C\u51FA\u505C\u706B\u8A0A\u865F\u3002\u9032\u5165\u5C04\u7A0B\u5F8C\u8ACB\u7559\u610F\u8B77\u76FE\u3001\u51B7\u537B\u548C\u5C0D\u65B9\u706B\u529B\u3002\u64CA\u6BC0\u5C0D\u65B9\u5F8C\u8981\u89AA\u81EA\u6253\u6488\uFF0C\u624D\u80FD\u904B\u56DE\u661F\u6E2F\u3002"},convoy:{title:"\u9ED1\u76D2\u7684\u4EE3\u50F9",sub:"\u8B77\u822A\u53EF\u4EE5\u4FDD\u547D\uFF0C\u4E5F\u53EF\u80FD\u5F15\u72FC\u5165\u5BA4\u3002",goal:"\u56DE\u6536\u65B9\u821F\u9ED1\u76D2\uFF0C\u7559\u610F\u8B77\u822A\u9080\u8ACB\u3002\u7B2C 20 \u79D2\u6709\u8108\u885D\uFF0C\u7A69\u5B9A\u5F8C\u7ACB\u523B\u9001\u5F80\u706B\u661F\u3002\u4F60\u4E5F\u53EF\u4EE5\u653E\u68C4\u8B77\u822A\uFF0C\u7368\u5F97\u5831\u916C\u3002"},finish:{title:"\u6700\u5F8C\u4E00\u6B21\u964D\u843D",sub:"\u548C\u4E00\u8258\u96FB\u8166\u98DB\u8239\u7AF6\u901F\uFF0C\u6436\u5148\u628A\u5EA7\u6A19\u50B3\u56DE\u3002",goal:"\u5728\u661F\u5716\u9078\u64C7\u96F2\u5CAC\u6B96\u6C11\u5730\uFF0C\u555F\u822A\u5F8C\u5C0D\u624B\u6703\u8FFD\u4E0A\u4F86\u3002\u62B5\u9054\u5F8C\u9084\u8981\u6309\u300C\u964D\u843D\u79FB\u5C45\u5730\u300D\uFF0C\u53EA\u6709\u7B2C\u4E00\u4EBA\u7372\u52DD\u3002"},mercy:{title:"\u4ED6\u7684\u9322\uFF0C\u4F60\u7684\u61F8\u8CDE",sub:"\u6551\u904E\u4ED6\uFF0C\u4ED6\u537B\u7368\u541E\u3002\u8CE0\u511F\u5165\u5E33\u5F8C\u8981\u539F\u8AD2\u55CE\uFF1F",goal:"\u4F60\u6551\u904E\u767D\u9BE8\uFF0C\u4ED6\u537B\u5E36\u8D70\u6574\u8259\u8CA8\u3002\u73FE\u5728\u4ED6\u532F\u4F86 36 \u7269\u8CC7\u3002\u6253\u958B\u5C0D\u65B9\u7684\u8239\u9577\u8CC7\u6599\uFF0C\u53EF\u4EE5\u539F\u8AD2\u4ED6\uFF0C\u4E5F\u53EF\u4EE5\u7528\u9019\u7B46\u9322\u61F8\u8CDE\u4ED6\u3002"},ice:{title:"\u88C2\u6F6E\u738B",sub:"\u6253\u7834\u8B77\u76FE\u5F8C\uFF0C\u8A18\u5F97\u8DDF\u968A\u53CB\u4EA4\u63DB\u5D17\u4F4D\u3002",goal:"\u5169\u4F4D\u96FB\u8166\u8239\u9577\u5728\u7B49\u4F60\u5C01\u8259\u3002\u6BCF\u6B21\u7834\u76FE\u5F8C\uFF0C\u525B\u624D\u63A5\u76FE\u6216\u958B\u70AE\u7684\u4EBA\u90FD\u8981\u63DB\u5D17\u3002"},brood:{title:"\u6C38\u591C\u6BCD\u5DE2",sub:"\u56DB\u4EBA\u7834\u4E09\u5C64\u76FE\uFF0C\u652F\u63F4\u4E0D\u53EF\u5C11\u3002",goal:"\u4F60\u8207\u4E09\u540D\u96FB\u8166\u8239\u9577\u5408\u4F5C\u3002\u6BCF\u8F2A\u90FD\u8981\u6709\u4EBA\u63A5\u76FE\u3001\u70AE\u64CA\u548C\u652F\u63F4\uFF0C\u5718\u968A\u5171\u6709\u516B\u683C\u80FD\u6E90\u3002"},whale:{title:"\u6DF1\u6DF5\u5DE8\u9BE8",sub:"\u914D\u5408\u4E03\u540D\u96FB\u8166\uFF0C\u4F9B\u80FD\u591A\u4E00\u683C\u4E5F\u6703\u53D7\u50B7\u3002",goal:"\u5B88\u4F4F\u4F9B\u80FD\u4E0A\u9650\uFF0C\u53C3\u8003\u968A\u53CB\u7684\u516C\u958B\u627F\u8AFE\u3002\u627F\u8AFE\u53EF\u4EE5\u53CD\u6094\uFF0C\u5BE6\u969B\u6578\u503C\u8981\u5230\u56DE\u5408\u7D50\u675F\u624D\u77E5\u9053\u3002"}},_0=i=>typeof i=="string"&&Object.hasOwn(nr,i)?i:"",b0=i=>["raid","ice","brood","whale"].includes(i),Bd=i=>"voyage/index.html?training="+i;function M0(i){let t=Object.entries(nr),e=([n,s])=>`<a class="lesson ${i.training===n?"again":""}" href="${Bd(n)}">
     <b>${i.training===n?"\u91CD\u4F86\u3000":""}${s.title}\u3000\u2197</b><span>${s.sub}</span></a>`;return`<p>\u9019\u88E1\u7684\u8239\u9577\u7531\u96FB\u8166\u64CD\u63A7\u3002\u6BCF\u6B21\u6F14\u7FD2\u90FD\u6709\u81EA\u5DF1\u7684\u5B87\u5B99\u548C\u8CC7\u6E90\uFF0C\u4E0D\u8A08\u5165${jn}\u3002\u91CD\u65B0\u6574\u7406\u3001\u96E2\u958B\u6216\u65B7\u7DDA\u6703\u91CD\u8A2D\u6F14\u7FD2\u3002</p>
    <div class="lessonGrid">${t.slice(0,7).map(e).join("")}</div>
    <h3>\u9AD8\u96E3\u5EA6\u9996\u9818</h3><div class="lessonGrid">${t.slice(7).map(e).join("")}</div>
    <div class="stack">${i.training?`<a class="main" href="voyage/">\u8FD4\u56DE${jn}\u3000\u2192</a>`:F("close","","\u8FD4\u56DE","secondary")}</div>`}function Z_(i){let t=i.me,e=i.training,n=[...i.book.values()].sort((s,r)=>r.seq-s.seq);if(b0(e))return Ti(i)?.text;if(e==="pact")return n.find(s=>s.kind==="betray"||s.kind==="trust"||s.kind==="loss")?.text;if(e==="watch")return n.find(s=>s.kind==="betray"||s.kind==="trust")?.text;if(e==="mercy"){let s=n.find(r=>r.kind==="mercy"||r.kind==="bounty"||r.actor===2&&r.kind==="help");if(s)return s.text}if(e==="convoy"&&i.world.box?.paid===t.id)return"\u65B9\u821F\u9ED1\u76D2\u5DF2\u9001\u9054\uFF0C\u916C\u52DE\u7D50\u6E05\u3002";if(e==="ambush"&&t.kills)return"\u5DF2\u64CA\u6BC0\u6D77\u76DC\u3002\u8D81\u6B98\u9AB8\u9084\u5728\uFF0C\u76E1\u5FEB\u6253\u6488\u4E26\u56DE\u6E2F\u4EA4\u8CA8\u3002";if(t.deaths)return"\u9019\u8D9F\u98DB\u884C\u5DF2\u640D\u6BC0\uFF0C\u4F60\u53EF\u4EE5\u91CD\u5EFA\u98DB\u8239\uFF0C\u6216\u91CD\u9078\u6F14\u7FD2\u3002"}function S0(i){let t=i.training;if(!t||i.world.meta.winner||i.me.paired||i.me.raid&&i.state.raid?.stage!=="gather")return"";let e=nr[t],n=Z_(i),s=t==="watch"&&!n&&!i.state.watch.some(r=>r.signed);return`<section class="exercise"><div class="brief">
      <strong>\u6F14\u7FD2\u3000/\u3000${e.title}</strong>${F("lessons","","\u9078\u55AE","ghost")}</div>
      <p>${n||e.goal}</p>
      ${t==="mercy"?F("captain",2,n?"\u56DE\u9867\u8207\u767D\u9BE8\u7684\u7D93\u6B77":"\u67E5\u770B\u767D\u9BE8\u7684\u8CE0\u511F","mild"):""}
      ${s?F("watchList","","\u67E5\u770B\u5B88\u6E2F\u59D4\u8A17","mild"):""}
      ${n?`<div class="responses"><a href="${Bd(t)}" class="mild">\u518D\u4F86\u4E00\u6B21</a>
        <a href="voyage/" class="secondary">${jn} \u2197</a></div>`:""}</section>`}function A0(i,t,e){let n=e/i<102&&i>3,s=Math.ceil(i/2),r=n&&t>=s,o=n?r?i-s:s:i,a=r?t-s:t,l=o===1?.5:a/(o-1),c=o===1?.5:o===2?.29:o===3?.191:Math.min(.16,.55/o),h=c+(1-2*c)*l,u=n?r?.805:.605:.718+.057*Math.sin(Math.PI*l);return{x:h,y:u,split:n,count:o,back:r}}function E0(i,t){let e=i.state.raid,n=i.me,s=e.stage==="duel",r=e.stage==="gather",o=e.members.filter(h=>h.live),a=o.map((h,u)=>{let d=A0(o.length,u,t),f=h.id===n.id,p=s&&["shot","pierce"].includes(i.orders.move)&&i.orders.target===h.id,x=f&&s?er[i.orders.move]||"":s?"":Rs[h.role]||"",m=`<b>${f?"\u4F60 \xB7 ":""}${oe(h.name)}</b><span>${x} ${h.hp}%</span>
      <i style="--hp:${h.hp}%"></i>`;return`<button data-k="${s&&!f?"target":"captain"}" data-v="${h.id}" class="squadTag ${f?"self":""} ${p?"aimed":""}"
      style="top:${100*d.y+(d.split?3:6)}%;left:${d.x*100}%;width:${Math.min(149,Math.floor(t/d.count*.9))}px">${m}</button>`}),l=s?"\u6700\u5F8C\u7684\u9003\u751F\u8259":Zt(e.sector,"boss").title,c=r?"\u7B49\u5F85\u96C6\u7D50\u3000"+o.length+" / 8":s?"\u751F\u9084\u5E2D\u4F4D\u300001":"\u8B77\u76FE "+e.boss+" \u5C64\u3000\xB7\u3000\u9700 "+e.need+" \u96FB";return`<div class="battleHUD"><div><strong>${l}</strong><small>${c}</small></div>
    <div>${ae(e.until)}<small>${r?"\u96C6\u7D50\u6642\u9593":s?"\u6C7A\u9B25":"\u7834\u76FE"}${r?"":" / "+e.round}</small></div></div>
    ${a.join("")}`}function C0(i){let t=i.me;return`<span class="eyebrow">${Gt(t.sector)}\u3000/\u3000${i.state.raid.stage==="duel"?"\u5E2D\u4F4D\u722D\u596A":"\u806F\u5408\u8266\u968A"}</span>${F("showMap","","\u661F\u5716","align")}`}function j_(){let i=new Ft,t=new Ft,e=new Ft,n=Rt(13161944,.28,.54),s=Rt(4412521,.42,.72),r=Rt(13334323,.25,.75),o=Rt(1126995,.11,.6),a=be(16742447,2.8),l=be(16764835,3),c=be(3597823,2.5),h=(u,d,f,p,x=32)=>_t(t,u,0,0,d,f,f,p,x,zt);h(s,.3,3.2,7.5),h(n,3.08,3.32,2.4),h(r,4.05,3.19,1.28),h(s,4.77,2.96,.52),h(o,5.01,2.66,.39);for(let[u,d,f,p]of[[2.54,.065,5.28,c],[2.31,.104,5.31,s],[1.97,.072,5.32,c],[.94,.066,5.34,n],[3.55,.33,1.72,n],[3.64,.18,-1.4,r],[3.91,.38,-3.52,s]])Pe(t,p,0,0,f,u,d);for(let u=0;u<12;u++){let d=Me*u/12,f=Math.sin(d),p=Math.cos(d);$(t,u%2?n:s,3.21*f,3.21*p,.25,.83,1.1,5.7,0,0,-d),u%2===0&&(ue(t,s,[3*f,3*p,-1.55],[8.41*f,8.41*p,-2.1],.28),ue(t,n,[3*f,3*p,.67],[8.41*f,8.41*p,-1.38],.18),$(t,r,7.22*f,7.22*p,-2.1,1.26,2.54,1.33,0,0,-d),$(t,a,7.95*f,7.95*p,-1.31,.87,.46,.28,0,0,-d))}for(let u of[8.75,10.15,11.12])Pe(e,s,0,0,-1.45,u,.39),Pe(e,a,0,0,-1.13,u,.112);for(let u=0;u<60;u++){let d=u*Me/60,f=Math.sin(d),p=Math.cos(d);$(e,u%5===0?r:n,9.99*f,9.99*p,-1.46,.81,u%5===0?4:2.9,u%5===0?2.15:1.32,0,0,-d),u%5===0?$(e,l,10.86*f,10.86*p,-.28,.55,.83,.21,0,0,-d):$(e,r,9.41*f,9.41*p,-.78,.48,.82,.17,0,0,-d)}return Te(t,!1),Te(e,!1),i.add(t,e),Re(i,16740914,38,0,0,-3,.83),Re(i,8388607,7,0,0,5.8,.81),i.run=u=>{e.rotation.z=u*.19,i.rotation.set(.19+.136*Math.sin(u*.32),-.34+.18*Math.cos(u*.29),.14*Math.cos(u*.49))},i}function w0(){let i={tint:{value:new Ct(6277887)},time:{value:0},force:{value:1}},t=new Ee({uniforms:i,transparent:!0,toneMapped:!1,depthWrite:!1,blending:bn,vertexShader:`varying vec3 n,p,point;
      void main(){n=normalize(normalMatrix*normal);vec4 v=modelViewMatrix*vec4(position,1.);
        p=normalize(position);point=-v.xyz;gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec3 n,p,point;uniform vec3 tint;uniform float time,force;
      void main(){
        float fres=pow(1.-clamp(dot(normalize(point),normalize(n)),0.,1.),2.6);
        float stripes=smoothstep(.981,1.,sin(98.*p.y+3.*time));
        float pulse=pow(max(0.,sin(p.y*6.-time*2.7)),13.);
        float amp=fres*.84+stripes*(.055+fres*.52)+.085*pulse;
        gl_FragColor=vec4(tint,force*amp);
      }`}),e=new Ze(new is(1,64,48),t);return e.values=i,e}function K_(i){let t=new Ft;i.add(t);let e=new ni({color:16772829,transparent:!0,depthWrite:!1,toneMapped:!1,blending:bn}),n=e.clone();_t(t,e,0,.5,0,.053,.071,1,7),_t(t,n,0,.5,0,.222,.185,1,8);let s=Re(i,16756571,5,0,1,0,1),r=new P(0,1,0),o=new P;return(a,l,c,h)=>{s.visible=t.visible=h>.01,t.visible&&(t.position.copy(a),o.subVectors(l,a),t.scale.y=o.length(),t.quaternion.setFromUnitVectors(r,o.normalize()),e.color.set(c).lerp(new Ct(16777215),.6),n.color.set(c),e.opacity=h,n.opacity=h*.26,s.material.color.set(c),s.material.opacity=h,s.position.copy(l))}}var T0=new P(0,6,1.3),dh=class{constructor(t){this.v=t;let e=this.scene=new De;e.environment=t.env,e.environmentIntensity=.68;let n=new Ve(16767916,4.1),s=new Ve(6798591,5.4);n.position.set(-32,24,45),s.position.set(53,42,-50),this.heart=new xi(16742491,876,63),this.heart.position.set(0,5,13),this.pod=j_(),this.shield=w0(),this.glow=Re(e,13272063,93,0,5,-27,.69),e.add(this.pod,this.shield,n,s,this.heart,new an(11193599,4864867,1.74));let r=We(8723);this.swarm=new Ft,e.add(this.swarm);let o=Rt(7496798,.88,.24),a=[ki(539,1),ki(9255,2),ki(981,1)];for(let l=0;l<106;l++){let c=ce(this.swarm,a[l%3],o),h=r()*Me,u=29+38*r();c.position.set(u*Math.sin(h),u*Math.cos(h)+5,-21-36*r()),c.scale.setScalar(.23+3.51*r()**4),c.rotation.set(h,r()*Me,0)}Te(this.swarm,!1),this.squad=[]}ship(t){if(!this.squad[t]){let e=Yn(t,!1);this.scene.add(e),this.squad[t]={hull:e,ray:K_(this.scene),shield:w0()},this.scene.add(this.squad[t].shield)}return this.squad[t]}paint(t,e,n){let s=this.v,r=t.state.raid,o=r.stage==="duel",a=r.members.filter(M=>M.live),l=s.sky.prepare(s.renderer,e),c=[r.stage,r.until].join("-");this.last!==c&&(this.change=e,this.last=c);let h=e-this.change,u=this.v.reduce?0:Math.max(0,1-h/.88);l.gaze.value.set(.51+r.sector*.06+.001*e,-.28),l.high.value=.54,l.haze.value=.14,l.planet.value.set(.45*s.aspect,.32,.17),l.mode.value=o?4:r.sector%4+1,l.sunDir.value.set(-1,.24,.17),s.sky.draw(s.renderer);let d=s.camera(48,.5,.5,.5,340);d.position.set(0,0,60),d.lookAt(0,0,0);let f=!1;for(let M=0;M<Math.max(a.length,this.squad.length);M++){let _=this.ship(M),{hull:w,shield:T,ray:v}=_,b=a[M];if(T.visible=!1,v(null,null,0,0),w.visible=!!b,!b)continue;let R=A0(a.length,M,s.w),C=21+Math.sin(.66*e+M)*.44+(R.split&&!R.back?-4:0),D=2*Math.tan(d.fov*Math.PI/360)*(60-C),O=(R.x-.5)*s.aspect*D,V=(.5-R.y)*D+.21*Math.cos(e+M),I=Math.min(.445,s.aspect/R.count*1.48,R.split?.237:.44);w.scale.setScalar(I),w.position.set(O,V,C),w.rotation.set(.6+.053*Math.sin(e+M),Math.atan2(O,C+1),.19*Math.cos(.61*e+M),"YXZ"),w.run(e+M,.53+.16*Math.cos(e+M)),_.id=b.id,f=R.split;let z=b.id===t.me.id;T.position.copy(w.position),T.scale.setScalar(9.82*I),(!o&&b.role==="link"||o&&z&&t.orders.move==="guard")&&(T.visible=!0,T.values.time.value=e,T.values.force.value=1.21)}let p=Math.min(1.13,s.aspect*1.56)*(f?.735:1),x=f?9.15:5.4,m=o?this.pod:n;this.enemy!==n&&(this.enemy?.removeFromParent(),this.enemy=n,this.scene.add(n)),n.parent!==this.scene&&this.scene.add(n),this.pod.visible=o,n.visible=!o,m.scale.setScalar(p*(1-.15*u)),m.position.set(0,x,-4),m.run(e),T0.y=x;let g=o?15818029:[13459455,3521279,15097087,16096583][r.sector%4];this.glow.material.color.set(g),this.glow.material.opacity=.68+Math.sin(e*1.9)*.072+.26*u,this.shield.visible=!o,this.shield.position.copy(m.position),this.shield.scale.setScalar(p*(14.2+.5*r.boss+.19*Math.sin(2.11*e))),this.shield.values.time.value=e,this.shield.values.force.value=.59+.21*r.boss+.45*u,this.shield.values.tint.value.set(r.sector%4===0?14917631:7656959),this.heart.color.set(g),this.heart.intensity=785+223*Math.sin(e*2.42)+1746*u,this.swarm.rotation.z=e*.007;let y=r.resolved;for(let M=0;M<a.length;M++){let _=a[M],w=this.squad[M],T=y?.find(v=>v.id===_.id);if(T?.target&&h<1.17){let v=this.squad.find(b=>b.id===T.target&&b.hull.visible);v&&w.ray(w.hull.position,v.hull.position,16738098,Math.sin(h*2.67))}else if(!o&&_.role){let v=_.role==="fire"?16741954:_.role==="aid"?6029228:5165055,b=_.role==="fire"?Math.pow(.5+.5*Math.sin((e+M)*9),2):.71+.16*Math.sin(e*5+M);w.ray(w.hull.position,T0,v,b)}}s.foreground(this.scene)}};var fh=class{constructor(t){this.prefs=t,this.lastFoot=0,this.nextNote=0,this.chord=0,this.bet=0,this.muted=!1}wake(){if(this.prefs.audio)try{if(!this.ctx){let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.main=e.createGain(),this.main.connect(e.destination),this.main.gain.value=0;let n=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=n.getChannelData(0),r=0;for(let a=0;a<s.length;a++){let l=Math.random()*2-1;r=r*.75+l*.25,s[a]=r}this.buf=n;let o=e.createBufferSource();o.buffer=n,o.loop=!0,this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=180,this.wind=e.createGain(),this.wind.gain.value=0,o.connect(this.filter),this.filter.connect(this.wind),this.wind.connect(this.main),o.start(),this.tones=[];for(let a of[46,91.7,137.58]){let l=e.createOscillator();l.type="sine",l.frequency.value=a;let c=e.createGain();c.gain.value=0,l.connect(c),c.connect(this.main),l.start(),this.tones.push({wave:l,amp:c,f:a})}}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.volume()}catch{this.muted=!0}}volume(){if(!this.ctx||this.muted)return;let t=this.prefs.audio&&!document.hidden?this.prefs.volume*.51:0;this.main.gain.setTargetAtTime(t,this.ctx.currentTime,.046)}tone(t,e,n,s=0,r=t,o="sine",a=.016){let l=this.ctx;if(!l||!this.prefs.audio||this.muted)return;let c=l.createOscillator(),h=l.createGain(),u=l.currentTime+s,d=u+Math.max(.03,e);c.type=o,c.frequency.setValueAtTime(t,u),c.frequency.exponentialRampToValueAtTime(Math.max(1,r),d),h.gain.setValueAtTime(5e-5,u),h.gain.exponentialRampToValueAtTime(Math.max(n,1e-4),u+a),h.gain.exponentialRampToValueAtTime(4e-5,d),c.connect(h),h.connect(this.main),c.start(u),c.stop(d+.02)}noise(t,e,n){let s=this.ctx;if(!s||!this.prefs.audio||this.muted)return;let r=s.currentTime,o=s.createBufferSource(),a=s.createBiquadFilter(),l=s.createGain();o.buffer=this.buf,a.type="lowpass",a.frequency.value=e,l.gain.value=n,l.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(a),a.connect(l),l.connect(this.main),o.start(r),o.stop(r+t)}play(t){switch(t){case"tap":this.tone(487,.073,.097,0,382);break;case"ring":this.tone(586,.177,.145,0,884),this.tone(1174,.33,.087,.076);break;case"warp":case"rift":this.tone(44,1.6,.25,0,190),this.tone(91,1,.19,.14,660),this.noise(1.44,1171,.48);break;case"launch":this.tone(81,.8,.26,0,26),this.tone(120,.7,.14,.05,53),this.noise(1.37,1600,1.43);break;case"guard":this.tone(506,.37,.14,0,82,"triangle");break;case"supply":case"scan":case"dock":[369.99,493.88,739.99].forEach((e,n)=>this.tone(e,.39,.118,.08*n));break;case"impact":case"wreck":this.noise(.81,2113,1.29),this.tone(127,.76,.37,0,19,"triangle");break;case"danger":for(let e=0;e<2;e++)this.tone(313,.218,.121,e*.24,224,"triangle");break;case"approach":this.tone(370,.58,.12,0,261);break;case"finish":[293.66,369.99,440,587.33,739.99,880].forEach((e,n)=>this.tone(e,1.64,.124,.124*n));break;default:this.tone(635,.113,.063)}}update(t,e){if(!this.ctx||this.muted||!this.prefs.audio)return;let n=this.ctx.currentTime;if(this.bet>n)return;this.bet=n+.063;let s=e?null:t?.self,r=s?.phase,o=r==="ascend"?.65+s.engine*.35:r==="ground"?s.car?.31:.19:r==="cruise"?s.boost?.59:.33:r==="land"?s.guard?.5:.22:.063;this.filter.frequency.setTargetAtTime(r==="ground"?s.car?412:1356:r==="ascend"?720:s?.boost?728:360,n,.15),this.wind.gain.setTargetAtTime(Math.min(.55,o*o*.8),n,.15);let a=r==="cruise"?.6+s.speed*.015:r==="ascend"?1+s.engine:r==="ground"?s.car?.6+s.speed*.071:.22:1;for(let{wave:l,amp:c,f:h}of this.tones)l.frequency.setTargetAtTime(h*a,n,.23),c.gain.setTargetAtTime(o*.057*60/h,n,.16);if(s&&r==="ground"&&!s.car&&s.speed>1.3&&n>=this.lastFoot&&(this.lastFoot=n+Tt(1.67/s.speed,.27,.57),this.noise(.138,494,.294),this.tone(87,.168,.055,0,33)),!e&&this.prefs.music&&n>this.nextNote){this.nextNote=n+3.87;let c=[[110,164.81,246.94,329.63],[98,146.83,220,293.66],[73.42,146.83,185,329.63],[82.41,123.47,185,246.94]][Math.floor(this.chord/2)%4];c.forEach((h,u)=>this.tone(h,8.1,.024+u*.0029,u*.24,h*(u%2?1.003:.996),"sine",1.28)),this.tone(c[this.chord++%4]*2,4.32,.036,1.6)}}};var I0="lw.settings.v1";function R0(){try{return JSON.parse(localStorage.getItem(I0))||{}}catch{return{}}}var ph=class{constructor(){let t=R0();this.sound=new fh({audio:t.audio!==!1,music:t.music!==!1,volume:Number.isFinite(t.volume)?Math.max(0,Math.min(1,t.volume)):.61}),this.button=document.getElementById("sound"),this.reflect(),document.addEventListener("pointerdown",()=>this.wake(),{passive:!0}),document.addEventListener("keydown",()=>this.wake()),document.addEventListener("visibilitychange",()=>this.sound.volume())}wake(){(!this.sound.ctx||this.sound.ctx.state==="suspended")&&this.sound.wake()}reflect(){let t=this.sound.prefs.audio,e=this.button;e.setAttribute("aria-pressed",t),e.title=t?"\u95DC\u9589\u97F3\u6548":"\u958B\u555F\u97F3\u6548",e.setAttribute("aria-label",e.title),e.innerHTML=Sf(t?"audio":"silent")}toggle(){let t=this.sound.prefs;t.audio=!t.audio;try{localStorage.setItem(I0,JSON.stringify({...R0(),audio:t.audio}))}catch{}this.wake(),this.sound.volume(),this.reflect(),this.play("ring")}play(t){document.hidden||this.sound.play(t)}tick(t,e){let n=t?.job,s=!!n&&["jump","rift","go"].includes(n.type);this.sound.update({self:{phase:s?"cruise":"cabin",speed:n?.route?39:13,boost:!!n?.route}},e)}observe(t,e){let n=t?.me,s=e?.me;if(!(!n||!s||document.hidden)){if(!t.meta.winner&&e.meta.winner)return this.play("finish");if(s.rebuild&&!n.rebuild)return this.play("wreck");if(s.hp<n.hp)return this.play("impact");if(e.raid?.me&&t.raid?.me&&e.raid.stage!==t.raid.stage)return this.play(e.raid.stage==="duel"?"danger":"launch");if(e.raid?.me&&e.raid.round!==t.raid?.round)return this.play("guard");if(s.job?.route&&n.job?.start!==s.job.start)return this.play("warp");if(s.job?.route?.hits>n.job?.route?.hits)return this.play("ring");if(s.paired&&!n.paired)return this.play("approach");if(n.job&&!s.job||s.site!==n.site)return this.play("dock");if(s.cargo>n.cargo||s.core>n.core)return this.play("supply");if(s.scanUntil>n.scanUntil)return this.play("scan");if(s.shield>n.shield)return this.play("guard");s.shoot>n.shoot&&(this.sound.noise(.31,1600,.8),this.sound.tone(369,.25,.34,0,44,"triangle"))}}};function P0(i,t){let{times:e,players:n,...s}=t,r=i.players;if(n.length||e.length){let o=new Map(r.map(a=>[a.id,a]));for(let a of n)o.set(a.id,a);for(let[a,l]of e){let c=o.get(a);c&&o.set(a,{...c,played:l})}r=[...o.values()],n.length&&r.sort((a,l)=>l.sector-a.sector||a.id-l.id)}return{...i,...s,players:r,type:"world"}}var mh=["q","w","e","a","s","d","z","x","c"],kd=i=>({x:i%3-1,y:1-Math.floor(i/3)});var L0={fuel:{name:"\u71C3\u6599",short:"\u6CB9",amount:5,limit:100},power:{name:"\u96FB\u529B",short:"\u96FB",amount:8,limit:100},cargo:{name:"\u8CA8\u7269",short:"\u8CA8",amount:7,limit:120}};function D0(i,t){let e=kd(i.heading),n=i.settle-i.when,s=n>0?Math.max(0,Math.min(1,(t-i.when)/n)):1,r=s*s*(3-2*s),o=n>0?6e3*s*(1-s)/n:0;return{x:i.x+(e.x-i.x)*r,y:i.y+(e.y-i.y)*r,vx:(e.x-i.x)*o,vy:(e.y-i.y)*o}}var gh=21.6,N0=.069;function Q_(i){let t=[];for(let e of i.route.waves){let n=[],s=0;for(let[r,o]of e.lanes.entries()){let a=kd(r),l=a.x*gh,c=a.y*gh;o==="rock"?n.push({x:l,y:c,shape:(r+s)%6,radius:6.1+r%4*.47,rot:e.at%32,spin:.11+r*.024}):o&&(t.push({x:l,y:c,distance:(e.at-i.start)*N0,kind:o==="cargo"?"slip":o==="power"?"charge":"fuel",rocks:s?[]:n}),s++)}}return t}var xh=class{constructor(t){this.v=t;let e=this.scene=new De;e.environment=t.env,e.environmentIntensity=.69,this.sun=new Ve(16772820,3.7),this.sun.position.set(-.56,.75,.33),this.light=new xi(3840511,82,40),e.add(this.sun,this.light,new an(13167871,6780053,1.08)),this.ship=Yn(0),e.add(this.ship),this.ship.setParts(["tank","cell"]),Mi("surface",!0).then(n=>{this.lanes=new ro(this.scene,n)}).catch(()=>{})}paint(t,e){let n=t.me.job,s=n.route,r=t.now(),o=this.v,a=o.sky.prepare(o.renderer,e),l=Tt(r-n.start,0,n.end-n.start),c=l/(n.end-n.start);this.id!==n.start&&(this.id=n.start,this.objects=Q_(n),this.ship.setParts([{rail:"lab",armour:"armour",survey:"scan",saver:"miner"}[t.me.rig]||"tank","cell"]));let h=D0(s,r),u=h.x*gh,d=h.y*gh,f={x:u,y:d,distance:l*N0,cursor:Math.max(0,s.gate*2-1)};if(a.gaze.value.set(t.me.sector*.31+.0011*u,t.me.sector*.071+d*.0016),a.sunDir.value.set(-.66,.7,.35),a.high.value=.42,a.warp.value=o.reduce?.15:.6,!t.me.sector&&c<.45){let y=1.4-c*2.81;a.worldPos.value.set(.21,-y-.137-c*1.31,y),a.crisis.value=.87}let p=n.type==="rift";p||(a.planet.value.set(-.19*Math.min(1.9,o.aspect)-u*.002,.195-d*.001,.048+.24*c**3),a.mode.value=n.sector%4+1),o.sky.draw(o.renderer),p&&t.sky.lens.draw(o,e,.5,.59,.51+c*1.27),this.lanes?.update(e*.93,f,this.objects);let x=this.ship,m=o.camera(o.vertical?73:64,.5,.5,.25,1850);x.position.set(u,d,0),x.scale.setScalar(o.vertical?.52:.6),x.rotation.set(.1*h.vy,-.16*h.vx,-.37*h.vx,"YXZ"),x.run(e,1.16+Math.hypot(h.vx,h.vy)*.21),this.light.position.set(u,d-4,5);let g=o.vertical?32:26;m.position.set(u*.82-h.vx*1.4,d*.85+5-h.vy*.78,g),m.lookAt(u*.77,d*.77+2,-36),m.rotateZ(-h.vx*.02),o.foreground(this.scene)}};function U0(i){let t=i.me.job,e=t.route,n=e.gate,s=e.waves[n];return`<div class="instrument">
    <b>${t.type==="rift"?"\u88C2\u9699\u7A7F\u8D8A":"\u8E8D\u9077\u822A\u9053"}\u3000\u2192\u3000${Gt(t.sector)}</b>
    <span>${s?"\u88DC\u7D66\u74B0 "+(n+1)+" / 6\u3000"+ae(s.at):"\u96E2\u958B\u822A\u9053"}</span>
    <small>${e.last||"\u7DAD\u6301\u4E2D\u592E\u53EF\u5B89\u5168\u901A\u904E"}</small></div>
    ${s?`<div class="stick">${s.lanes.map((r,o)=>{let a=L0[r],l=a?a.short+"+"+a.amount:r==="rock"?"\u9695\u77F3":o===4?"\u4E2D\u592E":"\xB7";return`<button data-k="lane" data-v="${o}" class="lane ${r}" aria-pressed="${e.heading===o}">
        <small>${mh[o].toUpperCase()}</small><b>${l}</b></button>`}).join("")}</div>`:""}`}function F0(i){let t=i.me.job,e=t.route;return`<div class="brief"><div class="eyebrow">${Gt(t.sector)}\u3000/\u3000\u98DB\u884C\u4E2D</div>${ae(t.end)}</div>
    <h2>${fn(t.sector)}</h2>
    <p>\u9EDE\u9078\u756B\u9762\u4E0A\u7684\u4E5D\u5BAE\u683C\uFF0C\u6216\u7528\u5C0D\u61C9\u6309\u9375\u9078\u64C7\u822A\u9053\u3002\u98DB\u8239\u9700\u8981\u6642\u9593\u8F49\u5411\uFF0C\u901A\u904E\u6BCF\u4E00\u7D44\u88DC\u7D66\u74B0\u5F8C\u6703\u81EA\u52D5\u8FD4\u56DE\u4E2D\u592E\u3002</p>
    <div class="section">${Dt("\u4E2D\u592E\u5B89\u5168\u822A\u9053","S")+Dt("\u7DA0\u74B0 \xB7 \u71C3\u6599","+"+e.earned.fuel)+Dt("\u85CD\u74B0 \xB7 \u96FB\u529B","+"+e.earned.power)+Dt("\u91D1\u74B0 \xB7 \u8CA8\u7269","+"+e.earned.cargo)}</div>
    <div class="section">${Dt("\u6210\u529F\u7A7F\u74B0",e.hits+" / 6")+Dt("\u64E6\u649E\u9695\u77F3",e.impacts+" \u6B21")}</div>
    <p class="note">\u649E\u64CA\u640D\u50B7 ${i.me.rig==="armour"?9:14} \u8239\u6BBC\u3002${t.type==="rift"?"\u88C2\u9699\u7684 37% \u901A\u904E\u7387\u53E6\u8A08\u3002":"\u7559\u5728\u4E2D\u592E\u4E0D\u6703\u53D7\u50B7\u3002"}</p>
    <div class="stack">${F("showMap","","\u6253\u958B\u661F\u5716")}</div>`}var t3=`  uniform vec2 size;

  const float PI=3.14159265;
  float hash(vec2 v){
    vec3 p=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float noise(vec2 v){
    vec2 c=floor(v),w=fract(v);
    w=w*w*(3.-2.*w);
    return mix(mix(hash(c),hash(c+vec2(1,0)),w.x),mix(hash(c+vec2(0,1)),hash(c+1.),w.x),w.y);
  }
  float grains(vec2 v){
    return .5*noise(v)+.26*noise(v*2.27)+.15*noise(v*4.8)+.09*noise(v*10.7);
  }
  vec3 disk(float r,vec2 bearing,float pass){
    float a=atan(bearing.y,bearing.x);
    float k=log(r)*6.7;
    float swirl=grains(vec2(a*2.+1.3*k,k));
    float gas=grains(vec2(k*6.+(swirl-.5)*1.6,sin(a)*2.+k*.4));
    float fleck=grains(vec2(k*13.+swirl*2.,cos(a+k)*5.));
    float cloud=.21+.97*gas*gas+.78*swirl+.42*fleck;
    float fade=smoothstep(2.94,3.45,r)*(1.-smoothstep(7.4,11.6,r));
    float temperature=clamp(3.15/r,.0,1.);
    float beam=pow(max(.37,1.-.43*bearing.x*sqrt(3.1/r)),-2.5);
    float emission=fade*pow(temperature,1.95)*beam*cloud*cloud*1.46;
    vec3 tint=mix(vec3(1.27,.21,.035),vec3(1.24,.78,.42),temperature*temperature);
    return tint*emission*pass;
  }
  float stars(vec2 point){
    vec2 cell=point*10.5;
    float id=hash(floor(cell)),d=length(fract(cell)-.5);
    return smoothstep(.963,.999,id)*exp(-d*d*55.);
  }
  float force(float u){return 1.5*u*u-u;}
  void main(){
    vec2 screen=gl_FragCoord.xy/size;
    float unit=min(size.x/22.,size.y/15.8);
    vec2 xy=(gl_FragCoord.xy-vec2(.5,.583)*size)/unit;
    vec2 p=mat2(.974,.2266,-.2266,.974)*xy;
    float b=max(length(p),.0001);
    vec2 dir=p/b;
    float plane=.188;
    float next=atan(sin(plane),-dir.y*cos(plane));
    float density=1.,u=0.,v=1./b,dt=.0475,phi=0.;
    vec3 light=vec3(0);
    // Fourth-order radial integration. Interpolate radius at the disk plane.
    for(int j=0;j<216;j++){
      float h=.5*dt;
      float a1=force(u),v2=v+h*a1,a2=force(u+h*v);
      float v3=v+h*a2,a3=force(u+h*v2);
      float v4=v+dt*a3,a4=force(u+dt*v3);
      float un=u+(v+2.*v2+2.*v3+v4)*(dt/6.);
      v+=(a1+2.*a2+2.*a3+a4)*(dt/6.);
      if(phi+dt>next){
        float inv=mix(u,un,clamp((next-phi)/dt,0.,1.));
        if(inv>.081&&inv<.35){
          vec2 bearing=vec2(dir.x*sin(next),cos(next)/cos(plane));
          light+=disk(1./inv,bearing,density);
          float depth=smoothstep(2.94,3.45,1./inv)*(1.-smoothstep(7.4,11.6,1./inv));
          density*=1.-.86*depth;
        }
        next+=PI;
      }
      phi+=dt;u=un;
      if(un>=1.||un<=0.||density<.05)break;
    }
    float outside=smoothstep(2.55,2.64,b);
    float edge=abs(b-2.59808);
    float shine=exp(-edge*33.)*.82+.35*exp(-edge*6.9)+.043*exp(-edge*1.1);
    light+=vec3(1.,.46,.19)*shine*(.57-.38*dir.x);
    float halo=exp(-abs(p.y)*1.7)*smoothstep(2.4,3.8,b)*(1.-smoothstep(7.,13.,b));
    light+=vec3(.145,.041,.016)*halo;
    vec2 bent=dir*(b-5.55/max(b-1.,.01));
    vec3 field=vec3(.0017,.0035,.007)+vec3(.18,.24,.36)*stars(bent);
    vec3 rgb=pow(1.-exp(-(light+field*outside)),vec3(.55));
    float border=smoothstep(0.,.13,min(screen.x,1.-screen.x))*smoothstep(.18,.34,screen.y)*(1.-smoothstep(.84,1.,screen.y));
    gl_FragColor=vec4(rgb,border);
  }`,co=class{constructor(t,e=!0){let n=e?1410:870,s=e?1010:624,r=this.target=new On(n,s,{depthBuffer:!1,stencilBuffer:!1}),o=new De,a=new ii,l=new Ee({vertexShader:Kr,fragmentShader:t3,uniforms:{size:{value:new it(n,s)}},depthWrite:!1,depthTest:!1,toneMapped:!1}),c=ce(o,new Xe(2,2),l);c.frustumCulled=!1;let h=t.getRenderTarget();t.setRenderTarget(r),t.render(o,a),t.setRenderTarget(h),c.geometry.dispose(),l.dispose(),this.scene=new De,this.camera=a;let u=new Ee({vertexShader:Kr,fragmentShader:`varying vec2 pos;
      uniform sampler2D renderMap;uniform vec4 region;
      uniform float time;
      void main(){
        vec2 uv=(pos-region.xy)/region.zw+.5;uv.y+=.083;
        vec4 c=texture2D(renderMap,uv);
        float a=atan(uv.y-.583,uv.x-.5);
        float d=length(uv-vec2(.5,.583));
        c.rgb*=.988+.035*sin(a*4.-time*.77+d*59.);
        gl_FragColor=c;
      }`,uniforms:{renderMap:{value:r.texture},region:{value:new ze},time:{value:0}},transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1});this.u=u.uniforms,ce(this.scene,new Xe(2,2),u).frustumCulled=!1}draw(t,e,n,s,r){this.u.region.value.set(n,s,r*1.392/t.aspect,r),this.u.time.value=e,t.renderer.render(this.scene,this.camera)}};function O0(i,t){return t.reduce?0:i.job?.id==="rift"?Math.pow(1-i.job.left/i.job.total,2):i.flash>0?Math.pow(i.flash/3,2):0}var zd=class{constructor(t){this.screen=t;let e=this.scene=new De;this.cam=new vi(-1,1,.5,-.5,.1,120),this.cam.position.z=7,this.models={},this.promises={},this.key=new Ve(16773084,3.65),this.key.position.set(-.82,.66,.36);let n=new an(13032959,6777464,.149);e.add(n,this.key)}async prepare(t){t==="void"&&!this.lens&&(this.lens=new co(this.screen.renderer,this.screen.highRes()));let e=n=>this.promises[n]||=(async()=>{let s=await Wc(n);this.models[n]=s,s.visible=!1,this.scene.add(s)})();t==="mars"&&await e(t),t==="titan"&&await Promise.all([e("titan"),e("saturn")])}drawModel(t,e,n,s,r){let o=this.models[t];o&&(o.visible=!0,o.scale.setScalar(s),o.position.set(e,n,t==="saturn"?-3:0),o.rotation.set(t==="saturn"?.35:.15,r*.015+(t==="mars"?2.84:.54),t==="saturn"?.316:-.245,"ZXY"))}show(t,e,n,s){let r=this.screen,o=r.vertical,a=r.aspect,l=n?e.node:e.to,c=n?1:Tt(e.distance/Math.max(1,e.length),0,1),h=n?0:e.x*82e-5,u=n?0:e.y*.00108,d=Math.pow(c,2.41),f=o?.71:1,p=Math.max(.001,a),x=(n?0:.013)*Math.sin(s*.116),m=n?0:1-Tt(c*3.47,0,1),g=Math.min(p,1.96);t.spin.value.set(-.215,.22),t.latitude.value=.15,t.gaze.value.set(s*.0016+h,.05+u),t.high.value=l==="void"?.022:l==="echo"?.14:.67,t.sunDir.value.set(-.73,.63,.21);let y=O0(e,r);if(t.warp.value=n?y:e.surge>0?.98:e.boost?.84:e.slip>0?.47:0,e.contact?.key==="flare"&&(t.high.value=1.6+.46*Math.sin(s*4.8)),y>.01&&(t.whiteout.value=y*.13),e.node==="earth"&&!n){let w=1.12-.84*Math.sqrt(1-m);t.crisis.value=1,t.worldPos.value.set(.424+.19*(1-m)-h,-w-.146-(1-m)*.68-u,w)}else if(!n&&m>0){let w=-g*(.54-.17*m)-h,T=-.56+.33*m-u;e.node==="moon"&&t.satellite.value.set(w,T,.29*m),e.node==="haven"&&(t.planet.value.set(w,T,.36*m),t.mode.value=1)}let M=(o?-.31:-.26)*g+x-h;if(l==="moon"){let w=.023+.324*Math.pow(c,3.72),T=(.19-.387*d)*f;t.satellite.value.set(T-h,.237-u+x*.65,w*f)}let _=o?.22:.25;if((l==="haven"||yd(l))&&(t.planet.value.set(n?o?.2:.38:M,(n?_:.208)-u,(n?.519:.065+.295*d)*f),t.mode.value=l==="haven"?1:2+vd.indexOf(l)),l==="echo"&&(t.planet.value.set((o?.19:.41)-h,-.222-u,(n?.294:.175)*f),t.mode.value=3),r.sky.draw(r.renderer),l==="void"&&this.lens&&this.lens.draw(r,s,n?o?.54:.711:.52-h/a,n?o?.751:.58:.646-u,(n?1.24+y*.55:.31+d*.78)*f),l==="mars"||l==="titan"){let w=this.cam;w.left=-a/2,w.right=a/2,w.updateProjectionMatrix();for(let T of Object.values(this.models))T.visible=!1;l==="titan"?(this.drawModel("saturn",n?o?0:.204:M*.69,.232-u,(n?.312:.084+.128*d)*f,s),this.drawModel("titan",n?o?.143:.539:.18*g-h,n?o?.169:-.17:.082-u,(n?.28:.06+.165*d)*f,s)):this.drawModel("mars",n?o?.12:.428:M,n?.207:.129-u,(n?.446:.069+.274*d)*f,s),r.renderer.clearDepth(),r.renderer.render(this.scene,w)}}},vh=class{constructor(t,e){this.v=t,this.planets=new zd(t);let n=this.scene=new De;n.environment=t.env,n.environmentIntensity=.63,this.light=Yc(n),this.light.hemi.intensity=.97,this.light.key.position.set(-60,71,7),this.lanes=new ro(n,e),this.aura=ce(n,new is(1,40,20),new Ee({vertexShader:`varying vec3 n,pt;
      void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);pt=p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 n,pt;
      void main(){float k=1.-abs(dot(normalize(n),normalize(pt)));gl_FragColor=vec4(.13,.62,1.,.043+.77*pow(k,2.3));}`,transparent:!0,depthWrite:!1,blending:bn})),this.wingmen=new Map,this.outposts={},this.streak=new Ft,n.add(this.streak),this.light2=new xi(15753792,380,42),n.add(this.light2),this.light2.position.set(0,4,-54),this.time=0}async ready(t){try{await this.planets.prepare(t)}catch(e){console.warn(e)}}show(t,e,n,s){let r=this.v,o=r.time,a=t.self,l=a.to||a.node,c=a.phase==="station",h=r.vertical;this.id!==a.id&&(this.ship&&this.scene.remove(this.ship),this.ship=Yn(a.id),this.id=a.id,this.scene.add(this.ship));let u=this.ship;u.setParts(a.parts),this.lastWorld!==l&&(this.lastWorld=l,this.ready(l)),this.planets.show(n,a,c,o);for(let p of Object.values(this.outposts))p.visible=!1;for(let p of this.wingmen.values())p.visible=!1;this.lanes.group.visible=!1,this.aura.visible=!1,this.light2.visible=l==="echo",r.aim=null,r.allies=[];let d=["echo","titan","mars","haven"].includes(l),f=s.orbit||0;if(c){let p=l==="void",x=r.camera(h?56:54,h?.54:.693,h?.27:.634,.24,2e3);x.position.set(19*Math.sin(f-.54),5.2+Math.cos(o*.24)*.88,19*Math.cos(f-.54)),x.lookAt(0,0,0),u.rotation.set(.087*Math.cos(o*.29),-.18,.07+Math.sin(o*.42)*.087,"YXZ"),u.position.set(0,Math.sin(o*.96)*.24,0),u.scale.setScalar((h?.27:.452)*(p?.78:1)),u.run(o,.37+.16*Math.cos(o*.45)+O0(a,r)*.94)}else{let p=h?.355:s.close?.65:.512,x=r.camera((h?74:65)+(a.boost?4:0),.5,.515,.26,1700);u.scale.setScalar(p),u.position.set(a.x,a.y,0),u.rotation.set(a.vy*.012,-a.vx*.011,-a.vx*.026,"YXZ");let m=a.surge>0?2:a.boost?1.74:a.guard?.44:.89+(a.slip>0?.4:0);u.run(o,m,a.heat>.84),this.lanes.update(o,a,t.course||[]),a.guard&&(this.aura.visible=!0,this.aura.position.copy(u.position),this.aura.scale.set(4.64,3.22,5.39));let g=r.reduce?0:Tt((a.damage-.58)*.6,0,.47),y=s.close?12.7:18;x.position.set(a.x-a.vx*.107+Math.sin(f)*y+g*Math.cos(o*41),a.y+4.24-a.vy*.082+g*Math.cos(o*37),Math.cos(f)*y),x.lookAt(a.x+a.vx*.1,a.y+1.24,-33),x.rotateZ(-a.vx*.0024),x.updateMatrixWorld();let M=t.course?.[a.cursor];if(M){let _=M.distance-a.distance;r.aim={...Qs(r,M.x,M.y,-_),kind:M.kind,dist:_,dx:M.x-a.x,dy:M.y-a.y,unsafe:M.rocks.some(w=>gn(w.x-a.x,w.y-a.y)<w.radius+2.3)}}for(let _ of t.map){if(_.id===a.id||_.phase!=="cruise"||_.node!==a.node||_.to!==a.to||_.length!==a.length)continue;let w=_.distance-a.distance;if(w<-6||w>420||Math.hypot(_.x-a.x,_.y-a.y,w)<9)continue;if(!this.wingmen.has(_.id)){let v=Yn(_.id,!1);this.scene.add(v),this.wingmen.set(_.id,v)}let T=this.wingmen.get(_.id);T.visible=!0,T.scale.setScalar(.48),T.position.set(_.x,_.y,-w),T.rotation.set(_.vy*.012,-_.vx*.011,-_.vx*.025),T.run(o,_.boost?1.65:.79),r.allies.push({id:_.id,dist:w,name:_.name,...Qs(r,_.x,_.y+3,-w)})}}if(d&&(c||a.distance/a.length>.48)){let p=l==="echo",x=this.outposts[l]||=nh(p);x.parent||this.scene.add(x),x.visible=!0;let m=c?0:Tt((a.length-a.distance)/a.length*2,0,1);x.position.set(c?h?-9:23:17,c?h?9:20:24,-(c?93:137+m*860)),c&&(r.cam.updateMatrixWorld(),x.position.set(h?0:5,h?1:29,-95),r.cam.localToWorld(x.position)),x.rotation.set(.23*Math.cos(o*.131),-.29+Math.sin(o*.19)*.16+(c?f-.54:0),p?-.51:.23,"ZXY"),x.scale.setScalar(c?h?.485:1.08:1.55),x.run(o)}r.foreground(this.scene)}};function e3(){let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#26314c"),e.addColorStop(.49,"#232842"),e.addColorStop(.52,"#070919"),e.addColorStop(.75,"#7a9ebb"),e.addColorStop(1,"#283041"),t.fillStyle=e,t.fillRect(0,0,256,128),t.fillStyle="#b3d9ff",t.fillRect(10,42,55,12),t.fillRect(120,30,46,4),t.fillStyle="#ffeed7",t.fillRect(192,16,17,21),t.fillRect(173,18,9,21);let n=new Bn(i);return n.mapping=Xr,n.colorSpace=Ye,n}var yh=class{constructor(t,e="auto",n=null){this.viewport=n,this.renderer=new kc({canvas:t,alpha:!1,antialias:!0,powerPreference:"high-performance"});let s=this.renderer;s.outputColorSpace=Ye,s.autoClear=!1,s.toneMapping=aa,s.toneMappingExposure=1.03,s.shadowMap.enabled=!0,s.shadowMap.type=$s,s.info.autoReset=!1,this.limit=195e4,this.quality=e,this.resize(),this.cam=new En(38,this.aspect,.1,3e3),this.env=e3(),this.titleScene=new De,this.titleScene.environment=this.env,this.titleScene.environmentIntensity=.84,this.titleLight=Yc(this.titleScene),this.titleShip=Yn(),this.titleScene.add(this.titleShip);let r=this.titleLight.key;r.position.set(-22,16,-8),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:5,far:58}),r.shadow.normalBias=.03,r.shadow.bias=-16e-5,this.titleLight.hemi.intensity=.95,this.titleLight.edge.intensity=1.4,this.titleShip.setParts(["tank","cell"]),this.time=0,this.last="",this.loaded=!1,this.pointerX=0,this.pointerY=0,this.panX=0,this.panY=0}async init(){this.configureTextures();let t=await Mi("earth");this.sky=new $c(t),this.sky.ready.catch(console.warn),this.highRes()&&this.sky.detail(!0).catch(console.warn),this.loaded=!0}loadSurface(){return this.shore||(this.shore=new lh(this)),this.shore.ready}land(t){return t?this.luna||=new tr(this,!0):this.arrival||=new tr(this,!1)}space(){return this.transit||(this.transit=new vh(this,this.shore.data)),this.transit}highRes(){return this.quality==="high"||this.quality==="auto"&&this.w>800&&!matchMedia("(pointer:coarse)").matches}resize(){let t=this.viewport?.clientWidth||innerWidth,e=Math.max(1,this.viewport?.clientHeight||innerHeight);this.w=t,this.h=e,this.aspect=t/e,this.vertical=t/e<.91;let n=this.quality==="high"?37e5:this.quality==="low"?72e4:this.limit;this.dpr=Math.min(devicePixelRatio,2,Math.sqrt(n/(t*e))),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(t,e,!1)}configureTextures(){let t=matchMedia("(pointer:coarse)").matches||this.w<760;this.compact=this.quality==="low"||t&&this.quality!=="high";let e=this.compact?2048:t?4096:8192;Ym(Math.min(this.renderer.capabilities.maxTextureSize,e))}updateQuality(t){this.quality=t,this.resize(),this.configureTextures(),this.sky&&this.sky.detail(this.highRes()).catch(console.warn)}camera(t,e=.5,n=.5,s=.12,r=3500){let o=this.cam;return o.near=s,o.far=r,o.fov=t,o.setViewOffset(this.w,this.h,this.w*(.5-e),this.h*(.5-n),this.w,this.h),o}title(t,e,n){let s=this.titleShip,r=this.vertical,o=this.aspect,a=this.panX=ba(this.panX,this.pointerX,3,n),l=this.panY=ba(this.panY,this.pointerY,3,n),c=Tt(o,1.14,2.06);t.worldPos.value.set(r?.23:c*.323+a*.011,r?.136:-.166-l*.01,r?.35:.633),t.spin.value.set(-.255-e*58e-5,-.13),t.sunDir.value.set(-.91,.52,.025),t.high.value=r?.42:.79,t.gaze.value.set(a*.033+e*95e-5,-l*.023),this.sky.moon&&t.satellite.value.set(r?-.152:.003*c,r?.32:.333,r?.026:.042),s.scale.setScalar(1),s.rotation.set(.038+Math.sin(e*.37)*.024,0,.224+Math.sin(e*.32)*.026),s.position.set(0,.26*Math.sin(e*.53),0);let h=this.camera(r?46:36,r?.557:.695,r?.286:.474),u=r?24.8/Math.max(.4,o):30.7*1.57/c,d=-.93+Math.sin(e*.16)*.085+a*.1;h.position.set(Math.sin(d)*u,u*(.41+.046*Math.sin(e*.31)+l*.08),Math.cos(d)*u),h.lookAt(0,0,0),s.run(e,.78),this.sky.draw(this.renderer),this.foreground(this.titleScene)}foreground(t){this.renderer.clearDepth(),this.renderer.render(t,this.cam)}draw(t,e,n={}){if(!this.loaded)return;let s=this.time+=e,r=this.renderer;r.info.reset(),r.clear();let o=this.sky.prepare(r,s);t?t.self.phase==="land"||t.self.phase==="winner"||t.self.phase==="station"&&t.self.node==="moon"?this.land(t.self.node==="moon").show(t,e,o,n):t.self.phase==="cruise"||t.self.phase==="station"?this.space().show(t,e,o,n):this.shore?.site&&this.shore.show(t,e,o,n):this.title(o,s,e),this.last=t?.self.phase||""}};function Mn(i,t,e,n,s=1,r=0){let o=new zr(e.map(x=>new P(...x))),a=r?28:16,l=8,c=o.computeFrenetFrames(a,!1),h=[],u=[],d=[],f=new P;for(let x=0;x<=a;x++){let m=x/a,g=o.getPointAt(m),y=n*(.004+Math.pow(1-m,.72))*(1+.13*Math.sin(m*Me*r));for(let M=0;M<l;M++){let _=M*Me/l;if(f.copy(g).addScaledVector(c.normals[x],y*Math.cos(_)).addScaledVector(c.binormals[x],y*s*Math.sin(_)),h.push(...f.toArray()),u.push(m,M/l),x<a){let w=x*l+M,T=x*l+(M+1)%l;d.push(w,T,w+l,T,T+l,w+l)}}}let p=new we;return p.setAttribute("position",new Kt(h,3)),p.setAttribute("uv",new Kt(u,2)),p.setIndex(d),p.computeVertexNormals(),ce(i,p,t)}function ci(i,t=0,e=0,n=0){let s=new Ft;return s.position.set(t,e,n),i.add(s),s}var ir=Rt(2235697,.28,.64),Vd=Rt(10321778,.38,.58),SA=be(16756036,3.1),Gd=be(12603647,1.73),n3=Rt(5779523,.33,.51);function i3(i){let t=Td(i),e=i.children[0];e.position.set(0,0,0);let n=ci(e);for(let r=0;r<11;r++){let o=Me*r/11,a=ci(n);a.rotation.z=o,Mn(a,r%2?ir:n3,[[0,2.5,.5],[.27,4,0],[.1,5.5,1.2],[0,6.1,3.1]],.82,1,4),Mn(a,Vd,[[.17,3.4,1.25],[.32,3.21,2.69],[.27,2.74,3.3],[.35,2.13,4.42]],.28);for(let l=0;l<3;l++)qt(a,Gd,.32,3.34+l*.56,1.04+.5*l,.15,.21,.123,8)}Te(n,!1);let s=Re(e,16732197,9,0,.01,4.79,.72);return r=>{t(r),s.material.opacity=.62+.21*Math.cos(r*3.7)}}function s3(i){let t=Rt(2579319,.22,.69),e=Rt(2703442,.28,.66),n=be(7074815,2.8),s=ci(i),r=[],o=[];qt(s,ir,0,0,0,4.1,5.9,2.5,26);for(let a=0;a<8;a++){let l=3.2-a*1.41,c=1-a*.068;qt(s,a%2?t:e,0,l,.11,4.32*c,1.38,2.5*c,19),qt(s,n,0,l-.46,.09,4.2*c,.78,2.47*c,17);for(let h of[-1,1])Mn(s,t,[[h*2.2*c,l,1.22],[h*4*c,l-.44,1.13],[h*(6*c+.6),l+.41,1],[h*7*c,l+2.11,.41]],.7*c)}for(let a of[-1,1]){let l=ci(i,a*3,.1,0);Mn(l,e,[[0,0,0],[3.7*a,-1.1,.8],[7*a,1,2.7],[7.3*a,5.5,3.9]],1.31,.86,5),Mn(l,t,[[6*a,1.6,3.2],[7.7*a,6.1,3.7],[6*a,8.9,4.6],[2.5*a,10.6,6.2]],1.7,.75),Mn(l,Vd,[[6.8*a,2.3,3.41],[4.8*a,3.8,4.27],[4.74*a,6.4,4.93],[3.21*a,7.45,5.05]],.87);for(let c=0;c<8;c++)qt(l,n,(6.71+.78*Math.sin(c*.44))*a,2.5+c*.64,4.39+c*.13,.15,.32,.21,9);Te(l,!1),r.push({s:a,chela:l});for(let c=0;c<5;c++){let h=ci(i,2.3*a,.55-c*.88,.04);Mn(h,c%2?t:e,[[0,0,0],[(5-c*.12)*a,-c*.31,-.1],[(10-c*.66)*a,-2-c*.6,2.4],[(12-c*.64)*a,-6-c*.41,3]],.66-c*.043,.8,3),Te(h,!1),o.push({s:a,i:c,limb:h})}for(let c=0;c<4;c++){let h=.65+c*.724,u=3.21+.61*c;Mn(s,t,[[a*h*.74,2.47,1.2],[a*h,u,1.34],[h*1.4*a,u+1.07,.91],[h*1.27*a,u+3.8,.8]],.65),qt(s,ir,a*h,u-.47,2.16-c*.18,.51,.62,.56),qt(s,n,a*h,u-.37,2.64-c*.18,.32,.34,.33)}}return Te(s,!1),Re(i,3263231,10,0,3,3,.66),a=>{for(let{s:l,chela:c}of r)c.rotation.set(.13*Math.sin(a*1.33+l),l*.2*Math.sin(a*.6),l*.16*Math.sin(a*1.14));for(let{s:l,i:c,limb:h}of o)h.rotation.y=l*.17*Math.sin(a*1.31+c*.56)}}function r3(i){let t=Rt(6824539,.24,.53),e=be(4521924,2.27),n=ci(i),s=[],r=We(937);qt(n,t,0,1.6,.1,6.23,6.47,5.28,30);for(let o=0;o<16;o++){let a=o*Me/16,l=ci(n);l.rotation.y=a,Mn(l,ir,[[0,-2.82,5.2],[0,2.4,5.5],[0,6.9,3.77],[0,9.74,.44]],.89,1,4);for(let u=0;u<6;u++){let d=4.6-u*1.13,f=.28+.45*r();qt(l,(u+o)%3?Gd:e,.64,d,5.23-.13*(d-2)**2,f,.76*f,.96*f,10)}o%2===0&&Mn(l,t,[[0,1.26,4.37],[0,.74,7.24],[.81,.18,9.26],[.9,-2.8,12.69]],1.2);let c=ci(i,Math.sin(a)*4.8,-1.37,Math.cos(a)*4.8),h=6.1+5.4*r();Mn(c,o%3?ir:t,[[0,0,0],[Math.cos(a),-2.85,Math.sin(a)],[1.31,-h*.63,1.34],[-1.35,-h*.8,1.93],[1.74,-h,1.65]],o%3?.35:.65,1,8),qt(c,o%2?e:Gd,1.74,-h,1.65,.22,.43,.22,10),Te(c,!1),s.push(c)}return Te(n,!1),Re(i,12663295,22,0,1.64,4.9,.64),o=>{n.rotation.y=o*.123,n.scale.y=.97+.04*Math.sin(o*1.7),s.forEach((a,l)=>{a.rotation.x=.25*Math.sin(o+l),a.rotation.z=.25*Math.cos(o*1.7+l*2.44)})}}function o3(i){let t=ci(i,-1.41,0,0),e=[],n=ci(i,-5.68,.2,0),s=Rt(2838881,.34,.49),r=Rt(7179672,.33,.47),o=be(16763504,2.6);qt(t,s,.96,.11,0,8.37,4.57,4.37,30),qt(t,r,2.11,-1.52,0,7.01,3.1,4.06,28),qt(t,ir,5.05,-1.77,.01,5.24,1.18,3.9,23),qt(t,s,4.8,.65,0,6.32,3.42,4.46,28);for(let a of[-1,1]){for(let c=0;c<9;c++){let h=8.7-c*1.61,u=Math.sin((c+1)*.32);Mn(t,s,[[h,.63,2*a],[h+.15,2.74,(2.63+u)*a],[h-.52,3.94,(1.65+u)*a],[h-2,4.7,2*a]],.7),qt(t,o,h,-.43,(3.92+.33*u-.31*(c-4)**2/4)*a,.42,.136,.14)}qt(t,ir,5.55,1.16,4.18*a,1.12,.68,.39),qt(t,o,5.67,1.26,4.55*a,.66,.23,.165);let l=ci(i,-1.65,-.87,3*a);Mn(l,s,[[0,0,0],[-1.2,-2,2*a],[-4.3,-4.5,6*a],[-9.64,-6.61,7*a]],1.34,1.57),Mn(l,o,[[0,0,0],[-.07,-2.1,3*a],[-3.2,-4.9,6.6*a],[-9.62,-6.61,7*a]],.125),e.push(l);for(let c=0;c<3;c++)Mn(t,Vd,[[6,-2.7,1.49*a],[7,-3.18,1.7*a],[3,-4.8,2.32*a],[-2-c*2,-4.8-c*.82,3.41*a]],.095);Mn(n,r,[[-5,.3,0],[-6.66,1,a],[-8.81,2.79,a*3.63],[-12,5.8,a*7.3]],1.08,2.21)}return Mn(n,s,[[1,0,0],[-2.8,-.46,.072],[-6,.16,0],[-9,2.91,.2]],2.75,1,6),Te(n,!1),Te(t,!1),Re(i,16746298,6,4.3,1.26,4.68,.73),a=>{e.forEach((l,c)=>l.rotation.x=(c?1:-1)*Math.sin(.84*a)*.48),n.rotation.z=.17*Math.cos(a*1.19)}}function B0(i){let t=new Ft,e=ci(t),n=i%4,s=[i3,s3,r3,o3][n](e);return t.run=r=>{s(r),e.rotation.set(.083*Math.cos(r*.7),n===3?-.67+.18*Math.cos(r*.47):.24*Math.sin(r*.4),n===3?.26+.07*Math.sin(r*.66):.085*Math.sin(r*.59)),e.position.y=.43*Math.sin(r*.89)},t.run(0),t}var a3=`
varying vec2 disk;
void main(){
  disk=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`,l3=`
varying vec2 disk;
uniform float seed;
uniform float time;
uniform float kind;
uniform float rotateY;
uniform float tilt;
uniform sampler2D clouds;
uniform sampler2D rock;
const float tau=6.283185307;
float hash(vec3 p) {
  p=fract(p*.1031);
  p+=dot(p,p.zyx+33.33);
  return fract((p.x+p.y)*p.z);
}
float value(vec3 p){
  vec3 a=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 low=mix(
    vec2(hash(a),hash(a+vec3(0,1,0))),
    vec2(hash(a+vec3(1,0,0)),hash(a+vec3(1,1,0))),f.x);
  vec2 high=mix(
    vec2(hash(a+vec3(0,0,1)),hash(a+vec3(0,1,1))),
    vec2(hash(a+vec3(1,0,1)),hash(a+vec3(1,1,1))),f.x);
  return mix(mix(low.x,low.y,f.y),mix(high.x,high.y,f.y),f.z);
}
float fBm(vec3 p){
  mat3 m=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
  float total=.5*value(p);p=m*p*2.09;
  total+=.27*value(p);p=m*p*2.14;
  total+=.13*value(p);p=m*p*2.22;
  total+=.07*value(p);p=m*p*2.31;
  return total+.03*value(p);
}
vec2 turn(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c)*p;}
vec2 uv(vec3 n){return vec2(atan(n.z,n.x)/tau+.5,asin(clamp(n.y,-1.,1.))*2./tau+.5);}
float bands(float d){
  if(d<1.21||d>1.94)return 0.;
  float q=.33+.38*value(vec3(d*31.,seed,seed))+.17*sin(146.*d+seed);
  q*=smoothstep(1.21,1.29,d)*(1.-smoothstep(1.78,1.94,d));
  q*=1.-.92*smoothstep(1.52,1.54,d)*(1.-smoothstep(1.565,1.58,d));
  return q;
}
void main(){
  vec2 p=disk;
  float radius=length(p);
  float alpha=0.;
  float edge=max(.001,fwidth(radius)*.7);
  vec3 colour=vec3(0.);
  vec3 sun=normalize(vec3(-.72,.69,.37+.26*sin(seed*.23)));
  vec3 air=kind<.5?mix(vec3(1.,.64,.3),vec3(.49,.83,1.),step(.5,fract(seed*.61))):
    kind<1.5?vec3(.46,.78,1.):vec3(.23,.68,1.);
  float turnAxis=.45*sin(seed*.47)+tilt;
  float angle=.21+.16*cos(seed*.6);
  vec3 axis=vec3(turn(vec2(0.,cos(angle)),turnAxis),sin(angle));
  bool rings=kind<.5&&mod(seed,3.)>.5;
  float z=sqrt(max(0.,1.-radius*radius));
  if(radius<1.+edge){
    vec3 n=normalize(vec3(p,z));
    vec3 local=n;
    local.xy=turn(local.xy,-turnAxis);
    local.yz=turn(local.yz,-angle);
    local.xz=turn(local.xz,rotateY+time*(kind<.5?.027:.011)+seed);
    float mu=dot(n,sun),rim=1.-z;
    vec3 lit=mix(vec3(.024,.028,.064),vec3(1.14,1.1,1.03),sqrt(max(mu,0.)));
    vec3 terrain=local*3.6+seed*.93;
    float coarse=fBm(terrain);
    float fine=value(terrain*48.);
    if(kind<.5){
      vec3 gas=mix(vec3(.53,.24,.145),vec3(.86,.69,.56),.5+.5*sin(seed*2.52));
      if(fract(seed*.61)>.5)gas=mix(vec3(.14,.31,.74),vec3(.28,.8,.9),.5+.5*sin(seed));
      float flow=local.y*6.9+coarse*.72;
      float wave=value(vec3(flow*2.3,seed,.31))*.4+value(vec3(flow*7.5,1.,seed))*.31;
      wave+=.08*cos(flow*86.+coarse*11.)+.13*fine;
      vec3 cloud=mix(.64*gas,vec3(1.,.97,.83)*(.42+.58*air),smoothstep(.13,.76,wave));
      float eye=length((local.xy-vec2(.315,-.265))*vec2(3.1,7.7));
      if(local.z>0.)cloud=mix(cloud,.69*gas+vec3(.32,.05,.015),smoothstep(1.,1.37,1.88-eye+.2*wave)*.8);
      colour=cloud*lit;
    }else if(kind<1.5){
      float moon=texture2D(rock,uv(local)).r;
      float ridges=abs(fBm(terrain*1.61+coarse)-.43);
      float seam=1.-smoothstep(.003,.021,ridges);
      vec3 glacial=mix(vec3(.14,.34,.55),vec3(.92,.95,1.),smoothstep(.07,.77,coarse+.21*moon));
      colour=glacial*(.61+.52*moon+.18*fine)*lit*(1.-.47*seam);
      colour+=vec3(.1,.52,.87)*seam*.33;
    }else{
      vec2 q=uv(local);
      float altitude=coarse+.062*fine;
      float ocean=.509+.075*sin(seed*.14);
      float soil=smoothstep(ocean-.009,ocean+.009,altitude);
      vec3 deep=mix(vec3(.014,.11,.285),vec3(.032,.46,.56),smoothstep(ocean-.17,ocean,altitude));
      vec3 grass=mix(vec3(.047,.24,.135),vec3(.42,.46,.18),smoothstep(ocean,ocean+.11,altitude));
      grass=mix(grass,vec3(.52,.4,.275),smoothstep(ocean+.10,ocean+.17,altitude));
      vec3 base=mix(deep,grass,soil);
      base=mix(base,vec3(.85,.91,.96),smoothstep(.79,.91,abs(local.y)+.24*coarse-.136));
      float spec=pow(max(0.,dot(n,normalize(sun+vec3(0.,0.,1.)))),33.)*(1.-soil);
      float veil=texture2D(clouds,q+vec2(seed*.033+time*.0007,.0)).r;
      vec3 surf=mix(base,vec3(.94,.97,1.),smoothstep(.12,.88,veil)*.92);
      colour=surf*lit+.72*spec*(1.-veil);
      colour+=vec3(.13,.34,.66)*pow(rim,1.48)*max(.0,mu);
    }
    if(rings){
      float t=-dot(n,axis)/dot(sun,axis);
      if(t>.001)colour*=1.-.83*bands(length(n+sun*t));
    }
    colour+=air*pow(rim,3.5)*(.49+.51*mu);
    colour+=vec3(.94,.38,.15)*exp(-abs(mu)*19.)*(.065+.13*rim);
    alpha=1.-smoothstep(1.-edge,1.+edge,radius);
  }
  if(radius>1.){
    float light=max(.0,.46+.6*dot(normalize(p),sun.xy));
    float haze=light*exp(-max(0.,radius-1.)*25.)*.72;
    colour=mix(air,colour,alpha);
    alpha=max(alpha,haze);
  }
  if(rings){
    float planeZ=-dot(p,axis.xy)/axis.z;
    vec3 point=vec3(p,planeZ);
    float d=length(point);
    if(radius>1.||planeZ>z){
      float k=bands(d);
      if(k>0.){
        float phase=dot(point,sun);
        float eclipse=phase<0.?smoothstep(.92,1.04,length(point-sun*phase)):1.;
        vec3 ice=mix(vec3(.59,.47,.38),vec3(1.,.95,.87),k)*(.24+.89*eclipse);
        float total=k+alpha*(1.-k);
        colour=mix(colour,ice,k/max(total,.001));
        alpha=total;
      }
    }
  }
  if(alpha<.007)discard;
  gl_FragColor=vec4(colour,alpha);
}
`;function _h(i,t){let e={seed:{value:1},kind:{value:t},time:{value:0},rotateY:{value:0},tilt:{value:0},clouds:i.sky.u.clouds,rock:i.sky.u.moon},n=t===0?4:2.45,s=new Ze(new Xe(n,n),new Ee({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:a3,fragmentShader:l3,uniforms:e}));return s.show=(r,o,a=0,l=0)=>{e.seed.value=r,e.time.value=o,e.rotateY.value=a,e.tilt.value=l,s.visible=!!r},s}function c3(i){let t=i.z/500;return{x:.5+i.x/177+t*.33,y:.48-(i.y+4-i.sector*17%21)*.0097-t*.34}}function Ca(i){return Object.fromEntries(Ns(i).map(t=>[t.id,c3(t)]))}var bh=class{constructor(t){this.game=t,this.host=document.querySelector("#sky"),this.v=new yh(document.querySelector("#universe"),"auto",this.host),this.last=0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches}async init(){let t=this.v;await t.init();let e=t.renderer,n=this.scene=new De;this.cam=new vi(-1,1,.5,-.5,.01,20),this.cam.position.z=5,this.light=new Ve(16773332,3.5),this.light.position.set(-1,1.32,.61),n.add(this.light,new an(11655935,10044501,1.12)),n.environment=t.env,n.environmentIntensity=.46,this.port=_h(t,0),this.ice=_h(t,1),this.biosphere=_h(t,2),n.add(this.port,this.ice,this.biosphere),this.colony=nh(!1),n.add(this.colony),this.creatures=[];let s=this.cluster=new Ft;n.add(s);let r=We(3451);for(let a=0;a<22;a++){let l=new Ze(ki(a+742,3),new Gn({color:a%3===0?13141060:11637626,roughness:.85,metalness:.16,vertexColors:!0})),c=r()*Math.PI*2,h=r()*.91+.28;l.scale.setScalar(a===0?.535:.073+r()*.17),a&&l.position.set(Math.cos(c)*h,Math.sin(c)*h*.53,r()*.92-.46),s.add(l)}this.cluster.rotation.z=.34,this.lens=new co(e,!1),Wc("mars").then(a=>{this.mars=a.clone(),n.add(this.mars)}).catch(()=>{});let o=a=>{requestAnimationFrame(o);let l=a-this.last;if(document.hidden||l<1e3/(this.reduced?15:40))return;this.last=a;let c=this.host.clientWidth,h=this.host.clientHeight;if(!(!h||!c)){if((c!==t.w||h!==t.h)&&t.resize(),!this.game.entered){t.draw(null,Math.min(.063,l*.001));return}this.paint(Math.min(.062,l*.001))}};requestAnimationFrame(o)}paint(t){let e=this.v,n=e.renderer,s=this.cam,r=e.aspect,o=e.time+=t,a=this.game;if(a.landing){this.arrival||(this.arrival=new uh(e)),e.reduce=this.reduced,n.clear(),n.info.reset(),this.arrival.paint(a,o,t);return}if(a.flying){this.corridor||(this.corridor=new xh(e)),e.reduce=this.reduced,n.clear(),n.info.reset(),this.corridor.paint(a,o);return}let l=a.fighting?a.me.sector:a.sector,c=Ca(l),h=this.creatures[l%4]??=B0(l%4);if(a.fighting){this.battle||(this.battle=new dh(e)),e.reduce=this.reduced,n.clear(),n.info.reset(),this.battle.paint(a,o,h);return}this.beast!==h&&this.beast?.removeFromParent(),h.parent!==this.scene&&this.scene.add(h),this.beast=h,h.visible=!0;let u=c.home,d=c.moon,f=c.garden,p=Math.min(1,r*.86);n.clear(),n.info.reset();let x=e.sky.prepare(n,o);x.gaze.value.set(o*41e-5+l*.31,l*.071),x.sunDir.value.set(-.82,.71,.24),x.spin.value.set(-.264+o*45e-5,.097),l||x.worldPos.value.set((u.x-.5)*r,.5-u.y,.098*p),!l&&e.sky.moon&&x.satellite.value.set((d.x-.5)*r,.5-d.y,.047*p),!this.mars&&!l&&(x.planet.value.set((f.x-.5)*r,.5-f.y,.057*p),x.mode.value=4),e.sky.draw(n),this.lens.draw(e,o,c.rift.x,1-c.rift.y,.247*p),s.left=-r*.5,s.right=r*.5,s.updateProjectionMatrix();let m=(g,y,M)=>{let _=c[y];g.position.set((_.x-.5)*r,.5-_.y,0),g.scale.setScalar(p*M)};m(this.cluster,"vein",.073),this.cluster.rotation.y=o*.071,m(this.beast,"boss",.00532),this.beast.run(o),m(this.colony,"echo",.00214),this.colony.rotation.set(.59,o*.048,.48),this.colony.run(o),this.port.show(l,o),this.ice.show(l,o),this.biosphere.show(l,o),l&&(m(this.port,"home",.083),m(this.ice,"moon",.051),m(this.biosphere,"garden",.063)),this.mars&&(this.mars.visible=!l,m(this.mars,"garden",.057),this.mars.rotation.set(-.14,2.45+o*.018,.16)),n.clearDepth(),n.render(this.scene,s)}};var k0=[null,["star","Proxima Cen",217.3934657,-62.6761821,4.244],["star","GJ 15 A",4.6126677,44.0247296,11.619],["star","Wolf 1061",247.5748276,-12.6676866,14.044],["star","GJ 832",323.3912616,-49.0125169,16.192],["star","GJ 273",111.852091,5.225807,19.313],["star","GJ 625",246.3557854,54.3033625,21.11],["star","GJ 514",202.5040424,10.3725387,24.846],["star","61 Vir",199.596455,-18.3157745,27.734],["star","GJ 357",144.0074644,-21.6650634,30.795],["star","GJ 436",175.5505363,26.7030669,31.811],["star","GJ 1265",333.4324675,-17.6870623,33.439],["star","G 261-6",291.07432,75.5558405,34.66],["star","GJ 740",284.4997178,5.902867,36.209],["star","GJ 414 A",167.7745044,30.4451688,38.778],["star","TRAPPIST-1",346.6263919,-5.0434618,40.541],["star","GJ 422",168.9810458,-57.5425629,41.302],["star","ups And",24.1983534,41.4038147,43.723],["star","GJ 480",189.7134226,11.6950708,46.431],["star","HD 86728",150.250054,31.9218216,48.663],["star","HD 238090",183.0886375,54.486153,49.691],["star","tau Boo",206.8134593,17.4571647,51.05],["star","HD 113538",196.233933,-52.4463502,53.104],["star","HD 177565",286.7175787,-37.8122394,55.179],["star","rho CrB",240.2600639,33.3001861,56.97],["star","HD 189567",301.3959616,-67.3237992,58.4],["star","GJ 3998",259.0020507,11.0561751,59.184],["star","HD 154345",255.6524619,47.0855544,59.634],["star","TOI-2540",82.5585484,-42.6979461,62.433],["star","7 CMa",99.171276,-19.2561808,64.612],["star","BD-06 1339",88.2511811,-5.9963378,66.11],["star","TOI-5789",302.7734475,16.1897138,66.725],["star","HD 33564",80.6378979,79.2318488,68.34],["star","nu Oct A",325.3702792,-77.3910853,69.145],["star","HD 90156",155.9801144,-29.645103,71.59],["star","HD 63433",117.4793699,27.3631342,73.07],["star","TOI-4336 A",206.1070129,-40.3373505,73.534],["star","HIP 34222",106.4257786,27.4704132,74.49],["star","HD 1461",4.6762645,-8.0536206,76.495],["star","GJ 9404",184.8472095,28.3827126,77.899],["star","HD 156668",259.4183491,29.228161,79.361],["star","HD 16417",39.2441029,-34.5790905,82.823],["star","HIP 57274",176.1705487,30.9576484,84.35],["star","TOI-5961",349.2160437,5.6958866,85.627],["star","AF Lep",81.7699216,-11.9011752,87.594],["star","HIP 88962",272.3888872,-12.0397752,88.974],["star","HD 176986",285.7739138,-11.044941,90.62],["star","TOI-4616",14.8180883,13.8607948,91.655],["star","GJ 2056",108.0194945,-24.8921008,92.77],["star","HD 218566",347.297417,-2.2611645,94.022],["star","HD 102195",176.4254063,2.8209912,95.69],["star","HD 52265",105.0746449,-5.3668142,97.783],["star","DE CVn",201.7207198,45.5455449,99.551],["star","TOI-406",49.2626428,-42.2441492,101.303],["star","iot Dra",231.2323227,58.9661403,102.179],["star","HD 37124",84.2599947,20.7289784,103.272],["star","TOI-6002",299.6142524,32.2871702,104.457],["star","LP 890-9",64.1309096,-28.3157909,105.772],["star","mu Leo",148.1898673,26.0067142,106.353],["star","HD 197037",309.8869681,42.247593,108.266],["star","HD 23079",54.9281897,-52.9162344,109.129],["star","HR 2562",102.5042716,-60.2486775,110.916],["star","HD 142022 A",242.5481731,-84.2317494,111.807],["star","HIP 948",2.9276336,-39.2304879,113.673],["star","TOI-7166",320.6806363,8.8893975,115.509],["star","HD 20781",50.0139757,-28.7841175,117.323],["star","HD 113337",195.4438496,63.610328,118.003],["star","HD 41004 A",89.9566041,-48.2394189,119.671],["star","GJ 2030",50.8237604,-7.7950429,120.935],["star","HD 169830",276.9561859,-29.8167919,122.65],["star","HD 117618",203.1066418,-47.2719049,123.216],["star","K2-18",172.560141,7.5878315,124.026],["star","HD 31527",73.9096193,-23.2413163,125.398],["star","bet UMi",222.676495,74.155548,126.466],["star","HD 203030",319.7432238,26.2305846,128.017],["star","TOI-1235",152.2182549,69.2766204,129.27],["star","HD 196067",310.4364195,-75.3514992,130.249],["star","HD 175607",285.2742901,-66.1943379,131.54],["star","TOI-5713",208.4587323,52.6027628,133.29],["star","TOI-544",82.2900716,-.3428983,134.104],["star","gam Psc",349.2946794,3.2823664,134.737],["star","HD 20003",46.9090081,-72.3219221,136.436],["star","HD 38529",86.6451363,1.1675866,138.14],["star","TOI-1807",201.2826259,38.9223671,138.869],["star","TOI-789",115.2702252,-71.303764,141.575],["star","HD 28471",66.2875166,-64.0786861,142.353],["star","DS Tuc A",354.9154673,-69.196043,143.712],["star","HD 171238",278.6818389,-28.0727849,146.155],["star","HD 110537",190.7462412,-4.0501059,147.05],["star","HD 15906",38.2712534,-10.352178,148.604],["star","HD 187085",297.3915731,-37.7809929,149.703],["star","nu Oph",269.7566013,-9.7741342,150.719],["star","HD 143105",238.4023547,68.7199779,152.572],["star","PZ Tel",283.2745823,-50.1808952,153.505],["star","gam Lib",233.8818636,-14.789502,154.604],["star","TOI-206",73.7382202,-62.521874,155.728],["star","HD 153950",256.1292826,-43.3103753,158.039],["star","HD 63935",117.9246417,9.3852412,159.731],["star","HD 100777",173.9646303,-4.7555425,161.557],["star","TOI-2094",254.1425333,70.0273157,163.159],["star","HD 27631",64.9392168,-41.9606604,164.012],["star","HD 196050",309.4637796,-60.6347649,165.277],["star","HD 6718",16.9536005,-8.2336165,167.463],["star","HD 185269",294.2987668,28.499514,169.574],["star","UCAC3 113-933",5.2758121,-33.8031679,171.502],["star","HD 5388",13.79903,-47.4067326,173.078],["star","BD+45 564",32.9470485,45.9242187,174.892],["star","HD 167677",274.2067844,-11.4067857,177.187],["star","HD 99109",171.0715576,-1.529761,178.701],["star","TOI-5159",142.7859562,20.0193431,179.969],["star","HD 8535",20.9054804,-41.2701007,180.821],["star","HD 221585",353.2293802,63.1556146,182.17],["star","TOI-797",108.5630862,-74.6030949,183.276],["star","HD 148156",247.0723035,-46.3175085,186.33],["star","HD 165131",271.3444007,-21.6737039,187.3],["star","HD 94771",163.9746776,-35.1145225,188.455],["star","TOI-1130",286.3760037,-41.4376399,190.022],["star","HIP 109384",332.408972,71.313956,192.296],["star","TOI-815",155.8719377,-43.8349248,194.754],["star","TOI-757",187.9948428,-35.5544523,196.809],["star","HD 6860",17.432979,35.620499,199.362],["star","HD 94890",164.1797804,-37.1383035,201.242],["star","K2-141",350.9170464,-1.1891827,201.805],["star","HIP 116454",353.9543517,.4447043,203.682],["star","HD 102843",177.5854673,-1.2522989,204.689],["star","HD 165155",271.4893395,-29.9172536,206.644],["star","HIP 67851",208.465364,-35.3146536,209.125],["star","HD 307842",159.3412205,-63.6556923,210.696],["star","TOI-1203",168.2267358,-34.4069371,211.983],["galaxy","J13530191+3934498",208.25798,39.58057,35.729],["galaxy","J14340127-7823148",218.50519,-78.3875,38.557],["galaxy","J15211162-2339302",230.29836,-23.65841,40.814],["galaxy","J10025004-3357115",150.70859,-33.95324,43.357],["galaxy","J12405402-4136240",190.22505,-41.60663,46.014],["galaxy","J08325826+6148152",128.2428,61.80415,48.829],["galaxy","J10243063-2147275",156.12764,-21.79102,51.329],["galaxy","J08565802+5203575",134.24176,52.06596,53.9],["galaxy","J12500469-1444005",192.51947,-14.73343,55.929],["galaxy","J09375797+2529412",144.49161,25.49481,57.9],["galaxy","J13482968-2931549",207.12372,-29.53193,59.643],["galaxy","J05453789+6401486",86.40768,64.03026,61.157],["galaxy","J07210790-6906553",110.28294,-69.11533,62.486],["galaxy","J05074488-0801085",76.93698,-8.01909,63.671],["galaxy","J14553426-3816420",223.89272,-38.27832,64.9],["galaxy","J09360981-2143391",144.04099,-21.72757,66.071],["galaxy","J13384310+3116144",204.67969,31.27061,67.129],["galaxy","J02342450-1050372",38.60214,-10.84373,68.329],["galaxy","J01524648+3609065",28.19365,36.15182,69.357],["galaxy","J14122445+1824424",213.10184,18.41176,70.486],["galaxy","J03432258+4609465",55.84406,46.16293,71.586],["galaxy","J09583625-6818396",149.65114,-68.31109,72.7],["galaxy","J12532170-1217257",193.34044,-12.29051,73.771],["galaxy","J01492220-1407233",27.3425,-14.12311,74.857],["galaxy","J16074558-5955293",241.93982,-59.92476,75.843],["galaxy","J05462465+1505201",86.60278,15.0889,76.814],["galaxy","J19275116-3502542",291.96326,-35.04844,77.971],["galaxy","J10520675-0033388",163.02817,-.56083,79.086],["galaxy","J03105583+4501034",47.73264,45.01767,80.286],["galaxy","J05195824-6949373",79.99284,-69.82708,81.4],["galaxy","J14023547+0907108",210.64784,9.11967,82.514],["galaxy","J01362764-3622386",24.11514,-36.37741,83.7],["galaxy","J00343261-4339222",8.63578,-43.65612,84.857],["galaxy","J01241407-3443346",21.05864,-34.7263,86.071],["galaxy","J10371543-4635057",159.31433,-46.58498,87.371],["galaxy","J10322642-4726285",158.11015,-47.44122,88.614],["galaxy","J10461032+7321108",161.5432,73.35307,89.943],["galaxy","J11091612+3601162",167.31711,36.02111,91.2],["galaxy","J05132533+2442504",78.35563,24.71394,92.471],["galaxy","J01302160-4114585",22.59003,-41.24952,93.757],["galaxy","J04175334-5636583",64.47233,-56.61624,95.029],["galaxy","J21172255-4742350",319.34393,-47.70967,96.186],["galaxy","J16580135-6626034",254.50563,-66.43433,97.357],["galaxy","J12390116+0021564",189.75476,.36563,98.557],["galaxy","J11275896+2516207",171.99565,25.27245,99.7],["galaxy","J05394420+5236075",84.93413,52.60215,100.757],["galaxy","J17384201+2140303",264.67508,21.6751,101.929],["galaxy","J03285378+4002106",52.224,40.03634,103.214],["galaxy","J13281961-2100478",202.08176,-21.01325,104.386],["galaxy","J16405179+6547227",250.21588,65.78967,105.543],["galaxy","J15142554-1439186",228.6064,-14.6552,106.8],["galaxy","J17274272-1134452",261.92798,-11.57916,108.014],["galaxy","J08160081+2704328",124.00334,27.07581,109.186],["galaxy","J16064198-3336182",241.67499,-33.60511,110.386],["galaxy","J14571129+5220456",224.29694,52.34604,111.743],["galaxy","J09590508+1749171",149.77115,17.82144,113.014],["galaxy","J10420036+7708115",160.50139,77.13644,114.186],["galaxy","J12324296+2942441",188.17902,29.71232,115.429],["galaxy","J19302020+4707577",292.58411,47.13265,116.586],["galaxy","J13481873-5025330",207.07816,-50.4259,117.729],["galaxy","J09245275+3821066",141.21973,38.35181,118.814],["galaxy","J18262863-3132588",276.61935,-31.54963,119.914],["galaxy","J06230740-6455501",95.78094,-64.93054,121.014],["galaxy","J08030018-5842206",120.75086,-58.70579,122.214],["galaxy","J15024297+3756577",225.67897,37.94934,123.314],["galaxy","J16302685+4043301",247.61195,40.72504,124.414],["galaxy","J00043373+2818059",1.14057,28.30169,125.5],["galaxy","J23542542-4020533",358.60602,-40.34821,126.743],["galaxy","J01350638-3629248",23.77662,-36.49022,127.929],["galaxy","J08333725+1303209",128.40523,13.05581,129.071],["galaxy","J18455660-2135036",281.48581,-21.58434,130.2],["galaxy","J08265841-1552186",126.74345,-15.87185,131.271],["galaxy","J12260837+2020088",186.53482,20.33575,132.471],["galaxy","J22190630-2410565",334.77631,-24.18239,133.557],["galaxy","J16111253+3556218",242.80214,35.93933,134.814],["galaxy","J16515734+0423008",252.98895,4.38357,136.071],["galaxy","J08391290+5337244",129.80391,53.62347,137.314],["galaxy","J16014843-0048327",240.45184,-.8091,138.629],["galaxy","J03123336+1920520",48.13906,19.34778,139.843],["galaxy","J15482000+7431302",237.08324,74.52505,141.243],["galaxy","J11561045+6031300",179.04353,60.52499,142.543],["galaxy","J11484933-1650495",177.2056,-16.84712,143.871],["galaxy","J09113086+2849359",137.87866,28.82661,145.129],["galaxy","J16572452+6827258",254.35217,68.45712,146.614],["galaxy","J05053638-2419533",76.40156,-24.33148,148.043],["galaxy","J03221644-2046041",50.56858,-20.76783,149.6],["galaxy","J22403752+1753376",340.15625,17.89378,150.971],["galaxy","J01504290+3304551",27.67872,33.08204,152.643],["galaxy","J10561971+4345174",164.08215,43.75488,154.1],["galaxy","J02541731-8423353",43.57202,-84.39321,155.586],["galaxy","J04473471-5045070",71.89469,-50.75198,157.357],["galaxy","J15131213+7112400",228.3007,71.21113,158.957],["galaxy","J17134314-0604385",258.42981,-6.0774,160.7],["galaxy","J16063312+1746331",241.63802,17.77585,162.414],["galaxy","J09003464-7304252",135.14439,-73.07373,163.971],["galaxy","J10480678-1821410",162.02832,-18.36133,165.686],["galaxy","J00043594-4528463",1.14977,-45.47957,167.471],["galaxy","J11324317-0353464",173.17989,-3.89629,169.243],["galaxy","J14395351+2133120",219.97298,21.55329,170.986],["galaxy","J12045110+6307530",181.21298,63.13145,172.943],["galaxy","J14550986-2358101",223.79109,-23.96943,175],["galaxy","J23182204+1014088",349.59183,10.23574,176.871],["galaxy","J13411287-1438407",205.3037,-14.64455,178.971],["galaxy","J07073409+1126295",106.89204,11.44149,181.243],["galaxy","J16081643+3605364",242.06845,36.0934,183.4],["galaxy","J08261175+0235510",126.54907,2.59753,186.157],["galaxy","J21492832+3606060",327.36804,36.10163,188.886],["galaxy","J02112732+1150091",32.86378,11.83592,191.857],["galaxy","J06424550-2845391",100.68953,-28.76094,194.671],["galaxy","J11055196+3123091",166.46655,31.3858,198.157],["galaxy","J07125310-4359077",108.22122,-43.98552,201.329],["galaxy","J12565338-3340135",194.22241,-33.67038,204.257],["galaxy","J05595353-4006226",89.97304,-40.10634,207.486],["galaxy","J06071075-3857350",91.79494,-38.95966,210.557],["galaxy","J13284300-4052259",202.1792,-40.87388,214],["galaxy","J00002509-2602401",.10454,-26.0445,217.757],["galaxy","J11512269+5326393",177.84448,53.44421,222.029],["galaxy","J11240130+5557446",171.00537,55.96247,226.129],["galaxy","J04094563+2802089",62.44011,28.03576,230.029],["galaxy","J08344424-0539345",128.6844,-5.65958,234.314],["galaxy","J06484112-1847070",102.17139,-18.78532,239.086],["galaxy","J20160686-0848079",304.02863,-8.80232,244.429],["galaxy","J22004437+7543330",330.18454,75.72589,250.671],["galaxy","J22143853-2905402",333.66055,-29.09454,257.671],["galaxy","J07431048+3430570",115.79377,34.5159,265.6],["galaxy","J03222030-4121454",50.5847,-41.36263,275.057],["galaxy","J22395623+2642326",339.98434,26.7091,285.9],["galaxy","J19111093-7324050",287.79575,-73.40143,299.943],["quasar","HE 1237-2252",190.1180178,-23.1574042,1.3606,.096],["quasar","SDSS J081145.77+160136.2",122.9407307,16.0267149,1.4986,.106],["quasar","SDSS J093809.17+661826.1",144.5381781,66.3072372,1.6905,.12],["quasar","GPQ J234229.33+530025.5",355.6221922,53.0070719,2.0837,.149],["quasar","SDSS J131603.30+542230.0",199.0137874,54.3750427,2.4973,.18],["quasar","DESI 39632956414755490",219.6496396,33.6835374,2.9688,.216],["quasar","XLSS J022022.03-040837.3",35.0917451,-4.143671,3.3928,.249],["quasar","RXS J23594-2558",359.870705,-25.980504,3.8713,.287],["quasar","2QZ J011630.9-293352",19.1287346,-29.5643759,4.3272,.324],["quasar","SDSS J081022.30+423512.6",122.5929716,42.5868425,4.7853,.362],["quasar","SDSS J074833.24+232330.5",117.1385492,23.3918234,5.2565,.402],["quasar","2QZ J104449.2+000300",161.2053432,.0503554,5.728,.443],["quasar","2QZ J025552.5-272234",43.9689992,-27.3761398,6.1989,.485],["quasar","2QZ J011244.0-312901",18.1833555,-31.4836219,6.6688,.528],["quasar","LAMOSTJ124352.35+051919.6",190.9681599,5.3221472,7.1371,.572],["quasar","2QZ J015820.1-314423",29.5839499,-31.7396318,7.5929,.616],["quasar","DESI 39627751556123189",182.8579447,-1.5855013,8.0465,.661],["quasar","SDSS J011757.79-010810.0",19.490811,-1.1361164,8.4975,.707],["quasar","SDSS J112411.66-033704.5",171.0485923,-3.6179459,8.936,.753],["quasar","NGC 5128:pff_qso 5",201.9002695,-42.2423097,9.3714,.8],["quasar","DESI 39627794409330454",217.2438628,.1338516,9.8035,.848],["quasar","SDSS J010741.01-033404.2",16.9209113,-3.5678233,10.2232,.896],["quasar","SDSS J045110.65-003300.4",72.794397,-.550102,10.6394,.945],["quasar","DESI 39627775723705089",183.4471944,-.5332844,11.0437,.994],["quasar","2QZ J020925.3-273756",32.3554605,-27.6321857,11.4443,1.044],["quasar","SDSS J145347.46+003927.0",223.4478076,.6575274,11.8333,1.094],["quasar","2SLAQ J103701.21+000000.1",159.2550353,31e-6,12.2187,1.145],["quasar","2QZ J012012.8-301106",20.0536105,-30.1851706,12.593,1.196],["quasar","LAMOSTJ030612.52-024029.3",46.5521714,-2.6748046,12.9636,1.248],["quasar","Q 0001-4225",1.0661927,-42.1529056,13.3236,1.3],["quasar","DESI 39627746124500803",219.1692582,-1.7787611,13.6734,1.352],["quasar","SDSS J014538.34-045004.0",26.4097698,-4.8344637,14.0199,1.405],["quasar","SDSS J001417.20-005151.6",3.5716942,-.8643338,14.3628,1.459],["quasar","XMM J00335-4312",8.391346,-43.2137299,14.6899,1.512],["quasar","SDSS J210957.08-011546.7",317.4878469,-1.2629891,15.0199,1.567],["quasar","SDSS J004145.83-054257.5",10.4409611,-5.7159954,15.3349,1.621],["quasar","2QZ J131516.9-023647",198.820536,-2.6132707,15.6468,1.676],["quasar","SDSS J235120.60-095201.1",357.8358657,-9.8669816,15.9503,1.731],["quasar","2QZ J235504.8-284717",358.7702537,-28.7879912,16.2509,1.787],["quasar","XMS J021908.3-045500",34.78457,-4.9170703,16.5433,1.843],["quasar","2QZ J013953.7-310517",24.9741363,-31.0880837,16.828,1.899],["quasar","SDSS J025540.81-011248.7",43.9200806,-1.2135513,17.1101,1.956],["quasar","SDSS J014041.71-043026.7",25.1737864,-4.5074232,17.3847,2.013],["quasar","SDSS J024426.24-034239.8",41.1093372,-3.7110633,17.6569,2.071],["quasar","DESI 39627764118064867",211.7196809,-1.0329939,17.9174,2.128],["quasar","SDSS J014934.63-024305.3",27.3942788,-2.7181255,18.1758,2.186],["quasar","XMM J00352-4324",8.8170794,-43.4144121,18.432,2.245],["quasar","DESI 39627758166344477",216.781337,-1.3353258,18.6774,2.303],["quasar","SDSS J135043.12-014434.5",207.6797021,-1.7429305,18.921,2.362],["quasar","SDSS J023355.75+042948.6",38.4823162,4.4968268,19.1585,2.421],["quasar","DESI 39627706828071085",36.5360651,-3.1547242,19.3942,2.481],["quasar","DESI 39627769667126417",182.2955968,-.8388879,19.6241,2.541],["quasar","SDSS J002038.44+071515.4",5.1601972,7.2542857,19.8485,2.601],["quasar","DESI 39627933035269942",210.3198069,6.0489755,20.0676,2.661],["quasar","SDSS J091154.83+035724.2",137.97849,3.9567366,20.2852,2.722],["quasar","SDSS J023132.08-050723.2",37.8836708,-5.1231332,20.4977,2.783],["quasar","2QZ J012101.5-294246",20.2565472,-29.7126991,20.7053,2.844],["quasar","DESI 39627658614541257",36.6933101,-5.1686834,20.9081,2.905],["quasar","SDSS J145834.90+091440.1",224.6454185,9.2444693,21.1097,2.967],["quasar","SDSS J085933.80+022025.1",134.8908378,2.3403231,21.3067,3.029],["quasar","SDSS J114114.72+595933.0",175.3113623,59.9925002,21.4994,3.091],["quasar","SDSS J085023.83+002952.9",132.5993306,.498053,21.6909,3.154],["quasar","SDSS J013416.10+144843.3",23.5671167,14.8120275,21.8753,3.216],["quasar","DESI 39627776252182855",214.7613607,-.6242177,22.0586,3.279],["quasar","SDSS J125221.02+104820.8",193.0876243,10.8058004,22.2381,3.342],["quasar","SDSS J161339.31+125515.8",243.4137742,12.9210361,22.4193,3.407],["quasar","DESI 39628111804892166",219.0756035,13.4318711,22.5885,3.469],["quasar","SDSS J110024.07+233946.9",165.1003114,23.6630164,22.7596,3.533],["quasar","SDSS J103942.91+225457.9",159.9288302,22.9160938,22.9324,3.599],["quasar","SDSS J102631.56-005529.7",156.6315183,-.9249266,23.0939,3.662],["quasar","SDSS J172238.50+312428.5",260.6604256,31.4079246,23.2548,3.726],["quasar","SDSS J142819.50+515056.6",217.0812706,51.8490692,23.415,3.791],["quasar","SDSS J114035.22+451031.0",175.1467627,45.1752898,23.5767,3.858],["quasar","DESI 39632991726600851",252.587023,35.5307397,23.7305,3.923],["quasar","SDSS J144508.33+135116.5",221.2847181,13.8545892,23.886,3.99],["quasar","SDSS J150903.53+274309.1",227.264729,27.7192209,24.0339,4.055],["quasar","DESI 39627743079432385",37.5056105,-1.8179899,24.1967,4.128],["quasar","SDSS J115515.39+264057.0",178.8141402,26.6825186,24.3258,4.187],["quasar","SDSS J222249.11+000504.5",335.7046379,.0845993,24.4825,4.26],["quasar","SDSS J150636.19+053532.8",226.65081,5.592455,24.6048,4.318],["quasar","SDSS J153533.88+025423.3",233.8911834,2.9064981,24.7498,4.388],["quasar","SDSS J130215.72+550553.5",195.5655171,55.0981899,24.892,4.458],["quasar","SDSS J101931.71+345917.5",154.8821417,34.9881965,25.0374,4.531],["quasar","PC 1415+3408",214.47984,33.911743,25.1548,4.591],["quasar","WISEA J103020.14-042105.7",157.5839195,-4.3515722,25.2876,4.66],["quasar","SDSS J135135.70+284014.8",207.8987762,28.670762,25.4067,4.723],["quasar","IMS J160914+554511",242.3111667,55.7532862,25.5754,4.814],["quasar","SDSS J101650.55+130043.0",154.2106603,13.0119584,25.6592,4.86],["quasar","SMSS J013539.28-212628.2",23.9137282,-21.4412198,25.8026,4.94],["quasar","DESI J093720.44+004026.5",144.3351366,.674035,25.9779,5.04],["quasar","SDSS J161447.03+205902.9",243.695984,20.984157,26.0674,5.092],["quasar","SDSS J122237.96+195842.9",185.6581819,19.9785908,26.132,5.13],["quasar","DESI J110026.94+484929.1",165.11224,48.82475,26.2496,5.2],["quasar","PSO J191.05696+86.43172",191.05788,86.4316746,26.4466,5.32],["quasar","DESI J163838.87+395326.0",249.6619718,39.8905673,26.4789,5.34],["quasar","SDSS J010806.60+071120.6",17.0274361,7.1892403,26.7783,5.53],["quasar","DESI J224741.16+092535.3",341.92148,9.42648,26.8549,5.58],["quasar","PSO J071.4507-02.3332",71.4507801,-2.333309,27.0205,5.69],["quasar","PSO J209.2058-26.7083",209.2058335,-26.7083887,27.065,5.72],["quasar","DESI J222423.09+094850.4",336.09622,9.81402,27.0797,5.73],["quasar","PSO J065.9589+01.7235",65.9589584,1.7235362,27.1676,5.79],["quasar","PSO J218.3967+28.3306",218.39675,28.3307223,27.3398,5.91],["quasar","CFHQS J01028-0218",15.711029,-2.302908,27.3963,5.95],["quasar","CFHQS J0316-1340",49.2077917,-13.6756389,27.4522,5.99],["quasar","PSO J210.7277+40.4008",210.7277489,40.4008512,27.5215,6.04],["quasar","DELS J104119.15+200824.0",160.329792,20.14,27.6308,6.12],["quasar","CFHQS J02277-0605",36.930432,-6.091764,27.7383,6.2],["quasar","HSC J012235.47-003602.4",20.647776,-.600681,27.8178,6.26],["quasar","HSC J1406-0116",211.6213334,-1.2697778,27.9093,6.33],["quasar","HSC J113753.64+004509.7",174.4735,.7526945,27.9994,6.4],["quasar","PSO J247.2970+24.1277",247.297045,24.1276839,28.0959,6.476],["quasar","HSC J144045.91+001912.9",220.1912917,.32025,28.1885,6.55],["quasar","HSC J091906.33+051235.3",139.776375,5.2098056,28.2748,6.62],["quasar","GNIRS J200241.59-301321.6",300.673308,-30.222692,28.3575,6.688],["quasar","DELS J082931.97+411740.4",127.3832084,41.2945556,28.4534,6.768],["quasar","VDES J0020-3653",5.131212,-36.894982,28.5315,6.834],["quasar","DELS J083946.88+390011.5",129.9453763,39.0031771,28.6143,6.905],["quasar","HSC J134905.63+015608.9",207.2734584,1.9358056,28.6547,6.94],["quasar","HSC J235646.33+001747.3",359.1930417,.2964723,28.7348,7.01],["quasar","DES J025216.64-050331.8",43.069397,-5.058856,28.7462,7.02],["quasar","DELS J003836.10-152723.6",9.6504167,-15.4565556,28.7473,7.021],["quasar","HSC J124353.93+010038.5",190.9747084,1.0106945,28.8026,7.07],["quasar","ULAS J112001.48+064124.3",170.0061667,6.6900834,28.8195,7.085],["quasar","COS-zs7-1",150.09904,2.3436043,28.8908,7.149],["quasar","Poniua`ena J1007+2115",151.9927667,21.2581139,29.283,7.515],["quasar","ULAS J134208.10+092838.6",205.53375,9.4773917,29.3089,7.54],["quasar","J031343.84-180636.4",48.4326667,-18.1101112,29.4133,7.642]];var Wi=(i,t=i.me.id)=>!!i.world?.box&&[i.world.box.carrier,i.world.box.guard].includes(t),Mh=(i,t)=>i.world.box&&!i.world.box.paid&&i.world.box.place===t.id&&i.world.box.sector===t.sector,h3=`<p>\u5168\u670D\u53EA\u6709\u4E00\u500B\u9ED1\u76D2\u3002\u56DE\u6536\u6D88\u8017 8 \u96FB\uFF0C\u4F4D\u7F6E\u5C07\u516C\u958B\uFF0C\u6301\u6709\u4EBA\u8207\u8B77\u822A\u8005\u96E2\u7DDA\u4ECD\u6703\u88AB\u653B\u64CA\u3002\u7B2C 20 \u79D2\u53D7\u5230\u96E2\u5B50\u8108\u885D\uFF0C\u7B2C 30 \u79D2\u624D\u80FD\u8D77\u98DB\u3002</p>
  <div class="pact"><div>\u55AE\u7368\u4EA4\u4ED8<b class="gold">\u7372\u5F97 180 \u7269\u8CC7</b></div>
    <div>\u5B88\u7D04\u8B77\u822A<b class="mint">\u4F60\u62FF 120\uFF0C\u8B77\u822A\u8005\u62FF 90</b></div>
    <div>\u9001\u9054\u751F\u614B\u7AD9<b>\u904B\u9001\u8005\u53E6\u5F97\u7DAD\u4FEE\u6838\u5FC3</b></div></div>
  <p>\u8B77\u822A\u53EF\u964D\u4F4E\u50B7\u5BB3\uFF0C\u96D9\u65B9\u4ECD\u53EF\u4E92\u76F8\u958B\u706B\u3002\u906D\u64CA\u6BC0\u6703\u6389\u843D\u9ED1\u76D2\uFF0C\u5176\u4ED6\u8239\u9577\u80FD\u63A5\u624B\u3002\u672A\u5728\u6642\u9650\u5167\u9001\u9054\u5247\u5931\u6548\u3002</p>`;function Hd(i,t,e){if(!Mh(i,t))return"";let n=i.world.box,s=i.me,r=i.now(),o=n.carrier===s.id,a=n.guard===s.id,l=Zt(n.sector,"garden"),c=[],h="",u=!!n.burst&&n.burst>r,d=!!s.job||s.shieldNext>r||s.power<12;if(!n.carrier)h=`<p>\u5E36\u5F80${l.title}\uFF0C\u55AE\u7368\u4EA4\u4ED8 180 \u7269\u8CC7\uFF0C\u627E\u4EBA\u8B77\u822A\u53EF\u5408\u5F97 210\u3002\u9ED1\u76D2\u4F4D\u7F6E\u516C\u958B\uFF0C\u53EF\u80FD\u906D\u5230\u6514\u622A\u3002</p>`,e&&c.push(F("boxInfo",n.serial,n.expires-r<63e3?"\u56DE\u6536\u6642\u9593\u4E0D\u8DB3":"\u56DE\u6536\u9ED1\u76D2\u3000\u22128 \u96FB","main",!!s.job||s.power<8||n.expires-r<=63e3));else if(h=Dt("\u904B\u9001\u8005",ee(i,n.carrier))+Dt("\u8B77\u822A\u8005",n.guard?ee(i,n.guard):"\u7121\u63A9\u8B77"),u&&(h+=Dt("\u96E2\u5B50\u8108\u885D\u3000\xB7\u3000\u2212"+(n.guard?35:65)+" \u8239\u6BBC",ae(n.burst))),o){let f=Ua(s,l,i.world.meta.frontier),p=n.ready<=r,x=n.expires-r<=32e3;if(u&&(h+="<p>\u8B77\u76FE\u7DAD\u6301 8 \u79D2\uFF0C\u80FD\u628A\u8108\u885D\u640D\u50B7\u964D\u5230 8\u3002\u6CE8\u610F\u555F\u52D5\u6642\u6A5F\u3002</p>",c.push(Ln("shield",s.shield>r?"\u8B77\u76FE\u4E2D\u3000\xB7\u3000"+ae(s.shield):"\u555F\u52D5\u8B77\u76FE\u3000\u221212 \u96FB","secondary",d))),p||(h+=Dt("\u7A69\u5B9A\u9ED1\u76D2",ae(n.ready))),!n.guard&&!s.job)for(let m of i.state.guardOffers.filter(g=>g.until>r))c.push(F("escortAccept",m.id+"-"+n.serial,"\u63A5\u53D7 "+ee(i,m.id)+" \u8B77\u822A \xB7 "+ae(m.until),"mild"));c.push(F("go","garden",s.job?"\u904B\u9001\u9014\u4E2D":x?"\u8A0A\u865F\u5373\u5C07\u6D88\u5931":p?"\u9001\u5F80"+l.title+(s.fuel<f.fuel?" \xB7 \u62D6\u8239":"\u3000\u2212"+f.fuel+" \u6CB9"):"\u6B63\u5728\u7A69\u5B9A\u9ED1\u76D2","main",!!s.job||!p||x)),s.job||c.push(F("dropBox",n.serial,"\u653E\u4E0B\u9ED1\u76D2","ghost"))}else if(a)h+="<p>\u4FDD\u6301\u4F4D\u7F6E\uFF0C\u63A9\u8B77\u5C0D\u65B9\u76F4\u5230\u9001\u9054\u3002\u5B88\u7D04\u80FD\u9818 90 \u7269\u8CC7\u3002\u4EA4\u706B\u6642\u5C0F\u5FC3\u8FA8\u8A8D\u76EE\u6A19\u3002</p>",c.push(F("quitGuard",n.serial,"\u89E3\u9664\u8B77\u822A","secondary"));else if(e&&!n.guard){let f=i.state.guardOffers.find(p=>p.id===s.id&&p.until>r);c.push(F("escortOffer",n.carrier+"-"+n.serial,f?"\u7B49\u5019\u540C\u610F\u3000"+ae(f.until):"\u63D0\u51FA\u8B77\u822A\u3000\xB7\u3000\u53EF\u5F97 90","mild",!!s.job||s.power<10||!!f))}return`<div class="recorder"><div class="titleline"><b>\u65B9\u821F\u9ED1\u76D2</b>${ae(n.expires)}</div>
    ${h}${c.length?`<div class="stack">${c.join("")}</div>`:""}</div>`}function z0(i,t,e){let n=document.getElementById("dialog"),[s,r]=e?.split("-").map(Number)||[],o=(a,l,c,h,u="main")=>i.modal(a,l+`<div class="stack">${F(c,e,h,u)}${F("close","","\u53D6\u6D88")}</div>`);switch(t){case"boxPin":{let a=i.world.box;return a&&i.locate(a.sector,a.place),!0}case"boxInfo":return o("\u56DE\u6536\u65B9\u821F\u9ED1\u76D2",h3,"recoverBox","\u78BA\u8A8D\u56DE\u6536\u3000\u22128 \u96FB"),!0;case"dropBox":return o("\u8981\u653E\u4E0B\u9ED1\u76D2\u55CE\uFF1F","<p>\u5176\u4ED6\u8239\u9577\u53EF\u7ACB\u523B\u56DE\u6536\uFF0C\u4F60\u8207\u8B77\u822A\u8005\u5C07\u5931\u53BB\u9019\u8D9F\u5831\u916C\u3002</p>","releaseBox","\u653E\u4E0B\u9ED1\u76D2","hostile"),!0;case"quitGuard":return o("\u89E3\u9664\u8B77\u822A\uFF1F","<p>\u4E0D\u6703\u9000\u9084\u96FB\u529B\uFF0C\u4F60\u4E5F\u7121\u6CD5\u9818\u53D6\u9019\u8D9F\u5831\u916C\u3002</p>","endGuard","\u89E3\u9664\u8B77\u822A","hostile"),!0;case"escortOffer":return o("\u70BA "+ee(i,s)+" \u8B77\u822A","<p>\u5C0D\u65B9\u63A5\u53D7\u6642\u624D\u6703\u6D88\u8017 10 \u96FB\u3002\u4F60\u8981\u7559\u5728\u6B64\u8655\u63A9\u8B77\uFF0C\u76F4\u5230\u5C0D\u65B9\u9001\u9054\u3002\u5831\u916C\u70BA 90 \u7269\u8CC7\u3002\u96E2\u7DDA\u4ECD\u53EF\u88AB\u653B\u64CA\uFF0C\u96D9\u65B9\u90FD\u80FD\u80CC\u53DB\u3002</p>","offerGuard","\u63D0\u51FA 20 \u79D2\u8B77\u822A\u9080\u7D04"),!0;case"escortAccept":return o("\u63A5\u53D7 "+ee(i,s)+" \u8B77\u822A","<p>\u8239\u6BBC\u53D7\u70AE\u64CA\u5F9E 36 \u964D\u81F3 22\uFF0C\u96E2\u5B50\u8108\u885D\u5F9E 65 \u964D\u81F3 35\uFF0C\u4ECD\u53EF\u7528\u8B77\u76FE\u6E1B\u50B7\u3002\u9001\u9054\u5F8C\u4F60\u62FF 120\uFF0C\u8B77\u822A\u8005\u62FF 90\u3002\u5C0D\u65B9\u4ECD\u53EF\u80CC\u53DB\u4F60\u3002</p>","guardBox","\u540C\u610F\u8B77\u822A"),!0;case"releaseBox":case"recoverBox":case"endGuard":return n.close(),i.command(t,{serial:s}),!0;case"offerGuard":case"guardBox":return n.close(),i.command(t,{serial:r,target:s}),!0}return!1}function G0(i,t){let e=i.world.players.filter(n=>n.id!==i.me.id&&n.sector===t.sector&&n.site===t.id&&n.online);return e.length?`<div class="traffic">${e.slice(0,4).map(n=>F("captain",n.id,oe(n.name)+(n.bounty?"\u3000\u8CDE "+n.bounty:""),"ghost")).join("")}
    ${e.length>4?F("tab","roster","\u53E6\u6709 "+(e.length-4)+" \u4EBA","ghost"):""}</div>`:""}function V0(i){let t=i.away;if(!t)return"";let e=[...i.book.values()].filter(n=>n.seq>t.seq&&hh(n,i.me.id)&&n.actor!==i.me.id).sort((n,s)=>s.seq-n.seq).slice(0,3);return`<div class="returnCard">
    <div class="eyebrow">\u96E2\u958B ${Fa(t.to-t.from)}\u3000/\u3000\u8FD4\u822A\u7C21\u5831</div>
    <div class="summaryGrid">${Dt("\u5009\u5EAB\u8B8A\u52D5",(t.amount>0?"+":"")+Je(t.amount))}${Dt("\u9818\u5730",t.oldLands+" \u2192 "+t.lands)}
      ${Dt("\u958B\u62D3\u524D\u7DDA",Gt(t.oldFront)+" \u2192 "+Gt(t.front))}${Dt("\u6536\u5230\u901A\u5831",t.messages+" \u5247")}</div>
    ${e.map(n=>F(n.recap?"report":"story",n.seq,oe(n.text)+"\u3000\u2197","logLink")).join("")}
    ${i.state.watch.some(n=>n.pilot===i.me.id)?F("watchList","","\u67E5\u770B\u5B88\u6E2F\u59D4\u8A17","mild"):""}
    <div class="responses">${F("myLog","","\u67E5\u770B\u500B\u4EBA\u5EE3\u64AD","secondary")}${F("readAway","","\u5DF2\u95B1","ghost")}</div>
  </div>`}function u3(i){let t=i.me,e=i.world.meta,n=i.now(),s=Zt(t.sector,t.site),r=(u,d,f,p)=>F("planPoint",Qn(u,d),`<b>${f}\u3000\u2197</b><span>${p}</span>`,"advice");if(e.winner)return F("access","ranking","\u67E5\u770B\u6700\u7D42\u699C\u55AE","main");if(t.rebuild)return F("access","lands","\u9078\u64C7\u91CD\u751F\u661F\u6E2F","main");if(t.raid||t.paired||t.job||Wi(i)||i.state.sortie)return r(t.sector,t.site,"\u56DE\u5230\u76EE\u524D\u884C\u52D5",oe(t.last));let o=i.state.watch.find(u=>u.pilot===t.id&&u.signed);if(o){let u=i.world.estates.find(d=>d.key===o.land);if(u)return r(u.sector,u.place,"\u5C65\u884C\u5B88\u6E2F\u59D4\u8A17\u3000\xB7\u3000"+Zt(u.sector,u.place).title,hs(t,Zt(u.sector,u.place)).goal+"\uFF0C\u5B88\u7D04\u53EF\u5F97 "+o.fee+" \u7269\u8CC7\u3002")}if(t.sector===ke)return r(t.sector,"garden","\u98DB\u5F80\u4EBA\u985E\u79FB\u5C45\u5730","\u4FDD\u7559 12 \u6CB9\u8207 8 \u96FB\uFF0C\u7B2C\u4E00\u4F4D\u5728\u96F2\u5CAC\u8457\u9678\u8005\u7372\u52DD\u3002");if(t.cargo>=80||t.hp<=45||t.food<=2)return r(t.sector,"garden","\u5148\u628A\u8CA8\u7269\u9001\u56DE\u751F\u614B\u7AD9","\u76EE\u524D\u8239\u8CA8 "+t.cargo+" \u4EFD\u3002\u5B89\u5168\u4EA4\u8CA8\u5F8C\uFF0C\u54EA\u6015\u9047\u96E3\u4E5F\u6703\u4FDD\u7559\u5009\u5EAB\u7269\u8CC7\u3002");let a=i.world.estates,c=Ns(t.sector).filter(u=>u.safe).map(u=>({loc:u,task:hs(t,u),owner:a.find(d=>d.key===Qn(u.sector,u.id))})).filter(u=>!u.owner?.owner||u.owner.owner!==t.id&&(u.owner.defended||u.owner.claimed+Kn)<=n),h=c.find(u=>u.task.done&&u.task.enough)||c.find(u=>u.loc.id==="moon")||c[0];if(h&&!a.some(u=>u.owner===t.id&&u.sector===t.sector)){let{loc:u,task:d}=h;return!d.enough&&u.id!=="moon"?r(t.sector,"moon","\u5148\u53D6\u5F97\u7B2C\u4E00\u6279\u7269\u8CC7","\u4E0B\u6B21\u7CBE\u7149\u53EF\u5F97 "+ar(t,Zt(t.sector,"moon"),e,!1).amount+" \u4EFD\u8CA8\uFF0C\u6E4A\u8DB3 "+d.needed+" \u4EFD\u53EF\u53BB"+u.title+"\u505A\u4EFB\u52D9\u3002"):r(t.sector,u.id,"\u5EFA\u7ACB\u6536\u5165\u3000\xB7\u3000"+u.title,(d.done?"\u4EFB\u52D9\u5DF2\u5B8C\u6210":d.goal)+"\uFF0C\u4EA4\u4ED8 "+d.needed+" \u7269\u8CC7\u3002\u9818\u5730\u6BCF\u5C0F\u6642\u7522\u51FA "+d.rate+" \u4EFD\u3002")}return t.charges?r(t.sector,s.safe?s.id:"home","\u524D\u5F80 "+Gt(cs(t.sector,e.frontier)),"\u5B89\u5168\u6E2F\u53EF\u8E8D\u9077\u3002\u512A\u5148\u78BA\u4FDD\u6709\u8DB3\u5920\u71C3\u6599\u548C\u7CE7\u98DF\uFF0C\u84C4\u80FD\u6700\u591A\u4E09\u683C\u3002"):e.flare===t.sector?r(t.sector,"vein","\u8D81\u84C4\u80FD\u6642\u63A1\u96C6\u5BCC\u7926","\u6383\u63CF\u80FD\u964D\u4F4E\u4E8B\u6545\u7387\u3002\u5468\u570D\u6709\u73A9\u5BB6\u6642\uFF0C\u5148\u770B\u8239\u9577\u7684\u4EA4\u5F80\u7D00\u9304\u3002"):r(t.sector,"echo","\u5075\u67E5\u5931\u806F\u88DC\u7D66\u8239","\u6383\u63CF\u4E26\u56DE\u6536\u88DC\u7D66\uFF0C\u6CE8\u610F\u7570\u5F62\u548C\u4F0F\u64CA\u3002\u9818\u5730\u7522\u51FA\u8207\u84C4\u80FD\u5728\u96E2\u7DDA\u6642\u4E5F\u6703\u7E7C\u7E8C\u3002")}function H0(i){let t=i.me,e=i.world.meta,n=i.world.players.find(a=>a.id===t.id),s=Gt(e.frontier),r=Array.from(i.book.values()).sort((a,l)=>l.seq-a.seq).slice(0,3),o=i.world.box;return`<div class="brief"><b>${Gt(t.sector)}\u3000${fn(t.sector)}</b><b class="gold">${t.sector} / ${ke}</b></div>
    <p>\u9996\u4F4D\u5728 ${Gt(ke)} \u96F2\u5CAC\u6B96\u6C11\u5730\u8457\u9678\u7684\u8239\u9577\u7372\u52DD\u3002\u6700\u524D\u7DDA ${s}\uFF0C\u4F60\u76EE\u524D\u76F8\u8DDD ${Math.max(0,e.frontier-t.sector)} \u6BB5\u3002</p>
    ${u3(i)}
    <div class="summaryGrid">${Dt("\u6BCF\u5C0F\u6642\u6536\u5165","+"+(n?.income||0))}${Dt("\u9818\u5730",(n?.lands||0)+" \u9846")}
      ${Dt("\u7DAD\u4FEE\u6838\u5FC3",t.core+" \u679A")}${Dt("\u4E0B\u6B21\u8E8D\u9077",t.charges>0?"\u5C31\u7DD2":ae(t.next))}</div>
    <div class="responses">${F("atlas",t.sector,"\u9060\u5F81\u7E3D\u5716")}${F("myLog","","\u6211\u7684\u5EE3\u64AD")}${F("access","lands","\u67E5\u770B\u661F\u6E2F")}</div>
    ${Ti(i)?F("report","","\u4E0A\u4E00\u5834\u9996\u9818\u6230\u5831\u3000\u2197","secondary"):""}
    ${o&&!o.paid?Dn(`<div class="brief"><b class="gold">\u65B9\u821F\u9ED1\u76D2\u3000${Gt(o.sector)}</b>${ae(o.expires)}</div>
      <p>${o.carrier?ee(i,o.carrier)+" \u6B63\u5728\u904B\u9001\uFF0C\u8B77\u822A\u8207\u6514\u622A\u90FD\u9084\u4F86\u5F97\u53CA\u3002":"\u5728"+Zt(o.sector,o.place).title+" \u7B49\u5F85\u56DE\u6536\u3002\u6CE8\u610F\u5176\u4ED6\u60F3\u62FF\u5230\u9ED1\u76D2\u7684\u8239\u9577\u3002"}</p>
      ${F("planPoint",Qn(o.sector,o.place),"\u5B9A\u4F4D\u4E8B\u4EF6\u5EA7\u6A19","mild")}`):""}
    ${r.length?Dn(`<b>\u8DDF\u6211\u6709\u95DC\u7684\u5EE3\u64AD</b>${r.map(a=>F(a.recap?"report":"story",a.seq,oe(a.text)+" \u2197","logLink")).join("")}`):""}`}var Wd=32;function Sh(i){let t=k0[i],e=i===0?"\u5730\u7403\u8207\u592A\u967D\u7CFB":t?(t[0]==="star"?"\u8FD1\u9130\u6BCD\u661F":t[0]==="galaxy"?"2MRS \u661F\u7CFB":"\u9060\u65B9\u985E\u661F\u9AD4")+" \xB7 "+oe(t[1]):"\u5B87\u5B99\u5C3A\u5EA6\u8207\u89C0\u6E2C\u908A\u754C",n=t?t[0]==="star"?t[4]+" \u5149\u5E74":t[0]==="galaxy"?t[4]+" Mpc":(t[4]*10).toFixed(1)+" \u5104\u5149\u5E74\u3000\xB7\u3000z "+t[5]:"";return`<div class="survey"> <b>${e}</b>${n?`<small>${n}</small>`:""}
    <a href="index.html?reference=${i}">\u524D\u5F80\u89C0\u6E2C\u7532\u677F\u3000\u2197</a>
    ${t?"<small>\u6B64\u8655\u4EE5\u771F\u5BE6\u5929\u9AD4\u4F5C\u70BA\u65B9\u5411\u53C3\u8003\uFF0C\u661F\u6E2F\u548C\u822A\u7DDA\u5C6C\u865B\u69CB\u3002</small>":""}</div>`}function W0(i,t){let e=i.me,n=i.world.meta,s=n.frontier,r=yo(n,i.now()),o=i.world.box,a=Math.floor(t/Wd)*Wd,l=Math.min(a+Wd-1,ke),c=i.world.players,h=c.filter(f=>f.sector===t),u=[];for(let f=a;f<=l;f++){let p=c.filter(M=>M.sector===f),x=p.reduce((M,_)=>M+Number(_.online),0),m=i.world.estates.some(M=>M.sector===f),g=o&&!o.paid&&o.sector===f?"\u9ED1\u76D2":f===e.sector?i.memorial?"\u96F2\u5CAC":"\u6211\u7684\u8239":f===s?"\u524D\u7DDA":f>r?"\u672A\u77E5":f>s?"\u53EF\u63A2\u6E2C":m?"\u661F\u6E2F":"",y="cell"+(f===t?" picked":"")+(f===e.sector?" here":"")+(m?" port":"");u.push(F("atlas",f,`<span>${Gt(f)}</span><b class="${x?"mint":""}">${p.length||"\xB7"}</b><small>${g||"\xA0"}</small>`,y,f>s))}return`<div class="mapStat"><span>\u5728\u7DDA ${c.filter(f=>f.online).length} / ${c.length} \u4EBA</span><span>\u958B\u62D3\u524D\u7DDA ${Gt(s)}</span><span>\u63A2\u6E2C\u7BC4\u570D ${Gt(r)}</span></div>
    <div class="strip"><i style="width:${100*s/ke}%"></i><b style="left:${100*e.sector/ke}%"></b></div>
    <div class="brief"><small>\u5730\u7403\u3000S000</small><small>\u96F2\u5CAC\u3000${Gt(ke)}</small></div>
    <div class="range">${F("atlas",a-1,"\u2039","icon",!a)}
      ${F("atlas",e.sector,i.memorial?"\u96F2\u5CAC":"\u6211\u7684\u8239","ghost")}${F("atlas",0,"\u592A\u967D\u7CFB","ghost")}${F("atlas",s,"\u524D\u7DDA","ghost")}
      ${F("atlas",l+1,"\u203A","icon",l>=s)}</div>
    <div class="starGrid">${u.join("")}</div>
    <p>\u6578\u5B57\u70BA\u5404\u661F\u7CFB\u7684\u8239\u9577\u6578\u3002\u7DA0\u8272\u8868\u793A\u6709\u4EBA\u5728\u7DDA\u3002\u7070\u8272\u5340\u57DF\u9084\u6C92\u6709\u4EBA\u62B5\u9054\u3002</p>
    <div class="brief"><b>${Gt(t)}\u3000${fn(t)}</b>${F("planPoint",Qn(t,t===e.sector?e.site:"home"),"\u958B\u555F\u661F\u5716","mild")}</div>
    ${Sh(t)}<div class="atSystem">${h.map(f=>F("captain",f.id,`<span class="dot ${f.online?"online":""}">${oe(f.name)}</span><small>${Zt(f.sector,f.site).title}</small>`,"starShip")).join("")||"<p>\u76EE\u524D\u6C92\u6709\u8239\u9577\u505C\u7559\u3002</p>"}</div>`}var $d=i=>i.me.rebuild||i.me.paired||i.me.raid||i.me.job||i.state.sortie||Wi(i)||i.world.meta.winner,$0=i=>i.world.estates.filter(t=>t.owner===i.me.id&&!t.defended&&!i.state.watch.some(e=>e.land===t.key)),d3="<p>\u4F60\u5F97\u89AA\u81EA\u5230\u6E2F\u5B8C\u6210\u7576\u5730\u4EFB\u52D9\u3002\u5B88\u7D04\u53EF\u9818\u916C\uFF0C\u66FF\u9818\u4E3B\u591A\u5B88 24 \u5C0F\u6642\u3002\u82E5\u652F\u4ED8\u4F54\u9818\u8CBB\uFF0C\u4E5F\u80FD\u76F4\u63A5\u596A\u6E2F\uFF0C\u516C\u958B\u7559\u4E0B\u80CC\u53DB\u7D00\u9304\uFF0C\u5C0D\u65B9\u53EF\u61F8\u8CDE\u3002</p>";function q0(i,t){return t===i.me.id||i.world.meta.winner?"":i.state.watch.find(n=>n.pilot===t&&n.owner===i.me.id||n.owner===t&&n.pilot===i.me.id)?`<div class="stack">${F("watchList","","\u67E5\u770B\u5F7C\u6B64\u7684\u5B88\u6E2F\u59D4\u8A17","secondary")}</div>`:$0(i).length?`<div class="stack">${F("watchPick",t,"\u9080\u8ACB\u5C0D\u65B9\u5B88\u6E2F","mild",$d(i))}</div>`:""}function X0(i,t,e){let n=i.me,s=i.state.watch.find(o=>o.land===t?.key&&o.pilot===n.id);if(!s||i.world.meta.winner)return"";if(!s.signed)return`<div class="stack">${F("watchList","","\u6709\u9080\u8ACB\u3000\xB7\u3000\u67E5\u770B\u5B88\u6E2F\u59D4\u8A17","mild")}</div>`;let r=$d(i)||!e.done||s.expires<=i.now();return`<div class="recorder">
     <div class="brief"><b>\u53D7\u8A17\u5B88\u6E2F</b>${ae(s.expires)}</div>
     <p>${e.done?"\u2713":"\u25CB"} ${e.goal}\u3002\u5B8C\u6210\u5F8C\u6C7A\u5B9A\u8981\u4E0D\u8981\u5C65\u7D04\u3002\u5B88\u7D04\u514D\u4EA4\u4F54\u9818\u8CBB\uFF0C\u9818\u4E3B\u5EF6\u9577\u4E00\u5929\u4FDD\u8B77\u671F\u3002</p>
     <div class="stack">${F("watchHonor",s.id,"\u5C65\u7D04\u5354\u9632\u3000+"+s.fee+" \u7269\u8CC7","mild",r)}
       ${F("watchBetray",s.id,"\u80CC\u53DB\u4E26\u596A\u6E2F\u3000\u2212"+e.needed+" \u7269\u8CC7","hostile",r||!e.enough)}
       ${F("watchList","","\u67E5\u770B\u59D4\u8A17","ghost")}</div>
   </div>`}function J0(i,t){let e=i.me,n=i.state.watch,s=n.some(o=>o.signed&&o.pilot===e.id);return`<p class="subtle">\u6BCF\u6B21\u53EF\u63A5\u4E00\u4EFD\u59D4\u8A17\u3002\u5F9E\u767C\u51FA\u8D77\u7B97 72 \u5C0F\u6642\uFF0C\u9818\u4E3B\u63D0\u4F9B\u516B\u5C0F\u6642\u7684\u7522\u91CF\u4F5C\u70BA\u5831\u916C\u3002\u903E\u671F\u6216\u8FAD\u9000\uFF0C\u916C\u52DE\u5168\u6578\u9000\u56DE\uFF0C\u4E0D\u8A18\u80CC\u53DB\u3002</p>
    ${n.map(o=>{let a=i.world.estates.find(p=>p.key===o.land);if(!a)return"";let l=Zt(a.sector,a.place),c=o.owner===e.id,h=c?o.pilot:o.owner,u=ee(i,h);if(!(u+Gt(a.sector)+fn(a.sector)+l.title).toLowerCase().includes(t))return"";let d=$d(i)||o.expires<=i.now(),f=c?o.signed?"\u5DF2\u63A5\u4E0B\u5354\u9632":"\u7B49\u5C0D\u65B9\u7B54\u8986":o.signed?"\u4F60\u5DF2\u627F\u8AFE":"\u9080\u4F60\u5B88\u6E2F";return`<section class="watchCard"><div class="brief"><b class="gold">${c?"\u59D4\u8A17 ":"\u4F86\u81EA "}${F("captain",h,u+" \u2197","profileLink")}\u3000${f}</b>${ae(o.expires)}</div>
       <p>${Gt(a.sector)}\u3000${l.title}\u3000\xB7\u3000\u916C\u52DE ${o.fee} \u7269\u8CC7</p>
       ${c?"":Dt("\u6E2F\u53E3\u4EFB\u52D9",hs(e,l).goal)}
       <div class="responses">${F("planPoint",a.key,"\u5B9A\u4F4D\u661F\u6E2F \u2197","secondary")}
       ${!c&&!o.signed?F("watchAccept",o.id,"\u63A5\u4E0B\u59D4\u8A17","main",d||s):""}
       ${!c||!o.signed?F("watchDecline",o.id,c?"\u64A4\u56DE":o.signed?"\u8FAD\u9000":"\u5A49\u62D2","ghost",d):""}</div></section>`}).join("")||"<p>\u76EE\u524D\u6C92\u6709\u7B26\u5408\u7684\u5B88\u6E2F\u59D4\u8A17\u3002</p>"}
    <div class="section"><b>\u4EA4\u7D66\u8AB0\u5B88\u6E2F\uFF1F</b><p>\u9EDE\u9078\u5176\u4ED6\u8239\u9577\u7684\u540D\u5B57\uFF0C\u5C31\u80FD\u79C1\u4E0B\u9080\u8ACB\u5C0D\u65B9\u5B88\u6E2F\u3002\u6BCF\u6B21\u4F54\u9818\u53EA\u53EF\u5EF6\u9577\u4E00\u6B21\u4FDD\u8B77\u671F\u3002\u63A5\u7D04\u5F8C\u5C0D\u65B9\u6709\u6B0A\u653B\u4F54\u9019\u5EA7\u6E2F\u53E3\u3002</p>
    ${F("tab","roster","\u524D\u5F80\u8239\u9577\u9032\u5EA6","mild")}</div>`}function f3(i){document.getElementById("dialog").close(),i.query="",i.filter="watch",i.switchTab("lands",!0)}function Y0(i,t,e){if(!t.startsWith("watch"))return!1;let n=document.getElementById("dialog"),s=i.me,r=i.state.watch;if(t==="watchList")return f3(i),!0;let o=(u,d,f,p,x="main")=>{i.modal(u,d+`<div class="stack">${F(f,e,p,x)}${F("close","","\u53D6\u6D88")}</div>`)};if(t==="watchPick"){let u=$0(i);return i.modal("\u8A17\u4ED8\u661F\u6E2F\u7D66 "+ee(i,+e),`<p>\u5F9E\u5009\u5EAB\u9810\u4ED8\u516B\u5C0F\u6642\u7522\u91CF\u3002\u5C0D\u65B9\u5B8C\u6210\u7576\u5730\u4EFB\u52D9\uFF0C\u82E5\u5B88\u7D04\u4FBF\u9818\u8D70\u916C\u52DE\uFF0C\u6E2F\u53E3\u591A\u53D7\u4FDD\u8B77\u4E00\u5929\u3002\u82E5\u80CC\u53DB\u5247\u53EF\u7121\u8996\u4FDD\u8B77\u671F\u596A\u6E2F\uFF0C\u916C\u52DE\u9000\u9084\u3002</p>
      <p class="gold">\u5009\u5EAB ${s.bank} \u7269\u8CC7\u3000\xB7\u3000\u4F60\u540C\u6642\u53EF\u59D4\u8A17\u4E94\u5EA7\u661F\u6E2F</p>
      ${u.map(d=>F("watchTerms",[e,d.claimed,d.key].join("/"),"<b>"+Gt(d.sector)+"\u3000"+Zt(d.sector,d.place).title+"</b><span>\u8A17\u7BA1 "+8*d.rate+" \u7269\u8CC7</span>","advice",s.bank<d.rate*8)).join("")||"<p>\u5C1A\u7121\u53EF\u8A17\u4ED8\u7684\u661F\u6E2F\u3002</p>"}`),!0}if(t==="watchTerms"||t==="watchOffer"){let[u,d,f]=e.split("/"),p=i.world.estates.find(x=>x.key===f&&x.claimed===+d&&x.owner===s.id);return p?t==="watchOffer"?(n.close(),i.command(t,{land:f,claimed:p.claimed,target:+u}),!0):(o("\u78BA\u8A8D\u8A17\u4ED8"+Zt(p.sector,p.place).title,`<p>\u9080\u8ACB ${ee(i,+u)} \u5B88\u6E2F\u3002\u5F9E\u73FE\u5728\u8D77 72 \u5C0F\u6642\u5167\u6709\u6548\uFF0C\u5C0D\u65B9\u63A5\u53D7\u5F8C\u4F60\u4E0D\u80FD\u64A4\u56DE\u300212 \u5C0F\u6642\u5167\u4E0D\u53EF\u91CD\u8907\u9080\u8ACB\u540C\u4E00\u4EBA\u3002</p>
      <p class="red">\u5C0D\u65B9\u6709\u6A5F\u6703\u80CC\u53DB\u4F60\uFF0C\u7E5E\u904E\u4FDD\u8B77\u671F\u596A\u53D6\u9019\u5EA7\u661F\u6E2F\u3002</p>`,"watchOffer","\u8A17\u7BA1 "+8*p.rate+" \u7269\u8CC7\uFF0C\u9001\u51FA\u9080\u8ACB"),!0):(n.close(),i.toast("\u9818\u5730\u5DF2\u7D93\u6613\u4E3B",!0),!0)}let a=Number(e),l=r.find(u=>u.id===a);if(!l)return n.close(),i.toast("\u9019\u4EFD\u59D4\u8A17\u5DF2\u7D93\u7D50\u675F",!0),!0;let c=i.world.estates.find(u=>u.key===l.land);if(!c)return n.close(),!0;let h=Zt(c.sector,c.place);switch(t){case"watchAccept":return o("\u627F\u8AFE\u5354\u9632"+h.title,`<p>\u63A5\u4E0B ${ee(i,l.owner)} \u7684\u5B88\u6E2F\u59D4\u8A17\u6703\u516C\u958B\u5EE3\u64AD\uFF0C\u5269\u9918\u6642\u9593 ${ae(l.expires)}\u3002\u822A\u8CBB\u7531\u4F60\u8CA0\u64D4\u3002</p>${d3}`,"watchSign","\u516C\u958B\u627F\u8AFE"),!0;case"watchHonor":return o("\u78BA\u5B9A\u5C65\u7D04",`<p>${ee(i,l.owner)} \u7E7C\u7E8C\u6301\u6709${h.title}\uFF0C\u4FDD\u8B77\u671F\u5EF6\u9577\u81F3 ${ae(Math.max(c.claimed+Kn,i.now())+Kn)} \u5F8C\uFF0C\u5B8C\u6210\u7D00\u9304\u5C07\u516C\u958B\u3002</p>`,"watchServe","\u5B88\u7D04\u4E26\u9818\u53D6 "+l.fee+" \u7269\u8CC7"),!0;case"watchBetray":return o("\u78BA\u5B9A\u596A\u53D6"+h.title+"\uFF1F",`<p>\u80CC\u53DB ${ee(i,l.owner)}\uFF0C\u653E\u68C4 ${l.fee} \u7269\u8CC7\u7684\u916C\u52DE\u3002\u4F60\u6703\u6210\u70BA\u9818\u4E3B\uFF0C\u5931\u4FE1\u7D00\u9304\u6C38\u4E45\u516C\u958B\uFF0C\u5C0D\u65B9\u53EF\u51FA\u8CC7\u61F8\u8CDE\u3002</p>`,"watchTurn","\u80CC\u53DB\u4E26\u652F\u4ED8 "+hs(s,h).needed+" \u7269\u8CC7","hostile"),!0;case"watchDecline":return o("\u7D50\u675F\u5B88\u6E2F\u59D4\u8A17",`<p>\u8A17\u7BA1\u7684 ${l.fee} \u7269\u8CC7\u5C07\u9000\u56DE\u9818\u4E3B\u3002\u82E5\u5DF2\u63A5\u53D7\u6703\u516C\u958B\u901A\u5831\u89E3\u9664\u5354\u9632\uFF0C\u4E0D\u8A18\u80CC\u53DB\u3002</p>`,"watchCancel","\u78BA\u8A8D\u89E3\u9664"),!0;case"watchSign":case"watchTurn":case"watchServe":case"watchCancel":return n.close(),i.command(t,{contract:a}),!0}return!1}var ho=i=>i?.bounty?`<small class="priceTag">\u61F8\u8CDE ${Je(i.bounty)}</small>`:"",Z0=(i,t)=>i.world.players.find(e=>e.id===t),wh=(i,t)=>t===i.me.id?[]:i.state.relationships.filter(e=>e.actor===t||e.other===t),j0=(i,t)=>{let e=wh(i,t);if(!e.length)return"";let n=e.find(o=>o.actor===t),s=e.find(o=>o.other===t),r=[];return n?.helps&&r.push(`<span class="mint">\u66FE\u6551\u4F60 ${n.helps} \u6B21</span>`),s?.helps&&r.push(`\u4F60\u6551\u904E\u5C0D\u65B9 ${s.helps} \u6B21`),n?.defences&&r.push('<span class="mint">\u66FE\u70BA\u4F60\u5B88\u6E2F '+n.defences+" \u6B21</span>"),n?.escorts&&r.push("\u5171\u540C\u8B77\u822A "+n.escorts+" \u6B21"),n?.shares&&r.push(`\u5E73\u5206 ${n.shares} \u6B21`),n?.steals&&r.push(`<span class="red">\u80CC\u53DB\u4F60 ${n.steals} \u6B21</span>`),n?.forgiven&&r.push("\u4F60\u66FE\u539F\u8AD2\u5C0D\u65B9 "+n.forgiven+" \u6B21"),s?.forgiven&&r.push("\u5C0D\u65B9\u66FE\u539F\u8AD2\u4F60 "+s.forgiven+" \u6B21"),n?.kills&&r.push(`<span class="red">\u64CA\u6BC0\u4F60 ${n.kills} \u6B21</span>`),(s?.steals||s?.kills)&&r.push("\u4F60\u66FE\u5C0D\u4ED6\u51FA\u624B"),r.length?`<div class="ties">${r.join(" \u30FB ")}</div>`:""};function qd(i,t){return!t?.radio||t.radio.until<=i.now()?"":`<div class="ties mint">\u300C${Bh[t.radio.kind].line}\u300D${ae(t.radio.until)}</div>`}function K0(i){let t=i.me,e=Zt(t.sector,t.site),n=Object.entries(Bh).filter(([r])=>(r!=="escort"||i.world.box?.carrier===t.id)&&(r!=="share"||["vein","echo"].includes(e.id))&&(r!=="peace"||e.risk)),s=t.radio?.until>i.now()||!!t.job||t.raid||!!t.paired||t.rebuild||!!i.world.meta.winner||i.state.sortie;return`<p>\u8A0A\u865F\u6703\u9644\u4E0A\u8239\u9577\u540D\u7A31\u548C\u76EE\u524D\u5EA7\u6A19\uFF0C\u5168\u5B87\u5B99\u90FD\u80FD\u770B\u5230\u3002\u6642\u9593\u5167\u53EA\u80FD\u50B3\u4E00\u6B21\u3002</p>
    ${qd(i,t)}
    <div class="radioPanel">${n.map(([r,o])=>F("transmit",r,"<b>"+o.title+"</b><span>"+o.line+"</span>","secondary",s)).join("")}</div>
    <p>\u8A0A\u606F\u516C\u958B\u9001\u51FA\u3002\u9055\u53CD\u505C\u706B\u6216\u5E73\u5206\u627F\u8AFE\u6642\uFF0C\u7CFB\u7D71\u6703\u516C\u5E03\u4F60\u53CD\u6094\uFF0C\u5C0D\u65B9\u53EF\u767C\u8D77\u61F8\u8CDE\u3002</p>`}function Q0(i,t,e){let n=i.me,s=i.now(),r=Z0(i,e.id),o=i.state.invitations.find(p=>p.other===e.id&&p.until>s),a=o?.phase==="invite",l=["vein","echo"].includes(t.id),c=Ph(n),h=i.world.box?.guard&&i.world.box.carrier===e.id&&i.world.box.guard!==n.id,u=Tf(n,e,h,s),d=!!n.job||e.exposed||n.hot>s||!e.available||n.power<8||n.cargo>lr-60,f="";return l&&!Wi(i)&&!Wi(i,e.id)&&(a?f=`<div class="inviting">${o.sent?"\u5DF2\u9001\u51FA\u9080\u8ACB":"\u6536\u5230\u6253\u6488\u9080\u8ACB"}\u3000${ae(o.until)}
       <div class="responses">${o.sent?"":F("agree",e.id,"\u67E5\u770B\u9080\u8ACB","main",d)}${F("cancelOffer",e.id,o.sent?"\u64A4\u56DE":"\u5A49\u62D2","secondary")}</div></div>`:o?.phase==="cool"?f=`<small>\u6253\u6488\u51B7\u537B\u3000${ae(o.until)}</small>`:e.available&&(f=`<div class="responses">${F("offer",e.id,"\u9080\u8ACB\u5171\u540C\u6253\u6488","secondary",d)}</div>`)),`<div class="enemy">
    <div class="titleline">${F("captain",e.id,oe(e.name)+" \u2197","profileLink")}${ho(r)}</div>
    <small>\u8239\u6BBC ${e.hp}%\u3000${e.cargo!=null?"\u8239\u8CA8 "+e.cargo:"\u8CA8\u7269\u672A\u77E5"}\u3000${e.shield>s?"\u8B77\u76FE\u4E2D":e.exposed?"\u4EA4\u6230\u4E2D":""}</small>
    ${e.rig!=="standard"?`<small>\u3000${Ds(e).label}</small>`:""}
    ${qd(i,r)}${j0(i,e.id)}
    <div class="responses">${t.risk?F("attack",e.id,"\u958B\u706B\u3000"+u+" \u50B7\u5BB3\u3000\u2212"+c.power+" \u96FB","hostile",!!n.job||n.shoot>s||n.power<c.power):""}
      ${e.needs&&e.available?F("help",e.id,"\u6551\u63F4 \u221212 \u96FB","secondary",!!n.job||n.power<12):""}</div>
    ${f}</div>`}var Xd=`<div class="pact">
  <div>\u5169\u4EBA\u90FD\u5B88\u7D04<b class="mint">\u5404\u5F97 36 \u8CA8\u7269</b></div>
  <div>\u53EA\u6709\u4E00\u4EBA\u7368\u541E<b class="gold">\u7368\u541E\u8005\u5F97 60\uFF0C\u53E6\u4E00\u4EBA 0</b></div>
  <div>\u5169\u4EBA\u90FD\u7368\u541E<b class="red">\u7206\u70B8\uFF0C\u5404\u640D 72 \u8239\u6BBC</b></div>
</div>`;function t1(i){let t=i.me,e=i.state.invitations.find(r=>r.phase==="deal"),n=Z0(i,t.paired);if(!e)return"<h2>\u6B63\u5728\u62C6\u89E3\u6253\u6488\u8259\u2026</h2>";let s=i.now();return`<div class="brief"><div class="eyebrow">\u5171\u540C\u6253\u6488\u3000/\u3000\u79D8\u5BC6\u5206\u914D</div>${ae(e.until)}</div>
    <h2>${ee(i,t.paired)}</h2>${ho(n)}
    ${j0(i,t.paired)||"<p>\u9019\u662F\u4F60\u5011\u7B2C\u4E00\u6B21\u5408\u4F5C\u3002</p>"}
    ${Xd}
    ${Dt("\u4F60\u7684\u8239\u6BBC",t.hp+"%")}
    ${t.hp<=72?'<p class="red">\u7206\u70B8\u6703\u6467\u6BC0\u4F60\u7684\u98DB\u8239\u3002</p>':""}
    ${e.choice?`<p class="note">\u9078\u64C7\u5DF2\u5C01\u5B58\u3000\xB7\u3000${e.choice==="share"?"\u5E73\u5206":"\u7368\u541E"}<br>\u6B63\u5728\u7B49\u5F85\u53E6\u4E00\u4F4D\u8239\u9577\u3002</p>`:`<div class="stack">${F("decide","share","\u5B88\u7D04\u5E73\u5206","main",e.until<=s)}${F("decide","take","\u80CC\u53DB\u4E26\u7368\u541E","hostile",e.until<=s)}</div>`}
    <p>\u9001\u51FA\u5F8C\u7121\u6CD5\u66F4\u6539\u3002\u5169\u4EBA\u9078\u5B9A\u624D\u4E00\u8D77\u63ED\u66C9\u3002\u903E\u6642\u672A\u6C7A\u5247\u96D9\u65B9\u6C92\u6709\u6536\u7A6B\uFF0C\u5DF2\u4ED8\u96FB\u529B\u4E0D\u9000\u3002\u80CC\u53DB\u5C07\u5EE3\u64AD\uFF0C\u53D7\u5BB3\u8005\u53EF\u61F8\u8CDE\u3002</p>`}function e1(i,t){let e=i.me,n=!i.memorial&&e.id!==t.id,s=t.id,r=Zt(t.sector,t.site),o=wh(i,s),a=o.find(d=>d.actor===s),l=o.find(d=>d.other===s),c=i.state.posts.find(d=>d.mark===s),h=(d,f)=>`<div><span>${d}</span><b>${l?.[f]||0}</b><b>${a?.[f]||0}</b></div>`,u=t.dest&&Zt(t.next??t.sector,t.dest);return`<div class="brief"><b class="dot ${t.online?"online":""}">${t.online?"\u5728\u7DDA":"\u96E2\u7DDA"}\u3000\xB7\u3000${t.phase}</b>${ho(t)}</div>
    ${qd(i,t)}<p>${fn(t.sector)}\u3000\xB7\u3000${r.title}${u?" \u2192 "+u.title:""}<br><span class="coords">${Ai(r)}</span></p>
    ${n?Lf(i,t,l,a):""}
    <div class="summaryGrid">${Dt("\u6700\u9060\u62B5\u9054",Gt(t.best))}${Dt("\u904A\u73A9\u6642\u6578",Us(t.played))}
    ${Dt("\u9818\u5730",t.lands+" \u9846")}${Dt("\u6BCF\u5C0F\u6642",Je(t.income)+" \u7269\u8CC7")}
    ${t.lunar?Dt("\u767B\u6708\u98DB\u884C",t.lunar+" \u6B21"):""}${Dt("\u8CC7\u6E90\u5408\u8A08",Je(t.resources))}${Dt("\u6467\u6BC0\u73A9\u5BB6",Je(t.kills)+" \u8258")}</div>
    <div class="past"><span>\u6551\u63F4 ${t.history?.helps||0}</span><span>\u5B88\u7D04\u5E73\u5206 ${t.history?.shares||0}</span><span>\u5171\u540C\u8B77\u822A ${t.history?.escorts||0}</span><span>\u5B88\u6E2F ${t.history?.defences||0}</span><span class="${t.history?.steals?"red":""}">\u80CC\u53DB ${t.history?.steals||0}</span><span class="${t.broken?"red":""}">\u516C\u958B\u5931\u4FE1 ${t.broken||0}</span></div>
    ${n?`<h3>\u6211\u5011\u4E4B\u9593</h3>
      ${o.length?`<div class="tallies"><div><span>\u7D00\u9304</span><span>\u6211\u5C0D\u4ED6</span><span>\u4ED6\u5C0D\u6211</span></div>${h("\u6551\u63F4","helps")}${h("\u5B88\u7D04\u5E73\u5206","shares")}${h("\u5171\u540C\u8B77\u822A","escorts")}${h("\u5B88\u6E2F","defences")}${h("\u80CC\u53DB","steals")}${h("\u64CA\u6BC0","kills")}</div>`:"<p>\u9084\u6C92\u6709\u6551\u63F4\u3001\u5171\u540C\u6253\u6488\u6216\u64CA\u6BC0\u7684\u7D00\u9304\u3002</p>"}
      ${a?.lastHelp>i.now()-Kn?'<p class="mint">\u904E\u53BB\u4E00\u5929\uFF0C\u9019\u4F4D\u8239\u9577\u66FE\u51FA\u624B\u6551\u4F60\u3002</p>':""}`:""}
    ${c?`<p class="gold">\u4F60\u5DF2\u8A17\u7BA1 ${c.amount} \u7269\u8CC7\u3002\u4E0B\u4E00\u4F4D\u64CA\u6BC0\u76EE\u6A19\u7684\u8239\u9577\u5C07\u9818\u53D6\u3002</p>`:a?.grievance&&!i.world.meta.winner?`<h3>${a.compensation?"\u9078\u64C7\u5176\u4ED6\u61F8\u8CDE\u91D1\u984D":"\u61F8\u8CDE\u9019\u4F4D\u8239\u9577"}</h3>
        <p>\u5C0D\u65B9\u66FE\u64CA\u6BC0\u6216\u80CC\u53DB\u4F60\u3002\u5F9E\u5009\u5EAB\u51FA\u8CC7\uFF0C\u9918\u984D ${Je(e.bank)}\u3002</p>
        <div class="responses">${[12,36,72].filter(d=>d!==a.compensation).map(d=>F("post",s+"-"+d,d+" \u7269\u8CC7","hostile",e.bank<d||!!e.job||e.raid||e.paired||e.rebuild)).join("")}</div>`:""}
    ${i.memorial?"":q0(i,s)}
    <div class="stack">${F("track",s,"\u5B9A\u4F4D\u98DB\u8239\u3000\u2197","main")}</div>`}var Zd={join:"\u51FA\u822A",first:"\u958B\u62D3",jump:"\u8F49\u79FB",dock:"\u62B5\u9054",gain:"\u88DC\u7D66",rare:"\u767C\u73FE",claim:"\u4F54\u9818",bad:"\u707D\u96E3",loss:"\u9047\u96E3",kill:"\u64CA\u6BBA",pulse:"\u7926\u8108",boss:"\u9996\u9818",duel:"\u6C7A\u88C2",loot:"\u596A\u53D6",attack:"\u4EA4\u706B",win:"\u52DD\u5229",notice:"\u901A\u5831",betray:"\u80CC\u53DB",trust:"\u5B88\u7D04",bounty:"\u61F8\u8CDE",help:"\u6551\u63F4",box:"\u9ED1\u76D2",radio:"\u516C\u983B",watch:"\u5B88\u6E2F",plot:"\u5BC6\u8A0A",apology:"\u8CE0\u511F",mercy:"\u548C\u89E3"};var o1=["bad","attack","duel","kill","loss","loot","boss","betray","bounty"],jd=(i,t=!1)=>{let e=new Date(i);return(t?Nn(e.getMonth()+1,2)+"/"+Nn(e.getDate(),2)+" ":"")+Nn(e.getHours(),2)+":"+Nn(e.getMinutes(),2)+":"+Nn(e.getSeconds(),2)},sr=(i,t,e)=>i.world.estates.find(n=>n.sector===t&&n.place===e),p3=i=>`<span class="tag ${i.risk?"danger":""}">${i.risk?"\u53EF\u4EA4\u706B":"\u5B89\u5168\u5340"}</span>`;function a1(i){return[["\u4F4D\u7F6E",Gt(i.sector),"",!1],["\u71C3\u6599",i.fuel,100,i.fuel<18],["\u96FB\u529B",i.power,100,i.power<12],["\u8239\u6BBC",i.hp,"%",i.hp<=40],["\u7CE7\u98DF",i.food,20,i.food<2],["\u8CA8\u8259",i.cargo,120,i.cargo>=108],["\u5009\u5EAB",Je(i.bank),"",!1],["\u8E8D\u9077",i.charges,3,!i.charges]].map(([t,e,n,s])=>`<div class="metric ${s?"warn":""}"><span>${t}</span><div><b>${e}</b>${n?`<em>${n==="%"?n:" / "+n}</em>`:""}</div></div>`).join("")}function l1(i,t,e){let n=i.me,s=i.sector,r=i.world.meta,o=Ca(s),a=[["home","moon"],["home","echo"],["echo","garden"],["home","vein"],["moon","vein"],["vein","garden"],["vein","boss"],["boss","rift"],["garden","rift"]],l=([p,x],m="")=>`<path class="${m}" d="M ${o[p].x*1e3} ${o[p].y*1e3} L ${o[x].x*1e3} ${o[x].y*1e3}"/>`,c=a.map(p=>l(p)).join(""),h=n.job?.type==="go"?n.job.dest:i.point;s===n.sector&&n.site!==h&&(c+=l([n.site,h],"to"));let u=Ns(s).map(p=>{let x=o[p.id],m=s===n.sector&&p.id===n.site,g={home:.21,moon:.118,garden:.134,vein:.153,boss:.146,echo:.141,rift:.166}[p.id],y=s===r.flare&&p.id==="vein",M=i.state.wrecks.some(v=>v.sector===s&&v.place===p.id),_=sr(i,s,p.id),w=i.world.players.filter(v=>v.id!==n.id&&v.sector===s&&v.site===p.id&&v.online).length,T=m?i.memorial?"\u79FB\u5C45\u5730":"\u4F60\u5728\u9019\u88E1":Mh(i,p)?"\u65B9\u821F\u9ED1\u76D2":M?"\u6B98\u9AB8":i.focus?.site===p.id&&i.focus?.sector===s?"\u4E8B\u4EF6\u5EA7\u6A19":y?"\u7926\u8108\u5674\u767C":p.id==="boss"&&i.state.raid&&n.sector===s?"\u4E8B\u4EF6\u4E2D":_?.owner?"\u2691 "+(_.owner===n.id?"\u9818\u5730":ee(i,_.owner)):"";return`<button data-k="point" data-v="${p.id}" aria-label="${p.title}" class="poi ${p.id} ${x.x<.5?"flipped":""} ${Mh(i,p)?"recorder-site":""} ${p.risk?"risk":""} ${p.id===i.point?"active":""}" style="--sz:${Math.max(39,Math.round(Math.min(t*.86,e)*g))}px;left:${x.x*100}%;top:${x.y*100}%">
      ${w?`<i class="visitor" title="\u5176\u4ED6\u5728\u7DDA\u8239\u9577">${w}</i>`:""}${T?`<span class="${m||_?.owner?"homeTag":"eventPin"}">${T}</span>`:""}<strong>${p.title}</strong></button>`}).join(""),d=s>=r.frontier,f=`${F("sector",s-1,"\u2039","icon",!s)}<button class="sectorMenu" data-k="atlas" data-v="${s}" title="\u9060\u5F81\u7E3D\u5716"><strong><span class="code">${Gt(s)}</span>${fn(s)}</strong> \u25BE</button>${F("sector",s+1,"\u203A","icon",d)}
    ${!r.winner&&i.world.box&&!i.world.box.paid?F("boxPin","","\u9ED1\u76D2 "+Gt(i.world.box.sector),"boxPin"):""}
    ${F("sector",r.frontier,"\u524D\u7DDA "+Gt(r.frontier),"align")}
    ${i.memorial?"":F("self","","\u6211\u7684\u8239","ghost")}`;return{lanes:c,markers:u,title:f}}function c1(i){let t=i.me,e=i.world.meta,n=t.job,s=Zt(t.sector,t.site);if(e.winner)return`<div class="status"><strong class="gold">${ee(i,e.winner)}\u3000\xB7\u3000\u9996\u4F4D\u958B\u62D3\u8005</strong>
    <div class="line"><i style="--p:100%"></i></div><small>${new Date(e.finish).toLocaleDateString("zh-TW")}\u3000\xB7\u3000\u96F2\u5CAC ${Gt(ke)}</small></div>
    ${F("replayLanding","","\u91CD\u770B\u8457\u9678","mild")}`;let r=!t.raid&&!t.paired&&!t.job&&Ti(i),o=r&&i.tab==="map"&&i.now()-r.at<6e5,a=t.rebuild?"\u98DB\u8239\u640D\u6BC0\uFF0C\u8ACB\u9078\u64C7\u91CD\u751F\u9EDE":t.raid?"\u5DF2\u9032\u5165\u55AE\u4EBA\u751F\u9084\u4E8B\u4EF6":n?t.last:s.title+"\u3000\xB7\u3000"+t.last;return`<div class="status">${e.winner?"\u672C\u6B21\u9060\u5F81\u5DF2\u7D50\u675F":n?`${ae(n.end)}\u3000<span>${a}</span>`:oe(a)}<div class="line"><i ${n?'id="travelBar"':""} style="--p:${n?0:t.sector*100/ke}%"></i></div>
    <small>${i.training?"\u55AE\u4EBA\u6F14\u7FD2":e.period===Kn?jn:"\u52A0\u901F\u6E2C\u8A66"}\u3000\xB7\u3000\u7B2C ${Math.max(1,Math.floor((i.now()-e.epoch)/e.period)+1)} \u5929\u3000\xB7\u3000\u822A\u7A0B ${t.sector} / ${ke}</small></div>
    <div class="charge">${t.charges<3?"\u4E0B\u6B21\u84C4\u80FD "+ae(t.next):"\u84C4\u80FD\u5DF2\u6EFF"}<br><small>\u63A2\u6E2C\u81F3 ${Gt(yo(e,i.now()))}</small></div>
    ${o?F("report",r.seq,"\u6230\u5831","mild"):""}
    ${t.rebuild?F("tab","lands","\u9078\u64C7\u91CD\u751F","main"):i.tab==="map"?i.point===t.site&&i.sector===t.sector?F("plan","","\u822A\u884C\u8A08\u756B","ghost"):F("self","","\u56DE\u5230\u8239\u4F4D","ghost"):F("tab","map","\u8FD4\u56DE\u661F\u5716","secondary")}`}function n1(i,t){let e=i.me,n=sr(i,t.sector,t.id),s=i.now(),r=hs(e,t);if(!r)return"";let o=n?.owner===e.id,a=n?.owner&&(n?.defended||n.claimed+Kn),l=a>s,c=n?.owner?ee(i,n.owner):"\u5C1A\u672A\u4F54\u9818",h=t.sector===e.sector&&t.id===e.site;return Dn(`<div class="titleline"><b>${o?"\u6211\u7684\u9818\u5730":r.title}</b><span class="gold">+${r.rate} \u7269\u8CC7 / \u5C0F\u6642</span></div>
    ${Dt("\u9818\u4E3B",c)}
    ${l?Dt(n.defended?"\u5354\u9632\u4FDD\u8B77\u671F":"\u4FDD\u8B77\u671F",ae(a)):""}
    ${n?.byPilot?Dt("\u66FE\u5354\u9632",ee(i,n.byPilot)):""}
    ${h&&X0(i,n,r)||(o?"<p>\u6240\u6709\u8239\u9577\u90FD\u80FD\u5728\u6B64\u8F49\u79FB\u548C\u91CD\u5EFA\u3002\u6BCF\u6EFF\u4E00\u5C0F\u6642\uFF0C\u7522\u51FA\u6703\u9032\u5165\u4F60\u7684\u5009\u5EAB\u3002</p>":`<p>${r.done?"\u2713":"\u25CB"} ${r.goal}\uFF0C\u4EA4\u4ED8 ${r.needed} \u7269\u8CC7\u3002${l?"\u4FDD\u8B77\u671F\u7D50\u675F\u624D\u80FD\u63A5\u7BA1\u3002":""}</p>
      ${h?`<div class="stack">${Ln("claim",n?.owner?"\u4EA4\u4ED8\u4EFB\u52D9\u4E26\u63A5\u7BA1":"\u4EA4\u4ED8\u4EFB\u52D9\u4E26\u4F54\u9818","secondary",!!e.job||!!l||!r.done||!r.enough)}</div>`:""}`)}`)}function m3(i,t){let e=i.me,n=sr(i,t.sector,t.id),s=sr(i,e.sector,e.site);if(!n||e.site===t.id&&e.sector===t.sector)return"";if(!s)return Dn("<p>\u9019\u88E1\u5DF2\u958B\u901A\u661F\u969B\u8F49\u79FB\u3002\u8ACB\u5148\u5728\u5DF2\u4F54\u9818\u7684\u4EBA\u985E\u661F\u6E2F\u767B\u8239\u3002</p>");let r=vo(e,n),o=e.bank-r.cost;return Dn(`<b>\u661F\u969B\u8F49\u79FB</b>${Dt("\u822A\u8DDD",r.distance+" \u55AE\u4F4D")+Dt("\u6240\u9700\u8CBB\u7528",r.cost+" \u5009\u5EAB\u7269\u8CC7")}
    <div class="stack">${F("transfer",n.key,o<0?"\u5009\u5EAB\u5C1A\u7F3A "+-o+" \u7269\u8CC7":"\u7ACB\u5373\u8F49\u79FB\u3000\xB7\u3000\u62B5\u9054\u5F8C\u9918 "+Je(o),"mild",e.job||o<0)}</div>`)}function Jd(i,t,e=0){let n=i.world.meta,s=i.me;if(s.sector===ke)return"";let r=e||cs(s.sector,n.frontier,t),o=r-s.sector,a=cr(o,s),l=i.now(),c=r>yo(n,l)?"\u7B49\u5F85\u63A2\u6E2C\u6CE2\u524D\u9032":s.jumpLock>l?"\u91CD\u5EFA\u6821\u6E96\u4E2D":t&&s.riftAt>l?"\u88C2\u9699\u51B7\u537B\u4E2D":s.charges?s.fuel<a.fuel||s.food<a.food?"\u8ACB\u5148\u88DC\u7D66":"":"\u7B49\u5F85\u84C4\u80FD";return Dn(`<div class="titleline"><b>${t?"\u88C2\u9699\u8CED\u6CE8":o>1?"\u516C\u5171\u9AD8\u901F\u822A\u9053":"\u524D\u5F80\u4E0B\u4E00\u661F\u7CFB"}</b><span class="code blue">${Gt(r)}\u3000\u2197</span></div>
    ${Dt("\u8DE8\u8D8A "+o+" \u6BB5 \xB7 "+mo(s,30)+" \u79D2","\u2212"+a.fuel+" \u6CB9\u3000\u2212"+a.food+" \u7CE7\u3000\u22121 \u8E8D\u9077")}
    <p>${s.fuel>=a.fuel&&s.food>=a.food?"\u62B5\u9054\u5F8C\u9918 "+(s.fuel-a.fuel)+" \u6CB9\u3001"+(s.food-a.food)+" \u7CE7\u3002":"\u7269\u8CC7\u4E0D\u8DB3\u3002"}${t?"\u5931\u6557\u4ECD\u6703\u8017\u7528\u7269\u8CC7\uFF0C\u8239\u6BBC\u518D\u6E1B 30\u3002":""}</p>
    ${s.jumpLock>l?Dt("\u6821\u6E96\u5269\u9918",ae(s.jumpLock)):t&&s.riftAt>l?Dt("\u51B7\u537B\u5269\u9918",ae(s.riftAt)):""}
    <div class="stack">${e?F("leg",r,c||"\u8E8D\u9077\u81F3 "+Gt(r),"main",!!c||!!s.job):Ln(t?"rift":"jump",c||(t?"\u7A7F\u8D8A\u88C2\u9699\u3000\xB7\u300037%":"\u51FA\u767C\u524D\u5F80 "+Gt(r)),t?"hostile":"main",!!c||!!s.job)}
      ${!t&&o>1&&!e?F("shorter","","\u9078\u64C7\u4E2D\u9014\u505C\u9760\u9EDE","secondary",!!s.job):""}</div>`)}function i1(i,t){let e=i.me,n=i.now(),s=t.risk,r=i.state.nearby,o=i.state.wrecks.filter(a=>a.place===t.id&&a.expires>n);return!s&&!r.length?"":Dn(`<div class="titleline"><b>\u8FD1\u8DDD\u96F7\u9054</b><span class="${s?"red":"mint"}">${r.length} \u8258\u5176\u4ED6\u98DB\u8239</span></div>
    ${r.length?"":"<p>\u66AB\u6642\u6C92\u6709\u53EF\u8FA8\u8B58\u7684\u76EE\u6A19\u3002</p>"}
    ${r.map(a=>Q0(i,t,a)).join("")}
    ${e.shoot>n?Dt("\u6B66\u5668\u51B7\u537B",ae(e.shoot)):""}
    ${s?`<div class="stack">${Ln("shield",e.shield>n?"\u8B77\u76FE\u904B\u4F5C\u4E2D":"\u555F\u52D5\u8B77\u76FE \u221212 \u96FB","secondary",e.shieldNext>n||e.power<12||e.job&&e.job.openUntil<=n)}</div>
       ${e.shieldNext>n?Dt("\u8B77\u76FE\u51B7\u537B",ae(e.shieldNext)):""}`:""}
    ${o.map(a=>`<div class="enemy">${Dt(ee(i,a.source)+" \u7684\u6B98\u9AB8",ae(a.expires))}
      ${F("salvage",a.id,"\u6253\u6488 "+a.amount+" \u8CA8\u7269","secondary",e.cargo>=120||!!e.job)}</div>`).join("")}`)}function g3(i,t,e,n,s){if(!["moon","vein","echo"].includes(t.id))return"";let r=s&&i.job?.type==="mine",o=s&&i.scanUntil>n,a=r?i.job:ar(i,t,e,o),l=lr-i.cargo,c=t.risk?"\u3000\u9047\u96AA "+a.risk+"% \xB7 \u2212"+a.loss+" \u8239\u6BBC":"",h=r?"\u4F5C\u696D\u4E2D":s?"\u9810\u8A08\u53D6\u5F97":"\u62B5\u9054\u53EF\u63A1",u=(a.fresh??or)>0?"\u8DB3\u91CF "+(a.fresh??or)+" / "+or:"\u7522\u91CF\u4E0B\u964D",d=a.fresh===0?"\u63DB\u5730\u9EDE\u53EF\u53D6\u65B0\u8CA8\u3002":a.fresh===1?"\u4E0B\u6B21\u8D77\u8CA8\u7269\u905E\u6E1B\u3002":"";return Dt(h+"\u3000"+Math.min(l,a.amount)+" \u8CA8\u7269"+(l<a.amount?"\uFF08\u8259\u4F4D\u4E0D\u8DB3\uFF09":""),t.risk?c:"\u22126 \u96FB \u22121 \u7CE7")+Dt(u+(t.risk&&!o&&!r?" \xB7 \u53EF\u6383\u63CF\u907F\u96AA":""),"\u66F4\u65B0 "+ae(e.pulse))+(d?'<small class="gold">'+d+(t.id==="moon"?"\u71C3\u6599\u88DC\u7D66\u4E0D\u53D7\u5F71\u97FF\u3002":"")+"</small>":"")}function h1(i){let t=i.me,e=i.world.meta,n=Zt(i.sector,i.point),s=i.now(),r=t.job;if(e.winner)return y0(i);if(i.state.sortie)return`<div class="eyebrow">LUNAR MISSION</div><h2>\u5730\u6708\u98DB\u884C\u4E2D</h2><p>${ln?"\u4E0A\u6B21\u7684\u822A\u7A0B\u5DF2\u66AB\u505C\u3002\u96E2\u958B\u98DB\u884C\u756B\u9762\u5169\u5206\u9418\u5167\u53EF\u63A5\u56DE\u98DB\u8239\uFF0C\u903E\u6642\u5C07\u56DE\u5230\u5730\u7403\u767C\u5C04\u6E2F\u3002":"\u8ACB\u5728\u98DB\u884C\u5206\u9801\u7E7C\u7E8C\u9019\u8D9F\u4EFB\u52D9\u3002\u82E5\u5206\u9801\u5DF2\u95DC\u9589\uFF0C\u4F60\u53EF\u5728\u5169\u5206\u9418\u5167\u63A5\u56DE\u98DB\u8239\u3002"}</p>
    <div class="stack">${F("takeoff","","\u63A5\u56DE 3D \u98DB\u884C","main")}${F("endFlight","","\u4E2D\u6B62\u4EFB\u52D9","secondary")}</div>`;if(t.paired)return t1(i);if(t.raid&&i.state.raid?.me)return x3(i);if(t.rebuild)return`<div class="eyebrow">RECONSTRUCTION</div><h2>\u9078\u64C7\u91CD\u751F\u9EDE</h2><p>${oe(t.last)}\u3002\u4F60\u53EF\u5728\u539F\u5B9A\u751F\u5B58\u9EDE\u91CD\u5EFA\uFF0C\u6216\u9078\u64C7\u4EFB\u4F55\u4EBA\u985E\u5DF2\u4F54\u9818\u7684\u661F\u7403\u3002</p>
    ${Dt("\u91CD\u5EFA\u5012\u6578",ae(t.revive))}
    <div class="stack">${F("respawn","previous","\u65BC"+Zt(t.sector,t.site).title+"\u91CD\u5EFA","main",s<t.revive)}
    ${F("tab","lands","\u9078\u64C7\u5176\u4ED6\u661F\u6E2F")}</div>
    <p class="note">\u8DE8\u661F\u7CFB\u91CD\u751F\u5C07\u5931\u53BB\u5269\u9918\u7684 ${t.cargo} \u4EFD\u8CA8\u7269\uFF0C\u8E8D\u9077\u5F15\u64CE\u8981\u6821\u6E96 ${xo(e.period)}\u3002\u5009\u5EAB\u8207\u9818\u5730\u5747\u4FDD\u7559\u3002</p>`;let o=t.site===n.id&&i.sector===t.sector,a=`<div class="brief"><span class="eyebrow">${o?"\u76EE\u524D\u4F4D\u7F6E":"\u9078\u5B9A\u76EE\u6A19"}</span>${p3(n)}</div>
    <h2>${n.title}</h2><span class="coords">${Ai(n)}</span>
    ${i.focus&&i.focus.site===n.id&&i.focus.sector===n.sector?`<p class="note">${jd(i.focus.at,!0)}<br>${oe(i.focus.text)}
    ${i.focus.expires?i.focus.expires>s?" \xB7 "+ae(i.focus.expires):" \xB7 \u5DF2\u5230\u671F":""}</p>${Pf(i,i.focus)}`:""}
    <p>${n.note}</p>${g3(t,n,e,s,o)}${n.id==="boss"?'<p class="note">'+Fd(n.sector).rule+"</p>":""}`,l=i.world.activity.find(d=>d.sector===n.sector&&d.place===n.id),c=n.risk?Dt("\u8FD1 30 \u5206\u9418\u901A\u5831","\u4EA4\u706B "+(l?.shots||0)+"\u3000\u64CA\u6BC0 "+(l?.kills||0)):"",h=n.id==="vein"&&n.sector===e.flare?Dt("\u7A00\u6709\u7926\u8108 \xB7 \u6700\u591A 60",ae(e.pulse)):"";if(!o&&Wi(i))return a+Dn("<p>\u9ED1\u76D2\u904B\u9001\u4E2D\u3002\u8ACB\u56DE\u5230\u8239\u4F4D\uFF0C\u7A69\u5B9A\u9ED1\u76D2\u5F8C\u5F9E\u904B\u9001\u9762\u677F\u51FA\u767C\u3002</p>"+F("self","","\u8FD4\u56DE\u9ED1\u76D2\u4EFB\u52D9","main"));if(!o){let d=Ua(t,n,e.frontier),f=t.fuel-d.fuel,p=d.far?`<p class="note">${d.back?"\u8FD4\u56DE\u5DF2\u8D70\u904E\u7684\u661F\u7CFB\u9700\u4F7F\u7528\u661F\u6E2F\u8F49\u79FB\u3002":Zt(t.sector,t.site).safe?"\u9810\u4F30 "+d.legs+" \u6B21\u8E8D\u9077\u3001"+d.fuel+" \u6CB9\u3001"+d.food+" \u7CE7\u3002\u9996\u6BB5\u5230 "+Gt(d.first)+"\uFF0C\u53E6\u8A08\u505C\u9760\u88DC\u7D66\u548C\u84C4\u80FD\u6642\u9593\u3002":"\u8ACB\u5148\u8FD4\u56DE\u672C\u661F\u7CFB\u7684\u5B89\u5168\u661F\u7403\uFF0C\u518D\u51FA\u767C\u524D\u5F80\u5176\u4ED6\u661F\u7CFB\u3002"}</p>
        <div class="stack">${F("tab","lands","\u67E5\u770B\u4EBA\u985E\u661F\u6E2F")}</div>`:`${Dt("\u7576\u5730\u822A\u884C\u8DDD\u96E2",d.distance+" \u55AE\u4F4D")+Dt("\u822A\u7A0B",d.seconds+" \u79D2\u3000\u2212"+d.fuel+" \u6CB9")}
      <div class="stack">${F("go",n.id,r?"\u822A\u884C\u4F5C\u696D\u4E2D":f<0?n.safe?"\u8ACB\u6C42\u62D6\u8239\u3000\xB7\u300032 \u79D2":"\u71C3\u6599\u4E0D\u8DB3":"\u98DB\u5F80\u6B64\u8655\u3000\xB7\u3000\u9918 "+f+" \u6CB9","main",r||f<0&&!n.safe)}
      ${F("self","","\u8239\u4E0A\u64CD\u4F5C","ghost")}</div>`;return a+h+c+G0(i,n)+Dn(p)+(d.first&&Zt(t.sector,t.site).safe?Jd(i,!1,d.first):"")+Hd(i,n,o)+m3(i,n)+n1(i,n)+(n.id==="home"?Sh(n.sector):"")}let u="";if(n.safe){i.training==="finish"&&n.id==="home"&&(u+=F("go","garden","\u885D\u523A\u524D\u5F80\u96F2\u5CAC\u3000\xB7\u3000\u5C0D\u624B\u5C07\u7DCA\u8FFD\u5728\u5F8C","main",!!r)),n.sector===0&&n.id==="home"&&(u+=F("flight","",t.lunar?"\u518D\u6B21\u99D5\u8239\u767B\u6708\u3000\xB7\u30003D":"\u89AA\u81EA\u99D5\u8239\u767B\u6708\u3000\xB7\u30003D","main",!!r||t.cargo>108)),n.id==="garden"&&n.sector===ke&&(u+=Ln("land","\u964D\u843D\u79FB\u5C45\u5730\u3000\xB7\u300012 \u6CB9 8 \u96FB","main",!!r||t.fuel<12||t.power<8)),n.id==="moon"&&(u+=Ln("mine","\u7CBE\u7149\u6C34\u51B0\u3000\xB7\u300012 \u79D2","main",!!r||t.power<6||!t.food||t.cargo>=120));let d=Na(t,n);u+=Ln("supply",d.help+(t.cargo?"\uFF0C\u4EA4\u8CA8 +"+t.cargo:""),"secondary",!!r||!d.possible),d.fee&&sr(i,n.sector,n.id)&&(u+=F("fullPrice",d.fee,"\u661F\u6E2F\u5168\u88DC\u7D66\u3000\u2212"+d.fee+" \u7269\u8CC7","mild",!!r||t.bank+t.cargo<d.fee)),n.id==="home"&&(u+=Ln("scan","\u6383\u63CF\u661F\u6E2F\u3000\u2212"+go(t)+" \u96FB","secondary",!!r||t.power<go(t)));let f=sr(i,n.sector,n.id)?F("tab","lands","\u661F\u969B\u8F49\u79FB","mild",!!r):"";u+=`<div class="responses">${f}${F("refit","",t.rig&&t.rig!=="standard"?"\u8239\u5862 \xB7 "+Ds(t).label:"\u8239\u5862\u6539\u88DD","secondary",!!r)}</div>`}else!Wi(i)&&(n.id==="vein"||n.id==="echo")&&(u+=Ln("mine",(n.id==="vein"?"\u63A1\u96C6\u7926\u7269":"\u56DE\u6536\u5931\u806F\u8239\u8CA8")+"\u3000\u22126 \u96FB \u22121 \u7CE7","main",!!r||t.power<6||!t.food||t.cargo>=120)),n.id==="boss"&&(u+=F("raid","","\u96C6\u7D50\u6311\u6230\u3000\xB7\u3000\u55AE\u4EBA\u751F\u9084","hostile",!!r||t.hot>s||i.state.raid&&i.state.raid.stage!=="gather")),u+=Ln("scan","\u6383\u63CF\u5468\u570D \u2212"+go(t)+" \u96FB","secondary",!!r||t.power<go(t)),t.core&&(u+=Ln("restore","\u6D88\u8017\u6838\u5FC3\u4FEE\u5FA9\u98DB\u8239","mild",t.hp===100));return a+Hd(i,n,o)+h+c+(n.risk?i1(i,n):"")+`<div class="stack">${u}</div>${t.scanUntil>s?Dt("\u6383\u63CF\u6709\u6548",ae(t.scanUntil)):""}`+n1(i,n)+(n.safe?Jd(i,!1):n.id==="rift"?Jd(i,!0):"")+(n.risk?"":i1(i,n))+(n.id==="home"?Sh(n.sector):"")}function Ra(i,t,e,n=()=>!1){return`<div class="role">${Object.entries(t).map(([s,r])=>`<button data-k="${i}" data-v="${s}" aria-pressed="${e===s}" ${n(s)?"disabled":""}>${r}</button>`).join("")}</div>`}function x3(i){let t=i.state.raid,e=t.members.filter(y=>y.live),n=t.me,s=i.orders,r=i.me,o=t.stage==="together",a=t.stage==="gather",l=e.find(y=>y.id===r.id),c=Fd(t.sector),h=yf(e),u=h>e.length,d=a&&!i.training&&e.length<8?`<div class="section">
    <div class="brief"><b>\u96FB\u8166\u88DC\u4F4D\u3000\xB7\u3000\u53EF\u7565\u904E</b><span class="mint">${u?"\u88DC "+(h-e.length)+" \u8258":"\u771F\u4EBA\u9650\u5B9A"}</span></div>
    <p>\u9078\u64C7\u53EF\u63A5\u53D7\u7684\u7E3D\u8266\u6578\u3002\u4F9D\u5168\u968A\u540C\u610F\u7684\u6700\u4F4E\u4E0A\u9650\u88DC\u4F4D\uFF0C\u771F\u4EBA\u512A\u5148\u3002\u96FB\u8166\u4E5F\u6703\u6436\u9003\u751F\u8259\uFF0C\u64CA\u6BC0\u96FB\u8166\u4E0D\u8A08\u5165\u6392\u884C\u699C\u3002</p>
    <div class="fillSlots">${bf.map(y=>`<button class="secondary" data-k="fillRaid" data-v="${y}" aria-pressed="${(l.fill||0)===y}">${y?"\u88DC\u81F3 "+y:"\u4E0D\u88DC\u4F4D"}</button>`).join("")}</div>
    <p>\u6838\u5FC3 1 \u679A\uFF0C\u53E6\u5F97\u6700\u591A ${u?Rh:Mf} \u8CA8\u7269\u3002${u?"\u96FB\u8166\u53D6\u52DD\u5247\u7121\u4EBA\u7372\u734E\u3002":"\u6709\u96FB\u8166\u53C3\u6230\u6642\u8CA8\u7269\u6539\u70BA "+Rh+"\u3002"}</p>
  </div>`:"",f=e.map(y=>`<div class="pair"><b>${oe(y.name)}${y.id===r.id?" \xB7 \u4F60":""}</b><span>${y.promised==null?"":"\u627F\u8AFE "+y.promised+"\u3000"}${a&&y.fill?"\u6700\u591A "+y.fill+" \u8258":Rs[y.role]||""}\u3000${y.hp}%</span></div>`).join(""),p=o?`<p class="note">${c.rule}</p>
    <h3>\u516C\u958B\u5206\u5DE5</h3>${Ra("role",Rs,s.role,y=>l?.blocked===y)}
    ${l?.promised==null?`<h3>\u516C\u958B\u627F\u8AFE \xB7 \u53EF\u7565\u904E</h3>${Ra("promise",{0:"\u51FA 0 \u683C",1:"\u51FA 1 \u683C",2:"\u51FA 2 \u683C"})}`:Dt("\u5DF2\u5411\u968A\u53CB\u627F\u8AFE","\u81F3\u5C11\u4F9B\u61C9 "+l.promised+" \u683C")}
    <h3>\u5206\u914D\u5169\u683C\u80FD\u6E90 \xB7 \u4FDD\u5BC6</h3>${Ra("bid",Ud,s.bid)}
    <p>\u81F3\u5C11\u4E00\u4EBA\u63A5\u76FE\u3001\u4E00\u4EBA\u70AE\u64CA\u3002\u79C1\u85CF\u53EF\u589E\u52A0\u6C7A\u9B25\u706B\u529B\u3002\u5BE6\u4ED8\u4F4E\u65BC\u627F\u8AFE\uFF0C\u7D50\u7B97\u5F8C\u6703\u8A18\u9304\u5931\u4FE1\uFF0C\u968A\u53CB\u53EF\u61F8\u8CDE\u3002</p>`:`${kf(i)}<h3>\u6C7A\u9B25\u6307\u4EE4 \xB7 \u4FDD\u5BC6</h3>${Ra("move",er,s.move,y=>y==="pierce"&&!n.energy)}
    ${["pierce","shot"].includes(s.move)?`<h3>\u653B\u64CA\u76EE\u6A19</h3>${Ra("target",Object.fromEntries(e.filter(y=>y.id!==r.id).map(y=>[y.id,oe(y.name)])),String(s.target))}`:""}
    <p>${{shot:"\u547D\u4E2D \u2212"+(40+Math.min(2,n.energy)*7)+"\u3002\u6253\u4E2D\u8B77\u76FE\u53EA\u6263 8\uFF0C\u81EA\u5DF1\u53CD\u50B7 22\u3002",guard:"\u56DE\u5FA9 1 \u683C\u80FD\u6E90\u3002\u53CD\u5C04\u666E\u901A\u70AE\u706B\uFF0C\u9047\u7A7F\u76FE\u70AE\u6703\u627F\u53D7 57 \u50B7\u5BB3\u3002",pierce:"\u82B1 1 \u683C\u80FD\u6E90\u5C0D\u8B77\u76FE\u9020\u6210 57 \u50B7\u5BB3\uFF0C\u5C0D\u5176\u4ED6\u76EE\u6A19\u9020\u6210 32 \u50B7\u5BB3\u3002",rush:"\u53EA\u6709\u4F60\u6436\u8259\u4E14\u6C92\u4EBA\u64CA\u4E2D\u4F60\uFF0C\u5C31\u80FD\u9396\u4E0A\u8259\u9580\u3002\u5176\u4ED6\u4EBA\u90FD\u6703\u88AB\u7559\u4E0B\u3002"}[s.move]}${t.round>2?" \u672C\u8F2A\u5168\u54E1\u627F\u53D7 "+Math.min(100,(t.round-2)*16)+" \u71B1\u50B7\u5BB3\u3002":" \u7B2C 3 \u8F2A\u8D77\u5168\u54E1\u627F\u53D7\u71B1\u50B7\u5BB3\u3002"}</p>`,x=y=>o?Rs[y.role]+" \xB7 "+Ud[y.bid]:er[y.move]+(["pierce","shot"].includes(y.move)&&y.target?" \u2192 "+ee(i,y.target):""),m=n.order&&x(n.order)===x(s),g=n.order?"\u5DF2\u9001\u51FA\u3000"+x(n.order):"\u5F85\u9001\u51FA\u3000"+x(s);return`<div class="brief"><div class="eyebrow">${a?"\u96C6\u7D50\u4E2D":o?"\u5408\u4F5C\u7834\u76FE":"\u9003\u751F\u8259\u6C7A\u9B25"}</div>${ae(t.until)}</div>
    ${a?"<h2>"+Zt(t.sector,"boss").title+"</h2>"+f:""}
    ${a?`<p class="note">${c.rule} \u81F3\u5C11\u5169\u8258\u624D\u80FD\u555F\u52D5\u3002\u53EA\u6709\u4E00\u500B\u9003\u751F\u5E2D\u4F4D\uFF0C\u6240\u6709\u4EBA\u90FD\u53EF\u80FD\u9663\u4EA1\u3002</p>${d}
      <div class="stack">${Ln("beginRaid",u?"\u5C01\u8259\u8FCE\u6230\u3000\xB7\u3000"+e.length+" \u771F\u4EBA\u3001"+(h-e.length)+" \u96FB\u8166":"\u5C01\u8259\u8FCE\u6230","hostile",h<2)}${Ln("leaveRaid","\u9000\u51FA\u96C6\u7D50","secondary")}</div>`:`<div class="roundBody">
      <div class="raidCard">
        <b>${Zt(t.sector,"boss").title}\u3000\xB7\u3000\u7B2C ${t.round} \u8F2A</b>
        <div class="brief"><span>${o?"\u5269 "+t.boss+" \u5C64\u76FE\uFF0C\u9700 "+t.need+" \u683C\u4F9B\u80FD":"\u9003\u751F\u5E2D\u4F4D 1"}</span><span>\u79C1\u85CF ${n.energy} \u683C</span></div>
      </div>
      <div class="roundScroll scroll">
        <div class="roundChoices">${p}</div>
        <div class="roundHistory">
          <p>\u5168\u54E1\u9001\u51FA\u5373\u7D50\u7B97\u3002\u903E\u6642\u672A\u51FA\u624B\u5C07\u53D7\u984D\u5916\u640D\u50B7\u3002</p>
          <div class="section">${f}</div>
          ${t.turns.length?Dn(t.turns.map(y=>"<p>"+oe(y)+"</p>").join("")):""}
        </div>
      </div>
      <div class="stack orderCommit">
        <span class="${n.order?"mint":"muted"}">${g}</span>
        ${F("order","",m?"\u5DF2\u6536\u5230\u6307\u4EE4\uFF0C\u53EF\u5728\u4E0A\u65B9\u66F4\u6539":n.order?"\u66F4\u65B0\u672C\u8F2A\u6307\u4EE4":"\u9001\u51FA\u672C\u8F2A\u6307\u4EE4","main",m||!o&&["pierce","shot"].includes(s.move)&&!s.target)}
      </div></div>`}`}var v3={events:"\u5B87\u5B99\u5EE3\u64AD",roster:"\u8239\u9577\u9032\u5EA6",lands:"\u4EBA\u985E\u661F\u6E2F",ranking:"\u6392\u884C\u699C"},y3={all:"\u5168\u90E8",my:"\u6211\u7684\u7D00\u9304",major:"\u5927\u4E8B\u4EF6",combat:"\u4EA4\u706B\u8207\u64CA\u6BBA",explore:"\u63A2\u7D22\u8207\u4F54\u9818",boss:"\u9996\u9818",people:"\u6069\u6028",box:"\u9ED1\u76D2"},_3={all:"\u5168\u9AD4\u8239\u9577",online:"\u5728\u7DDA",here:"\u540C\u661F\u7CFB",ties:"\u6709\u904E\u5F80\u4F86",amends:"\u6C42\u548C\u4E2D",wanted:"\u61F8\u8CDE\u4E2D"},b3={all:"\u5168\u5B87\u5B99",mine:"\u6211\u7684\u9818\u5730",here:"\u6240\u5728\u661F\u7CFB",watch:"\u5B88\u6E2F\u59D4\u8A17"},s1={lands:"\u76EE\u524D\u6301\u6709\u7684\u661F\u7403\u6578\uFF0C\u6613\u4E3B\u6642\u540C\u6B65\u66F4\u65B0\u3002",resources:"\u5009\u5EAB\u7269\u8CC7\u8207\u96A8\u8239\u8CA8\u7269\u7684\u5408\u8A08\uFF0C\u5305\u542B\u5DF2\u6EFF\u6574\u5C0F\u6642\u7684\u9818\u5730\u7522\u51FA\u3002",played:"\u7D2F\u7A4D\u53EF\u898B\u904A\u6232\u6642\u9593\uFF0C\u683C\u5F0F\u70BA\u6642\u3001\u5206\u3001\u79D2\u3002\u591A\u500B\u5206\u9801\u53EA\u8A08\u4E00\u6B21\u3002",kills:"\u7D2F\u8A08\u64CA\u6BC0\u5176\u4ED6\u8239\u9577\u7684\u6B21\u6578\u3002\u5929\u707D\u3001\u7570\u5F62\u8207\u81EA\u6BC0\u4E0D\u8A08\u3002"},M3=i=>`<small><time>${jd(i.at,!0)}</time><span class="${o1.includes(i.kind)?"red":"gold"}">${Zd[i.kind]||"\u901A\u5831"}</span>\u3000#${i.seq}</small>`;function u1(i){let t=i.events.slice(0,12);return`<button data-k="tab" data-v="events">\u5B87\u5B99\u5EE3\u64AD\u3000\u2197</button>
    <div class="headlines">${[t[0],t.slice(1).find(n=>Ch.includes(n.kind))||t[1]].filter(Boolean).map(n=>`<button class="headline" data-k="pin" data-v="${n.seq}"><time>${jd(n.at)}</time><b class="${o1.includes(n.kind)?"red":"gold"}">${Zd[n.kind]}</b><span>${oe(n.text)}</span><i class="coords">${Ai(n)}\u3000\u2197</i></button>`).join("")}</div>
    ${F("radioPanel","","\u516C\u983B\u3000\u25C9","secondary",!!i.world.meta.winner)}`}function S3(i,t){let e=Zt(t.sector,t.place),n=i.me,s=i.now(),r=!!n.job||n.paired||n.raid||!!i.world.meta.winner,o=t.owner?ee(i,t.owner)+"\u3000\xB7\u3000+"+t.rate+"/\u6642":"\u4EBA\u985E\u5171\u7528",a=n.site===t.place&&t.sector===n.sector,l=sr(i,n.sector,n.site),c=Ef(n,t),h=i.world.meta.winner?"":n.rebuild?F("respawn",t.key,"\u91CD\u751F","mild",s<n.revive||r):a?'<b class="mint">\u6240\u5728\u4F4D\u7F6E</b>':l?F("transfer",t.key,"\u8F49\u79FB "+c,"secondary",r||c>n.bank):F("locate",t.key,"\u5B9A\u4F4D","secondary");return`<div class="portRow"><button class="portInfo" data-k="locate" data-v="${t.key}">
    <span class="code gold">${Gt(t.sector)}\u3000${fn(t.sector)}</span>
    <b>${e.title}\u3000\u2197</b><small>${o}</small></button>${h}</div>`}function r1(i,t){return t==="played"?Us(i):Je(i)+(t==="lands"?" \u9846":t==="kills"?" \u8258":"")}function Yd(i,t){let n=Math.max(1,Math.ceil(t.length/64)),s=Math.min(i.chunk||0,n-1);return{pager:n>1?`<div class="pager">
    ${F("chunk",s-1,"\u4E0A\u4E00\u9801","secondary",s<=0)}<span>${s+1} / ${n}</span>${F("chunk",s+1,"\u4E0B\u4E00\u9801","secondary",s+1>=n)}
    </div>`:"",rows:t.slice(64*s,64*(s+1))}}function w3(i){let t=i.board,e=i.query.toLowerCase(),n=Cf(i.world.players,t),s=n.find(l=>l.id===i.me.id),r=n.filter(l=>l.name.toLowerCase().includes(e)),o=Yd(i,r),a=o.rows.map(l=>`<button class="rankEntry ${l.id===i.me.id?"isSelf":""}" data-k="captain" data-v="${l.id}">
    <i class="position top${l.rank}">${Nn(l.rank,2)}</i>
    <b>${oe(l.name)}${l.id===i.me.id?'\u3000<small class="mint">\u4F60</small>':""}${ho(l)}</b>
    <small class="dot ${l.online?"online":""}">${l.online?"\u5728\u7DDA":"\u96E2\u7DDA"}</small>
    <span class="code points">${r1(l[t],t)}</span></button>`).join("");return i.memorial?`<p>${s1[t]}\u3000\u540C\u5206\u4E26\u5217\u3002</p>${o.pager}<div class="rankEntry rankLabels"><span>\u540D\u6B21</span><span>\u8239\u9577</span><span>\u72C0\u614B</span><span>${hr[t]}</span></div>${a||"<p>\u627E\u4E0D\u5230\u9019\u4F4D\u8239\u9577\u3002</p>"}${o.pager}`:`<div class="myRank"><div><small>\u6211\u7684\u540D\u6B21</small><strong>${s?"#"+s.rank:"\u2500"}</strong></div>
    <div><small>${hr[t]}</small><strong>${s?r1(s[t],t):"\u2500"}</strong></div>
    <p>${s1[t]} \u540C\u5206\u4E26\u5217\u3002</p></div>
    ${o.pager}<div class="rankEntry rankLabels"><span>\u540D\u6B21</span><span>\u8239\u9577</span><span>\u72C0\u614B</span><span>${hr[t]}</span></div>${a||"<p>\u627E\u4E0D\u5230\u9019\u4F4D\u8239\u9577\u3002</p>"}${o.pager}`}function Kd(i){let t=i.tab,e=t==="ranking"?hr:t==="events"?y3:t==="lands"?b3:_3,n=t==="ranking"?i.board:i.filter;return`<div class="barHeader"><div class="eyebrow">${v3[t]}\u3000/\u3000${i.world.players.length} \u4F4D\u8239\u9577</div>${F("tab","map","\xD7","icon")}</div>
    <div class="filters">${e?Object.entries(e).filter(([s])=>!i.memorial||!["my","mine","watch","ties","amends","here"].includes(s)).map(([s,r])=>`<button data-k="filter" data-v="${s}" aria-pressed="${n===s}">${r}</button>`).join(""):""}
      <input id="search" type="search" placeholder="${t==="events"?"\u5728\u672C\u9801\u627E\u4E8B\u4EF6\u6216\u8239\u9577":t==="lands"?"\u627E\u661F\u6E2F\u6216\u9818\u4E3B":"\u641C\u5C0B\u8239\u9577"}" value="${oe(i.query)}" autocomplete="off"></div>
    <div class="scroll" id="items"></div>`}function Qd(i){let t=i.query.toLowerCase(),e=o=>o.toLowerCase().includes(t),n=i.tab;if(n==="ranking")return w3(i);if(n==="events"){let o=i.filter==="my",a=i.past?.events||(o?Array.from(i.book.values()).sort((u,d)=>d.seq-u.seq):i.events),l=i.past?i.past.more:o?i.moreJournal:a.at(-1)?.seq>1,c=l||i.past?`<div class="pager">
      ${i.past?F("today","","\u56DE\u6700\u65B0","ghost")+F("newer","","\u8F03\u65B0\u4E00\u9801"):""}
      ${l&&a.length?F("past",a.at(-1).seq,"\u8F03\u65E9\u7D00\u9304"):""}
    </div>`:"",h=a.filter(u=>(o||mf(u,i.filter))&&e(u.text+" "+Ai(u)+" "+(Zd[u.kind]||"")));return(i.past?c:"")+h.map(u=>`<button class="archiveRow" data-k="${u.recap?"report":o?"story":"pin"}" data-v="${u.seq}"><span>${M3(u)}<b>${u.recap?"\u3010\u6230\u5831\u3011":""}${oe(u.text)}</b></span>
          <span class="right"><small>${Gt(u.sector)}\u3000${Zt(u.sector,u.site).title} \u2197</small><i class="coords">${Oh(u)}</i></span></button>`).join("")+(h.length?"":"<p>\u9019\u4E00\u9801\u6C92\u6709\u7B26\u5408\u7684\u4E8B\u4EF6\u3002</p>")+(h.length||!i.past?c:"")}if(n==="roster"){let o=i.world.players.filter(l=>(i.filter==="all"||i.filter==="here"&&l.sector===i.me.sector||i.filter==="online"&&l.online||i.filter==="amends"&&kh(i,l.id)||i.filter==="wanted"&&l.bounty||i.filter==="ties"&&wh(i,l.id).length)&&e(l.name+" "+fn(l.sector)+" "+Gt(l.sector)+" "+Zt(l.sector,l.site).title));i.filter==="wanted"&&o.sort((l,c)=>c.bounty-l.bounty);let a=Yd(i,o);return`<p class="subtle">\u9EDE\u9078\u8239\u9577\u53EF\u8FFD\u8E64\u4F4D\u7F6E\u3001\u67E5\u770B\u5F80\u4F86\u8207\u61F8\u8CDE\u3002${o.length} \u4F4D\u7B26\u5408\u689D\u4EF6\u3002</p>`+a.pager+a.rows.map(l=>`<button class="archiveRow rosterRow" data-k="captain" data-v="${l.id}"><i>${Nn(l.id,2)}</i>
      <span><b>${oe(l.name)}${l.id===i.me.id?" \xB7 \u4F60":""}${ho(l)}${kh(i,l.id)}</b><small class="dot ${l.online?"online":""}">${l.online?"\u5728\u7DDA":"\u96E2\u7DDA"}\u3000${l.phase}</small></span>
      <span><b>${fn(l.sector)}</b><small>${Gt(l.sector)}\u3000${Zt(l.sector,l.site).title}</small></span>
      <span class="stats"><b>${(100*l.sector/ke).toFixed(1)}%</b><small>\u6700\u9060 ${Gt(l.best)}</small></span></button>`).join("")+a.pager}if(i.filter==="watch")return J0(i,t);let s=i.world.estates.filter(o=>(i.filter==="all"||i.filter==="mine"&&o.owner===i.me.id||i.filter==="here"&&o.sector===i.me.sector)&&e(Gt(o.sector)+fn(o.sector)+Zt(o.sector,o.place).title+ee(i,o.owner))),r=Yd(i,s);return`${i.me.rebuild&&Ti(i)?F("report","","\u67E5\u770B\u4E0A\u6B21\u9996\u9818\u6230\u5831\u3000\u2197","mild"):""}
    ${!i.me.rebuild&&i.state.watch.length?F("watchList","","\u5B88\u6E2F\u59D4\u8A17\u3000"+i.state.watch.length+" \u4EFD\u3000\u2197","mild"):""}
    <p class="subtle">${i.world.meta.winner?"\u6309\u661F\u6E2F\u67E5\u770B\u6700\u7D42\u5EA7\u6A19\u3002":i.me.rebuild?"\u53EF\u9078\u4EFB\u4E00\u4EBA\u985E\u661F\u6E2F\u3002\u8DE8\u661F\u7CFB\u6703\u5931\u53BB\u5269\u9918\u8CA8\u7269\uFF0C\u8E8D\u9077\u5F15\u64CE\u9700\u6821\u6E96 "+xo(i.world.meta.period)+"\u3002":"\u8F49\u79FB\u8CBB\u7531\u5009\u5EAB\u652F\u4ED8\uFF0C\u8DDD\u96E2\u8D8A\u9060\u8D8A\u8CB4\u3002"}\u3000${s.length} \u5EA7\u661F\u6E2F</p>`+r.pager+r.rows.map(o=>S3(i,o)).join("")+r.pager}var d1=`<div class="stack">${F("lessons","","\u9032\u5165\u55AE\u4EBA\u6F14\u7FD2\u3000\xB7\u3000\u96FB\u8166\u5C0D\u624B","mild")}</div><h3>\u5730\u6708\u9996\u822A</h3><p>\u5F9E\u5730\u7403\u767C\u5C04\u6E2F\u53EF\u9078\u64C7 3D \u98DB\u884C\u3002\u6309 Q \u4E0A\u8ECA\uFF0CF \u5C0E\u822A\uFF0CE \u767B\u8239\u3002\u62B5\u9054\u6708\u9762\u5F8C\u63A1\u51B0\uFF0C\u8CA8\u7269\u8207\u9818\u5730\u4EFB\u52D9\u6703\u63A5\u56DE\u661F\u5716\u3002${ln?'\u96E2\u958B\u5730\u6708\u98DB\u884C\u5F8C\u5169\u5206\u9418\u5167\u53EF\u63A5\u56DE\u98DB\u8239\uFF0C\u903E\u6642\u56DE\u5230\u5730\u7403\u767C\u5C04\u6E2F\u3002\u500B\u4EBA\u9060\u5F81\u53EA\u5728\u6B64\u700F\u89BD\u5668\u4FDD\u5B58\u3002\u60F3\u8DDF\u771F\u4EBA\u904A\u73A9\u8ACB\u770B <a href="guide.html#multiplayer">\u591A\u4EBA\u9023\u7DDA\u8AAA\u660E</a>\u3002':"\u98DB\u884C\u9032\u5EA6\u77ED\u66AB\u4FDD\u7559\u5169\u5206\u9418\uFF0C\u4F3A\u670D\u5668\u91CD\u555F\u6642\u6703\u56DE\u5230\u767C\u5C04\u6E2F\u3002"}</p>
  <h3>\u7B2C\u4E00\u5EA7\u9818\u5730</h3><p>\u5728\u592A\u967D\u7CFB\u9EDE\u300C\u6708\u7403\u5357\u6975\u300D\u4E26\u98DB\u5F80\u7576\u5730\u3002\u7CBE\u7149\u4E00\u6B21\u6C34\u51B0\uFF0C\u4EA4\u4ED8 12 \u7269\u8CC7\u5C31\u80FD\u4F54\u9818\u3002\u9818\u5730\u70BA\u9818\u4E3B\u9010\u6642\u8A08\u7B97\u7522\u51FA\uFF0C\u9996 24 \u5C0F\u6642\u53D7\u4FDD\u8B77\u3002\u4E4B\u5F8C\u5176\u4ED6\u8239\u9577\u4E5F\u80FD\u89E3\u4EFB\u52D9\u63A5\u7BA1\u3002</p>
  <h3>\u5B88\u6E2F\u59D4\u8A17</h3><p>\u6709\u9818\u5730\u5F8C\uFF0C\u9EDE\u300C\u8239\u9577\u9032\u5EA6\u300D\u7684\u540D\u5B57\u53EF\u79C1\u4E0B\u8A17\u4ED8\u661F\u6E2F\u3002\u5148\u8A17\u7BA1\u516B\u5C0F\u6642\u7522\u91CF\uFF0C\u5C0D\u65B9\u6709 72 \u5C0F\u6642\u63A5\u7D04\u3001\u5B8C\u6210\u7576\u5730\u4EFB\u52D9\uFF0C\u518D\u9078\u64C7\u6536\u916C\u5B88\u6E2F\u6216\u81EA\u8CBB\u596A\u6E2F\u3002\u5B88\u7D04\u53EF\u5EF6\u9577\u4E00\u5929\u4FDD\u8B77\u671F\uFF0C\u6BCF\u6B21\u4F54\u9818\u9650\u4E00\u6B21\u3002\u80CC\u53DB\u3001\u903E\u6642\u3001\u5A49\u62D2\u6216\u6E2F\u53E3\u906D\u6436\u6642\uFF0C\u916C\u52DE\u9000\u9084\u3002\u63A5\u7D04\u5F8C\u53EA\u6709\u53D7\u8A17\u4EBA\u53EF\u8FAD\u9000\uFF0C\u8FAD\u9000\u4E0D\u7B97\u5931\u4FE1\u3002</p>
  <h3>\u661F\u6E2F\u8207\u8F49\u79FB\u8CBB</h3><p>\u5728\u5B89\u5168\u6E2F\u4EA4\u8CA8\u53EF\u628A\u8CA8\u8259\u7269\u8CC7\u653E\u9032\u5009\u5EAB\u3002\u5DF2\u4F54\u9818\u7684\u661F\u6E2F\u4E4B\u9593\u53EF\u8F49\u79FB\uFF0C\u57FA\u672C\u8CBB 4\uFF0C\u6BCF 50 \u822A\u8DDD\u55AE\u4F4D\u52A0 1\uFF0C\u4E0D\u6EFF 50 \u4EE5 50 \u8A08\u7B97\u3002\u5009\u5EAB\u5B89\u5168\uFF0C\u8239\u8CA8\u6703\u88AB\u6436\u3002</p>
  <h3>\u5916\u661F\u7CFB\u88DC\u7D66\u8207\u8239\u5862</h3><p>\u96E2\u958B\u592A\u967D\u7CFB\u5F8C\uFF0C\u5404\u5B89\u5168\u6E2F\u53EF\u4EA4\u8CA8\u3001\u7DAD\u4FEE\u3001\u5145\u96FB\u3002\u8ACB\u5230\u51B0\u885B\u661F\u7CBE\u7149\u71C3\u6599\uFF0C\u5230\u751F\u614B\u7AD9\u88DC\u7CE7\u3002\u5DF2\u4F54\u9818\u7684\u661F\u6E2F\u53EF\u4ED8\u8CBB\u6574\u5099\uFF0C\u4E00\u6B21\u88DC\u6EFF\u3002\u5916\u4F86\u8239\u9577\u652F\u4ED8\u7684\u6574\u5099\u8CBB\u6709\u56DB\u5206\u4E4B\u4E00\u6B78\u9818\u4E3B\uFF0C\u6368\u53BB\u5C0F\u6578\u3002\u6C92\u6CB9\u4ECD\u53EF\u8ACB\u6C42\u62D6\u8239\u9001\u5F80\u5B89\u5168\u6E2F\u3002</p>
  <p>\u5728\u5B89\u5168\u6E2F\u53EF\u7528\u5009\u5EAB\u7269\u8CC7\u6539\u88DD\u4E00\u7D44\u8A2D\u5099\uFF0C\u6C70\u63DB\u6216\u640D\u6BC0\u5F8C\u4E0D\u9000\u8CBB\u3002\u91CD\u70AE\u5C0D\u901A\u7528\u8266\u9AD4\u53EA\u9700\u5169\u70AE\uFF0C\u8907\u5408\u88DD\u7532\u8010\u6253\u537B\u66F4\u8017\u6CB9\uFF0C\u7BC0\u6D41\u5F15\u64CE\u8DD1\u5F97\u9060\u4F46\u8F03\u6162\uFF0C\u5149\u8B5C\u9663\u5217\u80FD\u63D0\u9AD8\u6383\u63CF\u5F8C\u63A1\u96C6\u7684\u6536\u76CA\u3002</p>
  <h3>\u6CBF\u9014\u63A1\u96C6</h3><p>\u6BCF 20 \u5206\u9418\u63A2\u6E2C\u5230\u65B0\u4E00\u6279\u8CA8\u6E90\u3002\u6BCF\u4EBA\u6BCF\u500B\u5730\u9EDE\u80FD\u8DB3\u91CF\u63A1\u96C6\u4E09\u6B21\uFF0C\u63A5\u8457\u6BCF\u6B21\u6E1B\u534A\uFF0C\u6700\u5C11\u4E00\u4EFD\u3002\u958B\u5DE5\u5C31\u8A08\u4E00\u6B21\uFF0C\u4F5C\u696D\u9014\u4E2D\u9047\u4E0A\u66F4\u65B0\u4E5F\u6309\u51FA\u767C\u6642\u7684\u7522\u91CF\u8A08\u7B97\u3002\u51B0\u7926\u71C3\u6599\u3001\u5931\u806F\u8239\u7CE7\u98DF\u3001\u5171\u540C\u6253\u6488\u548C\u89AA\u81EA\u767B\u6708\u734E\u52F5\u4E0D\u53D7\u5F71\u97FF\u3002</p>
  <h3>\u8D70\u5411\u524D\u7DDA</h3><p>\u5B89\u5168\u6E2F\u53EF\u767C\u52D5\u8E8D\u9077\u3002\u6A19\u6E96\u6642\u9418\u6BCF 24 \u5C0F\u6642\u84C4\u80FD\u4E00\u683C\uFF0C\u6700\u591A\u4E09\u683C\uFF0C\u96E2\u7DDA\u7E7C\u7E8C\u3002\u516C\u5171\u822A\u9053\u4E00\u6B21\u6700\u591A\u4E09\u6BB5\uFF0C\u524D\u7DDA\u6700\u5F8C\u5341\u4E8C\u6BB5\u9700\u81EA\u884C\u63A2\u7D22\u3002\u63A2\u6E2C\u6CE2\u6BCF\u5929\u63A8\u9032\u7D04 1.08 \u6BB5\u3002\u7B2C\u4E00\u4F4D\u5728 S384 \u96F2\u5CAC\u5B8C\u6210\u8457\u9678\u7684\u8239\u9577\u8D0F\u5F97\u6574\u500B\u4E16\u754C\u3002</p>
  <h3>\u5BCC\u7926\u3001\u4F0F\u64CA\u8207\u6B98\u9AB8</h3><p>\u5371\u96AA\u5340\u53EF\u8207\u540C\u5730\u9EDE\u7684\u8239\u9577\u4EA4\u706B\u3002\u8B77\u76FE\u80FD\u964D\u4F4E\u50B7\u5BB3\uFF0C\u9047\u8972\u5F8C 25 \u79D2\u5167\u65B7\u7DDA\u4ECD\u53EF\u88AB\u653B\u64CA\u3002\u9047\u96E3\u6642 60% \u8CA8\u7269\u6210\u70BA\u53EF\u6253\u6488 18 \u5206\u9418\u7684\u6B98\u9AB8\uFF0C20% \u96A8\u6551\u751F\u8259\u5E36\u56DE\uFF0C\u5176\u9918\u640D\u6BC0\uFF0C\u6578\u91CF\u53D6\u6574\u3002\u53EF\u6539\u9078\u4EFB\u4F55\u5DF2\u4F54\u9818\u661F\u7403\u91CD\u751F\u3002</p>
  <h3>\u8CE0\u7F6A\u8207\u548C\u89E3</h3><p>\u80CC\u53DB\u6216\u64CA\u6BC0\u4ED6\u4EBA\u5F8C\uFF0C\u82E5\u5C0D\u65B9\u5C1A\u672A\u4F7F\u7528\u9019\u6B21\u61F8\u8CDE\u6B0A\uFF0C\u4F60\u80FD\u5148\u4ED8 12\u300136 \u6216 72 \u7269\u8CC7\u6C42\u548C\u3002\u9322\u4E00\u9001\u51FA\u5C31\u6B78\u5C0D\u65B9\uFF0C\u53D7\u5BB3\u8005\u80FD\u9078\u64C7\u539F\u8AD2\uFF0C\u4E5F\u80FD\u7528\u6536\u5230\u7684\u7269\u8CC7\u61F8\u8CDE\u4F60\u3002\u539F\u8AD2\u53EA\u6703\u653E\u68C4\u9019\u4E00\u6B21\u61F8\u8CDE\u6B0A\uFF0C\u904E\u53BB\u7684\u5F80\u4E8B\u6703\u4FDD\u7559\u5728\u8239\u9577\u8CC7\u6599\u88E1\u3002</p>
  <h3>\u516C\u983B\u627F\u8AFE</h3><p>\u5728\u516C\u983B\u9078\u4E00\u6BB5\u8A0A\u606F\uFF0C\u6703\u9023\u540C\u76EE\u524D\u5EA7\u6A19\u5411\u5168\u5B87\u5B99\u767C\u9001\u3002\u627F\u8AFE\u505C\u706B\u5F8C 60 \u79D2\u5167\u958B\u706B\uFF0C\u6216\u627F\u8AFE\u5E73\u5206\u5F8C 90 \u79D2\u5167\u7368\u541E\uFF0C\u90FD\u6703\u7559\u4E0B\u516C\u958B\u5931\u4FE1\u7D00\u9304\u3002\u516C\u983B\u4E5F\u80FD\u7528\u4F86\u6C42\u6551\u6216\u9080\u8ACB\u5176\u4ED6\u8239\u9577\u7D44\u968A\u3002</p>
  <h3>\u65B9\u821F\u9ED1\u76D2</h3><p>\u6BCF 20 \u5206\u9418\u5168\u5B87\u5B99\u51FA\u73FE\u4E00\u500B\u9ED1\u76D2\u3002\u9EDE\u661F\u5716\u4E0A\u65B9\u300C\u9ED1\u76D2\u300D\u67E5\u770B\u3002\u56DE\u6536\u5F8C 20 \u79D2\u6709\u4E00\u6B21\u96E2\u5B50\u8108\u885D\uFF0C\u8B77\u76FE\u53EA\u7DAD\u6301 8 \u79D2\uFF0C\u958B\u5F97\u592A\u65E9\u6703\u5931\u6548\u300230 \u79D2\u5F8C\u53EF\u9001\u5F80\u7576\u5730\u751F\u614B\u7AD9\u3002</p>
  <p>\u5728\u65C1\u7684\u5176\u4ED6\u8239\u9577\u53EF\u63D0\u8B70\u8B77\u822A\u3002\u53D7\u5230\u63A9\u8B77\u6642\uFF0C\u70AE\u64CA\u5F9E 36 \u964D\u81F3 22\u3001\u8108\u885D\u5F9E 65 \u964D\u81F3 35\u3002\u904B\u9001\u8005\u62FF 120\uFF0C\u8B77\u822A\u8005\u62FF 90\u3002\u6C92\u6709\u8B77\u822A\u8005\u80FD\u7368\u5F97 180\u3002\u96D9\u65B9\u96E2\u7DDA\u4ECD\u53EF\u80FD\u9047\u8972\u3002</p>
  <h3>\u8AB0\u6551\u904E\u4F60\uFF0C\u8AB0\u80CC\u53DB\u904E\u4F60</h3><p>\u540C\u5730\u9EDE\u7684\u8239\u9577\u80FD\u82B1 12 \u96FB\u6551\u63F4\u3002\u7926\u5E36\u548C\u5931\u806F\u8239\u53EF\u9080\u8ACB\u4E00\u4F4D\u8239\u9577\u5171\u540C\u6253\u6488\uFF0C\u5169\u4EBA\u5404\u4ED8 8 \u96FB\u3002\u96D9\u65B9\u5B88\u7D04\u53EF\u5404\u62FF 36\uFF0C\u4E00\u4EBA\u80CC\u53DB\u5C31\u80FD\u7368\u62FF 60\uFF0C\u5169\u4EBA\u90FD\u80CC\u53DB\u5247\u5404\u640D\u5931 72 \u8239\u6BBC\u3002\u6BCF\u5C0D\u8239\u9577\u51B7\u537B 30 \u5206\u9418\u3002</p>
  <p>\u5728\u300C\u8239\u9577\u9032\u5EA6\u300D\u9EDE\u540D\u5B57\u67E5\u770B\u5F80\u4F86\u3002\u88AB\u80CC\u53DB\u6216\u64CA\u6BC0\u7684\u8239\u9577\u53EF\u51FA\u8CC7\u61F8\u8CDE\uFF0C\u4E0B\u4E00\u500B\u64CA\u6BC0\u76EE\u6A19\u7684\u73A9\u5BB6\u6703\u9818\u8D70\u5168\u984D\u3002\u591A\u4EBA\u53EF\u5408\u8CC7\uFF0C\u5929\u707D\u9020\u6210\u7684\u6B7B\u4EA1\u4E0D\u6703\u89E3\u9664\u901A\u7DDD\u3002</p>
  <h3>\u4E00\u500B\u5EA7\u4F4D</h3><p>\u9996\u9818\u6230\u9700 2 \u81F3 8 \u8258\u98DB\u8239\uFF0C\u53EF\u7531\u5728\u5834\u771F\u4EBA\u4E00\u81F4\u540C\u610F\u88DC\u5165\u96FB\u8166\u3002\u64CA\u6BC0\u96FB\u8166\u4E0D\u7B97\u64CA\u6BBA\u3002\u82E5\u6709\u96FB\u8166\u53C3\u6230\uFF0C\u52DD\u5229\u8CA8\u7269\u4E0A\u9650\u5F9E 60 \u964D\u81F3 32\u3002\u5408\u4F5C\u671F\u9593\u5FC5\u9808\u6709\u4EBA\u8B77\u76FE\u3001\u6709\u4EBA\u958B\u706B\uFF0C\u5927\u5BB6\u90FD\u80FD\u79C1\u85CF\u80FD\u91CF\u3002\u6BCF\u8F2A 25 \u79D2\uFF0C\u5168\u54E1\u9001\u51FA\u7ACB\u5373\u7D50\u7B97\u3002\u7834\u76FE\u5F8C\u6C7A\u9B25\uFF0C\u53EA\u6709\u4E00\u4F4D\u80FD\u6D3B\u8457\u5E36\u8D70\u6838\u5FC3\uFF0C\u4E5F\u53EF\u80FD\u5168\u6EC5\u3002\u9810\u8A2D\u9000\u56DE\u5165\u5834\u524D\u7684\u751F\u5B58\u9EDE\u3002</p>
  <h3>\u6C7A\u9B25\u5BC6\u7D04</h3><p>\u6C7A\u9B25\u6709\u4E09\u4EBA\u4EE5\u4E0A\u5B58\u6D3B\u6642\uFF0C\u53EF\u79C1\u4E0B\u9080\u4E00\u4EBA\u806F\u624B\u653B\u64CA\u7B2C\u4E09\u4EBA\u3002\u5C0D\u65B9\u53EF\u7B54\u61C9\u3001\u79C1\u4E0B\u5A49\u62D2\u6216\u516C\u958B\u63ED\u7A7F\u3002\u6BCF\u8F2A\u53EA\u53EF\u4E3B\u52D5\u63D0\u8B70\u4E00\u6B21\u3002\u7C3D\u7D04\u5F8C\u4ECD\u8981\u5404\u81EA\u4E0B\u4EE4\uFF0C\u6C92\u7167\u7D04\u5B9A\u958B\u706B\u7684\u4E00\u65B9\u6703\u7559\u4E0B\u80CC\u53DB\u7D00\u9304\u3002</p>
  <h3>\u5EE3\u64AD\u3001\u6392\u540D\u8207\u8EAB\u5206</h3><p>\u9EDE\u64CA\u5EE3\u64AD\u524D\u5F80\u4E8B\u4EF6\u5EA7\u6A19\u3002\u6392\u884C\u699C\u6BCF\u5E7E\u79D2\u66F4\u65B0\u4E00\u6B21\uFF0C\u9818\u5730\u3001\u904A\u73A9\u6642\u9593\u3001\u8CC7\u6E90\u548C\u64CA\u6BC0\u5404\u81EA\u8A08\u5206\u3002${ln?"\u500B\u4EBA\u7D00\u9304\u5B58\u5728\u9019\u53F0\u88DD\u7F6E\uFF0C\u591A\u4EBA\u4E16\u754C\u548C\u6F14\u7FD2\u53E6\u884C\u8A08\u7B97\u3002":"\u53F3\u4E0A\u89D2\u9EDE\u8239\u9577\u540D\u7A31\u53EF\u5099\u4EFD\u6191\u8B49\uFF0C\u540D\u7A31\u4E00\u7D93\u767B\u8A18\u7121\u6CD5\u66F4\u6539\u3002"}</p>
  <p><a href="guide.html" target="_blank" rel="noopener">\u5716\u89E3\u73A9\u6CD5\u8207\u6F14\u7FD2 \u2197</a>\u3000<a href="index.html?reference=384">\u89C0\u6E2C\u5B87\u5B99\u5C3A\u5EA6 \u2197</a>\u3000<a href="voyage/study.html" target="_blank" rel="noopener">\u9060\u5F81\u8A66\u7B97 \u2197</a>\u3000<a href="play/credits.html" target="_blank" rel="noopener">\u8CC7\u6599\u4F86\u6E90 \u2197</a>\u3000<a href="index.html">\u56DE 3D \u98DB\u884C</a></p>`;var lt=i=>document.getElementById(i),Ia="last-window.captain.v1",f1=i=>{try{return localStorage.getItem(i)}catch{return null}},tf=(i,t)=>{try{return t?localStorage.setItem(i,t):localStorage.removeItem(i),!0}catch{return!1}},p1={};function zn(i,t){if(t===p1[i]&&lt(i)?.hasChildNodes())return;let e=lt(i);if(!e)return;let n=e.scrollTop,s=i==="panel"&&e.querySelector(".roundScroll")?.scrollTop;p1[i]=t,e.innerHTML=t,e.scrollTop=n,s&&e.querySelector(".roundScroll")&&(e.querySelector(".roundScroll").scrollTop=s)}var A3=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),i=>i.toString(36).padStart(6,"0")).join(""),ef=class{constructor(){this.bySeq=new Map,this.book=new Map,this.away=null,this.moreJournal=!1,this.events=[],this.lastRead=0,this.tab="map",this.filter="all",this.board="lands",this.query="",this.point="home",this.sector=0,this.offset=0,this.lastFrame=0,this.entered=!1,this.busy=!1,this.auth=!1,this.orders={},this.retries=0,this.stack=[],this.paging=0,this.past=null,this.chunk=0,this.cabin=new ph,this.training=_0(new URL(location.href).searchParams.get("training")),this.badge=this.training||ln?null:f1(Ia),this.training&&(document.title=nr[this.training].title+" \xB7 \u8C93\u54E5\u661F\u6EC5\u6F14\u7FD2",lt("start").querySelector("h1").textContent="\u55AE\u4EBA\u6F14\u7FD2",lt("start").querySelector(".intro").textContent=nr[this.training].goal,lt("study").textContent="\u9000\u51FA\u6F14\u7FD2",lt("study").href="voyage/",document.body.classList.add("training")),lt("register").onsubmit=t=>{t.preventDefault(),this.confirmName()},document.addEventListener("click",t=>{let e=t.target.closest("button[data-k]");!e||e.disabled||this.click(e.dataset.k,e.dataset.v)}),document.addEventListener("input",t=>{t.target.id==="search"&&(this.query=t.target.value,this.chunk=0,zn("items",Qd(this)),lt("items").scrollTop=0)}),document.addEventListener("change",t=>{t.target.id==="credentialFile"&&Bf(this,t.target)}),document.addEventListener("visibilitychange",()=>{this.auth&&this.send({type:"visible",value:!document.hidden}),document.hidden||(this.auth&&this.send({type:"sync"}),this.render())}),addEventListener("keydown",t=>{if(!(lt("dialog").open||t.target.matches("input,textarea,select"))){if(this.flying&&this.tab==="map"&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!t.repeat){let e=mh.indexOf(t.key.toLowerCase());if(e!==-1){t.preventDefault(),this.click("lane",e);return}}t.key==="Escape"&&this.entered&&this.switchTab("map"),(t.key==="?"||t.code==="F1")&&(t.preventDefault(),this.click("manual"))}}),addEventListener("resize",()=>this.render()),addEventListener("online",()=>{(!this.ws||this.ws.readyState>1)&&this.connect()}),addEventListener("pageshow",t=>{t.persisted&&this.ws?.readyState>1&&this.connect()}),this.clock=setInterval(()=>this.tick(),250);try{this.sky=new bh(this),this.sky.init().catch(()=>this.skyError())}catch{this.skyError()}this.connect()}get stacked(){return innerWidth<=800||innerHeight<=540}get me(){return this.state?.me}get landing(){return!!(this.world?.meta.winner&&!this.mapOverride)}get fighting(){return!!(this.me?.raid&&this.state.raid?.me&&!this.mapOverride&&!this.world?.meta.winner)}get flying(){return!!this.me?.job?.route&&!this.mapOverride&&!this.world?.meta?.winner}now(){return this.world?.meta.finish||Date.now()+this.offset}skyError(){document.body.classList.add("flat"),this.toast("\u6B64\u88DD\u7F6E\u7121\u6CD5\u8F09\u5165 3D \u5929\u9AD4\uFF0C\u5207\u63DB\u81F3\u7C21\u6613\u661F\u5716\u3002")}send(t){return this.ws?.readyState!==1?!1:(this.ws.send(JSON.stringify(t)),!0)}command(t,e={}){(!this.auth||!this.send({type:"act",cmd:t,ref:A3(),...e}))&&this.toast("\u6B63\u5728\u91CD\u9023\uFF0C\u5C1A\u672A\u9001\u51FA\u6307\u4EE4\u3002",!0)}toast(t,e=!1){let n=document.createElement("div");n.textContent=t,n.className=e?"alert":"";let s=lt("toast");if(s.lastElementChild?.textContent!==t){for(s.append(n);s.childElementCount>2;)s.firstChild.remove();setTimeout(()=>n.remove(),e?5300:3200)}}modal(t,e){let n=lt("dialog");n.classList.remove("wide"),n.innerHTML=`<div class="titleline"><h2>${t}</h2>${F("close","","\xD7","icon")}</div>${e}`,n.open||n.showModal(),n.scrollTop=0,this.me&&this.clocks()}confirmName(){let t=Af(lt("name").value);if(!t){lt("entryNote").textContent="\u540D\u7A31\u8ACB\u7528 1 \u5230 12 \u500B\u4E2D\u82F1\u6587\u5B57\u6216\u6578\u5B57\uFF0C\u53EF\u542B\u7A7A\u683C\u3001\u77ED\u6A6B\u7DDA\u548C\u5E95\u7DDA\u3002";return}if(this.enrolling=t.name,ln){this.modal("\u5EFA\u7ACB\u500B\u4EBA\u9060\u5F81",`<p>\u4F60\u7684\u8239\u9577\u540D\u7A31\u662F\u300C<strong class="gold">${oe(t.name)}</strong>\u300D\u3002\u51FA\u767C\u5F8C\u5C31\u4E0D\u80FD\u6539\u540D\u3002</p>
        <p>\u9019\u662F\u55AE\u4EBA\u4E16\u754C\uFF0C\u9032\u5EA6\u53EA\u4FDD\u5B58\u5728\u9019\u53F0\u88DD\u7F6E\u7684\u700F\u89BD\u5668\u3002\u6E05\u9664\u7DB2\u7AD9\u8CC7\u6599\u6216\u95DC\u9589\u7121\u75D5\u8996\u7A97\u6703\u5931\u53BB\u9032\u5EA6\u3002\u591A\u4EBA\u4E3B\u6A5F\u53E6\u5916\u5EFA\u6A94\u3002</p>
        <div class="stack">${F("enroll","","\u78BA\u8A8D\u4E26\u51FA\u767C","main")}${F("close","","\u8FD4\u56DE\u4FEE\u6539","secondary")}</div>`);return}this.modal("\u78BA\u5B9A\u8239\u9577\u540D\u7A31",`<p>\u5C07\u4EE5\u300C<strong class="gold">${oe(t.name)}</strong>\u300D\u52A0\u5165\u9019\u500B\u4E16\u754C\u3002\u540D\u7A31\u6703\u51FA\u73FE\u5728\u6240\u6709\u4EBA\u7684\u661F\u5716\u3001\u5EE3\u64AD\u548C\u6392\u884C\u699C\u4E0A\uFF0C\u767B\u8A18\u5F8C\u7121\u6CD5\u4FEE\u6539\u3002</p>
      <p>\u8239\u9577\u6191\u8B49\u6703\u5132\u5B58\u5728\u6B64\u700F\u89BD\u5668\u3002\u9032\u5165\u5F8C\u53EF\u9EDE\u9078\u53F3\u4E0A\u89D2\u540D\u7A31\u5099\u4EFD\u3002</p><div class="stack">${F("enroll","","\u6C38\u4E45\u767B\u8A18\u4E26\u51FA\u767C","main")}${F("close","","\u8FD4\u56DE\u4FEE\u6539","secondary")}</div>`)}connect(){if(clearTimeout(this.wait),!/^https?:$/.test(location.protocol)){lt("network").textContent="\u96E2\u7DDA\u958B\u555F",lt("entryNote").innerHTML='\u5E38\u99D0\u4E16\u754C\u9700\u8981\u4F3A\u670D\u5668\u3002\u8ACB\u5728\u904A\u6232\u8CC7\u6599\u593E\u57F7\u884C\u300C\u958B\u59CB\u904A\u6232.command\u300D\u6216\u300CStart-Local.cmd\u300D\u3002<a class="main" href="http://127.0.0.1:4178/voyage/">\u9032\u5165\u672C\u6A5F\u5B87\u5B99\u3000\u2192</a>';return}let t=this.ws=ln?pf({training:this.training}):new WebSocket((location.protocol==="https:"?"wss":"ws")+"://"+location.host+(this.training?"/training/"+this.training:"/universe"));t.onopen=()=>{if(t===this.ws&&(this.retries=0,this.busy=!1,this.auth=!1,lt("network").classList.add("ok"),this.send({type:"updates"}),!this.memorial)){if(this.training){lt("entryNote").textContent="\u6E96\u5099\u6F14\u7FD2\u4E2D\u2026";return}ln&&t.saved&&(this.badge="single"),this.badge?(lt("entryNote").textContent="\u6B63\u5728\u63A5\u56DE\u539F\u8239\u2026",this.send({type:"resume",badge:this.badge,visible:!document.hidden})):(lt("entryNote").textContent="",lt("entry").hidden=!1)}},t.onmessage=e=>{if(this.ws!==t)return;let n=JSON.parse(e.data);this.message(n)},t.onerror=e=>{!ln||this.ws!==t||(lt("network").textContent="\u500B\u4EBA\u5B58\u6A94\u672A\u958B\u555F",lt("entryNote").textContent=e.message,lt("entry").hidden=!1,lt("register").hidden=!0,this.entered&&this.toast(e.message,!0))},t.onsaveerror=()=>{lt("network").textContent="\u5B58\u6A94\u5931\u6557",this.saveFailed=!0,this.toast("\u5B58\u6A94\u5BEB\u5165\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u53EF\u7528\u7A7A\u9593\u3002\u672A\u5B58\u7684\u9032\u5EA6\u5728\u96E2\u958B\u5F8C\u6703\u6D88\u5931\u3002",!0)},t.onclose=()=>{if(t===this.ws){if(this.auth=!1,this.busy=!1,lt("network").classList.remove("ok"),lt("network").textContent="\u91CD\u65B0\u9023\u7DDA\u4E2D",lt("entryNote").textContent="\u4E16\u754C\u9023\u7DDA\u4E2D\u65B7\uFF0C\u6B63\u5728\u5617\u8A66\u91CD\u65B0\u63A5\u5165\u539F\u5B58\u6A94\u3002",this.entered||(lt("entry").hidden=!0),this.training){this.wait=setTimeout(()=>location.reload(),2400);return}this.wait=setTimeout(()=>this.connect(),Math.min(6200,900*++this.retries))}}}message(t){switch(t.type==="update"&&(t=P0(this.world,t)),t.now&&(this.offset=t.now-Date.now()),t.type){case"world":{if(this.memorial&&(!t.meta.winner||t.meta.epoch!==this.world.meta.epoch)){location.reload();return}let e=this.entered&&t.meta.winner&&!this.world?.meta.winner;this.world=t,e&&(lt("dialog").close(),this.mapOverride=!1,this.switchTab("map"),lt("panel").scrollTop=0,this.stacked&&scrollTo(0,0));let n=t.players.length,s=t.players.filter(r=>r.online).length;if(lt("network").textContent=this.training?"\u96FB\u8166 "+(s-1)+" \u8258":ln?this.saveFailed?"\u5B58\u6A94\u5931\u6557":"\u55AE\u4EBA\u4E16\u754C":s+" \u4EBA\u5728\u7DDA",zn("summary",`<div><b>${n}</b><small>\u767B\u8A18\u8239\u9577</small></div><div><b>${Gt(t.meta.frontier)}</b><small>\u958B\u62D3\u524D\u7DDA</small></div>
          <div><b>${Math.floor(((t.meta.finish||t.now)-t.meta.epoch)/t.meta.period)+1}</b><small>${t.meta.period===Kn?"\u9060\u5F81\u5929\u6578":"\u6E2C\u8A66\u5929\u6578"}</small></div>`),t.meta.winner&&!this.entered){let r=t.players.find(o=>o.id===t.meta.winner);lt("start").querySelector("h1").textContent="\u9060\u5F81\u843D\u5E55",lt("start").querySelector(".intro").textContent=(r?.name||"\u958B\u62D3\u8005")+" \u7387\u5148\u8457\u9678\u96F2\u5CAC\u3002\u4EBA\u985E\u7D42\u65BC\u6709\u4E86\u65B0\u5BB6\u3002",this.badge||(lt("entryNote").textContent="\u53EF\u81EA\u7531\u89C0\u79AE\uFF0C\u6216\u7528\u8239\u9577\u6191\u8B49\u767B\u5165\u67E5\u770B\u500B\u4EBA\u7D00\u9304\u3002"),lt("memorial").hidden=!1,lt("register").hidden=!0,lt("entry").hidden=!1}this.render();return}case"feed":{!t.live&&!t.historical&&this.bySeq.clear();let e=t.events.filter(n=>!this.bySeq.has(n.seq));if(this.events=fo(this.bySeq,e,80),this.me&&e.length&&(fo(this.book,e.filter(n=>hh(n,this.me.id)),60),this.book.size===60&&(this.moreJournal=!0)),t.live&&e.length&&this.entered){this.tab!=="events"&&(lt("unread").hidden=!1);let n=e.find(s=>s.target===this.me.id||["win","duel","kill","boss","pulse","first"].includes(s.kind)&&s.actor!==this.me.id);n&&n.actor!==this.me.id&&this.toast(n.text,n.target===this.me.id&&["attack","kill","betray","bounty","loss"].includes(n.kind))}this.render();return}case"page":xf(this,t);return;case"shared":Df(this,t);return;case"journal":{fo(this.book,t.events,60),this.moreJournal=t.events.length===60,this.render();return}case"identity":{this.book.clear(),fo(this.book,t.recent,60),this.moreJournal=t.recent.length===60,this.away=t.away,this.auth=!0,this.busy=!1,ln&&!this.training?this.badge="single":t.badge?(this.badge=t.badge,tf(Ia,t.badge)||this.toast("\u7121\u6CD5\u81EA\u52D5\u5132\u5B58\uFF0C\u8ACB\u9EDE\u9078\u8239\u9577\u540D\u7A31\u5099\u4EFD\u6191\u8B49\u3002",!0)):this.restoring&&(this.badge=this.restoring,tf(Ia,this.restoring),this.restoring=""),lt("entryNote").textContent="";return}case"state":{let e=this.me;this.world?.box?.carrier===t.me.id&&t.guardOffers.some(u=>!this.state?.guardOffers.some(d=>d.until===u.until&&d.id===u.id))&&this.toast("\u6709\u8239\u9577\u63D0\u51FA\u8B77\u822A\uFF0C\u8ACB\u5728\u9ED1\u76D2\u4EFB\u52D9\u67E5\u770B\u3002");let n=t.invitations.find(u=>!u.sent&&u.phase==="invite"&&!(this.state?.invitations||[]).some(d=>d.until===u.until&&d.other===u.other)),s=t.watch.filter(u=>u.pilot===t.me.id&&!u.signed);s.some(u=>!this.state?.watch.some(d=>d.id===u.id))&&this.toast("\u6536\u5230\u5B88\u6E2F\u9080\u8ACB\uFF0C\u8ACB\u5230\u300C\u661F\u6E2F \u2192 \u5B88\u6E2F\u59D4\u8A17\u300D\u67E5\u770B\u3002"),lt("letters").hidden=!s.length;let r=t.relationships.filter(u=>u.other===t.me.id&&u.compensation);lt("appeals").hidden=!r.length,r.some(u=>!this.state?.relationships.some(d=>d.actor===u.actor&&d.compensation===u.compensation&&d.revision===u.revision))&&this.toast("\u6709\u8239\u9577\u4ED8\u4E86\u8CE0\u511F\u3002\u53EF\u5230\u300C\u8239\u9577\u9032\u5EA6 \u2192 \u6C42\u548C\u4E2D\u300D\u56DE\u61C9\u3002");let o=t.raid?.me?.plots||[],a=this.state?.raid?.me?.plots||[];o.some(u=>u.to===t.me.id&&u.status==="pending"&&!a.some(d=>d.from===u.from))&&this.toast("\u6536\u5230\u6C7A\u9B25\u5BC6\u8A0A\uFF0C\u8ACB\u5728\u6C7A\u9B25\u6307\u4EE4\u4E0A\u65B9\u67E5\u770B\u3002");let l=o.find(u=>u.status==="signed");if(l&&!a.some(u=>u.status==="signed")&&(t.raid.me.order||(this.orders.target=l.target,this.orders.move="shot"),this.toast("\u5BC6\u7D04\u6210\u7ACB\uFF0C\u8ACB\u78BA\u8A8D\u76EE\u6A19\u4E26\u53E6\u5916\u4E0B\u4EE4\u3002")),this.cabin.observe(this.state,t),this.state=t,t.me.raid&&!e?.raid&&(this.mapOverride=!1),e&&t.me.job?.route&&t.me.job.start!==e?.job?.start&&(this.mapOverride=!1,this.point=t.me.site,this.sector=t.me.sector,this.switchTab("map"),lt("panel").scrollTop=0,innerWidth<=800&&lt("maphead").scrollIntoView()),this.entered||this.openHud(this.training?"\u6F14\u7FD2\u9078\u55AE \u25BE":t.me.name+" \u25BE"),!e||t.me.sector!==e.sector||t.me.site!==e.site||t.me.raid!==e.raid||t.me.rebuild!==e.rebuild||!!t.me.paired!=!!e.paired){if(this.sector=t.me.sector,this.point=t.me.site,this.focus=null,!e){let u=new URL(location.href),d=Number(u.searchParams.get("sector")??-1);Number.isInteger(d)&&d>=0&&d<=t.meta.frontier&&!t.me.rebuild&&!t.me.raid&&!t.me.paired&&(this.sector=d,d!==t.me.sector&&(this.point="home"),u.searchParams.delete("sector"),history.replaceState(null,"",u.href))}this.switchTab(t.me.rebuild&&!this.world?.meta.winner?"lands":"map"),lt("panel").scrollTop=0}if(n&&!t.me.paired){let u=this.world?.players.find(d=>d.id===n.other);this.toast((u?.name||"\u9644\u8FD1\u8239\u9577")+" \u9080\u4F60\u5171\u540C\u6253\u6488\uFF0C\u8ACB\u67E5\u95B1\u8FD1\u8DDD\u96F7\u9054\u3002"),this.locate(t.me.sector,t.me.site)}(t.me.paired&&!e?.paired||n||t.me.rebuild&&!e?.rebuild)&&(lt("dialog").close(),innerWidth<=800&&!t.me.rebuild&&lt("panel").scrollIntoView({block:"start"}));let c=t.raid,h=c?.me?[c.stage,c.round,c.until].join("/"):"";if(this.orderKey!==h){this.plotTurn&&this.plotTurn===this.orderKey&&(lt("dialog").close(),this.plotTurn=null),this.orderKey=h;let u=c?.members.find(d=>d.id!==t.me.id&&d.live);this.orders={role:c?.members.find(d=>d.id===t.me.id)?.blocked==="link"?"fire":"link",bid:"share",move:"shot",target:u?.id,...c?.me?.order},c?.me&&(lt("panel").scrollTop=0,lt("panel").querySelector(".roundScroll")?.scrollTo(0,0),this.stacked&&lt("orders").scrollIntoView({block:"start"}))}this.render();return}case"error":{this.busy=!1,(t.request==="resume"||t.request==="enroll")&&(this.entered?t.request==="resume"&&this.modal("\u7121\u6CD5\u63A5\u56DE\u539F\u8239",`<p>${oe(t.text)}</p>${F("logout","","\u56DE\u5230\u767B\u5165\u9801")}`):(this.restoring="",lt("entry").hidden=!1,lt("entryNote").textContent=t.text)),this.toast(t.text,!0);return}case"ok":this.toast(t.text);return}}openHud(t){this.entered=!0,lt("entry").hidden=!0,lt("start").hidden=!0,lt("hud").hidden=!1,lt("nav").hidden=!1,lt("pilot").hidden=!1,lt("pilot").textContent=t,document.body.classList.add("active"),lt("chart").prepend(lt("sky"))}render(){if(!this.entered||!this.world||!this.me)return;let t=lt("chart"),e=this.me,n=e.raid&&this.state.raid?.members.find(u=>u.id===e.id);zn("stores",this.memorial?x0(this):a1(n?{...e,hp:n.hp}:e));let{lanes:s,markers:r,title:o}=l1(this,t.clientWidth,t.clientHeight),a=this.flying,l=this.fighting,c=this.landing;t.classList.toggle("inTransit",a||l||c),lt("deck").hidden=!a&&!l&&!c,c&&zn("deck",v0(this)),a&&zn("deck",U0(this)),l&&zn("deck",E0(this,t.clientWidth)),zn("maphead",c?`<span class="eyebrow">\u96F2\u5CAC\u3000/\u3000\u8457\u9678\u5B8C\u6210</span>${F("showMap","","\u8FD4\u56DE\u661F\u5716","align")}`:this.world.meta.winner?o+F("bridge","","\u7D50\u5C40","secondary"):l?C0(this):e.raid&&!this.world.meta.winner?`<span class="eyebrow">\u9996\u9818\u4E8B\u4EF6\u4E2D</span>${F("bridge","","\u8FD4\u56DE\u6230\u5834","align")}`:a?`<span class="eyebrow">${Gt(e.sector)}\u3000\u2192\u3000${Gt(e.job.sector)}</span>${F("showMap","","\u661F\u5716","align")}`:e.job?.route&&!this.world.meta.winner?`<span class="eyebrow">\u822A\u884C\u4E2D</span>${F("bridge","","\u8FD4\u56DE\u822A\u9053","align")}`:o),zn("lanes",s),zn("markers",r);let h=`<div class="mobileMap">${F("returnMap","","\u2191 \u56DE\u5230\u661F\u5716","secondary")}
      <span>${Gt(e.sector)}\u3000\u8239\u6BBC ${e.hp}%\u3000\u96FB\u529B ${e.power}</span></div>`;zn("orders",c1(this)),zn("panel",(this.memorial?"":h)+S0(this)+(a?F0(this):(this.away&&!e.rebuild&&!e.paired&&!e.raid&&!e.job&&e.site===this.point&&e.sector===this.sector?V0(this):"")+h1(this))),zn("news",u1(this)),this.tab!=="map"&&(lt("items")||zn("archive",Kd(this)),zn("items",Qd(this))),this.clocks()}clocks(){let t=this.world?.meta.finish||this.now();for(let s of document.querySelectorAll("[data-end]")){let r=Fa(+s.dataset.end-t);r!==s.textContent&&(s.textContent=r)}let e=this.me,n=e.job;if(lt("craft").hidden=!0,n&&!this.world.meta.winner){let s=Math.max(0,Math.min(1,(t-n.start)/(n.end-n.start)));if(lt("travelBar")?.style.setProperty("--p",100*s+"%"),n.type==="go"&&e.sector===this.sector){let r=Ca(this.sector),o=r[e.site],a=r[n.dest],l=lt("craft");l.hidden=!1,l.style.top=100*(o.y+(a.y-o.y)*s)+"%",l.style.left=100*(o.x+(a.x-o.x)*s)+"%",l.style.transform="translate(-50%,-50%) rotate("+(Math.atan2((a.y-o.y)*lt("chart").clientHeight,(a.x-o.x)*lt("chart").clientWidth)+Math.PI*.5)+"rad)"}}}tick(){if(!this.entered||document.hidden)return;this.cabin.tick(this.me,!this.auth||!!this.world.meta.winner);let t=Math.floor(this.now()/1e3);t!==this.lastFrame?(this.lastFrame=t,this.render()):this.clocks()}switchTab(t,e=!1){this.tab=t,this.paging++,this.past=null,this.pending=null,this.stack=[],this.chunk=0,e||(this.query="",this.filter="all"),t==="events"&&(lt("unread").hidden=!0);for(let n of lt("nav").querySelectorAll("button"))n.setAttribute("aria-pressed",n.dataset.v===t);lt("archive").hidden=t==="map";for(let n of["maphead","chart","orders"])lt(n).inert=t!=="map";lt("archive").replaceChildren(),t!=="map"&&(zn("archive",Kd(this)),this.stacked&&scrollY>lt("stores").offsetTop&&scrollTo(0,0)),this.render()}locate(t,e,n=null){!Zt(t,e)||t<0||t>this.world.meta.frontier||((this.flying||this.fighting||this.landing)&&(this.mapOverride=!0),this.sector=t,this.point=e,this.focus=n,this.switchTab("map"),lt("panel").scrollTop=0,this.stacked&&scrollY>lt("chart").offsetHeight&&lt("maphead").scrollIntoView())}click(t,e){let n=this.me,s=lt("dialog");if(t==="memorial"&&!this.entered&&!this.auth&&!this.busy&&this.world?.meta.winner){this.memorial=!0,this.sector=ke,this.point="garden",this.state={me:{id:0,sector:ke,site:"garden"},relationships:[],watch:[],posts:[],wrecks:[]},this.openHud("\u7D50\u675F\u89C0\u79AE"),lt("stores").classList.add("memorial"),this.switchTab("map"),scrollTo(0,0);return}if(t==="replayLanding"){this.mapOverride=!1,this.sky?.arrival&&(this.sky.arrival.start=this.sky.v.time),this.switchTab("map"),scrollTo(0,0);return}if(this.memorial&&t==="identity"){location.reload();return}if(t==="sound"){this.cabin.toggle();return}if(this.cabin.play("tap"),t==="returnMap"){(n.raid||n.job?.route)&&(this.mapOverride=!1),this.switchTab("map"),scrollTo(0,0);return}if(t==="close"){s.close();return}if(t==="lessons"||this.training&&t==="identity"){this.modal("\u55AE\u4EBA\u6F14\u7FD2",M0(this)),s.classList.add("wide");return}if(t==="manual"){this.modal("\u9060\u5F81\u624B\u518A",d1);return}if(ln&&t==="identity"&&n){this.modal("\u500B\u4EBA\u9060\u5F81",`<p>\u8239\u9577\u3000<strong class="gold">${oe(n.name)}</strong></p>
        <p>\u9818\u5730\u3001\u8239\u8CA8\u548C\u822A\u7A0B\u4FDD\u5B58\u5728\u9019\u500B\u700F\u89BD\u5668\u3002\u56DE\u5230\u672C\u9801\u53EF\u4EE5\u7E7C\u7E8C\u822A\u884C\u3002\u6E05\u9664\u7DB2\u7AD9\u8CC7\u6599\u6216\u7D50\u675F\u7121\u75D5\u700F\u89BD\uFF0C\u6703\u4E00\u4F75\u522A\u9664\u9032\u5EA6\u3002</p>
        <p>\u60F3\u9AD4\u9A57\u8B77\u822A\u3001\u5BC6\u7D04\u6216\u80CC\u53DB\uFF0C\u53EF\u4EE5\u6311\u4E00\u5834\u6F14\u7FD2\u3002\u8207\u5176\u4ED6\u73A9\u5BB6\u5171\u7528\u5B87\u5B99\u9700\u8981\u591A\u4EBA\u4E3B\u6A5F\uFF0C\u5B58\u6A94\u5206\u958B\u3002</p>
        <div class="stack">${F("lessons","","\u6311\u6230\u6F14\u7FD2","mild")}<a href="guide.html#multiplayer" class="secondary">\u591A\u4EBA\u9023\u7DDA\u8AAA\u660E \u2197</a>${F("close","","\u8FD4\u56DE\u9060\u5F81","main")}</div>`);return}if(!(ln&&["restore","resume","forget","logout","backup","downloadKey"].includes(t))){if(t==="identity"&&n){this.modal("\u8239\u9577\u8EAB\u5206",`<p>\u6C38\u4E45\u540D\u7A31\u3000<strong class="gold">${oe(n.name)}</strong>\u3000#${n.id}</p>
        <p>\u6191\u8B49\u53EA\u7528\u65BC\u8FD4\u56DE\u540C\u4E00\u500B\u4E16\u754C\u3002\u8ACB\u79C1\u4E0B\u5099\u4EFD\uFF0C\u62FF\u5230\u6191\u8B49\u7684\u4EBA\u53EF\u4EE5\u63A7\u5236\u4F60\u7684\u8239\u3002\u6E05\u9664\u700F\u89BD\u5668\u8CC7\u6599\u6216\u63DB\u88DD\u7F6E\u9700\u8981\u9019\u7D44\u6191\u8B49\u3002</p>
        <div class="stack">${F("downloadKey","","\u4E0B\u8F09\u79C1\u4EBA\u6191\u8B49\u6A94\u6848","mild")}<div id="backup">${F("backup","","\u986F\u793A\u6211\u7684\u6191\u8B49")}</div></div>
        <p id="savedKey" class="gold" aria-live="polite">\u6A94\u6848\u672A\u52A0\u5BC6\uFF0C\u8ACB\u52FF\u5206\u4EAB\u6216\u4E0A\u50B3\u3002</p>
        <p>\u82E5\u5F9E\u9019\u53F0\u88DD\u7F6E\u767B\u51FA\uFF0C\u8239\u9577\u3001\u9818\u5730\u8207\u8CC7\u6E90\u4ECD\u6703\u4FDD\u7559\u3002\u8ACB\u5148\u5099\u4EFD\u3002</p>
        <div class="stack">${F("forget","","\u767B\u51FA\u6B64\u88DD\u7F6E","ghost")}${F("close","","\u8FD4\u56DE\u9060\u5F81","main")}</div>`);return}if(t==="downloadKey"){Of(this);return}if(t==="backup"){lt("backup").innerHTML='<input type="text" readonly aria-label="\u8239\u9577\u6191\u8B49" id="copyKey">',lt("copyKey").value=this.badge,lt("copyKey").select();return}if(t==="forget"){this.modal("\u78BA\u8A8D\u5DF2\u5099\u4EFD",`<p>\u6E05\u9664\u672C\u6A5F\u6191\u8B49\u5F8C\uFF0C\u5FC5\u9808\u7528\u5099\u4EFD\u624D\u80FD\u63A5\u56DE\u539F\u8239\u3002\u8239\u9577\u540D\u7A31\u4E0D\u80FD\u91CD\u8907\u767B\u8A18\u3002</p><div class="stack">${F("logout","","\u5DF2\u5099\u4EFD\uFF0C\u78BA\u8A8D\u767B\u51FA","hostile")}${F("close","","\u53D6\u6D88")}</div>`);return}if(t==="logout"){tf(Ia,""),location.reload();return}if(t==="restore"){this.modal("\u63A5\u56DE\u539F\u8239",`<p>\u78BA\u8A8D\u9019\u662F\u4F60\u4FE1\u4EFB\u7684\u4E3B\u6A5F\uFF0C\u518D\u9078\u64C7\u79C1\u4EBA\u6191\u8B49\u6A94\u6848\uFF0C\u6216\u8CBC\u4E0A\u540C\u4E00\u4E16\u754C\u7684\u6191\u8B49\u3002</p>
        <input type="file" id="credentialFile" aria-label="\u79C1\u4EBA\u6191\u8B49\u6A94\u6848" accept=".json,application/json">
        <p id="fileInfo" class="gold" aria-live="polite"></p>
        <input id="original" type="password" aria-label="\u8239\u9577\u6191\u8B49" autocomplete="off" placeholder="\u8239\u9577\u6191\u8B49"><div class="stack">${F("resume","","\u63A5\u56DE\u539F\u8239","main")}</div>`);return}if(t==="resume"||t==="enroll"){if(this.busy)return;let r={type:"enroll",name:this.enrolling,permanent:!0};t==="resume"&&(this.restoring=lt("original").value.trim(),r={type:"resume",badge:this.restoring}),this.busy=this.send({...r,visible:!document.hidden}),s.close(),this.busy||this.toast("\u7B49\u5F85\u4F3A\u670D\u5668\u9023\u7DDA\u3002",!0);return}if(n){if(t==="lane"&&n.job?.route){+e!==n.job.route.heading&&this.command("steer",{lane:+e,gate:n.job.route.gate,start:n.job.start});return}if(t==="showMap"||t==="bridge"){this.mapOverride=t==="showMap",this.render();return}if(t==="refit"){this.modal("\u8239\u5862\u6539\u88DD",`<div class="brief"><b class="mint">${Ds(n).label}</b><span>\u5009\u5EAB ${n.bank}</span></div>
       <p>\u6BCF\u8258\u8239\u53EA\u6709\u4E00\u500B\u6539\u88DD\u4F4D\u3002\u63DB\u88DD\u6703\u62C6\u9664\u539F\u8A2D\u5099\uFF0C\u640D\u6BC0\u6642\u4E5F\u6703\u5931\u53BB\u6539\u88DD\u3002\u8A2D\u5099\u8CBB\u7528\u4E0D\u9000\u9084\u3002</p>
       ${Object.entries(rr).filter(([r])=>r!==(n.rig||"standard")).map(([r,o])=>`<div class="hangarRow"><div><b>${o.label}</b><p>${o.note}</p></div>${F("fitPrice",r,o.cost?"\u2212"+o.cost+" \u7269\u8CC7":"\u5378\u9664","secondary",n.bank<o.cost)}</div>`).join("")}`);return}if(t==="fitPrice"&&Object.hasOwn(rr,e)){let r=rr[e];this.purchase={source:Qn(n.sector,n.site),fee:r.cost,previous:n.rig||"standard"},this.modal("\u88DD\u8A2D"+r.label,`<p>${r.note}</p><p>\u62C6\u9664${Ds(n).label}\uFF0C\u652F\u4ED8 ${r.cost} \u7269\u8CC7\u3002\u6539\u88DD\u5F8C\u5009\u5EAB\u5269\u4E0B ${n.bank-r.cost}\u3002</p>
        <div class="stack">${F("fitRig",e,"\u78BA\u8A8D\u6539\u88DD","main")}${F("refit","","\u8FD4\u56DE\u8239\u5862")}</div>`);return}if(t==="fitRig"){s.close(),this.command("refit",{rig:e,expected:this.purchase});return}if(t==="fullPrice"){let r=Na(n,Zt(n.sector,n.site)),o=Qn(n.sector,n.site);if(!r.fee)return;this.purchase={source:o,fee:r.fee,previous:this.world.estates.find(a=>a.key===o)?.owner},this.modal("\u661F\u6E2F\u5168\u88DC\u7D66",`<p>\u540C\u6642\u88DC\u6EFF\u71C3\u6599\u3001\u7CE7\u98DF\u3001\u8239\u6BBC\u8207\u96FB\u529B\u3002\u8239\u8CA8\u5165\u5EAB ${n.cargo}\uFF0C\u6574\u5099\u8CBB ${r.fee}\uFF0C\u7D50\u9918 ${n.bank+n.cargo-r.fee} \u7269\u8CC7\u3002</p>
        <p>\u4F7F\u7528\u5176\u4ED6\u9818\u4E3B\u7684\u6E2F\u53E3\u6642\uFF0C\u56DB\u5206\u4E4B\u4E00\u7684\u6574\u5099\u8CBB\u6B78\u9818\u4E3B\uFF0C\u6368\u53BB\u5C0F\u6578\u3002</p>
        <div class="stack">${F("buyAll","","\u78BA\u8A8D\u88DC\u7D66","main")}${F("close","","\u53D6\u6D88")}</div>`);return}if(t==="buyAll"){s.close(),this.command("restock",{expected:this.purchase});return}if(t==="readAway"){this.away=null,this.render();return}if(t==="plan"){this.modal("\u822A\u884C\u8A08\u756B",H0(this));return}if(t==="atlas"){if(!Number.isInteger(+e)||+e<0||+e>this.world.meta.frontier)return;this.modal("\u9060\u5F81\u7E3D\u5716",W0(this,+e)),s.classList.add("wide");return}if(t==="myLog"||t==="access"){this.away=null,s.close(),this.switchTab(t==="access"?e:"events"),t==="myLog"&&(this.filter="my",this.switchTab("events",!0));return}if(t==="chunk"){this.chunk=Math.max(0,+e),this.render(),lt("items").scrollTop=0;return}if(t==="past"||t==="newer"||t==="today"){gf(this,t==="past"?+e:t==="newer"?this.stack.at(-2):0,t==="newer"),lt("items").scrollTop=0;return}if(t==="report"){let r=e?Da(this,+e):Ti(this);r?.recap&&(this.modal("\u9996\u9818\u6230\u5831",g0(this,r)),s.classList.add("wide"));return}if(t==="story"){let r=Da(this,+e);r&&(s.close(),this.locate(r.sector,r.site,r));return}if(t==="planPoint"){let[r,o]=e.split("-");s.close(),this.locate(+r,o),innerWidth<=800&&lt("panel").scrollIntoView({block:"start"});return}if(t==="radioPanel"){this.modal("\u5B87\u5B99\u516C\u983B",K0(this)),this.clocks();return}if(t==="transmit"){s.close(),this.command("signal",{kind:e});return}if(!(Nf(this,t,e)||z0(this,t,e)||Y0(this,t,e)||zf(this,t,e))){if(this.training&&(t==="flight"||t==="takeoff")){this.modal("\u524D\u5F80"+jn,`<p>\u767B\u6708\u4EFB\u52D9\u6703\u7D81\u5B9A\u8239\u9577\u3002\u96E2\u958B\u6F14\u7FD2\u5F8C\uFF0C\u8ACB\u7531${jn}\u7684\u5730\u7403\u767C\u5C04\u6E2F\u51FA\u767C\u3002</p><a class="main" href="voyage/">\u8FD4\u56DE${jn}</a>`);return}if(t==="flight"){if(document.body.classList.contains("flat")){this.modal("\u6539\u7528\u661F\u5716\u524D\u5F80\u6708\u7403",`<p>\u6B64\u88DD\u7F6E\u76EE\u524D\u7121\u6CD5\u8F09\u5165 3D \u5929\u9AD4\u3002\u4F60\u4ECD\u53EF\u5F9E\u661F\u5716\u524D\u5F80\u6708\u7403\u5357\u6975\uFF0C\u7CBE\u7149\u6C34\u51B0\u4E26\u4F54\u9818\u6708\u7403\u3002</p>
          <div class="stack">${F("moonRoute","","\u5728\u661F\u5716\u9078\u64C7\u6708\u7403","main")}${F("close","","\u8FD4\u56DE","secondary")}</div>`);return}this.modal("\u5F9E\u5730\u7403\u98DB\u5F80\u6708\u7403",`<p>\u5728\u535A\u5361\u5947\u5361\u767C\u5C04\u5834\u6574\u5099\u98DB\u8239\uFF0C\u7A7F\u8D8A\u5927\u6C23\u5C64\uFF0C\u964D\u843D\u6708\u7403\u5357\u6975\u7CBE\u7149\u6C34\u51B0\u3002\u7D04\u9700 3 \u5206\u9418\uFF0C\u80FD\u96A8\u6642\u4E2D\u6B62\u4E26\u56DE\u6E2F\u3002${ln?"\u82E5\u610F\u5916\u4E2D\u65B7\uFF0C\u8ACB\u5728\u5169\u5206\u9418\u5167\u63A5\u56DE\u3002":""}</p>
        <p class="gold">\u5B8C\u6210\u63A1\u51B0\u53EF\u5E36\u56DE 12 \u81F3 36 \u8CA8\u7269\uFF0C\u6BCF\u904E\u4E00\u500B\u5C0E\u822A\u74B0\u591A 2 \u4EFD\uFF0C\u6700\u591A\u88DD\u6EFF\u8CA8\u8259\u3002\u9996\u6B21\u5B8C\u6210\u53E6\u5F97\u7DAD\u4FEE\u6838\u5FC3\u3002</p>
        <p>\u6309 Q \u4E0A\u8ECA\uFF0CF \u555F\u52D5\u5C0E\u822A\uFF0C\u62B5\u9054 07 \u767C\u5C04\u53F0\u5F8C\u6309 E \u767B\u8239\u3002\u89F8\u63A7\u88DD\u7F6E\u8ACB\u4F7F\u7528\u756B\u9762\u6309\u9215\u3002</p>
        <div class="stack">${F("takeoff","","\u524D\u5F80\u767C\u5C04\u5834","main")}${F("moonRoute","","\u6539\u7528\u661F\u5716\u524D\u5F80\u6708\u7403","secondary")}</div>`);return}if(t==="moonRoute"){s.close(),this.locate(0,"moon");return}if(t==="takeoff"){if(!this.badge||!ln&&f1(Ia)!==this.badge){this.toast("\u8ACB\u5148\u5099\u4EFD\u8239\u9577\u6191\u8B49\uFF0C\u518D\u7528\u540C\u4E00\u700F\u89BD\u5668\u63A5\u56DE\u539F\u8239\u3002",!0);return}location.assign("index.html?flight=moon");return}if(t==="endFlight"){this.modal("\u4E2D\u6B62\u98DB\u884C\uFF1F",`<p>\u82E5\u5DF2\u95DC\u9589\u98DB\u884C\u5206\u9801\uFF0C\u4E2D\u6B62\u5F8C\u6703\u56DE\u5230\u5730\u7403\uFF0C\u672A\u5B8C\u6210\u7684\u98DB\u884C\u9032\u5EA6\u5C07\u6E05\u9664\u3002</p><div class="stack">${F("abortFlight","","\u78BA\u8A8D\u4E2D\u6B62","hostile")}${F("close","","\u53D6\u6D88")}</div>`);return}if(t==="abortFlight"){s.close(),this.send({type:"abortFlight"});return}if(t==="tab"){this.switchTab(e),this.stacked&&scrollTo(0,0);return}if(t==="filter"){this.tab==="ranking"?this.board=e:this.filter=e,this.switchTab(this.tab,!0);return}if(t==="point"){this.locate(this.sector,e),this.stacked&&lt("orders").scrollIntoView({block:"start"});return}if(t==="self"){this.locate(n.sector,n.site);return}if(t==="sector"){this.locate(+e,+e===n.sector?n.site:"home");return}if(t==="pin"){let r=Da(this,+e);r&&this.locate(r.sector,r.site,r);return}if(t==="help"||t==="cancelOffer"){this.command(t,{target:+e});return}if(t==="decide"){this.command(t,{decision:e});return}if(t==="post"||t==="fund"){let[r,o]=e.split("-").map(Number),a=this.world.players.find(l=>l.id===r);if(!a)return;if(t==="post"){let l=this.state.relationships.find(c=>c.actor===r&&c.other===n.id);if(!l?.grievance){s.close(),this.toast("\u9019\u6B21\u6069\u6028\u5DF2\u7D50\u675F");return}this.bounty={revision:l.revision,received:l.compensation},this.modal("\u78BA\u8A8D\u61F8\u8CDE",`<p>\u5F9E\u5009\u5EAB\u652F\u4ED8 <strong class="gold">${o} \u7269\u8CC7</strong>\uFF0C\u516C\u958B\u61F8\u8CDE ${oe(a.name)}\u3002</p>
          ${l.compensation?'<p class="gold">\u4F60\u5DF2\u6536\u4E0B '+l.compensation+" \u7269\u8CC7\u3002\u6B64\u8209\u6703\u516C\u958B\u62D2\u7D55\u548C\u89E3\uFF0C\u8CE0\u511F\u4ECD\u6B78\u4F60\u3002</p>":""}<p>\u4E0B\u4E00\u4F4D\u64CA\u6BC0\u9019\u540D\u8239\u9577\u7684\u73A9\u5BB6\u5C07\u7372\u5F97\u5168\u90E8\u61F8\u8CDE\u3002\u59D4\u8A17\u7121\u6CD5\u64A4\u56DE\uFF0C\u82E5\u76EE\u6A19\u4E00\u76F4\u5B58\u6D3B\uFF0C\u7269\u8CC7\u4E5F\u4E0D\u9000\u9084\u3002</p>
          <div class="stack">${F("fund",e,"\u78BA\u8A8D\u51FA\u8CC7\u3000\u2212"+o,"hostile",o>n.bank)}${F("close","","\u53D6\u6D88")}</div>`)}else s.close(),this.command("post",{target:r,amount:o,...this.bounty});return}if(t==="offer"||t==="agree"){let r=this.world.players.find(a=>a.id===+e);if(!r)return;let o=t==="offer";this.modal(o?"\u9080\u8ACB\u5171\u540C\u6253\u6488":"\u63A5\u53D7\u5171\u540C\u6253\u6488",`<p>\u8207 <b class="gold">${oe(r.name)}</b> \u5404\u4ED8 8 \u96FB\uFF0C\u9023\u8259\u5F8C 30 \u79D2\u5167\u79D8\u5BC6\u6C7A\u5B9A\u5982\u4F55\u5206\u8CA8\u3002\u671F\u9593\u7121\u6CD5\u822A\u884C\u6216\u4EA4\u706B\u3002</p>
       ${Xd}<p>${o?"\u9080\u8ACB 60 \u79D2\u5167\u6709\u6548\uFF0C\u5C0D\u65B9\u63A5\u53D7\u624D\u6263\u96FB\u3002":"\u63A5\u53D7\u5F8C\u7ACB\u523B\u6263\u96FB\u3002"}\u96D9\u65B9\u90FD\u8981\u9810\u7559 60 \u683C\u8CA8\u8259\u3002\u903E\u6642\u7121\u6536\u7A6B\uFF0C\u5169\u4EBA 30 \u5206\u9418\u5167\u4E0D\u80FD\u518D\u6B21\u5408\u4F5C\u3002</p>
       <div class="stack">${F(o?"sendOffer":"acceptOffer",e,o?"\u9001\u51FA\u9080\u8ACB":"\u63A5\u53D7\u4E26\u9023\u8259","main")}${F("close","","\u53D6\u6D88")}</div>`);return}if(t==="sendOffer"||t==="acceptOffer"){s.close(),this.command(t==="sendOffer"?"offer":"agree",{target:+e});return}if(t==="captain"&&po(+e)){this.modal(po(+e),"<p>\u672C\u5834\u88DC\u4F4D\u7684\u96FB\u8166\u8239\u3002\u9019\u8258\u8239\u5728\u6BCF\u8F2A\u958B\u59CB\u6642\u9078\u597D\u6307\u4EE4\uFF0C\u4E5F\u53EF\u80FD\u63A5\u53D7\u5BC6\u7D04\u6216\u80CC\u53DB\u3002\u5B83\u770B\u4E0D\u5230\u4F60\u7684\u79C1\u85CF\u80FD\u6E90\u8207\u653B\u64CA\u547D\u4EE4\u3002</p><p>\u96FB\u8166\u4E0D\u6703\u52A0\u5165\u8239\u9577\u540D\u518A\uFF0C\u64CA\u6BC0\u5B83\u4E0D\u5F71\u97FF\u6467\u6BC0\u73A9\u5BB6\u6578\u3002</p>");return}if(t==="captain"||t==="track"){let r=this.world.players.find(o=>o.id===+e);if(!r)return;t==="captain"?this.modal(oe(r.name)+"\u3000<small>#"+r.id+"</small>",e1(this,r)):(s.close(),this.locate(r.sector,r.site),this.toast(r.name+"\u3000\xB7\u3000"+fn(r.sector)+"\u3000\xB7\u3000"+r.phase));return}if(t==="locate"){let r=this.world.estates.find(o=>o.key===e);r&&this.locate(r.sector,r.place);return}if(t==="shorter"){let r=cs(n.sector,this.world.meta.frontier),o=[];for(let a=n.sector+1;a<=r;a++){let{fuel:l,food:c}=cr(a-n.sector,n);o.push(F("leg",a,Gt(a)+"\u3000\xB7\u3000\u2212"+l+" \u6CB9\u3000\u2212"+c+" \u7CE7","secondary",!n.charges||n.fuel<l||n.food<c||n.jumpLock>this.now()||n.job))}this.modal("\u9078\u64C7\u822A\u6BB5",`<p>\u6BCF\u6B21\u6D88\u8017\u4E00\u683C\u8E8D\u9077\uFF0C\u6700\u9060\u53EF\u62B5\u9054 ${Gt(r)}\u3002\u63D0\u65E9\u505C\u9760\u80FD\u7701\u4E0B\u71C3\u6599\uFF0C\u4E5F\u53EF\u5C31\u8FD1\u63A5\u61C9\u670B\u53CB\u3002</p>
        <div class="stack">${o.join("")}</div>`);return}if(t==="leg"||t==="act"&&(e==="jump"||e==="rift")){s.close();let r=e==="rift",o=t==="leg"?+e:cs(n.sector,this.world.meta.frontier,r),{fuel:a,food:l}=cr(o-n.sector,n);this.command(r?"rift":"jump",{to:o,expected:{source:Qn(n.sector,n.site),fee:a,previous:l}});return}if(t==="fillRaid"){this.command(t,{size:+e,turn:this.orderKey});return}if(t==="act"&&e==="beginRaid"&&this.state.raid?.me){this.command(e,{seats:_f(this.state.raid.members),turn:this.orderKey});return}if(t==="act"&&e==="mine"){let r=ar(n,Zt(n.sector,n.site),this.world.meta,n.scanUntil>this.now());this.command("mine",{survey:{source:Qn(n.sector,n.site),amount:Math.min(lr-n.cargo,r.amount),risk:r.risk}});return}if(t==="act"){this.command(e);return}if(t==="go"){this.command("go",{to:e});return}if(t==="salvage"){this.command("salvage",{wreck:+e});return}if(t==="attack"){this.command("attack",{target:+e});return}if(t==="raid"){this.modal("\u53EA\u6709\u4E00\u500B\u751F\u9084\u5E2D\u4F4D",`<p>\u81F3\u5C11\u5169\u8258\u98DB\u8239\u4E00\u8D77\u6311\u6230\u3002\u96C6\u7D50\u5F8C\u53EF\u4EE5\u540C\u610F\u96FB\u8166\u88DC\u4F4D\u3002\u4EBA\u6578\u8DB3\u5920\u6642\uFF0C\u4EFB\u4F55\u968A\u53CB\u90FD\u53EF\u5C01\u8259\u958B\u6230\uFF0C\u5012\u6578\u7D50\u675F\u4E5F\u6703\u81EA\u52D5\u958B\u6230\u3002\u64CA\u6557\u9996\u9818\u5F8C\uFF0C\u968A\u53CB\u5FC5\u9808\u4E92\u76F8\u5C0D\u6297\uFF0C\u6700\u5F8C\u50C5\u4E00\u4EBA\u80FD\u9003\u51FA\uFF0C\u6216\u5168\u54E1\u8986\u6EC5\u3002</p>
        <p class="red">\u843D\u6557\u9810\u8A2D\u9000\u56DE\u4E0A\u500B\u751F\u5B58\u9EDE\u3002\u53EA\u4FDD\u7559\u5169\u6210\u8239\u8CA8\uFF0C\u6539\u88DD\u5168\u5931\uFF0C\u65B7\u7DDA\u5F8C\u56DE\u5408\u4ECD\u7E7C\u7E8C\u3002</p><div class="stack">${F("joinRaid","","\u6211\u63A5\u53D7\uFF0C\u52A0\u5165\u96C6\u7D50","hostile")}${F("close","","\u96E2\u958B")}</div>`);return}if(t==="joinRaid"){s.close(),this.command("joinRaid",{consent:!0});return}if(t==="target"&&!["pierce","shot"].includes(this.orders.move)&&(this.orders.move="shot"),["role","bid","move","target"].includes(t)){this.orders[t]=t==="target"?+e:e,this.render();return}if(t==="promise"){this.command("promise",{cells:+e,turn:this.orderKey});return}if(t==="order"){this.command("order",{...this.orders,turn:this.orderKey});return}if(t==="transfer"){let r=this.world.estates.find(l=>l.key===e);if(!r)return;let o=vo(n,r),a=Zt(r.sector,r.place);if(!o)return;this.purchase={source:Qn(n.sector,n.site),fee:o.cost},this.modal("\u661F\u969B\u8F49\u79FB",`<p>\u524D\u5F80 ${fn(r.sector)} \xB7 ${a.title}</p><b class="coords">${Ai(a)}</b>
        <p>\u8DE8\u8D8A ${o.stages} \u661F\u5340\uFF0C\u822A\u8DDD ${o.distance} \u55AE\u4F4D\u3002<br>\u5C07\u6263\u9664 <strong class="gold">${o.cost} \u4EFD\u5009\u5EAB\u7269\u8CC7</strong>\uFF0C\u62B5\u9054\u5F8C\u5269 ${n.bank-o.cost}\u3002</p>
        <div class="stack">${F("pay",e,"\u78BA\u8A8D\u8F49\u79FB","main",n.bank<o.cost)}${F("close","","\u53D6\u6D88")}</div>`);return}if(t==="pay"){s.close(),this.command("transfer",{land:e,expected:this.purchase});return}if(t==="respawn"&&e!=="previous"){let r=this.world.estates.find(o=>o.key===e);if(!r)return;if(r.sector!==n.sector){this.reconstruction=n.revive,this.modal("\u9060\u7AEF\u91CD\u5EFA",`<p>\u524D\u5F80 ${Gt(r.sector)} \xB7 ${Zt(r.sector,r.place).title}\u3002\u4E0D\u6263\u8F49\u79FB\u8CBB\uFF0C\u5009\u5EAB\u548C\u9818\u5730\u4FDD\u7559\u3002</p>
          <p class="red">\u5269\u9918 ${n.cargo} \u4EFD\u8239\u8CA8\u5C07\u6E05\u7A7A\uFF0C\u8E8D\u9077\u5F15\u64CE\u9700\u6821\u6E96 ${xo(this.world.meta.period)}\u3002\u6821\u6E96\u6642\u4ECD\u80FD\u5728\u7576\u5730\u884C\u52D5\u3002</p>
          <div class="stack">${F("resetShip",e,"\u78BA\u8A8D\u5728\u6B64\u91CD\u5EFA","main")}${F("close","","\u53D6\u6D88")}</div>`);return}}if(t==="resetShip"||t==="respawn"){s.close(),this.command("respawn",{land:e,revive:t==="resetShip"?this.reconstruction:n.revive});return}}}}}};new ef;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
