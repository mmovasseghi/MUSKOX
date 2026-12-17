import { useEffect, useRef } from "react";

// Paint the static light field once. On a phone the rotating CSS mask and
// repeating gradients otherwise have to be rasterized at full screen DPR.
export function InstinctSky(){
  const sky=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=sky.current!;
    const portrait=matchMedia("(max-aspect-ratio: 1/1)");
    function prepare(){
      if(!portrait.matches||canvas.dataset.ready)return;
      const ctx=canvas.getContext("2d");
      if(!ctx)return;
      const {width:w,height:h}=canvas;
      const night=ctx.createLinearGradient(0,0,w*.22,h);
      night.addColorStop(0,"#020c19");
      night.addColorStop(.58,"#071627");
      night.addColorStop(1,"#030917");
      ctx.fillStyle=night;
      ctx.fillRect(0,0,w,h);
      ctx.save();
      ctx.translate(w*.5,h*.44);
      ctx.scale(w*.52,h*.48);
      const glow=ctx.createRadialGradient(0,0,0,0,0,1);
      glow.addColorStop(0,"#365e86");
      glow.addColorStop(.38,"#0e3553");
      glow.addColorStop(.7,"#061932");
      glow.addColorStop(1,"#06193200");
      ctx.fillStyle=glow;
      ctx.fillRect(-1,-1,2,2);
      ctx.restore();
      const rays=ctx.createLinearGradient(0,0,w,h*.28);
      for(let i=0;i<7;i++){
        rays.addColorStop(i/7,"#73cfff00");
        rays.addColorStop((i+.65)/7,"#73cfff0d");
      }
      rays.addColorStop(1,"#73cfff00");
      ctx.fillStyle=rays;
      ctx.fillRect(0,0,w,h);
      const fade=ctx.createLinearGradient(0,h*.6,0,h);
      fade.addColorStop(0,"black");
      fade.addColorStop(1,"transparent");
      ctx.globalCompositeOperation="destination-in";
      ctx.fillStyle=fade;
      ctx.fillRect(0,0,w,h);
      canvas.dataset.ready="true";
    }
    prepare();
    portrait.addEventListener("change",prepare);
    return ()=>portrait.removeEventListener("change",prepare);
  },[]);
  return <div className="plate instinct"><canvas ref={sky} width="320" height="448"/></div>;
}
