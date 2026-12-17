import { useEffect, useRef } from "react";
import { sculpt } from "./ox";

// Project the same procedural coat onto a quiet 2D canvas when WebGL is
// unavailable or the viewer has requested reduced motion. No image URL.
export default function QuietOx(){
  const canvas=useRef<HTMLCanvasElement>(null!);
  useEffect(()=>{
    const ctx=canvas.current.getContext("2d");
    if(!ctx)return;
    const model=sculpt(true);
    ctx.clearRect(0,0,900,800);
    ctx.save();
    ctx.translate(450,393);
    ctx.scale(149,-149);
    ctx.fillStyle="#041020";
    ctx.beginPath();
    ctx.ellipse(0,.04,1.08,1.51,0,0,Math.PI*2);
    ctx.fill();
    ctx.globalCompositeOperation="lighter";
    ctx.lineWidth=.006;
    ctx.strokeStyle="#87dbff";
    const {position:p,grain}=model.lines.attributes;
    for(let i=0;i<p.count;i+=2){
      ctx.globalAlpha=Math.min(1,grain.getX(i)*.87);
      ctx.beginPath();
      ctx.moveTo(p.getX(i),p.getY(i));
      ctx.lineTo(p.getX(i+1),p.getY(i+1));
      ctx.stroke();
    }
    ctx.fillStyle="#aaecff";
    const stars=model.motes.attributes;
    for(let i=0;i<stars.position.count;i++){
      ctx.globalAlpha=Math.min(1,stars.grain.getX(i));
      ctx.fillRect(stars.position.getX(i),stars.position.getY(i),.011,.011);
    }
    ctx.globalAlpha=1;
    ctx.fillStyle="#f8feff";
    ctx.shadowColor="#33bcff";
    ctx.shadowBlur=24;
    for(const side of [-1,1]){
      ctx.beginPath();
      ctx.ellipse(.736*side,.476,.119,.05,.19*side,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
    Object.values(model).forEach(g=>g.dispose());
  },[]);
  return <canvas className="effigy" ref={canvas} width="900" height="800"/>;
}
