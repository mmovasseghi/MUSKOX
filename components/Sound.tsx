"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { soundtrack } from "./score";

export default function Sound({fa,stage,entered}:{fa:boolean,stage:RefObject<number>,entered:boolean}){
  const enabled=useRef(true);
  const startRef=useRef<()=>void>(()=>{});
  const [status,setStatus]=useState<"ready"|"on"|"off">("ready");
  useEffect(()=>{
    if(!window.AudioContext){setStatus("off");return;}
    const audio=soundtrack(stage);
    let disposed=false;
    function sync(){
      if(disposed)return;
      setStatus(!enabled.current?"off":
        audio.ctx.state==="running"&&!audio.track.paused&&!audio.track.error?"on":"ready");
    }
    function start(event?:Event){
      if(event?.target instanceof Element&&event.target.closest(".sound"))return;
      if(!enabled.current||document.hidden){
        audio.stop();
        sync();
        return;
      }
      if(!event||audio.track.paused||audio.ctx.state!=="running")void audio.play().then(sync,sync);
    }
    startRef.current=()=>start();
    audio.ctx.onstatechange=sync;
    audio.track.onplaying=audio.track.onpause=audio.track.onerror=sync;
    const events=["pointerdown","touchend","click","keydown"];
    events.forEach(type=>window.addEventListener(type,start,{capture:true,passive:true}));
    document.addEventListener("visibilitychange",start);
    // Keep gesture listeners active during loading, but let the initial
    // scene use the network before attempting autoplay.
    return ()=>{
      disposed=true;
      events.forEach(type=>window.removeEventListener(type,start,true));
      document.removeEventListener("visibilitychange",start);
      audio.ctx.onstatechange=null;
      audio.dispose();
    };
  },[stage]);
  useEffect(()=>{if(entered)startRef.current();},[entered]);
  function toggle(){
    enabled.current=status!=="on";
    startRef.current();
  }
  const label=fa?{ready:"پخش موسیقی",on:"صدا روشن",off:"صدا خاموش"}[status]
    :{ready:"Play sound",on:"Sound on",off:"Sound off"}[status];
  return <button className="sound" title="Beyond the Frozen Veil · Synth-thetic" aria-label={label} aria-pressed={status==="on"} data-state={status} onClick={toggle}>
    <span className="wave" aria-hidden>{[5,12,19,9,15,7,4].map((h,i) => <i key={i} style={{height:h,animationDelay:-i*.14+"s"}}/>)}</span>
    <span>{label}</span>
  </button>;
}
