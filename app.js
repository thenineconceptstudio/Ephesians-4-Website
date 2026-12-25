{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],D=window.E4;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LIVE=!/claude|localhost|127\.0\.0\.1/.test(location.hostname)&&location.protocol.startsWith('http');

/* ---------- content ---------- */
const withGuests=D.history.filter(h=>h.guests);
const skins=[['#F4EFE8','#48212E'],['#CBBBA4','#48212E'],['#151315','#CBBBA4'],['#F4EFE8','#48212E']];
$('#pass').innerHTML=[...withGuests].reverse().map((h,i)=>`<li style="--c:${skins[i%4][0]};--k:${skins[i%4][1]}"><div class="strap"></div><div class="clip"></div><div class="card"><div class="fc fr1"><img class="bg" src="img/four.webp" alt=""><p class="y">${h.year}</p><p class="c">${esc(h.place)}</p><ul>${h.guests.map(g=>`<li>${esc(g)}</li>`).join('')}</ul><div class="stub"><button type="button">See details</button></div></div><div class="fc bk" inert><img class="bg" src="img/four.webp" alt=""><h3>${esc(h.place)}</h3><p><strong>${esc(h.when)}, ${h.year}</strong>${h.at?`<br>${esc(h.at)}`:''}</p><p>${esc(h.text)}</p><span class="sp"></span><div class="stub"><button type="button">Back to names</button></div></div></div></li>`).join('');
$('#pass').addEventListener('click',e=>{const li=e.target.closest('#pass>li');if(!li)return;const on=li.classList.toggle('flip');li.querySelector('.fr1').inert=on;li.querySelector('.bk').inert=!on;kick(li,on?5:-5)});
/* Passes swing from the rail: a light spring, pushed by swipes, scrolls and taps. */
const hang=$$('#pass>li').map(el=>({el,a:0,v:0}));let swinging=0;
function kick(el,f){if(calm)return;hang.forEach(h=>{if(!el||h.el===el)h.v+=f*(el?1:.8+Math.random()*.4)});if(!swinging){swinging=1;requestAnimationFrame(swing)}}
function swing(){let live=0;hang.forEach(h=>{h.v+=-h.a*.035;h.v*=.955;h.a=Math.max(-9,Math.min(9,h.a+h.v*.18));if(Math.abs(h.a)>.03||Math.abs(h.v)>.03)live=1;else h.a=h.v=0;h.el.style.transform=h.a?`rotate(${h.a.toFixed(2)}deg)`:''});live?requestAnimationFrame(swing):swinging=0}
let px=0;$('#pass').addEventListener('scroll',e=>{const x=e.target.scrollLeft;kick(null,Math.max(-2.4,Math.min(2.4,(x-px)*.07)));px=x},{passive:true});
new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&kick(null,9)),{threshold:.25}).observe($('#pass'));

$('#line').innerHTML=D.history.map(h=>`<li><b>${h.year}</b><h3>${esc(h.place)}</h3>${h.when?`<p class="w">${esc(h.when)}${h.at?`, ${esc(h.at)}`:''}</p>`:''}<p>${esc(h.text)}</p></li>`).join('');

const play='<svg viewBox="0 0 58 58" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="29" cy="29" r="28"/><path d="M24 20l15 9-15 9z" fill="currentColor"/></svg>';
const wm='<img class="bg" src="img/four.webp" alt="" loading="lazy">';
$$('.films').forEach(b=>b.innerHTML=D.films.map(f=>f.clips
 ?`<article class="fm" style="--c:${f.bg};--k:${f.ink}">${wm}<div class="top"><b>${esc(f.year)}</b><p>${esc(f.title)}</p></div><ul>${f.clips.map(c=>`<li><a href="https://www.instagram.com/reel/${c.ig}/" data-src="https://www.instagram.com/reel/${c.ig}/embed/" data-t="${esc(c.title)}" target="_blank" rel="noopener">${play}<span>${esc(c.title)}</span></a></li>`).join('')}</ul></article>`
 :`<a class="fm" style="--c:${f.bg};--k:${f.ink}" href="https://www.youtube.com/watch?v=${f.id}" data-src="https://www.youtube-nocookie.com/embed/${f.id}?autoplay=1&rel=0" data-t="${esc(f.title)}" target="_blank" rel="noopener">${wm}<b>${esc(f.year)}</b><div>${play}<span><h3>${esc(f.title)}</h3><p>${esc(f.sub)}</p></span></div></a>`).join(''));
/* On the live domain videos play in place. In the preview they open on YouTube or Instagram. */
$$('.films').forEach(b=>b.onclick=e=>{const x=e.target.closest('a[data-src]');if(!x||!LIVE)return;e.preventDefault();$('#vid').classList.toggle('tall',x.dataset.src.includes('instagram'));$('#vid div').innerHTML=`<iframe src="${x.dataset.src}" title="${esc(x.dataset.t)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`;$('#vid').showModal()});
$('#vid button').onclick=()=>$('#vid').close();$('#vid').onclose=()=>$('#vid div').innerHTML='';

/* ---------- the next conference ---------- */
const V0=D.event,addr=`${V0.venue}, ${V0.street}, ${V0.city}`,ymd=x=>x.replace(/-/g,'');
const [ey,em,ed]=V0.end.split('-').map(Number),after=new Date(Date.UTC(ey,em-1,ed+1)).toISOString().slice(0,10);
const [sy,sm,sd]=V0.start.split('-').map(Number),now=new Date(),left=Math.round((Date.UTC(sy,sm-1,sd)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);
const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(addr);
const cal='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Ephesians 4 Conference')+`&dates=${ymd(V0.start)}/${ymd(after)}&location=`+encodeURIComponent(addr);
$$('[data-sd]').forEach(x=>x.innerHTML=`<div class="in"><div><p class="day" role="img" aria-label="${esc(V0.dates)}"><span>${esc(V0.month.split(' ')[0])}</span><span>${V0.days.map(esc).join('<i>–</i>')}</span></p><p class="mo"><span>${esc(V0.weekdays)}, ${sy}</span>${left>1?`<span>${left} days to go</span>`:''}</p></div><div><h2>${esc(V0.venue)}</h2><address>${esc(V0.street)}<br>${esc(V0.city)}</address><div class="go"><a class="btn dark" href="#register">Register</a><a class="btn" href="${map}" target="_blank" rel="noopener">Get directions</a><a class="btn" href="${cal}" target="_blank" rel="noopener">Add to calendar</a></div></div></div>`);
$$('[data-e]').forEach(x=>x.textContent=V0[x.dataset.e]);

$('#pk').innerHTML=D.packages.map((p,i)=>`<article class="pk${p.highlight?' hi':''}"><div class="u"><h2>${esc(p.name)}</h2><p>${esc(p.text)}</p><ul>${p.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="s"><p class="pr">${esc(p.price||'Price coming soon')}</p>${p.link?`<a class="btn dark" href="${esc(p.link)}" target="_blank" rel="noopener">Register</a>`:`<button type="button" class="btn dark" data-pick="${i}" aria-label="Choose the ${esc(p.name)} package">Choose this package</button>`}</div></article>`).join('');
$('#tks').innerHTML=D.editions.map(t=>`<article class="tk"><div><p class="k">${esc(t.name)}</p><h2>${esc(t.city||'City to be announced')}</h2><p><strong>${esc(t.date||'Dates to come')}</strong><br>${esc(t.venue||t.kind)}</p></div><div class="s">${t.tickets?`<a class="btn dark" href="${esc(t.tickets)}" target="_blank" rel="noopener">Register</a>`:`<p>Registration opens once the city and dates are set.</p><button type="button" class="btn dark" data-tojoin>Notify me</button>`}</div></article>`).join('');
function toJoin(){$('#join').scrollIntoView({behavior:calm?'auto':'smooth'});setTimeout(()=>$('#j-name').focus({preventScroll:true}),calm?0:900)}
$('#pk').onclick=e=>{const b=e.target.closest('[data-pick]');if(!b)return;const p=D.packages[b.dataset.pick];$('#j-pack').value=p.name;$('#picked').hidden=false;$('#picked').textContent=`You chose ${p.name}. Fill this out and we will email you when registration opens.`;toJoin()};
$('#tks').onclick=e=>{if(e.target.closest('[data-tojoin]'))toJoin()};
$$('[data-jump]').forEach(b=>b.onclick=()=>$('#'+b.dataset.jump).scrollIntoView({behavior:calm?'auto':'smooth'}));

/* ---------- rails ---------- */
$$('.ar').forEach(a=>{const r=$('#'+a.dataset.rail);a.innerHTML=[['Previous','M14 5l-7 6 7 6'],['Next','M8 5l7 6-7 6']].map(([l,d])=>`<button type="button" aria-label="${l}"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="${d}"/></svg></button>`).join('');
 const go=n=>r.scrollBy({left:n*(r.children[0].offsetWidth+14),behavior:calm?'auto':'smooth'});[...a.children].forEach((b,i)=>b.onclick=()=>go(i?1:-1));
 r.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}}});

/* ---------- history: each year is painted in as it arrives, and the brush line follows the swipe ---------- */
{const r=$('#line'),bar=$('#track i'),n=r.children.length;
const move=()=>{const m=r.scrollWidth-r.clientWidth;bar.style.setProperty('--w',(100/n+(m>0?r.scrollLeft/m:0)*(100-100/n)).toFixed(1)+'%')};
r.addEventListener('scroll',move,{passive:true});move();
const io=new IntersectionObserver(es=>es.forEach(e=>{const li=e.target;if(!e.isIntersecting){if(e.intersectionRatio===0)li.dataset.on='';return}
 if(e.intersectionRatio<.3||li.dataset.on||calm)return;li.dataset.on=1;const k={duration:900,easing:'cubic-bezier(.16,.8,.24,1)'};
 li.children[0].animate([{clipPath:'inset(-10% 100% -10% -5%)',transform:'translateX(-26px)'},{clipPath:'inset(-10% -12% -10% -5%)',transform:'none'}],k);
 [...li.children].slice(1).forEach((x,i)=>x.animate([{transform:'translateY(22px)',opacity:.25},{transform:'none',opacity:1}],{...k,delay:120+i*80,fill:'backwards'}))}),{threshold:[0,.3]});
[...r.children].forEach(x=>io.observe(x))}

/* ---------- the verse arrives line by line ---------- */
{let read=0;new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||read||calm)return;read=1;
[...e.target.children].forEach((x,i)=>x.animate([{transform:'translateY(26px)',opacity:.15},{transform:'none',opacity:1}],{duration:800,delay:i*130,easing:'cubic-bezier(.16,.8,.24,1)',fill:'backwards'}))}),{threshold:.2}).observe($('#verse'))}

/* ---------- phone: swipe meters, package tabs, depth on scroll ---------- */
$$('.films,#pk,#tks').forEach(r=>{const m=document.createElement('div');m.className='meter';m.setAttribute('aria-hidden','true');m.innerHTML='<i></i>';r.after(m);const n=r.children.length;
 const set=()=>{const d=r.scrollWidth-r.clientWidth;m.style.setProperty('--w',100/n+(d>0?r.scrollLeft/d:0)*(100-100/n)+'%')};r.addEventListener('scroll',set,{passive:true});set()});
{const r=$('#pk'),t=document.createElement('div');t.id='tabs';t.setAttribute('role','group');t.setAttribute('aria-label','Packages');
t.innerHTML=D.packages.map((p,i)=>`<button type="button" aria-pressed="${!i}">${esc(p.name)}</button>`).join('');r.before(t);
const b=[...t.children],step=()=>r.children[1]?r.children[1].offsetLeft-r.children[0].offsetLeft:1;
b.forEach((x,i)=>x.onclick=()=>r.scrollTo({left:i*step(),behavior:calm?'auto':'smooth'}));
r.addEventListener('scroll',()=>{const end=r.scrollLeft>=r.scrollWidth-r.clientWidth-4,k=end?b.length-1:Math.round(r.scrollLeft/step());b.forEach((x,i)=>x.setAttribute('aria-pressed',i===k))},{passive:true})}
{const phone=matchMedia('(max-width:820px)'),ol=$('#live ol');let q=0;
const paint=()=>{q=0;if(!phone.matches)return;const y=scrollY,h=innerHeight;
 if(ol.offsetParent){const b=ol.getBoundingClientRect();ol.style.setProperty('--p',Math.max(0,Math.min(100,(h*.62-b.top)/b.height*100))+'%')}
 if(!calm&&y<h*1.2){$('#cover').style.setProperty('--sy',y*.22+'px');$('#cover').style.setProperty('--kb',y*-.1+'px');$('#ah').style.setProperty('--sy',y*.16+'px')}};
addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(paint)},{passive:true});paint()}

/* ---------- forms: Netlify Forms when live, honest message in preview ---------- */
$$('form').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const o=f.querySelector('output');
 if(!LIVE){o.textContent='Draft preview: nothing was sent. This form switches on when the site goes live.';return}
 o.textContent='Sending…';try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});if(!r.ok)throw 0;f.reset();o.textContent='Thank you. We have it.'}catch{o.textContent='That did not go through. Please try again.'}});

/* ---------- pages ---------- */
const V=['home','about','register','experience'];let cur='',busy=0;
const want=()=>{const h=location.hash.slice(1).replace('tickets','register');return V.includes(h)?h:'home'};
function show(v){cur=v;$$('[data-view]').forEach(m=>m.classList.toggle('on',m.dataset.view===v));$$('#top nav a,#dock a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('#top').classList.toggle('onlight',v==='experience');$('#top').classList.toggle('bar',v==='about');$('#top').classList.toggle('nologo',v==='home'||v==='register');scrollTo({top:0,behavior:'instant'});nav();lift()}
function turn(v){if(v===cur)return;if(calm){show(v);return}if(busy)return;busy=1;const w=$('#wipe');w.style.visibility='visible';
 const T=x=>`translateX(${x}vw) rotate(-5deg)`,W=Math.max(250,190*innerHeight/innerWidth),out=W/2+62;
 w.animate([{transform:T(-out)},{transform:T(8)}],{duration:560,easing:'cubic-bezier(.6,0,.35,1)',fill:'forwards'}).onfinish=()=>{show(v);w.animate([{transform:T(8)},{transform:T(out)}],{duration:640,delay:60,easing:'cubic-bezier(.6,0,.3,1)',fill:'both'}).onfinish=()=>{w.style.visibility='hidden';busy=0;if(want()!==cur)turn(want())}}}
addEventListener('hashchange',()=>turn(want()));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash==='#'+cur)scrollTo({top:0,behavior:calm?'auto':'smooth'})});

/* ---------- scroll ---------- */
let last=0;function nav(){const y=scrollY;$('#top').classList.toggle('solid',y>60);$('#top').classList.toggle('hide',y>last&&y>500);last=y;}
addEventListener('scroll',nav,{passive:true});
const seenIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');seenIO.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
function lift(){if(!calm)$$('.on [data-up],#join [data-up]').forEach(x=>{if(x.getBoundingClientRect().top>innerHeight){x.classList.add('wait');seenIO.observe(x)}})}
show(want());

/* ---------- loading screen ---------- */
const ld=$('#ld'),t0=performance.now(),MIN=calm?500:2700;let done=0,ok=0;
const need=['img/four.webp','img/w1.webp','img/w2.webp','img/brush.webp','img/kim-cover.webp','img/logo-lg.webp',innerWidth>820?'img/oakland.webp':'img/oakland-m.webp'];
need.forEach(s=>{const i=new Image();i.onload=i.onerror=()=>ok++;i.src=s});
function leave(){if(done)return;done=1;ld.classList.add('out');document.body.classList.remove('lock');document.body.classList.add('open');setTimeout(()=>ld.classList.add('gone'),calm?0:1000)}
ld.onclick=leave;addEventListener('keydown',e=>{if(e.key==='Escape')leave()});setTimeout(leave,7000);
(function tick(){if(done)return;const t=Math.min(1,(performance.now()-t0)/MIN),r=ok/need.length;$('#ldp').style.setProperty('--p',Math.min(t,.25+r*.75));t>=1&&r>=1?leave():requestAnimationFrame(tick)})();
}
