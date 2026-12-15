const BUILD='420e60e46f5d81',FILES={"app.webmanifest":"90a6a1184cdc826f54ad4fdcdd48db5b48576c02b2649f9b7ca02a0a2c9cc4a9","apple-touch-icon.png":"41150044126fa418fcaa4470478502f68a4980b01e7bd490ae5419ee77c6fe10","demo.html":"7ea1a031e6e52a7d3053193367997e643a2aeeb295eb6072131c4678b2ce29c0","icon-192.png":"926f5c91d5b25e7d734a3077d90480b7a0ff3e9b57b91d1b996f970dd04e7392","icon-512.png":"878afc131ad2c7ae06a06dd1193004031d67ebfd6f01e58cdda5f5b3225180d5","index.html":"0c9fcd69caa92d1104ecbf1fed5946b550af8e896707ffb671f80ecaccfeb01a","scene/14.png":"9094a580ad99da0886a01e1193c5f613f1df7c53651d7b1b5f5dcffa6c34c2ca","scene/15.png":"61dee20589049fa2b8c8905b39119a373a1f750a518d603e1e8f448170eb92ea","scene/16.png":"7707610a8e2dfdb6aa7d04399e0a54493b26b94e97794b9b893d4ea1fb22ee5a","scene/17.png":"2785a41da6ce13d8bb256c7fbfc0a6f37ffccb71d94790947bc6008a86a21602","scene/18.png":"81a9725c6dfb2605e63ae7b3b3ef2ddf51802d83a198319e32bdb6e00ab13a22","scene/20.png":"7ea6ccfd5c94d44b8cfb745edb4fd49e5f355918584c70155bb67824a14e15bd","scene/22.png":"878e33c98fe50a4051619ad20c23b06527ed9cd33c60bd224914f030146c28e6"};
const TRUST={"publicKey":"MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEA3SFfxuF7Quc5XxXRdiGrlKVWMeAhG5e9I6vfEakgnboPqfTXlciQV/Y73X4gyPB2D32bItAiCCzBADAjOSQCXQemzzfov7E5MG8nVJ0ejpEY7KEFR7kGVVqF2KN8MZsukFvrIBeuP7Ig2Uk7BFByPvBUHht1qMa3RZxt5uJwEaKN8TpIgXCewWTDCb7LAkjgB9tITTmL7PGr447NkdvneSW0VTYeOX6u2EcY2rLYvWSMa+r9lxMc3rxSKl7ki3T7UNO6MnCjtKgyU246upsaVJ56m567D0E3AbRQEI+m7AxaqaeND9nC/G71dhZ8QSIHq6NWgXSTAko8Xlrbj3lI/hlsjAovATP5k3mxEBolfg8FL0tEswIKrLyYUnSQZAxebXCSuCmBuHjs2OjXZ+lShaxyTL1aamNcl/ZBNDjklVKEgkQVe2tMbrJbvdaEv/uYWEnRHV10s3tiOPZ4/Jf1huAI7IYpMNI9LT8lyg/+RDBe1ZEvEESDGS2dWl6fIAJpAgMBAAE=","signature":"ChLpCGZEWC6W3ayLIFkMmPsD4RKNhDVd+leaG5fTr00AD6yKxjZrtm6hha6ekvESvYYqaY4AQKNbLhrCID1aRRODGjkT1uvgClHniUQnFiaOs5MGIdzAwXk0cA0m3k3zQOyXebdHL5YUUPpMuSg/5o4wDc8jNxEj3JfjEqIYqzlcUVJFRVWC3ZOMaYfrRmvUWd9z/+LvxA6HH5P399Rv10qVJIs3a1SNRMW5w25PcRJ7UIr1ElzIWtDfLpDwKghgtAeicKHqoEwgT+XYyu53kJZMKABpOwv6sIkwm8Y3rren4tkhPc2Ye9bYw2N4/9TCC0bDAW13gSCPYhH9ee6EoQfyBf/U+u8tyX9wjjJrGfdROtKM73D0oaHhePuGZqnRCx1Lqj5niilnHObWr223kcKFumjJdrgxT/R3Ii6zBru/rGhn4ms9IP5yifxtAXssZ0CzEkjGv8dpCNnBb6njI6E1/j8vguYgHjk6OFlCRt+x24xUHB4ucYNu7w1KQPIf","code":"a579215fe7dcc79f7913480d8252aa6dd1b314e027a78ee2be0a813ecd4034cd"};
'use strict';
const root=new URL('./',self.location.href),key='lp-q7m4k26-mobile-'+BUILD;
const pin='833e92364dd6dbab046e2d49ac90c06128b49429c4eb9f931e47678737244ff8';
const unpack=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0));
const hash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
async function checkSignature(){
 const spki=unpack(TRUST.publicKey);
 if(await hash(spki)!==pin)throw Error('发布公钥不匹配');
 const pub=await crypto.subtle.importKey('spki',spki,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 const body='LifeFinance.Mobile.v1|'+BUILD+'|'+JSON.stringify(FILES)+'|'+TRUST.code;
 if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',pub,unpack(TRUST.signature),new TextEncoder().encode(body)))throw Error('程序更新签名无效');
 return true;
}
let verified;
function trusted(){return verified||(verified=checkSignature())}
async function matches(r,f){
 return !!r&&r.status===200&&!r.redirected&&await hash(await r.clone().arrayBuffer())===FILES[f];
}
async function getChecked(f){
 const r=await fetch(asset(f),{cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
 if(!await matches(r,f))throw Error('程序文件校验失败 '+f);
 return r;
}
function getName(link){
 const u=new URL(link); if(u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return '';
 const name=u.pathname.slice(root.pathname.length)||'index.html';
 return Object.prototype.hasOwnProperty.call(FILES,name)?name:'';
}
const asset=f=>new URL(f,root).href;
async function stage(){
 await trusted();
 const store=await caches.open(key);
 try{
   const names=Object.keys(FILES);
   async function next(){
     while(names.length){
       const f=names.shift();
       await store.put(asset(f),await getChecked(f));
     }
   }
   const results=await Promise.allSettled([next(),next(),next()]);
   if(results.some(r=>r.status==='rejected'))throw Error('未能完整下载应用');
 }catch(e){await caches.delete(key);throw e}
}
self.addEventListener('install',e=>e.waitUntil(stage()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  await trusted();
  for(const k of await caches.keys())if(/^lp-q7m4k26-mobile-[0-9a-f]{14}$/.test(k)&&k!==key)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const f=getName(e.request.url);if(!f)return;
 e.respondWith((async()=>{
   try{
     await trusted();
     const store=await caches.open(key),local=await store.match(asset(f));
     if(await matches(local,f))return local;
     const response=await getChecked(f);
     await store.put(asset(f),response.clone()).catch(()=>{});
     return response;
   }catch{
     return new Response('无法核对程序文件。请联网重试，不要清除账本。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}});
   }
 })());
});
self.addEventListener('message',e=>{
 if(e.data!=='status'||!e.ports[0])return;
 e.waitUntil((async()=>{
   await trusted();
   const store=await caches.open(key),list=new Set((await store.keys()).map(req=>req.url));
   const missing=Object.keys(FILES).filter(f=>!list.has(asset(f)));
   if(missing.length){
     const recover=async()=>{while(missing.length){
       const f=missing.shift();
       try{await store.put(asset(f),await getChecked(f));list.add(asset(f))}catch{return}
     }};
     await Promise.all([recover(),recover(),recover()]);
   }
   e.ports[0].postMessage({build:BUILD,ok:Object.keys(FILES).every(f=>list.has(asset(f)))});
 })());
});
