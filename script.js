const root = document.documentElement;
const themeButton = document.querySelector('.theme');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav-links');
const links = [...nav.querySelectorAll('a')];
const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
const moon = '<path d="M20.7 14.1A9 9 0 0 1 9.9 3.3 9 9 0 1 0 20.7 14.1Z"/>';
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-label', theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
  themeButton.querySelector('svg').innerHTML = theme === 'dark' ? sun : moon;
}
let saved; try { saved = localStorage.getItem('portfolio-theme'); } catch {}
setTheme(saved === 'light' ? 'light' : 'dark');
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next); try { localStorage.setItem('portfolio-theme',next); } catch {}
});
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Buka menu'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); menu.setAttribute('aria-label',open ? 'Tutup menu' : 'Buka menu'); });
links.forEach(link => link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e => {if(e.key === 'Escape' && nav.classList.contains('open')) {closeMenu();menu.focus();}});
const sections = [...document.querySelectorAll('main section[id]')];
function updateNav() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  let current = sections[0].id;
  for (const section of sections) if (section.getBoundingClientRect().top <= 130) current = section.id;
  if(bottom) current=sections[sections.length-1].id;
  links.forEach(link => {const active = link.hash === '#' + current; link.classList.toggle('active',active); if(active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');});
}
window.addEventListener('scroll',updateNav,{passive:true});window.addEventListener('resize',updateNav);updateNav();
document.getElementById('year').textContent = new Date().getFullYear();

const mobileQuery = window.matchMedia('(max-width: 760px)');
mobileQuery.addEventListener('change', closeMenu);

const copyEmailButton = document.querySelector('.copy-email');
const emailAddress = document.getElementById('email-address');
const copyStatus = document.getElementById('copy-status');
copyEmailButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailAddress.textContent.trim());
    copyStatus.textContent = 'Alamat email berhasil disalin.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(emailAddress);
    selection.removeAllRanges(); selection.addRange(range);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) selection.removeAllRanges();
    copyStatus.textContent = copied ? 'Alamat email berhasil disalin.' : 'Alamat email dipilih. Salin secara manual.';
  }
});


// V9: progressive enhancements. Content remains visible without JavaScript.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const progress = document.querySelector('.reading-progress');
const topLink = document.querySelector('.floating-top');
let scrollFrame = 0;
function renderProgress() {
  scrollFrame = 0;
  const total = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0})`;
  topLink.hidden = scrollY < 450;
}
function scheduleProgress() { if (!scrollFrame) scrollFrame = requestAnimationFrame(renderProgress); }
addEventListener('scroll', scheduleProgress, {passive:true});
addEventListener('resize', scheduleProgress);
renderProgress();

if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      if (!motionOff()) entry.target.classList.add('reveal-enter');
      reveal.unobserve(entry.target);
    }
  }, {threshold:0.08});
  document.querySelectorAll('.section-head,.tile,.contact h2').forEach(el => reveal.observe(el));
}

const word = document.getElementById('dynamic-word');
const words = ['Programming','Design','Photography','Editing'];
let wordTimer, wordIndex=0, charIndex=words[0].length, deleting=true;
function motionOff(){return reduceMotion.matches || root.dataset.motion === 'paused';}
function typeNext(){
  if(motionOff() || document.hidden) return;
  const current=words[wordIndex];
  charIndex += deleting ? -1 : 1;
  word.textContent=current.slice(0,Math.max(0,charIndex));
  let delay=deleting?45:85;
  if(deleting && charIndex<=0){wordIndex=(wordIndex+1)%words.length;deleting=false;delay=220;}
  else if(!deleting && charIndex>=current.length){deleting=true;delay=1800;}
  wordTimer=setTimeout(typeNext,delay);
}
function startWordAnimation(){clearTimeout(wordTimer);wordIndex=0;charIndex=words[0].length;deleting=true;word.textContent=words[0];if(!motionOff()&&!document.hidden) wordTimer=setTimeout(typeNext,1800);}
startWordAnimation();
reduceMotion.addEventListener('change',startWordAnimation);
const filters = document.querySelector('.award-filters');
const filterButtons = [...filters.querySelectorAll('button')];
const awards = [...document.querySelectorAll('.award')];
filters.hidden = false;
filterButtons.forEach(button => button.addEventListener('click', () => {
  const year = button.dataset.year;
  filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  awards.forEach(award => {
    award.hidden = year !== 'all' && award.querySelector('.tag').textContent.trim() !== year;
    if (!award.hidden && !motionOff() && award.animate) award.animate([{opacity:.35,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:250,easing:'ease-out'});
  });
  updateNav(); scheduleProgress();
}));

// V10: particle constellation in hero only; stop offscreen or on hidden tabs.
const hero=document.querySelector('.hero');
const canvas=document.querySelector('#particle-field');
const ctx=canvas.getContext('2d');
const motionButton=document.getElementById('motion-toggle');
const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
let visible=true, particles=[], w=0,h=0, raf=0, last=0;
function sizeField(){
  if(!ctx) return;
  w=hero.clientWidth; h=hero.clientHeight;
  const dpr=Math.min(devicePixelRatio||1,w<760?1:1.5);
  canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=w<760?18:w<1100?34:56;
  particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.38,vy:(Math.random()-.5)*.38,r:Math.random()*1.6+.7}));
}
function drawField(t){
  raf=0;if(!ctx||motionOff()||!visible||document.hidden)return;
  const dt=last?Math.min((t-last)/16.67,2):1;last=t;
  ctx.clearRect(0,0,w,h);
  const rgb=root.dataset.theme==='light'?'23,102,56':'168,237,184';
  for(let i=0;i<particles.length;i++){
    const p=particles[i];p.x=(p.x+p.vx*dt+w)%w;p.y=(p.y+p.vy*dt+h)%h;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(${rgb},.53)`;ctx.fill();
    for(let j=i+1;j<particles.length;j++){
      const q=particles[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;
      if(d<10000){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(${rgb},${.16*(1-Math.sqrt(d)/100)})`;ctx.lineWidth=.7;ctx.stroke();}
    }
  }
  raf=requestAnimationFrame(drawField);
}
function syncField(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;if(ctx&&visible&&!motionOff()&&!document.hidden)raf=requestAnimationFrame(drawField);else if(ctx)ctx.clearRect(0,0,w,h);}
if(ctx){sizeField();if('ResizeObserver' in window)new ResizeObserver(()=>{sizeField();syncField();}).observe(hero);else addEventListener('resize',()=>{sizeField();syncField();});if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;syncField();},{threshold:0}).observe(hero);syncField();}
for(const el of document.querySelectorAll('.tile,.portrait')){
  el.addEventListener('pointermove',e=>{if(motionOff()||!finePointer.matches||mobileQuery.matches||e.pointerType!=='mouse')return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,limit=el.classList.contains('portrait')?12:5;el.style.setProperty('--rx',`${(0.5-y)*limit}deg`);el.style.setProperty('--ry',`${(x-0.5)*limit}deg`);el.style.setProperty('--mx',`${x*100}%`);el.style.setProperty('--my',`${y*100}%`);});
  el.addEventListener('pointerleave',()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry');});
}
for(const group of document.querySelectorAll('.bento,.two-col,.achievement-grid'))[...group.children].forEach((el,i)=>el.style.setProperty('--stagger',`${i*75}ms`));
function syncMotion(){motionButton.hidden=reduceMotion.matches;motionButton.setAttribute('aria-pressed',String(motionOff()));motionButton.textContent=motionOff()?'Aktifkan animasi':'Jeda animasi';startWordAnimation();syncField();}
try{if(localStorage.getItem('portfolio-motion')==='paused')root.dataset.motion='paused';}catch{}
motionButton.addEventListener('click',()=>{root.dataset.motion=root.dataset.motion==='paused'?'active':'paused';try{localStorage.setItem('portfolio-motion',root.dataset.motion);}catch{}syncMotion();});
reduceMotion.addEventListener('change',syncMotion);
document.addEventListener('visibilitychange',()=>{startWordAnimation();syncField();});syncMotion();
