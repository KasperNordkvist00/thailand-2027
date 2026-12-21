// Testar sidan lokalt och bygger om "plan" i journal.json + journal-demo.json från RESEDATA i index.html.
// Kör från repots rot:  npm i --prefix /tmp/pw playwright && NODE_PATH=/tmp/pw/node_modules node tools/check.js [utmapp för skärmbilder]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),OUT=process.argv[2]||'/tmp';
const MARK='requestAnimationFrame(loop);\nloadState();buildRoute();buildDots();';
const srv=http.createServer((q,r)=>{let p=q.url.split(/[?#]/)[0];if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end()}
 let b=fs.readFileSync(f);if(p==='/index.html'){b=b.toString();if(!b.includes(MARK))throw Error('hittar inte krokpunkten i index.html');b=b.replace(MARK,MARK+'window.__R=()=>({S:STOPS,L:LEGS,R:ROUTE,PLAN,PLAN0,IDS,MAXD,change});')}
 r.writeHead(200,{'content-type':p.endsWith('json')?'application/json':'text/html; charset=utf-8'});r.end(b)}).listen(8123);
const svg=c=>`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="${c}"/></svg>`;
(async()=>{const exe=['/usr/bin/google-chrome','/usr/bin/chromium'].find(f=>fs.existsSync(f));const b=await chromium.launch({executablePath:exe,args:['--no-sandbox']});let fel=0;
 const page=async(w,h)=>{const c=await b.newContext({viewport:{width:w,height:h}});await c.route(/^https:/,r=>/MapServer|FilePath/.test(r.request().url())?r.fulfill({contentType:'image/svg+xml',body:svg(/FilePath/.test(r.request().url())?'#8a6':'#1c4a5e')}):r.abort());const p=await c.newPage();p.on('pageerror',e=>{if(/\bL is not defined/.test(e.message))return;fel++;console.log('FEL',e.message)});return p};
 const U='http://localhost:8123/',p=await page(390,844);await p.goto(U,{waitUntil:'domcontentloaded'});await p.waitForTimeout(800);
 const R=await p.evaluate(()=>{const r=__R(),t0=Date.parse(r.PLAN0.dep),iso=d=>new Date(t0+d*864e5).toISOString().slice(0,10);
  return{days:r.R.days,max:r.MAXD,start:iso(0),end:iso(r.R.days),plan:r.S.map((s,i)=>({id:s.id,name:s.name,ll:s.ll,from:iso(s.from),to:iso(s.to),legs:(r.L[i]||[]).map(l=>Object.assign({m:l.m,p:l.p},l.arc?{arc:1}:{},l.booked?{booked:l.booked}:{}))})),rad:r.S.map((s,i)=>s.eye+' | '+s.name+' | '+(r.L[i]||[]).map(l=>l.t+' ('+l.d+')').join(' + '))}});
 console.log(R.rad.join('\n'));console.log('Dagar',R.days,'av',R.max);if(R.days!==R.max){fel++;console.log('FEL: nätterna går inte jämnt ut med hemresan')}
 const bad=await p.evaluate(()=>{const r=__R(),ids=r.IDS.slice(1,-1),bad=[],N=Math.min(1<<ids.length,512);for(let m=0;m<N;m++){const P=__R().PLAN;P.off=ids.filter((_,i)=>m>>i&1);try{r.change(()=>{})}catch(e){bad.push(P.off+': '+e.message);continue}const q=__R();q.L.forEach((l,i)=>{if(i&&(!l.length&&q.S.length>2||l.some(x=>x.p.flat().some(v=>!isFinite(v)))))bad.push(q.S[i-1].id+'>'+q.S[i].id)})}return[...new Set(bad)].slice(0,12)});
 if(bad.length){fel++;console.log('FEL i rutter:',bad)}
 for(const f of['journal.json','journal-demo.json']){const j=JSON.parse(fs.readFileSync(path.join(ROOT,f)));j.plan=R.plan;j.trip={start:R.start,end:R.end};fs.writeFileSync(path.join(ROOT,f),JSON.stringify(j,null,1))}
 for(const[n,w,h]of[['mobil',390,844],['dator',1280,800]]){const q=await page(w,h);for(const[s,u]of[['film',''],['plan','plan.html'],['folj','folj.html?demo&idag='+R.end]]){await q.goto(U+u,{waitUntil:'domcontentloaded'});await q.waitForTimeout(900);if(await q.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)){fel++;console.log('FEL: för bred',s,n)}await q.screenshot({path:path.join(OUT,s+'-'+n+'.png')})}}
 await b.close();srv.close();console.log(fel?fel+' fel':'OK');process.exit(fel?1:0)})().catch(e=>{console.log(e);process.exit(1)});
