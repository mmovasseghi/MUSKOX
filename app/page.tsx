"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ids, stories, type Language } from "../lib/story";
import Sound from "../components/Sound";
import Guide, { Spark } from "../components/Guide";

const World = dynamic(() => import("../components/World"), {ssr:false});
const num = (i:number) => String(i+1).padStart(2,"0");

export default function Page() {
  const [lang, setLang] = useState<Language>("en");
  const [index, setIndex] = useState(0);
  const [panel,setPanel] = useState<"chapters" | "guide" | null>(null);
  const [reduced,setReduced] = useState(true);
  const [gpu,setGpu] = useState(false);
  const stage = useRef(0);
  const modal = useRef<HTMLDialogElement>(null);
  const fa = lang === "fa", story = stories[lang];
  const dir = fa ? "rtl" : "ltr";
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => setReduced(media.matches);
    motion();
    media.addEventListener("change",motion);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    setGpu(Boolean(context));
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return () => media.removeEventListener("change",motion);
  },[]);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const chapters = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    const portrait = document.querySelector<HTMLElement>(".portrait")!;
    const glacier = document.querySelector<HTMLElement>(".glacier")!;
    const update = () => {
      const y = window.scrollY;
      const current = Math.max(0,chapters.findLastIndex(s=>s.offsetTop <= y+1));
      const chapter = chapters[current];
      const progress = Math.min(6, current + Math.max(0,y-chapter.offsetTop)/chapter.offsetHeight);
      const active = Math.round(progress);
      setIndex(active);
      const t = stage.current = reduced ? active : progress;
      const fade = gpu && !reduced ? Math.min(1,Math.max(0,(t-.29)/.66)) : Number(active > 1);
      portrait.style.opacity = String(1-fade);
      portrait.style.transform = reduced ? "" : "scale("+(1+Math.min(1.9,t)*.28)+")";
      glacier.style.transform = reduced ? "" : "scale("+(1.115+.1*Math.cos(t*1.65))+")";
      chapters.forEach((s,i)=>{
        const d = t-i;
        const box = s.firstElementChild as HTMLElement;
        box.style.opacity = reduced ? "1" : String(Math.max(.08,1-Math.pow(Math.abs(d)*1.65,3)));
        box.style.transform = reduced ? "" : "translateY("+Math.max(-1,Math.min(1,d))*28+"svh)";
      });
    };
    const trigger = ScrollTrigger.create({start:0,end:"max",onUpdate:update,onRefresh:update});
    update();
    const intro = !reduced && window.scrollY < 10 ? gsap.from(".opening > *",{y:22,opacity:0,duration:1.05,stagger:.12,ease:"power3.out",clearProps:"all"}) : null;
    return () => { trigger.kill(); intro?.revert(); };
  },[reduced,gpu]);
  useEffect(()=>{
    if (panel) modal.current?.showModal();
    else modal.current?.close();
  },[panel]);
  function jump(i:number) {
    modal.current?.close();
    setPanel(null);
    const target = document.getElementById(ids[i])!;
    target.scrollIntoView({behavior:reduced?"instant":"smooth"});
    target.focus({preventScroll:true});
  }
  const menu = fa?"فصل‌ها":"Menu";
  const ask = fa?"از ماسک‌آکس بپرس":"Ask MUSKOX";
  return <div className={fa?"site fa":"site"} data-chapter={index}>
    <div className="world" aria-hidden>
      <div className="glacier"/>
      <img className="portrait" src="/muskox.webp" alt="" fetchPriority="high"/>
      <div className="shade"/>
      {gpu && !reduced ? <World stage={stage} onFailure={()=>setGpu(false)}/> : <div className="lite"><img src="/mark.webp" alt=""/></div>}
    </div>
    <header>
      <button className="brand" onClick={()=>jump(0)} aria-label="MUSKOX">
        <img alt="" src="/mark.webp" width="64" height="35"/> MUSKOX
      </button>
      <div className="controls">
        <Sound fa={fa}/>
        <button className="language" onClick={()=>setLang(fa?"en":"fa")} aria-label={fa?"Switch to English":"تغییر زبان به فارسی"}>
          <span aria-current={!fa}>EN</span><i>/</i><span aria-current={fa}>FA</span>
        </button>
        <button className="menu" aria-label={menu} onClick={()=>setPanel("chapters")} aria-haspopup="dialog"><span>{menu}</span><i/></button>
      </div>
    </header>
    <main>
      {story.map(([label,title,body],i)=><section tabIndex={-1} id={ids[i]} key={i} aria-label={label}>
        {i===0 ? <div className="opening">
          <div className="eyebrow">{fa?"دنیای":"The world of"}</div>
          <h1>MUSKOX</h1>
          <div className="tagline" dir={dir}>{(fa?["ساختن","آفریدن","رشد"]:["Build","Create","Grow"]).map(w=><span key={w}>{w}</span>)}</div>
        </div> : <div className="chapter" dir={dir}>
          <div className="eyebrow">{label}</div>
          <h2 dir="auto">{title}</h2><p>{body}</p>
          {i===3 && <div className="years">{fa?"۱۳۹۴  /  کدنویسی     ·     ۱۳۹۶  /  تدریس":"2015  /  CODE      ·      2017  /  TEACH"}</div>}
          {i===4 && <a href="https://weswapx.com/" target="_blank" rel="noreferrer">{fa?"دیدن WeSwapX":"Visit WeSwapX"}</a>}
          {i===5 && <><div className="links">
            <a href="https://academy.claude.com/verify/2597c571acf81b85ae239b75276ed686" target="_blank" rel="noreferrer">Claude · AI Fluency</a>
            <a href="https://oaiacademy.credential.net/4be48f95-0a6a-4076-8545-5d3b50e97e82" target="_blank" rel="noreferrer">OpenAI · AI Foundations</a>
          </div><small>{fa?"مدارک ارائه‌شده توسط سینا، با لینک بررسی صادرکننده":"Provided by Sina. Check each credential with its issuer."}</small></>}
          {i===6 && <div className="links"><a href="mailto:mmovasseghi@outlook.com?subject=Weket%20collaboration">{fa?"همکاری با وکت":"Work with Weket"}</a>
            <a href="https://github.com/mmovasseghi" target="_blank" rel="noreferrer">GitHub</a></div>}
        </div>}
      </section>)}
    </main>
    <nav className="rail" aria-label={menu}>{story.map(([name],i)=><button key={name} onClick={()=>jump(i)} aria-label={name} aria-current={i===index}><span>{name}</span></button>)}</nav>
    <footer>
      <button className="progress" onClick={()=>setPanel("chapters")} aria-label={menu}>
        <b>{num(index)}</b><i><span style={{transform:"scaleX("+((index+1)/7)+")"}}/></i>07
      </button>
      <button className="scroll" onClick={()=>jump((index+1)%7)} aria-label={index===6?story[0][0]:story[index+1][0]}>
        <i/><span>{index===6 ? (fa?"بازگشت به آغاز":"Back to top") : (fa?"برای ادامه اسکرول کن":"Scroll to explore")}</span>
      </button>
      <button className="ask" onClick={()=>setPanel("guide")} aria-haspopup="dialog"><Spark/>{ask}</button>
    </footer>
    <dialog ref={modal} className={panel||""} aria-label={panel==="guide"?ask:menu} onClose={()=>setPanel(null)} onClick={e=>{if(e.target===modal.current)setPanel(null)}}>
      <button className="close" aria-label={fa?"بستن":"Close"} onClick={()=>setPanel(null)}>×</button>
      {panel==="chapters" ? <nav dir={dir}>{story.map(([label],i)=><button key={i} onClick={()=>jump(i)} aria-current={index===i}><small>{num(i)}</small>{label}</button>)}</nav>
      : panel==="guide" && <Guide lang={lang}/>}
    </dialog>
  </div>;
}
