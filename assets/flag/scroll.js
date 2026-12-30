(()=>{if(!window.Intl||!Intl.Segmenter)return;const G=new Intl.Segmenter('zh-Hant',{granularity:'word'}),KEEP=['比利時','找技能','一次掃完','大巨蛋','免費用','中文教學'];
const wrap=e=>{if(e.dataset.nw)return;e.dataset.nw=1;[...e.childNodes].forEach(n=>{if(n.nodeType!==3||n.data.length<8)return;const f=document.createDocumentFragment();let s=n.data,buf='';const put=t=>{const x=document.createElement('span');x.className='nw';x.textContent=t;f.append(x)};
 while(s){const k=KEEP.find(k=>s.startsWith(k));let w=k;if(!w){let m=s.length;KEEP.forEach(k=>{const i=s.indexOf(k);if(i>0&&i<m)m=i});w=G.segment(s.slice(0,m))[Symbol.iterator]().next().value.segment}
  if(w.length>1&&w.length<7&&/[\u4e00-\u9fff]/.test(w)){const p=(s.slice(w.length).match(/^[，。！？、；：」）]+/)||[''])[0];put(w+p);s=s.slice(w.length+p.length)}else{f.append(w);s=s.slice(w.length)}}
 n.replaceWith(f)})};
const all=()=>document.querySelectorAll('.ep .t,.row .tt,.kk small').forEach(wrap);all();const w=document.querySelector('.wrap');if(w&&window.MutationObserver)new MutationObserver(all).observe(w,{childList:true,subtree:true})})();
(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=x=>Math.max(0,Math.min(1,x)),Q=s=>[...document.querySelectorAll(s)];
const V=(document.currentScript.src.match(/\?v=\d+/)||[''])[0],P='assets/flag/n/';
const O=Q('.ob').map(e=>({e,b:e.querySelector('b'),d:[...e.querySelectorAll('s')],k:e.dataset.k,f:0,n:-1,t:0,on:false}));
const L=Q('.gl u').map(u=>({u,e:u.parentNode,x:0,on:true})),K=Q('.kk li'),G=document.getElementById('cards');
const put=(o,n)=>{if(n===o.n)return;o.n=n;o.b.style.backgroundPosition=(n%7)/6*100+'% '+(n/7|0)*50+'%'};
const load=o=>{if(o.k===null)return;o.b.style.backgroundImage=`url(${P}o${o.k}.webp${V})`;o.d.forEach(s=>s.style.backgroundImage=`url(${P}ball.webp${V})`);o.k=null};
O.forEach(o=>put(o,10));
if(!('IntersectionObserver'in window)){O.forEach(load);return}
const io=new IntersectionObserver(a=>a.forEach(x=>{const o=O.find(o=>o.e===x.target);o.on=x.isIntersecting;if(o.on){load(o);still||wake()}}),{rootMargin:'500px 0px'});O.forEach(o=>io.observe(o.e));
if(still){K.forEach(k=>k.classList.add('lit'));return}
let id=0,mx=0,last=0;
function tick(now){id=0;const H=innerHeight,W=document.documentElement.clientWidth,dt=Math.min(3,(now-last)/16.7||1);last=now;let go=false;
 for(const o of O){if(!o.on)continue;const r=o.e.getBoundingClientRect(),p=cl((H-r.top-r.height/2)/H);let to=1.5+p*17+mx*4;
  if(o.t){const t=(now-o.t)/1000;if(t>2.2)o.t=0;else{to+=Math.sin(t*8.5)*Math.exp(-t*1.9)*14;go=true}}
  if(!o.s){o.f=to;o.s=1}
  o.f+=(to-o.f)*(1-Math.pow(o.t?.55:.80,dt));if(Math.abs(to-o.f)>.05)go=true;put(o,Math.max(0,Math.min(20,Math.round(o.f))));
  const q=(o.f-10)/10;o.b.style.transform=`translate3d(0,${(-q*13).toFixed(1)}px,0) rotate(${(q*4).toFixed(2)}deg)`;
  o.d.forEach((s,i)=>s.style.transform=`translate3d(${(q*(i%2?-14:10)).toFixed(1)}px,${(-q*[74,-46,120][i]).toFixed(1)}px,0)`)}
 for(const l of L){const r=l.e.getBoundingClientRect();if(r.top<-80||r.top>H+80)continue;const to=cl((H-r.top)/(H*.86))*(r.width-150);l.x+=(to-l.x)*(1-Math.pow(.84,dt));if(Math.abs(to-l.x)>.6)go=true;l.u.style.transform=`translate3d(${l.x.toFixed(1)}px,0,0)`}
 for(const k of K){const r=k.getBoundingClientRect(),c=(r.top+r.height/2)/H;k.classList.toggle('lit',c>.06&&c<.80)}
 if(G){const g=G.getBoundingClientRect();if(g.top<H*1.4&&g.bottom>-200)for(const c of G.children){const top=g.top+c.offsetTop-G.offsetTop,e=cl((H*1.04-top)/(H*.26)),m=1-e*(2-e);c.style.transform=m<.002?'':`perspective(900px) translate3d(0,${(m*26).toFixed(1)}px,0) rotateX(${(m*9).toFixed(2)}deg) scale(${(1-m*.03).toFixed(3)})`}}
 if(go)wake()}
function wake(){if(!id)id=requestAnimationFrame(tick)}
addEventListener('scroll',wake,{passive:true});addEventListener('resize',wake);
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX/innerWidth-.5;wake()},{passive:true});
O.forEach(o=>o.e.addEventListener('click',()=>{o.t=performance.now();wake()}));
if(G)new MutationObserver(wake).observe(G,{childList:true});wake();
})();
