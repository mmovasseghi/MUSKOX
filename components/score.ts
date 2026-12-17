import type { RefObject } from "react";

// The supplied seamless file spans 64 four-beat bars. Use its measured
// length, including on browsers that report a different MP3 padding length.
const loopSeconds = 142.22079;
const beatsPerLoop = 256;
const period = loopSeconds / beatsPerLoop;
let origin = 0;
export const beat = () => (performance.now() / 1000 - origin) / period;

// Each chapter has a cutoff, low shelf, upper presence and a resonant
// transition note. Keep one streaming decoder, even on long visits.
const scenes = [
  [11900, 1, 0, 168], [5300, 4, -1, 84], [15700, 0, 2, 336],
  [14000, 1, 1, 448], [8600, 3, 1, 224], [12100, -1, 2, 298], [15300, 1, 0, 168]
];

export function soundtrack(stage:RefObject<number>){
  const ctx=new AudioContext();
  const track=new Audio();
  track.preload="none";
  track.loop=true;
  track.src="/veil.mp3";
  const master=ctx.createGain(), limiter=ctx.createDynamicsCompressor();
  master.gain.value=0;
  master.connect(limiter).connect(ctx.destination);
  const low=ctx.createBiquadFilter(),air=ctx.createBiquadFilter(),high=ctx.createBiquadFilter();
  low.type="lowshelf";low.frequency.value=180;
  air.type="highshelf";air.frequency.value=2700;
  high.type="lowpass";high.Q.value=-4;
  ctx.createMediaElementSource(track).connect(low).connect(air).connect(high).connect(master);

  const wind=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),pan=ctx.createStereoPanner(),level=ctx.createGain();
  wind.buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
  const samples=wind.buffer.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
  wind.loop=true;filter.type="bandpass";filter.Q.value=.8;level.gain.value=0;
  wind.connect(filter).connect(pan).connect(level).connect(master);
  let chapter=Math.round(stage.current),active=false,disposed=false,started=false;
  let pauseId=0,timer=0,generation=0;
  function arrange(){
    if(!active||ctx.state!=="running")return;
    const now=ctx.currentTime,s=stage.current,near=Math.round(s);
    const swell=Math.sin(Math.PI*s)**4;
    const left=Math.floor(s),a=scenes[left],b=scenes[Math.min(6,left+1)];
    const mix=(i:number)=>a[i]+(b[i]-a[i])*(s-left);
    high.frequency.setTargetAtTime(mix(0)*(1-.57*swell),now,.18);
    low.gain.setTargetAtTime(mix(1),now,.22);
    air.gain.setTargetAtTime(mix(2),now,.22);
    filter.frequency.setTargetAtTime(260+1370*swell,now,.14);
    pan.pan.setTargetAtTime(.75*Math.sin(s*2*Math.PI),now,.18);
    level.gain.setTargetAtTime(.006+.133*swell,now,.13);
    if(chapter!==near){
      const note=ctx.createOscillator(),gain=ctx.createGain();
      note.frequency.value=scenes[near][3];
      gain.gain.setValueAtTime(.0001,now);
      gain.gain.exponentialRampToValueAtTime(.048,now+.26);
      gain.gain.exponentialRampToValueAtTime(.0001,now+2.8);
      note.connect(gain).connect(master);note.start();note.stop(now+3);
      chapter=near;
    }
  }
  function lock(){
    // Nudge toward the playback clock without a jump when audio unlocks.
    if(!active || track.paused || !Number.isFinite(track.duration))return;
    const phase=track.currentTime/track.duration*beatsPerLoop;
    const error=beat()-phase;
    origin+=(error-Math.round(error/4)*4)*period*.12;
  }
  track.addEventListener("timeupdate",lock);
  function stop(){
    generation++;
    clearTimeout(pauseId);
    active=false;
    clearInterval(timer);
    master.gain.setTargetAtTime(0,ctx.currentTime,.043);
    pauseId=window.setTimeout(()=>{if(!active)track.pause();},220);
  }
  async function play(){
    clearTimeout(pauseId);
    if(!started){
      wind.start();
      started=true;
    }
    const current=generation;
    await Promise.all([ctx.resume(),track.play()]);
    if(disposed||current!==generation)return;
    if(!active){
      active=true;
      arrange();
      timer=window.setInterval(arrange,85);
    }
    master.gain.setTargetAtTime(.82,ctx.currentTime,.23);
  }
  return {ctx,track,play,stop,dispose(){
    disposed=true;
    clearTimeout(pauseId);clearInterval(timer);
    track.removeEventListener("timeupdate",lock);
    track.pause();track.removeAttribute("src");track.load();
    void ctx.close();
  }};
}
