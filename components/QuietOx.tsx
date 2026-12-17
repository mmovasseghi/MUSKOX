import { useEffect, useRef } from "react";
import { sculpt } from "./ox";

// Cache one still per page. Rasterize the same geometry in orthographic
// projection so the quiet version needs neither a GPU nor a photo.
let still:HTMLCanvasElement | undefined;
function renderStill(canvas:HTMLCanvasElement){
  const ctx=canvas.getContext("2d");
  if(!ctx)return;
  const {width:w,height:h}=canvas;
  const {body,hairs,motes,frost}=sculpt(true);
  const {position:p,normal:n,detail}=body.attributes;
  const index=body.index!.array;
  const frame=ctx.createImageData(w,h);
  const depth=new Float32Array(w*h).fill(-Infinity);
  const x=(i:number)=>w*.5+p.getX(i)*134;
  const y=(i:number)=>h*.47-p.getY(i)*134;
  // A z buffer keeps the tapering tips and interleaved locks in order.
  for(let j=0;j<index.length;j+=3){
    const a=index[j],b=index[j+1],c=index[j+2];
    const ax=x(a),ay=y(a),bx=x(b),by=y(b),cx=x(c),cy=y(c);
    const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
    if(Math.abs(det)<.001)continue;
    const left=Math.floor(Math.min(ax,bx,cx)),right=Math.ceil(Math.max(ax,bx,cx));
    const bottom=Math.ceil(Math.max(ay,by,cy));
    const kind=detail.getZ(a);
    for(let py=Math.floor(Math.min(ay,by,cy));py<=bottom;py++) for(let px=left;px<=right;px++){
      const i=py*w+px;
      const s=((by-cy)*(px-cx)+(cx-bx)*(py-cy))/det;
      const t=((cy-ay)*(px-cx)+(ax-cx)*(py-cy))/det;
      const r=1-s-t;
      if(s<0||t<0||r<0)continue;
      const z=p.getZ(a)*s+p.getZ(b)*t+p.getZ(c)*r;
      if(depth[i]>=z)continue;
      depth[i]=z;
      const nz=n.getZ(a)*s+n.getZ(b)*t+n.getZ(c)*r;
      const nx=(n.getX(a)*s+n.getX(b)*t+n.getX(c)*r)*Math.sign(nz);
      const ny=(n.getY(a)*s+n.getY(b)*t+n.getY(c)*r)*Math.sign(nz);
      const l=Math.max(0,ny*.8-nx*.49+.07);
      const rim=(1-Math.abs(nz))**3;
      const specular=Math.exp(-(((nx+.43)**2+(ny-.55)**2)*29));
      const u=detail.getX(a)*s+detail.getX(b)*t+detail.getX(c)*r;
      const gold=kind===1&&(Math.abs(u-.59)<.007||Math.abs(u-.625)<.003||Math.abs(u-.645)<.003);
      const reflectivity=kind===1?1.37:kind===3?.31:.55;
      const fill=Math.max(0,.7*nx+.38*ny);
      const shimmer=(l*l+rim+specular+.52*fill+ (kind===1 ? Math.max(0,u-.72)*1.47 : 0))*reflectivity;
      const offset=i*4;
      frame.data[offset]=gold?255:4+104*shimmer;
      frame.data[offset+1]=gold?177:15+168*shimmer;
      frame.data[offset+2]=gold?57:31+225*shimmer;
      frame.data[offset+3]=255;
    }
  }
  ctx.putImageData(frame,0,0);
  ctx.save();
  ctx.translate(w*.5,h*.47);
  ctx.globalCompositeOperation="destination-over";
  ctx.strokeStyle="#b5f6ff";
  ctx.shadowColor="#1eafff";
  ctx.shadowBlur=26;
  ctx.lineWidth=4;
  ctx.beginPath();
  ctx.arc(0,0,344,0,Math.PI*2);
  ctx.stroke();
  ctx.stroke();
  ctx.globalCompositeOperation="lighter";
  ctx.shadowBlur=0;
  ctx.fillStyle="#a0dfff";
  const stars=motes.attributes.position;
  for(let j=0;j<stars.count;j++){
    ctx.globalAlpha=.47*motes.attributes.seed.getX(j);
    ctx.fillRect(134*stars.getX(j),-134*stars.getY(j),1.5,1.5);
  }
  ctx.globalAlpha=1;
  ctx.fillStyle="#ffbe4c";
  ctx.shadowColor="#ff6200";
  ctx.shadowBlur=23;
  for(const side of [-1,1]){
    ctx.beginPath();
    ctx.ellipse(103*side,-30,25,10,-.32*side,0,Math.PI*2);
    ctx.fill();
    ctx.fill();
  }
  ctx.restore();
  body.dispose();hairs.dispose();motes.dispose();frost.dispose();
}

export default function QuietOx(){
  const canvas=useRef<HTMLCanvasElement>(null!);
  useEffect(()=>{
    if(!still){
      still=document.createElement("canvas");
      still.width=900;still.height=800;
      renderStill(still);
    }
    canvas.current.getContext("2d")?.drawImage(still,0,0);
  },[]);
  return <canvas className="effigy" ref={canvas} width="900" height="800"/>;
}
