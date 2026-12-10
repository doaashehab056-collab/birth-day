/* ================= CONFIG — EDIT HERE ================= */
const CONFIG = {
  password: "friend",
  photos: [                               // 📸 change each "src" to your photo path; edit captions freely
    {src:"fs.jpeg", pos:"center 25%", caption:"Looking sharp, as always"},
    {src:"ki.jpeg", pos:"center 35%", caption:"Cool even on the road"},
    {src:"lk.jpeg", pos:"40% center", caption:"A calm night by the sea"},
    {src:"ol.jpeg", pos:"center 22%", caption:"A good heart you can see from a mile away"},
    {src:"vf.jpeg", pos:"center 40%", caption:"Fresh haircut, fresh start"}
  ],
  messages: [
    "Having you as a friend is one of the best things in my life. 🎁",
    "You're the kind of person people feel lucky to know.",
    "Your laugh can fix a bad day. Never lose it.",
    "Thank you for being there, even when I didn't ask.",
    "You're loyal, kind, and genuinely good-hearted. Never change.",
    "Some people just stay. You're one of the good ones.",
    "Whatever you're aiming for this year, I know you'll get there.",
    "Happy Birthday, my friend! Enjoy every second of it. 🎉"
  ]
};
const LETTER = `Dear friend,

Happy Birthday! I wanted to do something a little different, so I made you this small surprise. I hope it brings a smile to your face.

First, thank you for being a good person and a real friend. The way you treat people, with respect and kindness, never goes unnoticed.

I remember the good times: the jokes, the laughs, and the moments when everything just felt easy. I'm grateful for every one of them.

You've shown up when it mattered, and that means more than you know. Not everyone is that dependable.

On your birthday, I wish you a year full of health, success, peace of mind, and everything your heart is hoping for. May your hard work pay off, and may every door you knock on open.

Don't ever stop being who you are. The world needs more people like you.

Happy Birthday once again. Here's to more laughs, more adventures, and a great year ahead!

Your friend 🎉`;
/* ====================================================== */

const $=s=>document.querySelector(s), rnd=(a,b)=>a+Math.random()*(b-a);

/* ---------- ambient hearts, petals, stars ---------- */
const fx=$('#fx');
for(let i=0;i<40;i++){const s=document.createElement('i');s.className='star';s.style.cssText=`left:${rnd(0,100)}%;top:${rnd(0,100)}%;animation-delay:${rnd(0,3)}s`;fx.appendChild(s)}
const glyphs=['🎈','✦','🎉','⭐','✨','🎊'],cols=['#3b6fc4','#8fb4e3','#14284b','#c9a24b'];
function floater(){
  if(document.hidden)return;
  const e=document.createElement('span');e.className='fl';e.textContent=glyphs[Math.floor(Math.random()*glyphs.length)];
  e.style.cssText=`left:${rnd(0,100)}%;font-size:${rnd(12,30)}px;color:${cols[Math.floor(Math.random()*4)]};animation-duration:${rnd(8,16)}s;--dx:${rnd(-80,80)}px;--r:${rnd(-180,180)}deg`;
  fx.appendChild(e);setTimeout(()=>e.remove(),17000);
}
setInterval(floater,700);

/* ---------- password gate ---------- */
const pw=$('#pw'),err=$('#err');
const oops=["Oops, not quite! Think about what we are 😄","Almost! Hint: it's what you are to me 😉","Nope! Try again, you've got this 🎁"];
let tries=0;
function unlock(){
  if(pw.value.trim()===CONFIG.password){
    $('#site').style.visibility='visible';
    $('#gate').classList.add('open');document.body.classList.remove('locked');
    for(let i=0;i<30;i++)setTimeout(()=>{floater();burst(innerWidth/2,innerHeight/2,1)},i*50);
    setTimeout(()=>$('#gate').remove(),1500);
  }else{
    err.textContent=oops[tries++%oops.length];
    const b=$('#gbox');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');pw.select();
  }
}
$('#go').onclick=unlock;pw.addEventListener('keydown',e=>e.key==='Enter'&&unlock());
$('#open').onclick=()=>$('#scratch').scrollIntoView({behavior:'smooth'});

/* ---------- little heart burst ---------- */
function burst(x,y,n=10){
  for(let i=0;i<n;i++){
    const h=document.createElement('span');h.className='pop';h.textContent=['🎉','✨','⭐','🎈'][i%4];
    h.style.left=x+'px';h.style.top=y+'px';h.style.setProperty('--x',rnd(-120,120)+'px');h.style.setProperty('--y',rnd(-160,-30)+'px');
    document.body.appendChild(h);setTimeout(()=>h.remove(),1400);
  }
}

/* ---------- scratch cards ---------- */
CONFIG.messages.forEach((m,i)=>{
  const c=document.createElement('div');c.className='card';c.tabIndex=0;
  c.innerHTML=`<div class="msg"><span>${m}</span></div><canvas></canvas>`;
  $('#cards').appendChild(c);setupScratch(c,c.querySelector('canvas'),i);
  c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal(c)}});
});
function reveal(c){if(c.classList.contains('done'))return;c.classList.add('done');const r=c.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,12)}
function setupScratch(card,cv,idx){
  const ctx=cv.getContext('2d');let W,H,drawing=false,last,lastCheck=0;
  function paint(){
    const d=devicePixelRatio||1;W=card.clientWidth;H=card.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
    ctx.globalCompositeOperation='source-over';
    const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#c5d9f2');g.addColorStop(.5,'#e8f0fb');g.addColorStop(1,'#a9c3e6');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    // envelope flap lines
    ctx.strokeStyle='rgba(201,162,75,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W/2,H*.58);ctx.lineTo(W,0);ctx.moveTo(0,H);ctx.lineTo(W*.38,H*.45);ctx.moveTo(W,H);ctx.lineTo(W*.62,H*.45);ctx.stroke();
    ctx.strokeStyle='rgba(201,162,75,.8)';ctx.lineWidth=3;ctx.strokeRect(8,8,W-16,H-16);
    // wax seal
    const sx=W/2,sy=H*.58;ctx.fillStyle='#14284b';ctx.beginPath();ctx.arc(sx,sy,30,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(sx-8,sy-9,10,0,7);ctx.fill();
    ctx.fillStyle='#dbe8f8';ctx.font='28px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('★',sx,sy+2);
    ctx.fillStyle='#14284b';ctx.font='italic 17px Georgia,serif';ctx.fillText('scratch to reveal',W/2,H-26);
    ctx.fillStyle='rgba(20,40,75,.8)';ctx.font='14px Georgia,serif';ctx.fillText('a note for you',W/2,28);
  }
  paint();
  const pos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
  function line(a,b){ctx.globalCompositeOperation='destination-out';ctx.lineCap=ctx.lineJoin='round';ctx.lineWidth=38;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
  cv.addEventListener('pointerdown',e=>{if(card.classList.contains('done'))return;drawing=true;cv.setPointerCapture(e.pointerId);last=pos(e);line(last,{x:last.x+.1,y:last.y});e.preventDefault()});
  cv.addEventListener('pointermove',e=>{if(!drawing)return;const p=pos(e);line(last,p);last=p;
    const t=performance.now();if(t-lastCheck>150){lastCheck=t;check()}});
  const end=()=>{if(drawing){drawing=false;check()}};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  function check(){
    const d=ctx.getImageData(0,0,cv.width,cv.height).data;let clear=0,tot=0;
    for(let i=3;i<d.length;i+=64){tot++;if(d[i]<20)clear++}
    if(clear/tot>.5)reveal(card);
  }
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!card.classList.contains('done')&&!drawing)paint()},250)});
}

/* ---------- gallery + lightbox ---------- */
const P=CONFIG.photos;
P.forEach((p,i)=>{
  const d=document.createElement('div');d.className='ph';d.tabIndex=0;
  d.innerHTML=`<div class="im"><img alt="${p.caption}" loading="lazy"></div><p>${p.caption}</p>`;
  const img=d.querySelector('img'),box=d.querySelector('.im');
  if(p.pos)img.style.objectPosition=p.pos;img.onerror=()=>{if(p.emb&&img.src!==p.emb){img.src=p.emb}else box.classList.add('empty')};img.src=p.src;
  d.onclick=()=>openLB(i);d.addEventListener('keydown',e=>e.key==='Enter'&&openLB(i));
  $('#gal').appendChild(d);
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),(e.target._d||0));io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.ph').forEach((el,i)=>{el._d=(i%3)*150;io.observe(el)});
let cur=0;
function openLB(i){
  cur=(i+P.length)%P.length;const p=P[cur],m=$('#lbm');
  const im=new Image();im.alt=p.caption;im.onload=()=>{m.innerHTML='';m.appendChild(im)};
  im.onerror=()=>{if(p.emb&&im.src!==p.emb)im.src=p.emb;else m.innerHTML='<div class="big">★ Add photo</div>'};im.src=p.src;
  m.innerHTML='<div class="big">★</div>';$('#lbc').textContent=p.caption;$('#lb').classList.add('on');document.body.classList.add('locked');
}
const closeLB=()=>{$('#lb').classList.remove('on');document.body.classList.remove('locked')};
$('#lb .x').onclick=closeLB;$('#lb .p').onclick=()=>openLB(cur-1);$('#lb .n').onclick=()=>openLB(cur+1);
$('#lb').onclick=e=>{if(e.target.id==='lb')closeLB()};
addEventListener('keydown',e=>{if(!$('#lb').classList.contains('on'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowLeft')openLB(cur-1);if(e.key==='ArrowRight')openLB(cur+1)});

/* ---------- typing letter ---------- */
let typing=false;
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting&&!typing){typing=true;o.disconnect();type()}},{threshold:.35}).observe($('#letter'));
function type(){
  const el=$('#typed');let i=0;
  (function step(){
    if(i>=LETTER.length){el.classList.add('fin');return}
    const ch=LETTER[i++];el.textContent+=ch;
    setTimeout(step,ch==='\n'?380:/[.,!?]/.test(ch)?170:rnd(22,52));
  })();
}

/* ---------- cake + confetti ---------- */
const cg=$('#candles'),xs=[80,115,150,185,220],cc=['#fff8f0','#8fb4e3','#c9a24b','#fff8f0','#8fb4e3'];
xs.forEach((x,i)=>{cg.insertAdjacentHTML('beforeend',`<g><rect x="${x-5}" y="62" width="10" height="42" rx="3" fill="${cc[i]}"/><rect x="${x-5}" y="70" width="10" height="5" fill="rgba(0,0,0,.08)"/><circle class="glow" cx="${x}" cy="48" r="20" fill="#ffd36e" opacity=".55" style="animation-delay:${i*.2}s"/><path class="fl-c" d="M${x} 32c8 10 7 20 0 23-7-3-8-13 0-23z" fill="#ffb02e" style="animation-delay:${i*.1}s"/><path class="fl-c" d="M${x} 42c4 5 3 9 0 10-3-1-4-5 0-10z" fill="#fff3b0"/></g>`)});
const cv=$('#conf'),cx=cv.getContext('2d');let parts=[],run=false;
function sizeC(){cv.width=innerWidth;cv.height=innerHeight}sizeC();addEventListener('resize',sizeC);
function confetti(){
  const colors=['#3b6fc4','#8fb4e3','#c9a24b','#fff8f0','#14284b','#dce9f7'];
  for(let i=0;i<180;i++)parts.push({x:rnd(0,cv.width),y:rnd(-cv.height*.5,0),w:rnd(6,12),h:rnd(8,16),vy:rnd(2,5),vx:rnd(-1.5,1.5),r:rnd(0,6),vr:rnd(-.2,.2),c:colors[i%6],h2:i%5===0});
  if(!run){run=true;loop()}
}
function loop(){
  cx.clearRect(0,0,cv.width,cv.height);
  parts.forEach(p=>{p.x+=p.vx+Math.sin(p.y/30);p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;
    if(p.h2){cx.font=p.w*2+'px serif';cx.fillText('★',0,0)}else cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore()});
  parts=parts.filter(p=>p.y<cv.height+30);
  if(parts.length)requestAnimationFrame(loop);else{run=false;cx.clearRect(0,0,cv.width,cv.height)}
}
let blown=false;
function blow(){
  if(blown){confetti();return}
  blown=true;$('#cake').classList.add('out');$('#wish').classList.add('on');$('#blow').textContent='More confetti 🎉';
  confetti();for(let i=0;i<40;i++)setTimeout(floater,i*60);
}
$('#blow').onclick=blow;$('#cake').onclick=blow;
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();setTimeout(confetti,500)}},{threshold:.6}).observe($('#final'));
