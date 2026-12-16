import { createFallback } from './fallback2d.js';
const body=document.body,sections=[...document.querySelectorAll('.chapter')];
const ticks=[...document.querySelectorAll('#side-ticks span')];
const count=document.getElementById('scene-num'),tag=document.getElementById('scene-tag'),bar=document.getElementById('progress-bar');
const menuButton=document.getElementById('menu-toggle'),menu=document.getElementById('full-menu');
const cursor=document.getElementById('cursor-glow'),langButton=document.getElementById('lang');
const stageLabels=['AWAKENING','THE BEAST','THE ORIGIN','THE MIND','THE CREATION','THE VAULT','THE FUTURE'];
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
const pointer={x:0,y:0};let world=null,lastStage=0,active=-1,frame=0,lang='en';
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function getStage(){let y=window.scrollY;let k=0;while(k<sections.length-1&&y>=sections[k+1].offsetTop)k++;
 let next=sections[Math.min(k+1,sections.length-1)].offsetTop;
 let width=Math.max(1,next-sections[k].offsetTop);return clamp(k+(k===sections.length-1?0:(y-sections[k].offsetTop)/width),0,6)
}
function refreshUI(stage){
 const index=clamp(Math.round(stage),0,6);
 if(index!==active){active=index;body.dataset.scene=String(index);count.textContent=String(index+1).padStart(2,'0');tag.textContent=String(index+1).padStart(2,'0')+' — '+stageLabels[index];
  sections.forEach((s,i)=>s.classList.toggle('active',i===index));ticks.forEach((tick,i)=>tick.classList.toggle('on',i===index));
 }
 const fraction=window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
 bar.style.height=(fraction*100).toFixed(2)+'%';
}
function tick(){const stage=getStage();lastStage+=(stage-lastStage)*(reduce.matches?1:.085);refreshUI(stage);
 try{world?.animate(lastStage,pointer,!reduce.matches)}catch(error){console.error('MUSKOX WebGL runtime fallback',error);body.classList.remove('webgl-ready');body.classList.add('cinema-lite');world=createFallback(document.getElementById('world-canvas'));document.getElementById('fallback-note').hidden=true}
 requestAnimationFrame(tick)}
async function init3D(){try{
 const canvas=document.getElementById('world-canvas');const gl=canvas.getContext('webgl2',{antialias:innerWidth>800,alpha:true,depth:true});
 if(!gl)throw Error('WebGL2 not available');
 const {createWorld}=await import('./world.js');world=createWorld(canvas);body.classList.add('webgl-ready');
 }catch(error){console.info('Static arctic fallback:',error.message);window.__muskoxWebglError=String(error.stack||error);body.classList.remove('webgl-ready');const note=document.getElementById('fallback-note');note.textContent='PREVIEW GPU: '+String(error.message||error);note.hidden=true;world=createFallback(document.getElementById('world-canvas'));body.classList.add('cinema-lite');}
 finally{body.classList.remove('loading');refreshUI(getStage());requestAnimationFrame(tick)}
}
function setMenu(open){body.classList.toggle('menu-open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close chapters':'Open chapters');menu.setAttribute('aria-hidden',String(!open));}
menuButton.addEventListener('click',()=>setMenu(!body.classList.contains('menu-open')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
window.addEventListener('pointermove',e=>{pointer.x=clamp(e.clientX/innerWidth*2-1,-1,1);pointer.y=clamp(e.clientY/innerHeight*2-1,-1,1);cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'}, {passive:true});
for(const el of document.querySelectorAll('.magnetic')){
 el.addEventListener('pointermove',e=>{if(reduce.matches||matchMedia('(pointer:coarse)').matches)return;const b=el.getBoundingClientRect();let dx=(e.clientX-(b.left+b.width/2))/b.width,dy=(e.clientY-(b.top+b.height/2))/b.height;el.style.transform=`translate(${dx*9}px,${dy*7}px)`});
 el.addEventListener('pointerleave',()=>el.style.transform='');
}
const localized={
 en:{hero:'Not a page. Not a résumé.<br />Enter an entirely different world.',enter:'SCROLL TO ENTER THE WORLD',beast:'Unshaken in the storm. Gentle by choice. Unstoppable when it matters.',origin:'It began with curiosity. Then came the obsession to build things that actually work — completely.',mind:'From the first spark to the last detail. Every piece belongs to a larger whole.',creation:'Engineering systems beyond the surface. Architecture, logic and creation — from zero to the whole.',vault:'Knowledge has no final form. The pursuit never stops.',contact:'LET’S CREATE THE IMPOSSIBLE'},
 fa:{hero:'این فقط یک سایت شخصی نیست.<br />جهانی است که باید تجربه‌اش کنی.',enter:'برای ورود به جهان اسکرول کن',beast:'استوار در طوفان. مهربان از روی انتخاب. توقف‌ناپذیر وقتی لازم باشد.',origin:'همه‌چیز از کنجکاوی شروع شد؛ و به وسواس ساختن سیستم‌هایی رسید که واقعاً کامل کار می‌کنند.',mind:'از اولین جرقه تا آخرین جزئیات. هر قطعه بخشی از یک کل بزرگ‌تر است.',creation:'معماری و ساخت سیستم‌هایی فراتر از ظاهر؛ از صفر تا تمام جهان.',vault:'دانش هیچ شکل نهایی ندارد. مسیر رشد هرگز متوقف نمی‌شود.',contact:'بیایید ناممکن را خلق کنیم.'}
};
function applyLanguage(l){lang=l;document.documentElement.lang=l;body.classList.toggle('fa-mode',l==='fa');langButton.setAttribute('aria-label',l==='en'?'Switch to Persian':'Switch to English');langButton.querySelector('span:first-child').style.color=l==='en'?'#fff':'#87a6b9';langButton.querySelector('span:last-child').style.color=l==='fa'?'#fff':'#87a6b9';
 const t=localized[l];const pairs=[['.hero-sub','hero'],['#beast .chapter-description p:first-child','beast'],['#journey .chapter-description','origin'],['#mind .chapter-description','mind'],['#weswap .chapter-description','creation'],['#vault .chapter-description','vault']];
 for(const [sel,key] of pairs){const node=document.querySelector(sel);if(node){node.innerHTML=t[key];node.dir=l==='fa'?'rtl':'ltr';node.lang=l;}}
 document.querySelector('.explore-cta span:nth-child(2)').textContent=t.enter;
 document.querySelector('.finale-email span').textContent=t.contact;
}
langButton.addEventListener('click',()=>applyLanguage(lang==='en'?'fa':'en'));
window.addEventListener('resize',()=>{world?.resize()},{passive:true});
// Start the original experience immediately; no artificial loading wall.
init3D();
