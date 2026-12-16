"use client";
import { useEffect, useRef, useState } from "react";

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
  return { ctx, gain };
}

export default function Sound({ fa }: { fa: boolean }) {
  const audio = useRef<ReturnType<typeof tundra> | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => () => { void audio.current?.ctx.close(); }, []);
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
