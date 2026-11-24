// Mobile menu
const burger=document.getElementById('burger'),nav=document.getElementById('nav');
if(burger&&nav){
  burger.addEventListener('click',()=>nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
}
// Sticky header
const header=document.getElementById('header');
const stick=()=>header.classList.toggle('stuck',scrollY>200);
addEventListener('scroll',stick);stick();
// Counters (home page)
const counters=document.querySelectorAll('[data-to]');
if(counters.length){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;io.unobserve(e.target);
    const el=e.target,to=+el.dataset.to,suf=el.dataset.suf;let n=0;
    const t=setInterval(()=>{n++;el.textContent=n+suf;if(n>=to)clearInterval(t)},1400/to);
  }),{threshold:.5});
  counters.forEach(c=>io.observe(c));
}
// Forms (demo - connect to your form handler / email service before launch)
document.querySelectorAll('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{
  e.preventDefault();alert('Thank you! A West Insurance agent will get back to you soon.');f.reset();
}));

// ===== Polish: scroll reveal, progress bar, back-to-top =====
window.__ok=1;
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll progress bar
  const bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
  // Back to top
  const top=document.createElement('button');top.className='totop';top.setAttribute('aria-label','Back to top');
  top.innerHTML='<i class="fas fa-chevron-up"></i>';document.body.appendChild(top);
  top.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
  const onScroll=()=>{
    const max=document.documentElement.scrollHeight-innerHeight;
    bar.style.width=(max>0?scrollY/max*100:0)+'%';
    top.classList.toggle('show',scrollY>500);
  };
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  if(reduce||!('IntersectionObserver' in window))return;

  // Scroll reveal
  const sel=['.section-head','.f','.about>div','.svc','.brand','.brand-note','.step','.t','.post','.blog-in>div:last-child',
    '.quote-in>div','.quote-in>img','.cta-in>*','.appt>*','.facts>div','.cbox','.cform','.svc-row>div','.legal',
    '.news','.fcols>div','.disclaimer','.process .grid3'].join(',');
  const items=[...document.querySelectorAll(sel)].filter(el=>!el.closest('.hero'));
  const seen=new Map();
  items.forEach(el=>{
    // stagger siblings
    const p=el.parentElement,i=seen.get(p)||0;seen.set(p,i+1);
    el.style.setProperty('--d',Math.min(i,5)*0.1+'s');
    el.classList.add('reveal');
  });
  const io2=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    io2.unobserve(e.target);
    const el=e.target;
    el.classList.add('in');
    // remove helper classes afterwards so hover effects work normally
    el.addEventListener('animationend',()=>{el.classList.remove('reveal','in');el.style.removeProperty('--d');},{once:true});
  }),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  items.forEach(el=>io2.observe(el));
})();
