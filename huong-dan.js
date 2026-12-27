// Shows one topic at a time from the address (#them-phong), and filters the menu.
{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const arts=all('main article'),links=all('#menu a'),find=$('#tim'),phone=matchMedia('(max-width:780px)');
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
let menuTop=0,now='';const title=document.title;
function show(first){
  const id=location.hash.slice(1),on=arts.find(a=>a.id===id)||arts[0],home=on===arts[0];
  if(on.id===now)return;
  if(now===arts[0].id)menuTop=last;
  now=on.id;
  for(const a of arts)a.classList.toggle('on',a===on);
  document.body.classList.toggle('topic',!home);
  for(const l of links)l.hash===('#'+on.id)?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current');
  document.title=home?title:on.dataset.t+' | Hostora';
  if(first)return;
  $('main').classList.add('go');
  scrollTo({top:home&&phone.matches?menuTop:0,behavior:'instant'});
  if(!home)on.querySelector('h1').focus({preventScroll:true});
  if(!phone.matches)links.find(l=>l.ariaCurrent)?.scrollIntoView({block:'nearest'});
}
// Where the menu was before a tap, so that going back lands on the same row.
let last=0;addEventListener('click',()=>last=scrollY,true);
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('hashchange',()=>show());
const text=new Map(arts.map(a=>[a.id,plain(a.textContent)]));
find.addEventListener('input',()=>{
  const q=plain(find.value.trim()).split(/\s+/).filter(Boolean);let n=0;
  for(const l of links){const ok=q.every(w=>text.get(l.hash.slice(1)).includes(w));l.parentElement.hidden=!ok;n+=ok}
  for(const g of all('#menu .g'))g.hidden=!g.querySelector('li:not([hidden])');
  $('#none').hidden=n>0;
});
find.addEventListener('keydown',e=>{if(e.key==='Enter'){const open=links.filter(l=>!l.parentElement.hidden),q=plain(find.value.trim()),l=open.find(l=>plain(l.textContent).includes(q))||open[0];if(l&&q){find.blur();location.hash=l.hash}}});
show(true);
// The other language opens the same topic, and the intro page follows the language read here.
try{localStorage.hl=document.documentElement.lang}catch(e){}
const other=$('#lang'),base=other.getAttribute('href');
other.addEventListener('click',()=>{other.setAttribute('href',base+(now===arts[0].id?'':'#'+now))});
}
