/** Cinematic Canvas2D fallback: original illustrated Arctic world; never a blank screen. */
const cap=(v,a,b)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
const hash=i=>{const x=Math.sin(i*183.72+21.8)*43758.5453;return x-Math.floor(x)};
function oval(ctx,x,y,rx,ry,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()}
function horns(ctx,s){ctx.save();ctx.scale(s,1);ctx.beginPath();ctx.moveTo(50,-5);ctx.bezierCurveTo(107,-50,135,5,182,-54);ctx.bezierCurveTo(169,-13,163,22,120,30);ctx.bezierCurveTo(91,35,83,-6,49,20);ctx.closePath();let g=ctx.createLinearGradient(20,-70,170,50);g.addColorStop(0,'#d9e8e7');g.addColorStop(.3,'#547180');g.addColorStop(.7,'#a6c2ce');g.addColorStop(1,'#ebf4ef');ctx.fillStyle=g;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(211,238,241,.5)';ctx.stroke();ctx.restore()}
function ox(ctx,x,y,scale,t){
 ctx.save();ctx.translate(x,y+Math.sin(t*1.0)*3);ctx.scale(scale,scale);
 // Atmospheric breath and ground shadow
 const fog=ctx.createRadialGradient(25,6,0,65,6,160);fog.addColorStop(0,'rgba(153,219,226,.13)');fog.addColorStop(1,'rgba(153,219,226,0)');oval(ctx,95,6,170,35,'rgba(4,17,27,.5)');
 for(let i=0;i<6;i++){let px=175+i*16+(t*22)%110;oval(ctx,px,-62-i*3,13+i*2,7+i,'rgba(215,240,240,'+(0.10-i*.013)+')')}
 // Legs / hoof silhouette
 for(let side of [-1,1])for(let j of [-1,1]){
  let xx=j*77+side*28;ctx.save();ctx.translate(xx,-20);ctx.rotate(side*.05+Math.sin(t*1.2+j+side)*.015);
  ctx.fillStyle='#17222b';ctx.beginPath();ctx.moveTo(-22,-67);ctx.lineTo(21,-67);ctx.lineTo(18,13);ctx.lineTo(22,48);ctx.lineTo(-27,48);ctx.lineTo(-15,10);ctx.closePath();ctx.fill();ctx.fillStyle='#07151c';ctx.fillRect(-29,38,53,13);ctx.restore()
 }
 let body=ctx.createRadialGradient(-60,-172,20,0,-100,200);body.addColorStop(0,'#736963');body.addColorStop(.28,'#33363a');body.addColorStop(.8,'#111e26');body.addColorStop(1,'#05131b');
 oval(ctx,-5,-116,167,111,body);oval(ctx,-70,-170,107,120,body);
 // Fur mantle is authored from hundreds of strokes, not a stock image
 for(let i=0;i<300;i++){
  let a=hash(i*27)*Math.PI*2,rr=Math.sqrt(hash(i*11+8));let px=-14+145*Math.cos(a)*rr,py=-112+93*Math.sin(a)*rr;
  let fade=Math.max(0,1-(rr-.55)*.8);ctx.strokeStyle=i%5===0?`rgba(171,164,149,${.17*fade})`:`rgba(19,15,16,${.36*fade})`;
  ctx.lineWidth=.6+hash(i+1)*3;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+Math.sin(t*.6+i*.02)*1.7,py+12+hash(i+4)*24);ctx.stroke()
 }
 // Bust / head
 oval(ctx,110,-108,75,85,'#1f2930');oval(ctx,143,-75,54,39,'#374348');oval(ctx,157,-67,25,17,'#17242a');
 horns(ctx,1);horns(ctx,-1);
 oval(ctx,154,-120,8,7,'#071117');oval(ctx,156,-122,2.4,2.2,'#e0f4f5');
 ctx.restore()
}
function mountain(ctx,W,H,offset,level,t){
 const l=level; const base=H*(.64+l*.10);const amp=H*(.20-l*.047);
 const col=['#203d51','#183346','#102637'][l];
 const step=30;ctx.beginPath();ctx.moveTo(-70,H);
 for(let x=-70;x<W+70;x+=step){const xx=(x+offset*.3*l)/W;const peak=Math.pow(Math.abs(Math.sin(xx*11.5+l*8)*Math.sin(xx*6.9+l*3)),1.9)+Math.pow(Math.abs(Math.sin(xx*18.5+l*10)),6)*.37;const y=base-amp*(.12+peak);
  ctx.lineTo(x,y);
 }ctx.lineTo(W+70,H);ctx.closePath();ctx.fillStyle=col;ctx.fill();
 ctx.strokeStyle='rgba(184,226,239,'+(.18-l*.038)+')';ctx.lineWidth=.7;ctx.stroke();
}
export function createFallback(canvas){
 // WebGL context may already own canvas, so replace it with a pristine 2D surface.
 const replacement=document.createElement('canvas');replacement.id='world-canvas';canvas.replaceWith(replacement);
 const ctx=replacement.getContext('2d',{alpha:false});
 if(!ctx)return {animate:()=>{},resize:()=>{},dispose:()=>{}};
 const emblem=new Image();emblem.src='assets/muskox-emblem.webp';
 const p={stage:0,pointer:{x:0,y:0},time:0,motion:true};let width=0,height=0,dpr=1;
 const snow=Array.from({length:160},(_,i)=>({x:hash(i*3+2),y:hash(i*19+3),z:.3+hash(i*7+5)*1.5,r:.5+hash(i*17+6)*2.3}));
 function resize(){width=Math.max(320,innerWidth);height=Math.max(320,innerHeight);dpr=Math.min(devicePixelRatio||1,1.55);replacement.width=Math.round(width*dpr);replacement.height=Math.round(height*dpr);replacement.style.width=width+'px';replacement.style.height=height+'px'}
 let last=0,accum=0;
 function render(ms){requestAnimationFrame(render);const dt=Math.min(.05,(ms-last)/1000||.016);last=ms;if(width!==innerWidth||height!==innerHeight)resize();if(dt<.005)return;
  if(p.motion)accum+=dt;const t=accum;const W=width,H=height;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  let stage=p.stage;const scene=Math.min(6,Math.max(0,Math.round(stage)));const shift=stage*56+p.pointer.x*9;
  let sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#020c19');sky.addColorStop(.53,'#174363');sky.addColorStop(1,'#0a1c2b');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  // moon & glow
  const moonX=W*.74-shift*.14,moonY=H*.28;const glow=ctx.createRadialGradient(moonX,moonY,3,moonX,moonY,W*.31);glow.addColorStop(0,'rgba(212,233,248,.39)');glow.addColorStop(.16,'rgba(92,164,205,.18)');glow.addColorStop(1,'rgba(31,79,118,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
  oval(ctx,moonX,moonY,W*.032,W*.032,'rgba(210,232,243,.68)');
  // storm curls, subtly move; never fluorescent ribbons
  ctx.save();ctx.globalAlpha=.075;ctx.filter='blur(30px)';for(let i=0;i<7;i++){
    let x=W*(i/5-.1)+Math.sin(t*.04+i)*90-shift*.3,y=H*(.12+i%3*.13);
    oval(ctx,x,y,W*.28,H*.035,'#a7d7ea');
  }ctx.restore();
  for(let i=0;i<90;i++){ctx.fillStyle='rgba(229,248,255,'+(.13+hash(i*31)*.4)+')';const x=(hash(i*7)*W-shift*.12+W)%W,y=hash(i*11+8)*H*.64;ctx.fillRect(x,y,.4+hash(i*23)*1.3,.4+hash(i*23)*1.3)}
  // massed open mountains with different parallax, not tunnel walls
  mountain(ctx,W,H,shift,0,t);mountain(ctx,W,H,shift,1,t);mountain(ctx,W,H,shift,2,t);
  let ice=ctx.createLinearGradient(0,H*.72,0,H);ice.addColorStop(0,'rgba(88,131,157,.20)');ice.addColorStop(.7,'rgba(11,29,45,.76)');ice.addColorStop(1,'#051320');ctx.fillStyle=ice;ctx.fillRect(0,H*.72,W,H*.28);
  ctx.save();ctx.translate(p.pointer.x*10,-p.pointer.y*4);
  // Signature asset and custom creature/kinetic sculpture change across chapters
  const x=W*(W<800?.54:.7), y=H*.53,scale=Math.min(W/1120,H/720);
  if(scene===0||scene===6){
    if(emblem.complete&&emblem.naturalWidth){
      const size=Math.min(W*.51,H*.68),pulse=1+Math.sin(t*.6)*.014;
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*.14)*.02);ctx.shadowColor='rgba(74,200,250,.55)';ctx.shadowBlur=45;ctx.globalAlpha=.85;
      ctx.drawImage(emblem,-size*pulse/2,-size*pulse*.55/2,size*pulse,size*pulse*.55);ctx.restore();
    }
  }
  if(scene===1){ox(ctx,x-20*scale,H*.83,Math.max(.55,scale*1.12),t)}
  if(scene===2){for(let i=0;i<7;i++){let px=x+(i-3)*scale*72;ctx.save();ctx.translate(px,H*.83);ctx.scale(scale,scale);let up=Math.sin(t*.7+i)*9;ctx.fillStyle='#274962';ctx.fillRect(-17,-(130+i%3*20)-up,34,130+i%3*20+up);ctx.fillStyle='#9bd2e6';ctx.fillRect(-15,-(130+i%3*20)-up,2,130+i%3*20);ctx.restore()}}
  if(scene===3||scene===4){ctx.save();ctx.translate(x,y);ctx.strokeStyle='rgba(132,220,254,.8)';ctx.shadowColor='#21aee5';ctx.shadowBlur=17;
    for(let i=0;i<8;i++){let rr=scale*(85+i*24);ctx.save();ctx.rotate(t*(i%2?-.08:.065)+i*.32);ctx.scale(1,.38+i*.02);ctx.lineWidth=1.6+i%3;ctx.beginPath();ctx.arc(0,0,rr,.05,6.05);ctx.stroke();ctx.restore()}
    let sphere=ctx.createRadialGradient(-scale*25,-scale*30,0,0,0,scale*94);sphere.addColorStop(0,'#bde9f4');sphere.addColorStop(.2,'#377f9e');sphere.addColorStop(.72,'#0b3452');sphere.addColorStop(1,'#031b29');oval(ctx,0,0,scale*80,scale*80,sphere);ctx.restore()}
  if(scene===5){ctx.save();ctx.translate(x,y);for(let i=0;i<2;i++){let ox=i===0?-1:1;ctx.save();ctx.translate(ox*110*scale,Math.sin(t*.8+i)*9);ctx.scale(scale,scale);ctx.shadowBlur=28;ctx.shadowColor=i?'#5275c9':'#d8a45c';ctx.fillStyle='rgba(28,70,97,.53)';ctx.strokeStyle=i?'#9bd5ff':'#e1be91';ctx.lineWidth=3;ctx.fillRect(-85,-145,170,275);ctx.strokeRect(-85,-145,170,275);for(let k=0;k<4;k++){ctx.strokeStyle='rgba(186,223,235,.46)';ctx.beginPath();ctx.moveTo(-55,-50+k*28);ctx.lineTo(55,-50+k*28);ctx.stroke()}ctx.restore()}ctx.restore()}
  ctx.restore();
  // flakes physically depth-sorted by radius. Original motion field.
  for(const f of snow){const xx=(f.x*W+t*f.z*10+shift*f.z*.4)%(W+20)-10,yy=(f.y*H+t*f.z*45)%(H+20)-10;ctx.beginPath();ctx.arc(xx,yy,f.r*.65,0,Math.PI*2);ctx.fillStyle='rgba(219,243,252,'+(0.12+f.z*.20)+')';ctx.fill()}
  // film falloff
  let vignette=ctx.createRadialGradient(W*.50,H*.45,W*.20,W*.5,H*.5,W*.8);vignette.addColorStop(0,'rgba(0,4,9,0)');vignette.addColorStop(1,'rgba(0,4,9,.68)');ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
 }
 resize();requestAnimationFrame(render);
 return {animate:(stage,pointer,motion)=>{p.stage=stage;p.pointer=pointer;p.motion=motion},resize,dispose:()=>{}};
}
