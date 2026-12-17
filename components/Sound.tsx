"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { soundtrack } from "./score";

export default function Sound({fa,stage}:{fa:boolean,stage:RefObject<number>}){
  const sound=useRef<ReturnType<typeof soundtrack>|null>(null);
  const enabled=useRef(true);
  const [status,setStatus]=useState<"ready"|"on"|"off">("ready");
  useEffect(()=>{
    if(!window.AudioContext){setStatus("off");return;}
    const audio=soundtrack(stage);
    sound.current=audio;
    function sync(){
      if(sound.current!==audio)return;
      audio.volume(enabled.current);
      setStatus(!enabled.current?"off":audio.ctx.state==="running"?"on":"ready");
    }
    function start(event?:Event){
      if(event?.target instanceof Element&&event.target.closest(".sound"))return;
      if(enabled.current&&!document.hidden&&audio.ctx.state!=="running")void audio.ctx.resume().catch(sync);
      sync();
    }
    audio.ctx.onstatechange=sync;
    const events=["pointerdown","touchend","click","keydown"];
    events.forEach(type=>window.addEventListener(type,start,{capture:true,passive:true}));
    document.addEventListener("visibilitychange",start);
    start();
    return ()=>{
      events.forEach(type=>window.removeEventListener(type,start,true));
      document.removeEventListener("visibilitychange",start);
      sound.current=null;
      audio.ctx.onstatechange=null;
      audio.dispose();
    };
  },[stage]);
  function toggle(){
    const audio=sound.current;
    if(!audio)return;
    enabled.current=status!=="on";
    if(enabled.current)void audio.ctx.resume().catch(()=>setStatus("ready"));
    audio.volume(enabled.current);
    setStatus(!enabled.current?"off":audio.ctx.state==="running"?"on":"ready");
  }
  const label=fa?{ready:"پخش موسیقی",on:"صدا روشن",off:"صدا خاموش"}[status]
    :{ready:"Play sound",on:"Sound on",off:"Sound off"}[status];
  return <button className="sound" aria-label={label} aria-pressed={status==="on"} data-state={status} onClick={toggle}>
    <span className="wave" aria-hidden>{[5,12,19,9,15,7,4].map((h,i) => <i key={i} style={{height:h,animationDelay:-i*.19+"s"}}/>)}</span>
    <span>{label}</span>
  </button>;
}
