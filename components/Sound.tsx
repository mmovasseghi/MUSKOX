"use client";
import { useEffect, useRef, useState, type RefObject } from "react";

// A quiet band of wind over a chord. No audio starts before the first click.
function tundra() {
  const ctx = new AudioContext();
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.connect(ctx.destination);
  const air = ctx.createBufferSource();
  air.buffer = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
  const samples = air.buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  air.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 380;
  filter.Q.value = 0.7;
  const gust = ctx.createOscillator(), amount = ctx.createGain();
  gust.frequency.value = 0.095;
  amount.gain.value = 220;
  gust.connect(amount).connect(filter.frequency);
  gust.start();
  air.connect(filter).connect(gain);
  air.start();
  for (const frequency of [82.41, 123.47, 164.95, 246.94]) {
    const tone = ctx.createOscillator(), level = ctx.createGain();
    tone.frequency.value = frequency;
    level.gain.value = 7 / frequency;
    tone.connect(level).connect(gain);
    tone.start();
  }
  const sweep=ctx.createBiquadFilter(), swell=ctx.createGain(), pan=ctx.createStereoPanner();
  sweep.type="bandpass";
  sweep.Q.value=1.2;
  swell.gain.value=0;
  air.connect(sweep).connect(pan).connect(swell).connect(gain);
  return { ctx, gain, pan, sweep, swell };
}

export default function Sound({ fa, stage }: { fa: boolean, stage:RefObject<number> }) {
  const audio = useRef<ReturnType<typeof tundra> | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => () => { void audio.current?.ctx.close(); }, []);
  useEffect(()=>{
    const sound=audio.current;
    if(!on||!sound)return;
    let frame=0, last=stage.current;
    function mix(){
      const {ctx,pan,sweep,swell}=sound!;
      const p=stage.current;
      const speed=Math.min(1,Math.abs(p-last)*80);
      const envelope=Math.sin(p*Math.PI)**4*speed;
      sweep.frequency.setTargetAtTime(220+envelope*1520,ctx.currentTime,.064);
      swell.gain.setTargetAtTime(envelope*.68,ctx.currentTime,.098);
      pan.pan.setTargetAtTime(.76*Math.sin(p*Math.PI*2),ctx.currentTime,.083);
      last=p;
      frame=requestAnimationFrame(mix);
    }
    mix();
    return ()=>{cancelAnimationFrame(frame);sound.swell.gain.setTargetAtTime(0,sound.ctx.currentTime,.1);};
  },[on,stage]);
  function toggle() {
    const { ctx, gain } = audio.current ??= tundra();
    void ctx.resume();
    gain.gain.setTargetAtTime(on ? 0 : 0.27, ctx.currentTime, 0.28);
    setOn(!on);
  }
  const label = fa ? (on ? "صدا روشن" : "صدا خاموش") : (on ? "Sound on" : "Sound off");
  return <button className="sound" aria-label={label} aria-pressed={on} onClick={toggle}>
    <span className="wave" aria-hidden>{[5,12,19,9,15,7,4].map((h,i) => <i key={i} style={{height:h,animationDelay:-i*.19+"s"}}/>)}</span>
    <span>{label}</span>
  </button>;
}
