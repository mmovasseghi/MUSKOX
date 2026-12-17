"use client";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ids, stories, type Language } from "../lib/story";
import { directScroll } from "../components/directScroll";
import { InstinctSky } from "../components/InstinctSky";
import { Action, Contacts } from "../components/Links";
import Sound from "../components/Sound";
import Guide, { Spark } from "../components/Guide";

const World = dynamic(() => import("../components/World"), {ssr:false});
const QuietOx = dynamic(() => import("../components/QuietOx"), {ssr:false});
class Guard extends Component<{children:ReactNode,fail:()=>void},{error:boolean}> {
  state={error:false};
  static getDerivedStateFromError(){return {error:true};}
  componentDidCatch(){this.props.fail();}
  render(){return this.state.error?null:this.props.children;}
}

const num = (i:number) => String(i+1).padStart(2,"0");

export default function Page() {
  const [lang, setLang] = useState<Language>("fa");
  const [index, setIndex] = useState(0);
  const [panel,setPanel] = useState<"chapters" | "guide" | null>(null);
  const [reduced,setReduced] = useState(true);
  const [gpu,setGpu] = useState(false);
  const [prepared,setPrepared] = useState(false);
  const [painted,setPainted] = useState(false);
  const [entered,setEntered] = useState(false);
  const ready=useCallback(()=>setPainted(true),[]);
  const fallback=useCallback(()=>{setGpu(false);setPainted(true);},[]);
  const stage = useRef(0);
  const reveal = useRef(1);
  const modal = useRef<HTMLDialogElement>(null);
  const fa = lang === "fa", story = stories[lang];
  const dir = fa ? "rtl" : "ltr";
  useEffect(() => {
    document.documentElement.lang=lang;
    document.documentElement.dir=dir;
    document.title=fa?"ماسک آکس | ساختن، آفریدن، رشد":"MUSKOX — Build · Create · Grow";
  }, [lang,dir,fa]);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => {setReduced(media.matches);if(media.matches)ready();};
    media.addEventListener("change",motion);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    setGpu(Boolean(context));
    setReduced(media.matches);
    if(!context||media.matches){
      const stills=["ascent","exchange","library"].map(name=>{
        const image=new Image();
        image.src="/"+name+".webp";
        return image.decode();
      });
      void Promise.allSettled(stills).then(ready);
    }
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return () => media.removeEventListener("change",motion);
  },[ready]);
  useEffect(()=>{
    let cancelled=false;
    const plates=Array.from(document.querySelectorAll<HTMLImageElement>("img.plate,.brand img"));
    const fonts=[
      document.fonts.load('400 40px Anton','MUSKOX'),
      document.fonts.load('600 16px "Manrope Variable"','Build'),
      document.fonts.load('400 40px Lalezar','ماسک آکس'),
      document.fonts.load('500 16px "Vazirmatn Variable"','فارسی FA')
    ];
    const images=plates.map(async image=>{
      try{await image.decode();}
      catch{
        if(image.closest("picture")){
          image.previousElementSibling?.removeAttribute("srcset");
          await image.decode();
        }
      }
    });
    Promise.allSettled([...images,...fonts]).then(()=>{if(!cancelled)setPrepared(true);});
    // A dropped resource or GPU initialization must never lock out navigation.
    return ()=>{cancelled=true;};
  },[]);
  useEffect(()=>{
    if(entered)return;
    const timer=window.setTimeout(()=>setEntered(true),12000);
    return ()=>clearTimeout(timer);
  },[entered]);
  useEffect(()=>{
    if(!prepared||!painted)return;
    const id=requestAnimationFrame(()=>setEntered(true));
    return ()=>cancelAnimationFrame(id);
  },[prepared,painted]);
  useEffect(() => {
    const stop = directScroll(stage, reveal, reduced, setIndex);
    return stop;
  },[reduced]);
  useEffect(()=>{
    if(!entered||reduced||window.scrollY>=10)return;
    const intro=gsap.from(".opening > *",{y:22,opacity:0,duration:.78,stagger:.09,ease:"power3.out",clearProps:"all"});
    return ()=>{intro.revert();};
  },[entered,reduced]);
  useEffect(()=>{
    if (panel) modal.current?.showModal();
    else modal.current?.close();
  },[panel]);
  function jump(i:number) {
    modal.current?.close();
    setPanel(null);
    const target = document.getElementById(ids[i])!;
    target.scrollIntoView({behavior:reduced||document.documentElement.classList.contains("paged")?"instant":"smooth"});
    target.focus({preventScroll:true});
  }
  const menu = fa?"فصل‌ها":"Menu";
  const ask = fa?"از ماسک آکس بپرس":"Ask MUSKOX";
  return <>
    {!entered && <div className="loader" role="status" aria-label="در حال آماده‌سازی ماسک آکس">
      <div className="ice-ring"><img src="/mark.webp" width="1280" height="698" alt="" fetchPriority="high"/></div>
      <strong dir="rtl">ماسک آکس</strong><span/>
    </div>}
    <div className={fa?"site fa":"site"} data-chapter={index} inert={!entered}>
    <div className="world" aria-hidden>
      {["muskox","instinct","glacier","aurora","engine","vault","horizon"].map((name,i)=>
        name==="instinct" ? <InstinctSky key={name}/> :
        name==="engine" ? <div key={name} className={"plate "+name}/> :
        <picture key={name}>
          <source media="(max-aspect-ratio: 2/3)" srcSet={"/"+(i===6?"aurora":name)+"-portrait.webp"}/>
          <img className={"plate "+(i===0?"portrait":name)} src={"/"+(i===6?"aurora":name)+".webp"} alt=""
            decoding="async" fetchPriority={i===0?"high":"low"}/>
        </picture> )}
      <div className="shade"><div className="chapter-shade"/></div>
      {gpu && !reduced && <Guard fail={fallback}><World stage={stage} reveal={reveal} onFailure={fallback} onReady={ready}/></Guard>}
      {(!gpu||reduced||!painted) && <div className="lite">
        {index===1 && <QuietOx/>}
        {[2,6].includes(index) && <img src="/mark.webp" alt=""/>}
        {index>=3 && index<=5 && <img className="still" src={"/"+["ascent","exchange","library"][index-3]+".webp"} alt=""/>}
      </div>}
      <div className="exposure"/>
    </div>
    <header>
      <button className="brand" onClick={()=>jump(0)} aria-label={story[0][1]}>
        <img alt="" src="/mark.webp" width="64" height="35"/> <bdi>{story[0][1]}</bdi>
      </button>
      <div className="controls">
        <Sound fa={fa} stage={stage} entered={entered}/>
        <button className="language" onClick={()=>setLang(fa?"en":"fa")} aria-label={fa?"Switch to English":"تغییر زبان به فارسی"}>
          <span aria-current={!fa}>EN</span><i>/</i><span aria-current={fa}>FA</span>
        </button>
        <button className="menu" aria-label={menu} onClick={()=>setPanel("chapters")} aria-haspopup="dialog"><span>{menu}</span><i/></button>
      </div>
    </header>
    <main>
      {story.map(([label,title,body],i)=><section tabIndex={-1} id={ids[i]} key={i} aria-label={label}>
        {i===0 ? <div className="opening" dir={dir}>
          <div className="eyebrow">{fa?"روایتِ محمدسینا موثقی‌نژاد":"The world of"}</div>
          <h1>{story[0][1]}</h1>
          <div className="tagline" dir={dir}>{(fa?["ساختن","آفریدن","رشد"]:["Build","Create","Grow"]).map(w=><span key={w}>{w}</span>)}</div>
        </div> : <div className="chapter" dir={dir}>
          <div className="eyebrow">{label}</div>
          <h2 dir="auto">{title}</h2><p>{body}</p>
          {i===3 && <div className="years">
            <span><b>{fa?"۱۳۹۴":"2015"}</b> / {fa?"شروع کدنویسی":"Started coding"}</span>
            <span><b>{fa?"۱۳۹۶":"2017"}</b> / {fa?"شروع تدریس":"Started teaching"}</span>
          </div>}
          {i===4 && <div className="links"><Action icon="swap" href="https://weswapx.com/">{fa?"ورود به وی سوآپ":"Visit WeSwapX"}</Action></div>}
          {i===5 && <><div className="links">
            <Action icon="course" href="https://academy.claude.com/verify/2597c571acf81b85ae239b75276ed686">Claude · AI Fluency</Action>
            <Action icon="course" href="https://oaiacademy.credential.net/4be48f95-0a6a-4076-8545-5d3b50e97e82">OpenAI · AI Foundations</Action>
          </div><small>{fa?"برای بررسی هر گواهی، روی نام دوره بزن.":"Select a course to check the credential with its issuer."}</small></>}
          {i===6 && <Contacts/>}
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
      : panel==="guide" && <Guide lang={lang} jump={jump}/>}
    </dialog>
  </div></>;
}
