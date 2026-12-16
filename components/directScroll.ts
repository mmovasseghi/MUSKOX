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
  function paint(_:number,ms:number){
    const delta = target-stage.current;
    if(!dirty && !delta) return;
    dirty=false;
    const dt = Math.min(ms,160)/1000;
    const limit = Math.max(1.23,Math.abs(delta)*3)*dt;
    const t = stage.current = reduced || Math.abs(delta)<.0005 ? target :
      stage.current+Math.sign(delta)*Math.min(limit,Math.abs(delta)*(1-Math.exp(-7.8*dt)));
    const next = Math.round(t);
    if(next!==active){active=next;select(next);}
    const phase=t%1;
    light.style.opacity = reduced?"0":String(Math.pow(Math.sin(phase*Math.PI),12)*.43);
    light.style.setProperty("--x",(28+phase*50)+"%");
    const y=window.scrollY;
    plates.forEach((plate,i)=>{
      const d=t-i, distance=Math.abs(d);
      const box=boxes[i];
      const visible=distance<.7;
      if(!visible && plate.style.visibility==="hidden") return;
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
      const fade=reduced?1:1-ease(.12,.43,distance);
      box.style.visibility=fade>0?"visible":"hidden";
      box.style.opacity=String(fade);
      box.style.transform=reduced?"":"translate3d(0,"+(pin-d*innerHeight*.28)+"px,0)";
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
  gsap.ticker.add(paint);
  return ()=>{trigger.kill();observer.disconnect();gsap.ticker.remove(paint);};
}
