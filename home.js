{
const root=document.documentElement,$$=(s,e=document)=>[...e.querySelectorAll(s)],live=root.classList.contains('live');
const lang=()=>root.dataset.l;

/* Where the moving parts are on each screen, in the pixels of the original 1320x2868 capture. */
const PARTS={"vi":{"lich":{"parts":[[423,894,966,956,"a"],[560,963,1241,1022,"b"],[423,1109,966,1244,"b"],[975,1109,1320,1244,"a"],[354,1326,552,1460,"b"],[699,1326,1104,1460,"a"],[1251,1326,1320,1460,"g"],[354,1542,689,1675,"a"],[975,1542,1320,1675,"a"],[354,1759,552,1892,"g"],[560,1759,966,1892,"a"],[975,1759,1320,1892,"b"],[354,1974,828,2108,"g"],[837,1974,1104,2108,"b"],[354,2189,552,2323,"a"],[837,2189,1104,2323,"g"],[354,2405,689,2540,"b"],[699,2405,966,2540,"b"],[1114,2405,1320,2540,"b"]],"extra":{"pink":[497,876,907,1089],"banner":[43,510,1278,665],"dates":[652,768,886,860]}},"trong":{"day":[744,1441,916,1603],"parts":[[0,1684,1320,1936],[0,1940,1320,2174],[0,2180,1320,2408],[0,2414,1320,2613]]},"chat":{"parts":[[0,862,1320,1125],[0,1128,1320,1323],[0,1330,1320,1596]]},"viec":{"parts":[[47,662,1273,1009],[47,1034,1273,1315],[47,1465,1273,1751],[47,1773,1273,2059]]},"tien":{"parts":[[67,1616,1259,1768],[67,1795,1259,1946],[67,1970,1259,2115]],"paid":[[81,960,909,1121],[81,1172,673,1236]],"bar":[91,1131,1229,1162]},"tong":{"num":[47,876,1044,1030],"cols":[[122,1152,209,1671],[210,1152,298,1671],[298,1152,386,1671],[387,1152,474,1671],[475,1152,562,1671],[563,1152,651,1671],[651,1152,739,1671],[739,1152,827,1671],[828,1152,915,1671],[916,1152,1003,1671],[1004,1152,1092,1671],[1092,1152,1180,1671],[1181,1152,1268,1671]],"ring":[91,2243,485,2640]},"thu":{"nums":[[202,791,1111,906],[101,977,647,1101],[673,977,1246,1101]],"lines":[[91,1551,1229,1574],[91,1660,1229,1684],[91,1770,1229,1793],[91,1881,1229,1904],[91,1988,1229,2012],[91,2251,1229,2275],[91,2359,1229,2382]]},"hoi":{"parts":[[337,495,1313,643],[27,657,1212,1492],[27,1522,1212,1596],[27,1603,1212,1748],[27,1758,1212,1903],[27,1913,1212,2061]]},"nhap":{"parts":[[27,652,1293,968],[27,971,1293,1287],[27,1292,1293,1609],[27,1614,1293,1930],[27,1935,1293,2251],[27,2256,1293,2573],[27,2577,1293,2650]],"num":[27,370,1313,468]}},"en":{"lich":{"parts":[[423,894,966,956,"a"],[560,963,1241,1022,"b"],[423,1109,966,1244,"b"],[975,1109,1320,1244,"a"],[354,1326,552,1460,"b"],[699,1326,1104,1460,"a"],[1251,1326,1320,1460,"g"],[354,1542,689,1675,"a"],[975,1542,1320,1675,"a"],[354,1759,552,1892,"g"],[560,1759,966,1892,"a"],[975,1759,1320,1892,"b"],[354,1974,828,2108,"g"],[837,1974,1104,2108,"b"],[354,2189,552,2323,"a"],[837,2189,1104,2323,"g"],[354,2405,689,2540,"b"],[699,2405,966,2540,"b"],[1114,2405,1320,2540,"b"]],"extra":{"pink":[497,876,907,1089],"banner":[43,510,1278,665],"dates":[652,768,886,860]}},"trong":{"day":[744,1441,916,1603],"parts":[[0,1684,1320,1936],[0,1940,1320,2174],[0,2180,1320,2408],[0,2414,1320,2613]]},"chat":{"parts":[[0,862,1320,1125],[0,1128,1320,1323],[0,1330,1320,1596]]},"viec":{"parts":[[47,662,1273,1009],[47,1034,1273,1315],[47,1465,1273,1751],[47,1773,1273,2059]]},"tien":{"parts":[[67,1616,1259,1768],[67,1795,1259,1946],[67,1970,1259,2115]],"paid":[[81,960,909,1121],[81,1172,673,1236]],"bar":[91,1131,1229,1162]},"tong":{"num":[47,876,1044,1030],"cols":[[122,1152,209,1671],[210,1152,298,1671],[298,1152,386,1671],[387,1152,474,1671],[475,1152,562,1671],[563,1152,651,1671],[651,1152,739,1671],[739,1152,827,1671],[828,1152,915,1671],[916,1152,1003,1671],[1004,1152,1092,1671],[1092,1152,1180,1671],[1181,1152,1268,1671]],"ring":[91,2243,485,2640]},"thu":{"nums":[[202,791,1111,906],[101,977,647,1101],[673,977,1246,1101]],"lines":[[91,1551,1229,1574],[91,1660,1229,1684],[91,1770,1229,1793],[91,1881,1229,1904],[91,1988,1229,2012],[91,2251,1229,2275],[91,2359,1229,2382]]},"hoi":{"parts":[[337,495,1313,643],[27,660,1212,1432],[27,1470,1212,1528],[27,1538,1212,1684],[27,1694,1212,1840],[27,1850,1212,1996]]},"nhap":{"parts":[[27,725,1293,1046],[27,1046,1293,1367],[27,1367,1293,1688],[27,1691,1293,2012],[27,2012,1293,2333],[27,2333,1293,2654]],"num":[27,382,1313,536]}}};
const OUT='cubic-bezier(.22,1,.36,1)',MOVE='cubic-bezier(.65,0,.25,1)',POP='cubic-bezier(.3,1.5,.5,1)';

/* A scene lays the "before" picture over the real screen, then moves cut-outs of the real screen back into place.
   When it ends the layer goes away, so what stays is always the untouched capture. */
class Scene{
  constructor(el){this.el=el;this.name=el.dataset.s;this.view=el.dataset.view.split(' ').map(Number);this.anims=[];this.timers=[]}
  get src(){return this.name=='muc'?'thu':this.name}
  build(){
    this.lay?.remove();this.was?.remove();
    const v=this.view,w=v[2]-v[0];this.k=100/w;this.full=this.name=='trung'?[1320,602]:[1320,2868];
    this.was=Object.assign(document.createElement('div'),{className:'was'});this.paint(this.was,this.src+'-0',v);
    this.el.querySelector('.crop').append(this.was);
    this.lay=Object.assign(document.createElement('div'),{className:'lay'});this.el.append(this.lay);
    this.p=PARTS[lang()];this.reset()
  }
  paint(e,img,r){const k=this.k;e.style.backgroundImage=`url(img/${img}-${lang()}.webp)`;e.style.backgroundSize=`${this.full[0]*k}cqw ${this.full[1]*k}cqw`;e.style.backgroundPosition=`${-r[0]*k}cqw ${-r[1]*k}cqw`}
  part(r,radius=0,img=this.src){
    const e=document.createElement('div'),k=this.k,v=this.view;e.className='part';this.paint(e,img,r);
    Object.assign(e.style,{left:(r[0]-v[0])*k+'cqw',top:(r[1]-v[1])*k+'cqw',width:(r[2]-r[0])*k+'cqw',height:(r[3]-r[1])*k+'cqw',borderRadius:radius*k+'cqw'});
    this.lay.append(e);return e}
  go(e,frames,at,ms,easing=OUT){const a=e.animate(frames,{delay:at,duration:ms,easing,fill:'both'});this.anims.push(a);return a}
  at(ms,f){this.timers.push(setTimeout(f,ms))}
  reset(){this.anims.forEach(a=>a.cancel());this.timers.forEach(clearTimeout);this.anims=[];this.timers=[];this.lay.replaceChildren();this.lay.hidden=false;this.was.hidden=false;this.on=false;resets[this.name]?.(this)}
  play(){
    if(this.on)return;this.on=true;SCENES[this.name](this,this.p[this.src]||this.p.lich);const run=this.anims;
    Promise.all(run.map(a=>a.finished)).then(()=>{if(run==this.anims){this.was.hidden=true;this.lay.hidden=true}}).catch(()=>{})
  }
}
const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
const show={opacity:1,transform:'none'},up=(y=24)=>[{opacity:0,transform:`translateY(${y}px)`},show],pop=[{opacity:0,transform:'scale(.6)'},show];

const SCENES={
  /* Bookings leave the channel they came from and land on the calendar. */
  lich(s,d){
    const home=Object.fromEntries($$('.chan').map(c=>[c.dataset.ch,c])),order=[3,5,16,10,13,2,15,7,12,6,8,17,9,4,14,11,18,0,1];
    order.forEach((n,i)=>{
      const b=d.parts[n],e=s.part(b,b[3]-b[1]<70?28:26),c=home[b[4]],[x,y]=mid(c),[u,v]=mid(e),at=700+i*130;
      s.go(e,[{opacity:0,transform:`translate(${x-u}px,${y-v}px) scale(.35)`},{opacity:1,offset:.18},{opacity:1,transform:'none'}],at,900,MOVE);
      s.go(c,[{scale:1},{scale:1.09},{scale:1}],at-60,240,'ease-out')
    });
    const x=d.extra,t=700+order.length*130+560,pink=s.part(x.pink);s.lay.prepend(pink);
    s.go(pink,[{opacity:0},{opacity:1}],t,350);s.go(s.part(x.dates),[{opacity:0},{opacity:1}],t,350);s.go(s.part(x.banner,36),[{opacity:0,transform:'scale(.9)'},show],t+100,500,POP)
  },
  /* Two stays slide towards each other; where they meet, everything turns red. */
  trung(s,d){
    const o=r=>[r[0],r[1]-490,r[2],r[3]-490,r[4]],x=d.extra,sec=s.el.closest('section'),hit=1050;
    const pink=s.part(o(x.pink)),a=s.part(o(d.parts[0]),28),b=s.part(o(d.parts[1]),28);
    s.go(a,[{opacity:0,transform:'translateX(-60%)'},{opacity:1,offset:.3},show],150,hit-150,'cubic-bezier(.5,0,.9,.6)');
    s.go(b,[{opacity:0,transform:'translateX(75%)'},{opacity:1,offset:.3},show],150,hit-150,'cubic-bezier(.5,0,.9,.6)');
    s.at(hit,()=>sec.classList.remove('calm'));
    s.go(pink,[{opacity:0},{opacity:1}],hit,260);s.go(s.part(o(x.dates)),[{opacity:0},{opacity:1}],hit+60,260);
    s.go(s.part(o(x.banner),36),[{opacity:0,transform:'translateY(-40%) scale(.94)'},show],hit+120,520,POP);
    s.go(s.el,[0,-9,8,-6,5,-2,0].map(v=>({transform:`translateX(${v}px) rotate(${v/14}deg)`})),hit,560,'linear');
    s.go(s.el.parentNode.querySelector('.bang'),[{opacity:0,transform:'scale(.2) rotate(-25deg)'},show],hit+80,560,POP)
  },
  /* The file drops onto the phone and its rows are read. */
  nhap(s,d){
    const sec=s.el.closest('section'),file=sec.querySelector('.file');
    s.go(file,[{opacity:0,transform:'translate(40px,-220px) rotate(20deg)'},{opacity:1,transform:'translate(-70px,150px) rotate(-10deg) scale(1.1)',offset:.55},{opacity:1,transform:'translate(-70px,190px) rotate(-10deg) scale(.9)',offset:.7},{opacity:1,transform:'none'}],0,1300,'ease-in-out');
    s.go(s.part(d.num),up(14),900,450);
    d.parts.forEach((r,i)=>s.go(s.part(r),up(40),950+i*130,560));
  },
  /* A finger taps the 29th and the free rooms come in. */
  trong(s,d){
    const f=Object.assign(document.createElement('i'),{className:'part'}),r=d.day,k=s.k;s.lay.append(f);
    Object.assign(f.style,{left:((r[0]+r[2])/2-70)*k+'cqw',top:((r[1]+r[3])/2-60)*k+'cqw',width:140*k+'cqw',height:140*k+'cqw',borderRadius:'50%',background:'#14261c40',boxShadow:'0 0 0 2px #ffffffb0'});
    s.go(f,[{opacity:0,transform:'translate(120%,420%)'},{opacity:1,transform:'none',offset:.6},{opacity:1,transform:'scale(.72)',offset:.74},{opacity:0,transform:'scale(1.9)'}],100,1500,'ease-in-out');
    s.go(s.part(r,40),[{opacity:0,transform:'scale(.7)'},show],1210,380,POP);
    d.parts.forEach((r,i)=>s.go(s.part(r),up(34),1380+i*120,560))
  },
  chat(s,d){
    s.go(s.part(d.parts[0]),[{opacity:0,transform:'translate(6%,70%) scale(.9)'},show],300,480,POP);
    s.go(s.part(d.parts[1]),[{opacity:0,transform:'translateY(-30%) scale(.9)'},show],1150,520,POP);
    s.go(s.part(d.parts[2]),up(20),2700,420)
  },
  /* The new task comes over from the chat when both phones are in view. */
  viec(s,d){
    d.parts.slice(0,3).forEach((r,i)=>s.go(s.part(r,40),up(26),100+i*90,480));
    const e=s.part(d.parts[3],40),chat=document.querySelector('[data-s=chat]').getBoundingClientRect(),[x,y]=mid(e),side=chat.right<s.el.getBoundingClientRect().left;
    const from=side?`translate(${chat.left+chat.width*.62-x}px,${chat.top+chat.height*.43-y}px) scale(.8)`:'translateY(-260px) scale(.85)';
    s.go(e,[{opacity:0,transform:from},{opacity:1,offset:.12},{opacity:1,transform:side?`translate(${(chat.left+chat.width*.62-x)*.4}px,-60px) scale(1.12) rotate(3deg)`:'translateY(-90px) scale(1.06) rotate(-2deg)',offset:.55},{opacity:1,transform:'none'}],side?1750:700,1000,MOVE);
    e.style.zIndex=9
  },
  /* Each payment lengthens the bar by its real share: 960, 2.240 and 960 of 4.160. */
  tien(s,d){
    d.parts.forEach((r,i)=>s.go(s.part(r),up(14),250+i*650,480));
    const bar=s.part(d.bar),cut=v=>`inset(0 ${100-v}% 0 0 round 99px)`;bar.style.opacity=1;
    s.go(bar,[{clipPath:cut(0),offset:0},{clipPath:cut(23),offset:.2,easing:'linear'},{clipPath:cut(23),offset:.34},{clipPath:cut(77),offset:.58,easing:'linear'},{clipPath:cut(77),offset:.72},{clipPath:cut(100),offset:1}],450,1900,'linear');
    d.paid.forEach((r,i)=>s.go(s.part(r),[{opacity:0,transform:'scale(.85)'},show],2300+i*120,480,POP))
  },
  tong(s,d){
    s.go(s.part(d.num),up(18),150,500);
    d.cols.forEach((r,i)=>s.go(s.part(r),[{opacity:1,clipPath:'inset(100% 0 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],250+i*75,700));
    const e=s.part(d.ring);e.style.opacity=1;e.style.webkitMaskImage=e.style.maskImage='conic-gradient(#000 var(--a),#0000 0)';
    s.go(e,[{'--a':'0deg'},{'--a':'360deg'}],900,1300,MOVE)
  },
  thu(s,d){d.nums.forEach((r,i)=>s.go(s.part(r),[{opacity:0,transform:'translateY(45%) scale(.94)'},show],200+i*180,620))},
  muc(s,d){d.lines.forEach((r,i)=>{const e=s.part(r);e.style.opacity=1;s.go(e,[{clipPath:'inset(0 100% 0 0 round 99px)'},{clipPath:'inset(0 0 0 0 round 99px)'}],250+i*110,800)})},
  hoi(s,d){
    s.go(s.part(d.parts[0]),[{opacity:0,transform:'translateY(60%) scale(.9)'},show],250,440,POP);
    s.go(s.part(d.parts[1]),[{opacity:0,transform:'translateY(8%) scale(.94)'},show],1000,560);
    d.parts.slice(2).forEach((r,i)=>s.go(s.part(r),up(18),1650+i*130,420));
    const a=s.el.closest('section').querySelector('.aide');s.at(900,()=>hop(a))
  }
};
const resets={trung(s){s.el.closest('section').classList.add('calm')}};

/* Houses hop and give hearts, as they do on the app's sign-in screen. */
const hop=b=>live&&b.animate([{transform:'none'},{transform:'scale(1.06,.9)',offset:.15},{transform:'translateY(-16%) scale(.97,1.05)',offset:.45},{transform:'scale(1.05,.94)',offset:.8},{transform:'none'}],{duration:620,easing:'ease-out'});
$$('.house').forEach(b=>b.addEventListener('click',()=>{
  if(!live)return;hop(b);const r=b.getBoundingClientRect();
  for(let i=0;i<6;i++){
    const h=document.createElementNS('http://www.w3.org/2000/svg','svg');h.setAttribute('viewBox','0 0 24 24');h.setAttribute('class','heart');h.innerHTML='<path d="M12 21C5 15.500 2 12 2 8a5.300 5.300 0 0 1 10-2.500A5.300 5.300 0 0 1 22 8c0 4-3 7.500-10 13z"/>';
    h.style.left=r.left+r.width/2+'px';h.style.top=r.top+r.height*.25+'px';document.body.append(h);
    const x=(i-2.5)*34+Math.random()*20-10;
    h.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.2},{opacity:0,transform:`translate(${x}px,${-110-Math.random()*70}px) scale(1.1) rotate(${x/4}deg)`}],{duration:900+Math.random()*350,easing:'ease-out'}).onfinish=()=>h.remove()
  }}));

const scenes=$$('.v').map(e=>new Scene(e));
if(live){
  scenes.forEach(s=>s.name=='trung'&&s.el.closest('section').classList.add('calm'));
  /* Get a scene ready shortly before it is seen, play it once it is well in view, rewind it when it has left. */
  const of=e=>scenes.find(s=>s.el==e);
  const near=new IntersectionObserver(l=>l.forEach(({target:t,isIntersecting:i})=>{const s=of(t);if(i&&!s.lay)s.build()}),{rootMargin:'900px 0px'});
  const away=new IntersectionObserver(l=>l.forEach(({target:t,isIntersecting:i})=>{const s=of(t);if(!i&&s.on)s.reset()}),{rootMargin:'60px 0px'});
  const seen=new IntersectionObserver(l=>l.forEach(({target:t,isIntersecting:i})=>{const s=of(t);if(i){if(!s.lay)s.build();s.ready??=Promise.all([s.src,s.src+'-0'].map(n=>{const m=new Image;m.src=`img/${n}-${lang()}.webp`;return m.decode().catch(()=>{})}));s.ready.then(()=>s.play())}}),{rootMargin:'-28% 0px -34% 0px'});
  scenes.forEach(s=>{near.observe(s.el);away.observe(s.el);seen.observe(s.el)});
  /* Words come in just ahead of their picture. */
  const words=new IntersectionObserver(l=>l.forEach(({target:t,isIntersecting:i})=>{if(!i)return;words.unobserve(t);[...t.children].forEach((c,k)=>c.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:620,delay:k*70,easing:OUT,fill:'backwards'}))}),{rootMargin:'0px 0px -8% 0px'});
  $$('section:not(.hero) .txt').forEach(t=>words.observe(t));
  /* Fifty houses appear one by one with their count. On a phone they are above the screen picture, so they start on their own. */
  const wall=document.querySelector('.wall'),n=document.querySelector('[data-count]');let run=[],tick=0;
  const empty=()=>{clearInterval(tick);run.forEach(a=>a.cancel());run=[...wall.children].map((h,i)=>{const a=h.animate([{opacity:0,transform:'translateY(18px) scale(.3)'},show],{delay:i*38,duration:460,easing:POP,fill:'both'});a.pause();return a});n.textContent=0;wall.on=false};
  empty();
  new IntersectionObserver(([e])=>{
    if(!e.isIntersecting){if(wall.on)empty();return}
    if(wall.on||e.intersectionRatio<.45)return;wall.on=true;run.forEach(a=>a.play());const t=performance.now();
    tick=setInterval(()=>{const k=Math.min(50,1+(performance.now()-t)/38|0);n.textContent=k;if(k==50)clearInterval(tick)},38)
  },{threshold:[0,.45]}).observe(wall);
  const trio=document.querySelector('.trio');
  new IntersectionObserver(([e])=>e.isIntersecting&&$$('.house',trio).forEach((h,i)=>setTimeout(hop,i*170,h)),{threshold:.5}).observe(trio)
}
/* The guide is one page per language. */
const guides=$$('a[href="huong-dan"]'),toGuide=()=>guides.forEach(a=>a.setAttribute('href',lang()=='en'?'guide':'huong-dan'));toGuide();
document.getElementById('lang').addEventListener('click',()=>{
  const l=lang()=='vi'?'en':'vi';root.dataset.l=root.lang=l;try{localStorage.hl=l}catch{}toGuide();
  scenes.forEach(s=>{if(!s.lay)return;const on=s.on;s.ready=null;s.build();if(on)s.play()})
});
/* The discount stamp lands when the plans come into view. */
if(live){const see=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){e.target.classList.add('on');see.unobserve(e.target)}},{threshold:.6});for(const e of $$('.year'))see.observe(e)}
}
