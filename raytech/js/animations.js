/* RAYTECH — animations.js */

// HERO CANVAS — animated particle network
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
let W, H, pts = [];

function resize(){
  W = canvas.width  = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

class Pt {
  constructor(){
    this.x  = Math.random()*W;
    this.y  = Math.random()*H;
    this.vx = (Math.random()-.5)*.4;
    this.vy = (Math.random()-.5)*.4;
    this.r  = Math.random()*1.5+.5;
  }
  update(){ this.x+=this.vx; this.y+=this.vy; if(this.x<0||this.x>W) this.vx*=-1; if(this.y<0||this.y>H) this.vy*=-1; }
  draw(){ ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fillStyle='rgba(0,191,255,.5)'; ctx.fill(); }
}

for(let i=0;i<70;i++) pts.push(new Pt());

function drawCanvas(){
  ctx.clearRect(0,0,W,H);
  pts.forEach(p => { p.update(); p.draw(); });
  for(let i=0;i<pts.length;i++){
    for(let j=i+1;j<pts.length;j++){
      const d = Math.hypot(pts[i].x-pts[j].x, pts[i].y-pts[j].y);
      if(d<130){
        ctx.beginPath();
        ctx.moveTo(pts[i].x,pts[i].y);
        ctx.lineTo(pts[j].x,pts[j].y);
        ctx.strokeStyle = `rgba(0,191,255,${.15*(1-d/130)})`;
        ctx.lineWidth = .5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawCanvas);
}
drawCanvas();

// TYPING
const typed = document.getElementById('typed');
const roles = [
  'Full-Stack Developer',
  'Flutter Developer',
  'Database Administrator',
  'Graphic Designer',
  'Data Specialist',
  'IT Professional'
];
let wi=0,ci=0,del=false;
function type(){
  const w=roles[wi];
  typed.textContent = del ? w.slice(0,ci--) : w.slice(0,ci++);
  let d = del ? 45 : 85;
  if(!del && ci===w.length+1){d=2200;del=true;}
  else if(del && ci===0){del=false;wi=(wi+1)%roles.length;d=350;}
  setTimeout(type,d);
}
type();

// SCROLL REVEAL
const els = document.querySelectorAll(
  '.sec-head,.about-grid,.stat-box,.skill-cat,.proj-card,.service-card,.tl-item,.cert-item,.contact-grid,.about-quote'
);
els.forEach(el => el.classList.add('reveal'));
const ro = new IntersectionObserver((entries) => {
  entries.forEach((e,i) => {
    if(e.isIntersecting){
      setTimeout(()=>e.target.classList.add('visible'), i*70);
      ro.unobserve(e.target);
    }
  });
},{threshold:.08});
els.forEach(el => ro.observe(el));

// SKILL BARS
const so = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){
      e.target.querySelectorAll('.fill').forEach(b => b.style.width=b.dataset.w+'%');
      so.unobserve(e.target);
    }
  });
},{threshold:.25});
document.querySelectorAll('.skill-cat').forEach(el => so.observe(el));

// PROJECT FILTERS
document.querySelectorAll('.pf').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pf').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.f;
    document.querySelectorAll('.proj-card').forEach(c => {
      c.classList.toggle('hidden', f!=='all' && c.dataset.f!==f);
    });
  });
});

/* ============================================================
   PHOTO SLIDER
   ============================================================ */
(function(){
  const slides = document.querySelectorAll('.ps-slide');
  const dotsWrap = document.getElementById('ps-dots');
  if(!slides.length) return;

  let cur = 0, timer;

  // Build dots
  slides.forEach((_,i) => {
    const d = document.createElement('button');
    d.className = 'ps-dot' + (i===0?' active':'');
    d.setAttribute('aria-label','Go to photo '+(i+1));
    d.onclick = () => goTo(i);
    dotsWrap.appendChild(d);
  });

  function goTo(n){
    slides[cur].classList.remove('active');
    document.querySelectorAll('.ps-dot')[cur].classList.remove('active');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('active');
    document.querySelectorAll('.ps-dot')[cur].classList.add('active');
    resetTimer();
  }

  function resetTimer(){
    clearInterval(timer);
    timer = setInterval(()=>goTo(cur+1), 4000);
  }

  document.getElementById('ps-prev').onclick = () => goTo(cur-1);
  document.getElementById('ps-next').onclick = () => goTo(cur+1);

  // Swipe support
  let tx=0;
  const sl = document.getElementById('photo-slider');
  sl.addEventListener('touchstart', e=>{ tx=e.touches[0].clientX; });
  sl.addEventListener('touchend',   e=>{ const d=tx-e.changedTouches[0].clientX; if(Math.abs(d)>40) goTo(d>0?cur+1:cur-1); });

  resetTimer();
})();

/* ============================================================
   SERVICE GALLERY LIGHTBOX
   HOW TO ADD YOUR SCREENSHOTS:
   - Save images inside: assets/images/services/web/web1.jpg  (and web2.jpg, web3.jpg)
   - Same pattern for: mobile, system, db, design, data
   - Add captions below next to the filename
   ============================================================ */
const serviceImages = {
  web: [
    { src: 'assets/images/services/web/web1.jpg',    caption: '<!-- e.g. Company website I built for a client -->' },
    { src: 'assets/images/services/web/web2.jpg',    caption: '<!-- e.g. Portfolio landing page -->' },
    { src: 'assets/images/services/web/web3.jpg',    caption: '<!-- e.g. E-commerce platform -->' },
  ],
  mobile: [
    { src: 'assets/images/services/mobile/mobile1.jpg', caption: '<!-- e.g. Attendance app on Android -->' },
    { src: 'assets/images/services/mobile/mobile2.jpg', caption: '<!-- e.g. Flutter app home screen -->' },
    { src: 'assets/images/services/mobile/mobile3.jpg', caption: '<!-- e.g. Mobile app features -->' },
  ],
  system: [
    { src: 'assets/images/services/system/system1.jpg', caption: '<!-- e.g. School management system dashboard -->' },
    { src: 'assets/images/services/system/system2.jpg', caption: '<!-- e.g. Inventory management system -->' },
    { src: 'assets/images/services/system/system3.jpg', caption: '<!-- e.g. Student records system -->' },
  ],
  db: [
    { src: 'assets/images/services/db/db1.jpg',    caption: '<!-- e.g. Database schema design -->' },
    { src: 'assets/images/services/db/db2.jpg',    caption: '<!-- e.g. MySQL database structure -->' },
    { src: 'assets/images/services/db/db3.jpg',    caption: '<!-- e.g. Query optimisation results -->' },
  ],
  design: [
    { src: 'assets/images/services/design/design1.jpg', caption: '<!-- e.g. Logo designed for a client -->' },
    { src: 'assets/images/services/design/design2.jpg', caption: '<!-- e.g. Social media graphics pack -->' },
    { src: 'assets/images/services/design/design3.jpg', caption: '<!-- e.g. Brand identity design -->' },
  ],
  data: [
    { src: 'assets/images/services/data/data1.jpg', caption: '<!-- e.g. Data collection survey dashboard -->' },
    { src: 'assets/images/services/data/data2.jpg', caption: '<!-- e.g. Excel analysis report -->' },
    { src: 'assets/images/services/data/data3.jpg', caption: '<!-- e.g. Data visualisation chart -->' },
  ],
};

const serviceTitles = {
  web: 'Web Development', mobile: 'Mobile Development',
  system: 'System Development', db: 'Database Administration',
  design: 'Graphic Design', data: 'Data Collection & Analysis',
};

let lbService = null, lbIndex = 0;

window.openServiceGallery = function(service){
  lbService = service;
  lbIndex = 0;
  const lb = document.getElementById('service-lightbox');
  lb.classList.add('open');
  document.getElementById('lb-service-title').textContent = serviceTitles[service] || service;
  renderLb();
  document.addEventListener('keydown', lbKeyHandler);
};

window.closeLightbox = function(id){
  document.getElementById(id).classList.remove('open');
  document.removeEventListener('keydown', lbKeyHandler);
};

function lbKeyHandler(e){
  if(e.key==='ArrowRight') lbGo(1);
  if(e.key==='ArrowLeft')  lbGo(-1);
  if(e.key==='Escape') closeLightbox('service-lightbox');
}

function lbGo(dir){
  const imgs = serviceImages[lbService] || [];
  lbIndex = (lbIndex + dir + imgs.length) % imgs.length;
  renderLb();
}

function renderLb(){
  const imgs = serviceImages[lbService] || [];
  if(!imgs.length) return;
  const item = imgs[lbIndex];
  const img  = document.getElementById('lb-img');
  img.style.opacity = '0';
  setTimeout(()=>{
    img.src = item.src;
    img.onerror = ()=>{ img.src='https://placehold.co/800x500/0d1b2a/00BFFF?text=Add+Screenshot'; };
    // Strip HTML comments from caption display
    document.getElementById('lb-caption').textContent = item.caption.replace(/<!--.*?-->/g,'').trim() || '';
    img.style.opacity = '1';
  }, 150);
  document.getElementById('lb-counter').textContent = (lbIndex+1) + ' / ' + imgs.length;

  // Dots
  const dotsEl = document.getElementById('lb-dots');
  dotsEl.innerHTML = '';
  imgs.forEach((_,i)=>{
    const d = document.createElement('button');
    d.className = 'lb-dot' + (i===lbIndex?' active':'');
    d.setAttribute('aria-label','Image '+(i+1));
    d.onclick = ()=>{ lbIndex=i; renderLb(); };
    dotsEl.appendChild(d);
  });
}

document.getElementById('lb-prev').onclick = ()=>lbGo(-1);
document.getElementById('lb-next').onclick = ()=>lbGo(1);

// Swipe on lightbox
let lbTx=0;
const lbStage = document.querySelector('.lb-stage');
if(lbStage){
  lbStage.addEventListener('touchstart', e=>{ lbTx=e.touches[0].clientX; });
  lbStage.addEventListener('touchend',   e=>{ const d=lbTx-e.changedTouches[0].clientX; if(Math.abs(d)>40) lbGo(d>0?1:-1); });
}

/* -- HERO PHOTO CYCLE -- */
(function(){
  const imgs = Array.from(document.querySelectorAll('.hero-cycle-img'));
  if (!imgs.length) return;

  // Make sure all start hidden except first
  imgs.forEach((img, i) => {
    img.classList.remove('active');
  });
  imgs[0].classList.add('active');

  let current = 0;

  setInterval(() => {
    imgs[current].classList.remove('active');
    current = (current + 1) % imgs.length;
    imgs[current].classList.add('active');
  }, 3000);
})();

/* -- PROGRESS BAR ANIMATION -- */
const progObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.prog-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.percent + '%';
      });
      progObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.prog-card').forEach(el => {
  el.classList.add('reveal');
  progObserver.observe(el);
});
