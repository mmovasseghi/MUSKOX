import type { RefObject } from "react";

// 80 BPM. The renderer and the look-ahead scheduler use the same clock,
// including when autoplay starts halfway through a bar.
const period=.75;
export const beat=()=>performance.now()/(1000*period);
const pitch=(midi:number)=>440*2**((midi-69)/12);
const chords=[
  [38,45,53,64], [34,41,50,57], [41,48,57,64], [43,50,58,65],
  [33,40,55,60], [34,41,53,62], [38,45,54,64]
];
const themes=[
  [69,0,0,65,0,0,64,0], [50,0,0,0,57,0,53,0],
  [77,0,76,0,72,0,69,0], [55,62,67,69,70,74,77,81],
  [57,69,0,64,55,67,60,64], [74,0,77,81,0,74,70,0],
  [69,0,74,0,76,0,78,81]
];

export function soundtrack(stage:RefObject<number>){
  const ctx=new AudioContext();
  const master=ctx.createGain(), limiter=ctx.createDynamicsCompressor();
  master.gain.value=0;
  master.connect(limiter).connect(ctx.destination);
  const echo=ctx.createDelay(),feedback=ctx.createGain(),room=ctx.createBiquadFilter();
  echo.delayTime.value=period*.75;
  feedback.gain.value=.32;
  room.frequency.value=2450;
  echo.connect(room).connect(feedback);
  feedback.connect(echo);
  feedback.connect(master);

  // Short stereo reflections followed by a diffuse tail. The dry attack
  // stays centred while each channel has an independent decay.
  const hall=ctx.createConvolver(),wet=ctx.createGain();
  const impulse=ctx.createBuffer(2,Math.floor(ctx.sampleRate*1.85),ctx.sampleRate);
  for(let i=0;i<2;i++){
    const data=impulse.getChannelData(i);
    for(let n=0;n<data.length;n++){
      const age=n/ctx.sampleRate;
      data[n]=age<.028?0:(Math.random()*2-1)*Math.exp(-3.25*age);
    }
  }
  hall.buffer=impulse;
  wet.gain.value=.36;
  hall.connect(wet).connect(master);
  const voices=[
    [1,.36,.12,.054],[1,.29,.21,.09],[1,.41,.19,.06,.08],
    [1,.38,.04,.12],[1,.7,.19,.25,.055],[1,.27,.075,.025],[1,.51,.24,.09]
  ].map(partials=>ctx.createPeriodicWave(new Float32Array(partials.length+1),new Float32Array([0,...partials])));

  const layers=chords.map((chord,i)=>{
    const bus=ctx.createGain();
    bus.gain.value=0;
    bus.connect(master);
    chord.forEach((note,k)=>{
      const osc=ctx.createOscillator(),level=ctx.createGain();
      osc.type=(i===4&&k===1)?"triangle":"sine";
      osc.frequency.value=pitch(note);
      osc.detune.value=k*1.25;
      level.gain.value=[.115,.067,.058,.035][k];
      osc.connect(level).connect(bus);osc.start();
    });
    return bus;
  });
  const air=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),pan=ctx.createStereoPanner(),wind=ctx.createGain();
  air.buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
  const samples=air.buffer.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
  air.loop=true;filter.type="bandpass";filter.Q.value=.83;
  wind.gain.value=.05;
  air.connect(filter).connect(pan).connect(wind).connect(master);
  air.start();

  function strike(note:number,at:number,duration:number,volume:number,side:number,bass=false){
    const osc=ctx.createOscillator(),env=ctx.createGain(),panner=ctx.createStereoPanner();
    if(!bass)osc.setPeriodicWave(voices[Math.round(stage.current)]);
    panner.pan.value=side;
    osc.frequency.setValueAtTime(pitch(note)*(bass?1.78:1),at);
    if(bass)osc.frequency.exponentialRampToValueAtTime(pitch(note),at+.14);
    env.gain.setValueAtTime(0,at);
    env.gain.linearRampToValueAtTime(volume,at+(bass?.012:.046));
    env.gain.exponentialRampToValueAtTime(.0001,at+duration);
    osc.connect(env).connect(panner).connect(master);
    if(!bass){panner.connect(echo);panner.connect(hall);}
    osc.start(at);osc.stop(at+duration+.04);
  }
  let next=0,last=stage.current,lastChapter=Math.round(last);
  function arrange(){
    if(ctx.state!=="running"||document.hidden||!audible)return;
    const now=ctx.currentTime,b=beat(),s=stage.current,chapter=Math.round(s);
    const gust=Math.sin(Math.PI*s)**4;
    const speed=Math.min(1,Math.abs(s-last)*55);
    const swell=gust*(.25+speed*.75);
    layers.forEach((bus,i)=>{
      const weight=Math.max(0,1-Math.abs(i-s));
      bus.gain.setTargetAtTime(Math.sqrt(weight)*(.84+.14*Math.sin(b*Math.PI*.5)),now,.13);
    });
    filter.frequency.setTargetAtTime(290+95*Math.sin(b*.44)+swell*1650,now,.083);
    pan.pan.setTargetAtTime(.85*Math.sin(s*2*Math.PI),now,.088);
    wind.gain.setTargetAtTime(.059+swell*.64,now,.085);
    if(chapter!==lastChapter){
      strike(chords[chapter][0],now,1.65,.23,0,true);
      strike(themes[chapter][0]+12,now+.12,2.4,.057,s>last?.48:-.48);
      lastChapter=chapter;
    }
    last=s;
    if(next<b-.07)next=Math.ceil(b*2)/2;
    while(next<b+.17){
      const tick=Math.round(next*2),k=tick%8;
      const at=now+Math.max(0,(next-b)*period);
      const note=themes[chapter][k];
      if(note){
        const n=note+((tick%32>=24&&k===0)?12:0);
        strike(n,at,chapter===4?.8:2.3,.061,(k%2?1:-1)*.36);
        strike(n+12,at,.65,.013,0);
      }
      if(k===0||(chapter===4&&k%2===0)||(chapter===1&&k===1)){
        strike(chords[chapter][0],at,.94,.13,0,true);
      }
      next+=.5;
    }
  }
  let audible=false;
  const timer=window.setInterval(arrange,45);
  function volume(on:boolean){
    audible=on;
    master.gain.setTargetAtTime(on && !document.hidden ? .54 : 0,ctx.currentTime,.065);
  }
  return {ctx,volume,dispose(){clearInterval(timer);void ctx.close();}};
}
