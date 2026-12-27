// The bar at the top: slides the green mark to the part being read, and folds the logo row on phones.
{
const bar=document.querySelector('.bar'),nav=bar.querySelector('.menu'),mk=nav.querySelector('.mk'),links=[...nav.querySelectorAll('a')];
const phone=matchMedia('(max-width:780px)');
const page=links.find(a=>a.getAttribute('aria-current')==='page');
const parts=page?[]:links.filter(a=>a.getAttribute('href')[0]==='#').map(a=>[a,document.querySelector(a.hash)]);
let now=null,jumping=false,timer=0,at=0,still=0,turn=scrollY,last=scrollY;

function put(a,slide,fade=true){
  if(a){
    const jump=!slide||!nav.classList.contains('on');
    if(jump)mk.style.transition=fade?'opacity .25s':'none';
    mk.style.setProperty('--l',a.offsetLeft+'px');
    mk.style.setProperty('--r',nav.offsetWidth-a.offsetLeft-a.offsetWidth+'px');
    if(jump){getComputedStyle(mk).clipPath;if(fade)mk.style.transition=''}
  }
  nav.classList.toggle('on',!!a);
  if(!fade){getComputedStyle(mk).opacity;mk.style.transition=''}
}
function pick(a){
  if(a===now)return;
  now=a;
  if(!page)for(const l of links)l===a?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current');
  put(a,true);
}
function read(){
  if(page)return pick(page);
  let on=null;
  for(const [a,s] of parts)if(s.getBoundingClientRect().top<=innerHeight*.4)on=a;
  pick(on);
}
function fold(){
  const y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight));
  if((y>last)!==(last>turn))turn=last;
  last=y;
  if(jumping)return;
  if(y<80)bar.classList.remove('up');
  else if(Math.abs(y-turn)>10)bar.classList.toggle('up',y>turn);
}
// The jump is over when the page has stood still for a moment.
function settle(){
  still=scrollY===at?still+1:0;at=scrollY;
  if(still<3){timer=setTimeout(settle,110);return}
  jumping=false;turn=last;read();
}

let due=false;
addEventListener('scroll',()=>{
  if(due)return;
  due=true;
  requestAnimationFrame(()=>{due=false;fold();if(!jumping)read()});
},{passive:true});

// A tap moves the mark straight to its item, without stopping at the ones the page scrolls past.
bar.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||page)return;
  const item=links.includes(a)?a:null;
  jumping=true;still=0;at=scrollY;clearTimeout(timer);timer=setTimeout(settle,110);
  bar.classList.toggle('up',!!item);
  pick(item);
});
bar.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&!nav.contains(e.target))bar.classList.remove('up')});

// The other page starts its mark where this one left it, so it slides across pages too.
addEventListener('pagehide',()=>{try{sessionStorage.menu=links.indexOf(now)}catch(e){}});
let from=null;try{from=links[sessionStorage.menu]}catch(e){}
if(from)put(from,false,false);
requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(phone.matches&&!page&&scrollY>120)bar.classList.add('up');
  if(from){now=from;put(from,false,false)}
  read();if(!now)put(null);
}));
new ResizeObserver(()=>{if(now)put(now,false)}).observe(nav);
for(const l of links)new ResizeObserver(()=>{if(now&&!mk.getAnimations().length)put(now,false)}).observe(l);
}
