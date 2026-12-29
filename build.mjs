// node build.mjs: turns flavors.json into index.html. Uses photos/<id>.webp when there is one, otherwise draws the pint.
import fs from 'node:fs';
const flavors=JSON.parse(fs.readFileSync('flavors.json','utf8')).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name));
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),show=s=>s===10?'10':s.toFixed(1),band=s=>s>=5?Math.floor(s*2)/2:0;
// ice cream color, mix-in color, mix-in shape
const LOOK={'cookies-and-cups':['#a9a3b3','#2b2224','chunk'],'cinnamon-roll-centers':['#f8ead2','#7a4326','swirl'],'nana-s-no-bake-cookies':['#f3dc9b','#55301d','chunk'],'buckeye-bawl':['#f0e2c8','#5a3220','chunk'],'pb-snickers-frownie':['#c9a390','#3f241a','chunk'],'turtle-frownie':['#cbd98a','#a85a22','swirl'],'dirty-earl':['#e8d9c0','#2b2224','chunk'],'white-chocolate-macadamia-nut-cookie-dough':['#fbeed0','#cf9450','chunk'],'mega-chunk-butterfinger-frownie':['#f3dfbd','#d9782a','chunk'],'butterfinger-frownie':['#f3dfbd','#d9782a','swirl'],'strawberry-rhubarb-crisp':['#fbe9df','#d03a45','swirl'],'cookie-dough-eo':['#cdd0d8','#2f2a30','ball'],'cookie-circus':['#fff0f3','#ee3f8b','chip'],'circus-sad-imal-cookies':['#fff0f3','#ee3f8b','ball'],'melancholy-mint-chip':['#cfeac2','#3b2420','chip'],'dirty-mint-chip':['#cfeac2','#3b2420','chunk'],'monster-cookie-dough':['#eccb98','#3f86d8','ball'],'moody-maple-bar':['#f3e3c6','#b05f22','swirl'],'banana-pudding-pie':['#ffe9a0','#cf8a35','chunk'],'sad-apple':['#d5e58c','#c08a4a','chunk'],'pumpkin-pie-pop-tart':['#f9e2b4','#d8691c','swirl'],'cookie-matcha':['#c3d68a','#2b2224','chunk'],'chocatella':['#74432e','#371a10','swirl']};
const SPOTS=[[38,38,20],[60,26,-15],[82,40,35],[50,50,-30],[72,54,10],[94,54,-20],[28,54,40]];
const draw=f=>{const [c,m,k]=LOOK[f.id]||['#ffd0dc','#7a4326','chip'];
 const mix=k==='swirl'?`<path d="M22 52q18-20 38-8t42-6M34 34q18-14 50 0M40 62q22-10 58-2" fill="none" stroke="${m}" stroke-width="5" stroke-linecap="round"/>`:SPOTS.map(([x,y,r])=>k==='ball'?`<circle cx="${x}" cy="${y}" r="5.5" fill="${m}"/>`:`<rect x="${x-(k==='chip'?2:6)}" y="${y-4}" width="${k==='chip'?4:12}" height="9" rx="2" fill="${m}" transform="rotate(${r} ${x} ${y})"/>`).join('');
 const d=(9.2-f.score)*2.2;// the lower the score, the deeper the frown
 return `<svg viewBox="0 0 120 160" aria-hidden="true"><ellipse cx="62" cy="152" rx="44" ry="6" fill="#3a1410" opacity=".16"/><path d="M13 68C7 34 32 12 60 12s53 22 47 56z" fill="${c}"/>${mix}<path d="M76 14c24 6 37 26 31 54H88c6-22 2-42-12-54z" fill="#3a1410" opacity=".1"/><path d="M28 44c3-12 11-19 21-22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/><path d="M16 66h88l-9 82q-1 5-6 5H31q-5 0-6-5z" fill="#fffaf2"/><path d="M19 90h82l-4.6 42H23.6z" fill="${c}"/><path d="M84 66h20l-9 82q-1 5-6 5H77z" fill="#3a1410" opacity=".1"/><rect x="11" y="61" width="98" height="11" rx="5.5" fill="#fffaf2"/><path d="M88 61h15.5a5.5 5.5 0 0 1 0 11H88z" fill="#3a1410" opacity=".1"/><path d="M24 70h13v12a6.5 6.5 0 0 1-13 0zM42 70h9v5a4.5 4.5 0 0 1-9 0z" fill="${c}"/><circle cx="60" cy="111" r="17" fill="#fffaf2"/><circle cx="54" cy="107" r="2.4" fill="#3a1410"/><circle cx="66" cy="107" r="2.4" fill="#3a1410"/><path d="M52 ${(116+d/3).toFixed(1)}Q60 ${(116-d).toFixed(1)} 68 ${(116+d/3).toFixed(1)}" fill="none" stroke="#3a1410" stroke-width="2.6" stroke-linecap="round"/></svg>`};
const pic=f=>fs.existsSync(`photos/${f.id}.webp`)?`<img src="photos/${f.id}.webp" alt="" width="440" height="440">`:draw(f);
const LAYER=s=>s>=10?['#d41f4a','#fff']:s>=9.5?['#ff7d95','#3a1410']:s>=9?['#ffa9b7','#3a1410']:s>=8.5?['#ffcdb8','#3a1410']:s>=8?['#ffe08f','#3a1410']:s>=7.5?['#fff0cc','#3a1410']:s>=7?['#cdebd3','#3a1410']:s>=6.5?['#9ad8c3','#3a1410']:s>=5.5?['#d9a377','#3a1410']:['#8a4a33','#fff'];
const DRIP=(()=>{let d='M0 0',x=0;const L=[30,14,48,20,36,10,26,52,16,40,22,12,44];for(let i=0;x<2400;i++){const w=34+(i*17)%30,h=L[i%13],r=w/2;d+=`V${h-4>r?h-r:h/2}q0 ${r} ${r} ${r}t${r}-${r}`;x+=w;d+=`V12q0-8 9-8t9 8`;x+=18}return d+'V0z'})();
// the winner gets its own layer, then one layer per half point
const groups=[];flavors.forEach((f,i)=>{const g=groups.at(-1);if(i>1&&g.band===band(f.score))g.list.push(f);else groups.push({band:band(f.score),list:[f]})});
const card=f=>`<li class="pint" id="${f.id}" data-score="${f.score}" data-c="${(LOOK[f.id]||['#ffd0dc','#7a4326']).slice(0,2)}"><button class="tap" type="button" aria-label="Sprinkle ${esc(f.name)}">${pic(f)}</button><div><p class="score">${show(f.score)}</p><h2>${esc(f.name)}</h2><p class="recipe">${esc(f.recipe)}</p>${f.review?`<p class="note">${esc(f.review)}</p>`:''}<details><summary>Ingredients</summary><p>${esc(f.ingredients)}</p></details></div></li>`;
const tiers=groups.map((g,i)=>{const [c,t]=LAYER(g.band);return `<section class="tier${i?'':' top'}" style="--c:${c};--t:${t}"><ol class="in pints">${g.list.map(card).join('')}</ol><svg class="drip" viewBox="0 0 2400 76" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><use href="#drip" fill="${c}"/></svg></section>`}).join('\n');
const [hc,ht]=LAYER(groups[0].band),desc=`The definitive list of Sadboy Creamery pints. Completely subjective.`;
fs.writeFileSync('index.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pint Sized Opinion</title><meta name="description" content="${desc}">
<link rel="canonical" href="https://pints.iteration.wtf/"><meta property="og:url" content="https://pints.iteration.wtf/"><meta property="og:title" content="Pint Sized Opinion"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta name="theme-color" content="${hc}">
<link rel="icon" type="image/svg+xml" href="mark.svg">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chango&family=Figtree:wght@400;600;700&display=swap">
<style>
*{box-sizing:border-box;min-width:0}
body{margin:0;background:${hc};color:#3a1410;color-scheme:light;font:16px/1.45 Figtree,system-ui,sans-serif;overflow-x:clip}
h1,.score,.top h2{font-family:Chango,'Arial Black',sans-serif;font-weight:400;line-height:1;text-wrap:balance}
h1,h2,p,ol{margin:0;padding:0}.in{max-width:1160px;margin:auto;padding:0 max(16px,4vw)}
header{color:${ht};padding-top:clamp(32px,5vw,64px)}h1{font-size:clamp(38px,8vw,84px)}header p{margin-top:14px;font-size:18px}
.tier{position:relative;padding:clamp(56px,7vw,84px) 0 28px;background:var(--c);color:var(--t)}.top{padding-top:24px}
.drip{position:absolute;left:0;top:100%;width:100%;height:54px;z-index:1;pointer-events:none;margin-top:-1px;display:block}
.pints{display:grid;grid-template-columns:1fr 1fr;gap:32px 48px;list-style:none}
.pint{display:grid;grid-template-columns:clamp(120px,17vw,200px) 1fr;gap:24px;align-items:center}
.tap{display:block;width:100%;padding:0;border:0;background:none;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.tap>*{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain}
.score{font-size:52px;letter-spacing:-.03em}h2{font-weight:700;font-size:21px;line-height:1.2;margin:8px 0 6px;text-wrap:balance}
.recipe{font-size:15px;line-height:1.35}.note{font-size:18px;margin-top:10px;white-space:pre-line;overflow-wrap:anywhere}
details{font-size:15px;margin-top:4px}summary{cursor:pointer;min-height:44px;display:inline-flex;align-items:center;text-decoration:underline;text-underline-offset:3px}
.top .pints{grid-template-columns:1fr}.top .pint{grid-template-columns:1fr minmax(0,460px);gap:48px}.top .tap{order:2}
.top .score{font-size:clamp(96px,16vw,190px)}.top h2{font-size:clamp(26px,3.6vw,42px);line-height:1.1;margin:16px 0 14px}.top .note{font-size:clamp(18px,2.1vw,24px);line-height:1.4;max-width:30em}
#pal{position:fixed;right:12px;bottom:12px;width:68px;z-index:3;pointer-events:none;filter:drop-shadow(0 2px 0 #3a141040)}#pal svg{display:block;width:100%;height:auto}#pal .ice{transition:fill .4s}#pal .tear{opacity:0}#pal.sad .tear{opacity:1}
.bit{position:fixed;left:0;top:0;width:5px;height:15px;border-radius:3px;z-index:4;pointer-events:none}
@media(prefers-reduced-motion:no-preference){.tap:hover>*{animation:wob .5s}.wob>.tap>*{animation:wob .5s 2}#pal.sad .tear{animation:tear 1.6s ease-in infinite}
@supports(animation-timeline:view()){.drip{transform-origin:top;animation:ooze linear both;animation-timeline:view();animation-range:entry 0% cover 45%}}}
@keyframes wob{25%{transform:rotate(-5deg)}50%{transform:rotate(4deg)}75%{transform:rotate(-2deg)}}@keyframes tear{from{transform:translateY(0);opacity:1}to{transform:translateY(22px);opacity:0}}@keyframes ooze{from{transform:scaleY(.15)}to{transform:scaleY(1)}}
footer{background:#3a1410;color:#ffe9d6;padding:92px 0 48px}footer p{margin-bottom:8px;max-width:65ch}footer h2{font:400 clamp(28px,4.5vw,48px)/1.05 Chango,'Arial Black',sans-serif;margin:0 0 14px}footer .love{font-size:20px;max-width:36em}.links{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;margin:24px 0 36px}.btn{background:#d41f4a;color:#fff;font-weight:700;text-decoration:none;border-radius:99px;padding:12px 24px}a{color:inherit;text-underline-offset:3px}
:focus-visible{outline:3px solid currentColor;outline-offset:3px;border-radius:4px}
@media(max-width:860px){.pints{grid-template-columns:1fr}}
@media(max-width:640px){#pal{right:auto;left:8px;width:58px;transition:opacity .3s}#pal.first{opacity:0}.pint{grid-template-columns:116px 1fr;gap:16px;align-items:start}.score{font-size:40px}h2{font-size:19px}.top .pint{grid-template-columns:1fr;gap:12px}.top .tap{order:0;width:min(100%,320px);margin:auto}}
</style></head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><path id="drip" d="${DRIP}"/></svg>
<header><div class="in"><h1>Pint Sized Opinion</h1><p>The definitive list of <a href="https://www.sadboycreamery.com/">Sadboy Creamery</a> pints. Completely subjective.</p></div></header>
<main>${tiers}</main>
<footer><div class="in"><h2>I love this shop</h2><p class="love">Every pint here is from Sadboy Creamery in Denver. I'm a big supporter, as you can tell from the ${flavors.length} flavors up there. ${flavors.at(-1).score>=7?'Nothing on this list scored below a 7, which tells you everything. ':''}Go get a pint.</p><p class="links"><a class="btn" href="https://www.sadboycreamery.com/">Visit Sadboy Creamery</a><a href="https://www.hotplate.com/sadboycreamery">Order a pint on Hotplate</a></p><p>Photos and ingredients are the shop's. Recipes can change, so check with them about allergies. This is a fan page and isn't affiliated with the shop.</p><p><a href="https://iteration.wtf/">iteration.wtf</a></p></div></footer>
<div id="pal" aria-hidden="true"><svg viewBox="0 0 120 156"><path class="ice" d="M13 68C7 34 32 12 60 12s53 22 47 56z" fill="#f8ead2"/><path d="M16 66h88l-9 82q-1 5-6 5H31q-5 0-6-5z" fill="#fffaf2"/><rect x="11" y="61" width="98" height="11" rx="5.5" fill="#fffaf2"/><circle cx="46" cy="100" r="5" fill="#3a1410"/><circle cx="74" cy="100" r="5" fill="#3a1410"/><path class="tear" d="M80 108q7 10 0 13-7-3 0-13z" fill="#4aa8e0"/><path class="mouth" fill="none" stroke="#3a1410" stroke-width="5" stroke-linecap="round"/></svg></div>
<script>
const all=[...document.querySelectorAll('.pint')],pal=document.getElementById('pal'),calm=matchMedia('(prefers-reduced-motion:reduce)');
// the pint in the corner feels whatever score is in the middle of the screen
function feel(){const mid=innerHeight/2,end=document.querySelector('footer').getBoundingClientRect().top<mid;
 const near=all.map(p=>{const b=p.getBoundingClientRect();return [Math.abs(b.top+b.height/2-mid),p]}).sort((a,b)=>a[0]-b[0])[0][1];
 const s=end?10:+near.dataset.score,d=Math.max(-10,Math.min(12,(8.6-s)*7.5));
 pal.querySelector('.mouth').setAttribute('d','M44 '+(124+d/3)+'Q60 '+(124-d)+' 76 '+(124+d/3));pal.querySelector('.ice').setAttribute('fill',end?'#f8ead2':near.dataset.c.split(',')[0]);pal.classList.toggle('sad',s<7.6);pal.classList.toggle('first',near===all[0])}
let queued=false;const soon=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;feel()})}};addEventListener('scroll',soon,{passive:true});addEventListener('resize',soon);feel();
function sprinkle(p){if(calm.matches)return;p.classList.remove('wob');void p.offsetWidth;p.classList.add('wob');
 const b=p.querySelector('.tap').getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/3,cs=[...p.dataset.c.split(','),'#ff4f8b','#ffd23f','#3fb8ff','#5fd38a','#fffaf2'];
 for(let i=0;i<36;i++){const e=document.createElement('i');e.className='bit';e.style.background=cs[i%cs.length];document.body.append(e);
  const dx=(Math.random()-.5)*b.width*2.2,up=60+Math.random()*160,t=Math.random()*360,at=(a,c,o)=>({transform:'translate('+(x+a)+'px,'+(y+c)+'px) rotate('+(t+a*3)+'deg)',opacity:o});
  e.animate([{...at(0,0,1),easing:'cubic-bezier(.2,.7,.4,1)'},{...at(dx*.6,-up,1),easing:'cubic-bezier(.5,0,.9,.6)'},at(dx,260,0)],{duration:1100+Math.random()*600}).onfinish=()=>e.remove()}}
for(const p of all)p.querySelector('.tap').onclick=()=>sprinkle(p);
</script>
</body></html>
`);
console.log(flavors.length+' flavors, '+fs.readdirSync('.').includes('photos')+' photos');
