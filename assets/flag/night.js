(()=>{const $=i=>document.getElementById(i),el=$('nc');if(!el)return;
const N=JSON.parse($('nd').textContent),still=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=x=>Math.max(0,Math.min(1,x)),sm=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
const ck=$('ck'),wh=$('wh'),ch=$('ch'),pc=$('pc'),oh=$('oh'),g=$('kg'),gh=$('gh'),rf=$('rf'),ph=$('ph'),fa=$('fa'),gw=$('gw'),bd=[...$('bd').children],rm=[...el.querySelectorAll('.rm img')],dn=el.querySelector('.sky i:last-child'),bt=[...document.querySelectorAll('.nn button')];
const hint=el.querySelector('.sl em'),L=10,W=33;let cur=0,v=0,cs=[],gs=[],Y,big=2,last=0,used=false,had=false;
const endOf=n=>(n.k[L-1][3]/n.k[2][0]-1)*100,word=e=>(e>=0?'漲':'跌')+'了 '+Math.abs(e).toFixed(1)+'%',mv1=k=>(k[3]/k[0]-1)*100;
function build(){const n=N[cur];let lo=1e9,hi=0;n.k.forEach(k=>{lo=Math.min(lo,k[2]);hi=Math.max(hi,k[1])});Y=p=>32+(hi-p)/(hi-lo)*180;
 big=2;for(let i=3;i<L;i++)if(Math.abs(mv1(n.k[i]))>Math.abs(mv1(n.k[big])))big=i;
 g.innerHTML=n.k.map((k,i)=>{const x=i*W+16.5,up=k[3]>=k[0],a=Y(Math.max(k[0],k[3])),b=Y(Math.min(k[0],k[3]));return `<g class="${up?'u':'w'}" style="transform-origin:${x}px ${Y(k[0]).toFixed(1)}px"><path d="M${x} ${Y(k[1]).toFixed(1)}V${Y(k[2]).toFixed(1)}"/><rect x="${x-11}" y="${a.toFixed(1)}" width="22" height="${Math.max(3,b-a).toFixed(1)}" rx="2"/></g>`}).join('');
 cs=[...g.children];gh.innerHTML=n.k.map((k,i)=>{const x=i*W+16.5,a=Y(Math.max(k[0],k[3])),b=Y(Math.min(k[0],k[3]));return `<g class="${k[3]>=k[0]?'u':'w'}"><path d="M${x} ${Y(k[1]).toFixed(1)}V${Y(k[2]).toFixed(1)}"/><rect x="${x-11}" y="${a.toFixed(1)}" width="22" height="${Math.max(3,b-a).toFixed(1)}" rx="2" stroke="none"/></g>`}).join('');gs=[...gh.children];rf.setAttribute('d',`M66 ${Y(n.k[2][0]).toFixed(1)}H330`);}
function hit(){if(still)return;el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');if(used&&navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate([26,30,18])}
function draw(){const n=N[cur],h=21+L*v,b=n.k[2][0];let p=n.k[0][0];
 cs.forEach((c,i)=>{const t=cl(h-21-i);c.style.opacity=t>0?1:0;gs[i].style.opacity=Math.max(0,1-6*t);c.style.transform=`scaleY(${(.1+.9*t).toFixed(3)})`;if(t>0)p=n.k[i][0]+(n.k[i][3]-n.k[i][0])*t});
 const H=Math.min(31,Math.floor(h+1e-6)),m=H>30?0:Math.floor((h-H)*6+1e-6)*10,end=v>.985;ck.textContent=String(H%24).padStart(2,'0')+':'+String(m).padStart(2,'0');
 wh.textContent=end?'起床':h>=23?'你睡著了':h>=22?'準備睡了':'還在滑手機';
 const r=(p/b-1)*100,on=h>=23.05,a=Y(b),c=Y(p),s=cl(Math.abs(r)/9);ch.style.visibility=on?'visible':'hidden';ch.className=r>=0?'up':'dn2';pc.textContent=(r>=0?'+':'−')+Math.abs(r).toFixed(1)+'%';pc.style.transform=`scale(${(1+.42*s).toFixed(3)})`;
 rf.style.opacity=h>=23?1:0;
 fa.setAttribute('y',Math.min(a,c).toFixed(1));fa.setAttribute('height',Math.abs(a-c).toFixed(1));fa.setAttribute('width',Math.max(0,L*W*v-66).toFixed(1));fa.setAttribute('class',r>=0?'u':'w');
 gw.className=r>=0?'u':'w';gw.style.opacity=(on?cl(Math.abs(r)/5)*(1-.6*sm(30.6,31,h)):0).toFixed(3);
 ph.setAttribute('x',(L*W*v-1.25).toFixed(1));ph.style.opacity=end||v<.004?0:1;
 const at=21+big+.55;if(last<at&&h>=at)hit();last=h;
 bd.forEach((q,i)=>q.classList.toggle('on',h>=22+i-.02));
 [1,sm(22.7,22.98,h),sm(28.6,30,h),sm(30.7,30.95,h)].forEach((o,i)=>rm[i].style.opacity=o.toFixed(3));dn.style.opacity=sm(29.2,31,h).toFixed(3);
 if(!used)hint.style.opacity=cl(1-(v-.24)*14);el.style.setProperty('--v',v);el.setAttribute('aria-valuenow',Math.round(v*L));el.setAttribute('aria-valuetext',ck.textContent+(on?'，你睡著之後 '+pc.textContent:''));
 if(end!==had){had=end;el.classList.toggle('end',end);if(end){const e=endOf(n);oh.className=e>=0?'up':'dn2';oh.innerHTML=`<span>你睡一覺，${n.s}</span><b>${word(e)}</b>`;bt[cur].querySelector('b').textContent=word(e);bt[cur].className=e>=0?'up':'dn2';hit()}}}
const put=x=>{v=cl(x);draw()},tr=$('tr'),at=e=>{const r=tr.getBoundingClientRect();return cl((e.clientX-r.left)/r.width)};
let x0=null,mv,raf;const use=()=>{used=true;hint.style.opacity='';cancelAnimationFrame(raf);el.classList.add('used')};
el.addEventListener('pointerdown',e=>{if(e.button)return;x0=e.clientX;mv=false;if(e.target.closest('.sl')){use();el.classList.add('press')}});
el.addEventListener('pointermove',e=>{if(x0===null)return;if(!mv){if(Math.abs(e.clientX-x0)<5)return;mv=true;use();el.classList.add('press');try{el.setPointerCapture(e.pointerId)}catch(_){}}put(at(e))});
el.addEventListener('pointerup',e=>{if(x0===null)return;x0=null;el.classList.remove('press');use();if(!mv)go(at(e))});
el.addEventListener('pointercancel',()=>{x0=null;el.classList.remove('press')});
el.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();use();put(v+k/L)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();use();put(e.key==='End'?1:0)}});
el.addEventListener('animationend',e=>{if(e.target===el)el.classList.remove('hit')});
function run(f,ms,done){cancelAnimationFrame(raf);if(still){f(1);if(done)done();return}const t0=performance.now();const s=t=>{const q=cl((t-t0)/ms);f(q);if(q<1)raf=requestAnimationFrame(s);else if(done)done()};raf=requestAnimationFrame(s)}
function go(t){const a=v;run(q=>put(a+(t-a)*(1-Math.pow(1-q,3))),320)}
bt.forEach((b,i)=>b.addEventListener('click',()=>{cur=i;$('sn').textContent=N[i].s;bt.forEach((x,j)=>x.setAttribute('aria-pressed',j===i));had=null;el.classList.remove('end');v=0;last=0;build();draw();use();run(put,3200)}));
build();put(still?1:0);
if(!still&&'IntersectionObserver'in window){const io=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;io.disconnect();if(!used)run(q=>{if(!used)put(q<.62?.27*Math.sin(Math.PI/2*q/.62):.27-.07*sm(.62,1,q))},1500)},{threshold:.75});io.observe(el)}
})();
