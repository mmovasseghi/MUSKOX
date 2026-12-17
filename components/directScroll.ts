import type { RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function ease(a:number, b:number, value:number) {
  const x = Math.max(0, Math.min(1, (value-a)/(b-a)));
  return x*x*(3-2*x);
}

// One reversible playhead for the camera, DOM, light, sound and atmosphere.
// Keep native scrolling and focus. Compensate the browser's movement while
// the lens catches up, including a change of direction mid-shot.
export function directScroll(stage:RefObject<number>, reduced:boolean, select:(i:number)=>void){
  gsap.registerPlugin(ScrollTrigger);
  const plates = Array.from(document.querySelectorAll<HTMLElement>(".plate"));
  const light = document.querySelector<HTMLElement>(".exposure")!;
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
  const boxes = sections.map(s=>s.firstElementChild as HTMLElement);
  const rows = boxes.map(el=>Array.from(el.children) as HTMLElement[]);
  let offsets:number[] = [], heights:number[] = [], target=0, active=-1, dirty=true;
  function scroll(){
    const y = window.scrollY;
    const i = Math.max(0,offsets.findLastIndex(o=>o<=y+1));
    const span = Math.min(innerHeight,heights[i]);
    target = Math.min(sections.length-1,i+Math.max(0,(y-offsets[i]-heights[i]+span)/span));
    dirty = true;
  }
  function measure(){
    offsets = sections.map(s=>s.offsetTop);
    heights = sections.map(s=>s.offsetHeight);
    scroll();
  }
  // Accelerate into a shot, cruise through its centre, ease out without
  // overshoot. Retain velocity through interrupted or reversed gestures.
  let speed=0;
  function paint(_:number,ms:number){
    const delta = target-stage.current;
    if(!dirty && !delta) return;
    dirty=false;
    const dt = Math.min(ms,100)/1000;
    const gap=Math.abs(delta);
    const cruise=.59+Math.max(0,gap-1)*1.9;
    const desired=Math.sign(delta)*Math.min(cruise,gap*4.25);
    speed+=(desired-speed)*(1-Math.exp(-dt*8.3));
    const step=speed*dt;
    const settle=reduced||gap<.0004||(step*delta>0&&Math.abs(step)>=gap);
    const t=stage.current=settle?target:Math.max(0,Math.min(6,stage.current+step));
    if(settle)speed=0;
    const next = Math.round(t);
    if(next!==active){active=next;select(next);}
    const phase=t%1;
    light.style.opacity = reduced?"0":String(Math.pow(Math.sin(phase*Math.PI),10)*.33);
    light.style.setProperty("--x",(28+phase*50)+"%");
    const y=window.scrollY;
    plates.forEach((plate,i)=>{
      const d=t-i, distance=Math.abs(d);
      const box=boxes[i];
      const visible=distance<.7;
      if(!visible && plate.style.visibility==="hidden") return;
      sections[i].classList.toggle("is-near",visible);
      plate.style.visibility=visible?"visible":"hidden";
      box.style.visibility=visible?"visible":"hidden";
      if(!visible) return;
      const enter=ease(0,.7,-d), leave=ease(0,.7,d);
      plate.style.opacity=String(reduced?Number(i===active):1-ease(.29,.68,distance));
      const bank=[-3,5,-9,3,12,-6,0][i];
      const zoom=1+leave*[.74,.9,.56,.86,1,.67,0][i]+enter*.44;
      plate.style.transform=reduced?"":"scale("+zoom+") rotate("+(bank*(leave-enter))+"deg)";
      const shift= Math.max(0,Math.min(heights[i]-innerHeight,y-offsets[i]));
      const pin=y-offsets[i]-shift;
      const fade=reduced?1:1-ease(.102,.455,distance);
      box.style.visibility=fade>0?"visible":"hidden";
      box.style.opacity=String(fade);
      box.style.transform=reduced?"":"translate3d(0,"+(pin-d*innerHeight*.19)+"px,0)";
      box.style.filter=fade===1||!fade?"":"blur("+((1-fade)*10)+"px)";
      if(i>0) rows[i].forEach((row,j)=>{
        const delayed=ease(.04,.47, distance*(1+j*.21));
        row.style.transform=reduced?"":"translate3d("+(-delayed*55)+"px,"+(-Math.sign(d)*delayed*42)+"px,0)";
      });
    });
  }
  measure();
  stage.current=target;
  paint(0,0);
  const trigger=ScrollTrigger.create({start:0,end:"max",onUpdate:scroll,onRefresh:measure});
  const observer=new ResizeObserver(measure);
  sections.forEach(s=>observer.observe(s));
  // Help a deliberate short swipe finish a chapter on mobile browsers
  // whose native snap would return to its origin. Keep pinch zoom, long
  // scrollable sections, dialogs and reduced motion native.
  let start:Touch|undefined,from=0;
  function begin(e:TouchEvent){
    start=!reduced&&e.touches.length===1&&!document.querySelector("dialog[open]")?e.touches[0]:undefined;
    from=Math.round(target);
  }
  function finish(e:TouchEvent){
    if(!start||e.touches.length||Math.abs(heights[from]-innerHeight)>4)return;
    const end=e.changedTouches[0],dy=start.clientY-end.clientY;
    if(Math.abs(dy)<49||Math.abs(dy)<1.35*Math.abs(start.clientX-end.clientX))return;
    const dest=from+Math.sign(dy);
    if(!sections[dest]||Math.abs(target-from)>.55)return;
    sections[dest].scrollIntoView({behavior:"smooth"});
  }
  window.addEventListener("touchstart",begin,{passive:true});
  window.addEventListener("touchend",finish,{passive:true});
  gsap.ticker.add(paint);
  return ()=>{window.removeEventListener("touchstart",begin);window.removeEventListener("touchend",finish);trigger.kill();observer.disconnect();gsap.ticker.remove(paint);};
}
