import type { RefObject } from "react";
import { gsap } from "gsap";
import { dragPreview, travelProgress, travelSeconds } from "./touchMotion";
import { advanceReveal, landing, smooth } from "./choreography";

function ease(a:number, b:number, value:number) {
  const x = Math.max(0, Math.min(1, (value-a)/(b-a)));
  return x*x*(3-2*x);
}

export function directScroll(stage:RefObject<number>, reveal:RefObject<number>, reduced:boolean, select:(i:number)=>void){
  const plates = Array.from(document.querySelectorAll<HTMLElement>(".plate"));
  const light = document.querySelector<HTMLElement>(".exposure")!;
  const shade = document.querySelector<HTMLElement>(".chapter-shade")!;
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
  const boxes = sections.map(s=>s.firstElementChild as HTMLElement);
  const rows = boxes.map(el=>Array.from(el.children) as HTMLElement[]);
  const last=sections.length-1;
  const root=document.documentElement;
  const touch=matchMedia("(any-pointer: coarse)");
  let offsets:number[]=[], heights:number[]=[], height=0;
  let target=0, active=-1, dirty=true, paged=false, y=0;
  let flight:{from:number,to:number,elapsed:number,duration:number,opening:boolean}|undefined;
  let drag:{id:number,x:number,y:number,origin:number,from:number,dy:number}|undefined;
  let suppressClickUntil=0;
  function preventSwipeClick(e:MouseEvent){
    if(e.detail && performance.now()<suppressClickUntil){
      e.preventDefault();
      e.stopPropagation();
    }
  }
  function scroll(){
    y=window.scrollY;
    const i=Math.max(0,offsets.findLastIndex(o=>o<=y+1));
    const span=Math.min(height,heights[i]);
    target=Math.min(last,i+Math.max(0,(y-offsets[i]-heights[i]+span)/span));
    dirty=true;
  }
  function measure(){
    height=innerHeight;
    offsets=sections.map(s=>s.offsetTop);
    heights=sections.map(s=>s.offsetHeight);
    paged=!reduced && touch.matches && heights.every(h=>Math.abs(h-height)<=2);
    if(!paged)flight=undefined;
    root.classList.toggle("paged",paged);
    drag=undefined;
    scroll();
  }

  // One driver per gesture. Leave pinch zoom, tall content and dialogs native.
  function begin(e:PointerEvent){
    suppressClickUntil=0;
    if(!e.isPrimary){drag=undefined;return;}
    if(!paged||e.pointerType!=="touch"||root.querySelector("dialog[open]")||
      (window.visualViewport?.scale??1)>1||!(e.target instanceof Element)||!e.target.closest("main"))return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,from:Math.round(target),origin:stage.current,dy:0};
  }
  function move(e:PointerEvent){
    if(!drag||drag.id!==e.pointerId)return;
    const dy=drag.y-e.clientY;
    if(!drag.dy){
      if(Math.abs(dy)<5||Math.abs(dy)<Math.abs(drag.x-e.clientX))return;
      drag.origin=stage.current;
    }
    drag.dy=dy;
    dirty=true;
  }
  function finish(e:PointerEvent){
    if(!drag||drag.id!==e.pointerId)return;
    const {from,x,y}=drag;
    const dy=y-e.clientY;
    drag=undefined;
    if(Math.abs(dy)>10)suppressClickUntil=performance.now()+400;
    if(e.type==="pointercancel"||Math.abs(dy)<Math.max(Math.min(42,height*.06),Math.abs(x-e.clientX)))return;
    const dest=Math.min(last,Math.max(0,from+Math.sign(dy)));
    window.scrollTo({top:offsets[dest],behavior:"instant"});
    scroll();
    lastTick=performance.now();
    paint();
  }

  let speed=0, lastTick=performance.now();
  function paint(){
    // The ticker smooths long stalls to a nominal frame. Track elapsed time
    // separately so a slow GPU doesn't stretch a short gesture into seconds.
    const now=performance.now();
    const dt=Math.min(now-lastTick,350)/1000;
    lastTick=now;
    const delta=target-stage.current;
    if(!dirty && !delta && !drag?.dy && reveal.current===1)return;
    dirty=false;
    const gap=Math.abs(delta);
    let t=stage.current;
    if(paged && drag?.dy){
      flight=undefined;
      const progress=dragPreview(drag.dy,height);
      const aim=Math.min(last,Math.max(0,drag.origin+progress));
      // Interpolate sparse touch samples without delaying the first response.
      if(Math.abs(aim-t)<.0001 && reveal.current===1)return;
      t+=(aim-t)*(1-Math.exp(-dt*32));
      speed=0;
    }else if(paged && !gap){
      flight=undefined;
    }else if(paged){
      // Retarget from the current pose, never queue or lock out new input.
      if(!flight||flight.to!==target){
        const opening=gap>.3 && gap<=1;
        flight={from:t,to:target,elapsed:0,duration:travelSeconds(gap),opening};
      }else{
        // Don't jump across the entire camera move on a missed frame.
        flight.elapsed+=flight.opening?Math.min(dt,.07):dt;
      }
      const progress=travelProgress(flight.elapsed,flight.duration,flight.opening);
      t=flight.from+(flight.to-flight.from)*progress;
      if(progress===1){t=target;flight=undefined;}
    }else{
      // Integrate in short steps to keep reversals stable on missed frames.
      const steps=Math.max(1,Math.ceil(dt*30)), slice=dt/steps;
      for(let j=0;j<steps;j++){
        const remaining=target-t, distance=Math.abs(remaining);
        const cruise=.59+Math.max(0,distance-1)*1.9;
        const desired=Math.sign(remaining)*Math.min(cruise,distance*4.25);
        speed+=(desired-speed)*(1-Math.exp(-slice*8.3));
        const step=speed*slice;
        if(reduced||distance<.0004||(step*remaining>0&&Math.abs(step)>=distance)){
          t=target;
          speed=0;
          break;
        }
        t=Math.max(0,Math.min(last,t+step));
      }
    }
    stage.current=t;
    const next=Math.round(t);
    if(next!==active){
      reveal.current=active===-1||reduced?1:0;
      active=next;
      select(next);
    }
    // Pass intermediate chapters without starting a partial assembly on
    // menu jumps or fast successive swipes.
    if(next===Math.round(target))reveal.current=advanceReveal(reveal.current,t,dt);
    const build=reveal.current;
    const phase=t%1;
    if(t<=1||shade.style.opacity!=="1")shade.style.opacity=String(reduced?Number(next>0):ease(.12,.79,t));
    const opening=touch.matches;
    const travel=smooth((Math.abs(t-next)-landing)/(.5-landing));
    light.style.opacity=reduced?"0":String(travel*travel*(opening?.17:.21));
    light.style.transform="translate3d("+((phase-.5)*30)+"%,0,0)";
    plates.forEach((plate,i)=>{
      const d=t-i, distance=Math.abs(d), box=boxes[i];
      const visible=distance<.7;
      if(!visible && plate.style.visibility==="hidden")return;
      sections[i].classList.toggle("is-near",visible);
      plate.style.visibility=visible?"visible":"hidden";
      if(!visible){box.style.visibility="hidden";return;}
      const entering=i===active&&build<1;
      const enter=smooth((-d-.04)/.66), leave=smooth((d-.04)/.66);
      plate.style.opacity=String(reduced?Number(i===active):1-ease(.29,.68,distance));
      const bank=[-3,5,-9,3,12,-6,0][i];
      const zoom=opening?1+leave*(i===0?.45:.36)+enter*.28:1+leave*[.74,.9,.56,.86,1,.67,0][i]+enter*.44;
      const focus=entering&&i===0?1-smooth(build):0;
      plate.style.transform=reduced?"":"scale("+(zoom+focus*.12)+") rotate("+(bank*(leave-enter)*.65)+"deg)";
      const shift=Math.max(0,Math.min(heights[i]-height,y-offsets[i]));
      const pin=y-offsets[i]-shift;
      const arrival=entering?smooth((build-.1)/.6):1;
      const fade=reduced?1:arrival*(1-ease(.102,.455,distance));
      box.style.visibility=fade>0?"visible":"hidden";
      box.style.opacity=String(fade);
      box.style.transform=reduced?"":"translate3d(0,"+(pin-d*height*(opening?.082:.19))+"px,0)";
      box.style.filter=touch.matches||fade===1||!fade?"":"blur("+((1-fade)*10)+"px)";
      if(i>0)rows[i].forEach((row,j)=>{
        const stagger=entering?1-smooth((build-.12-j*.055)/.48):0;
        const delayed=Math.max(stagger,ease(.04,.47,distance*(1+j*.21)));
        const x=opening?12:55, rise=opening?15:42;
        row.style.opacity=String(1-stagger);
        row.style.transform=reduced?"":"translate3d("+(-delayed*x)+"px,"+((entering?1:-Math.sign(d))*delayed*rise)+"px,0)";
      });
    });
  }
  measure();
  stage.current=target;
  paint();
  const observer=new ResizeObserver(measure);
  sections.forEach(s=>observer.observe(s));
  const events={pointerdown:begin,pointermove:move,pointerup:finish,pointercancel:finish,scroll,resize:measure};
  const controller=new AbortController();
  for(const [type,handler] of Object.entries(events)){
    window.addEventListener(type,handler as EventListener,{passive:true,signal:controller.signal});
  }
  window.addEventListener("click",preventSwipeClick,{capture:true,signal:controller.signal});
  gsap.ticker.add(paint);
  return ()=>{
    controller.abort();
    root.classList.remove("paged");
    observer.disconnect();
    gsap.ticker.remove(paint);
  };
}
