import { useState } from "react";
import { prompts, type Language } from "../lib/story";

export function Spark() {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M10 1.5C11.7 9 12 10 19.5 12 12 13.6 11.5 15 10 22.5 8.4 15 8 13.8.5 12 8 10.2 8.5 9 10 1.5ZM19 0c.6 3.5 1.1 4 4.5 4.7C20 5.4 19.6 6 19 9.4c-.7-3.5-1.2-4-4.5-4.7C18 4 18.3 3.5 19 0Z"/>
  </svg>;
}

export default function Guide({lang}: {lang: Language}) {
  const [input,setInput] = useState("");
  const [sent,setSent] = useState("");
  const [pending,setPending] = useState(false);
  const [reply,setReply] = useState({answer:"",source:""});
  const fa = lang === "fa";
  async function ask(question: string) {
    if (!question.trim() || pending) return;
    setPending(true);
    setSent(question);
    setInput("");
    try {
      const response = await fetch("/api/guide", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question,lang})});
      if (!response.ok) throw new Error();
      setReply(await response.json());
    } catch {
      setReply({answer:fa ? "ارتباط برقرار نشد. دوباره تلاش کن." : "The guide is offline. Please try again.",source:""});
      setInput(question);
    } finally {setPending(false);}
  }
  return <div className="guide" dir={fa?"rtl":"ltr"}>
    <Spark/><h2>{fa?"از ماسک‌آکس بپرس":"Ask MUSKOX"}</h2>
    <p>{fa?"درباره‌ی سینا، نشانش یا کارش بپرس.":"Explore Sina’s story, his mark and his work."}</p>
    <div className="suggestions">{prompts[lang].map(q=><button key={q} disabled={pending} onClick={()=>ask(q)}>{q}</button>)}</div>
    <div className="answer" aria-live="polite">{sent && <><b dir="auto">{sent}</b>
      {pending ? <p>…</p> : <><p dir="auto">{reply.answer}</p>
      {reply.source && <small>{reply.source==="ai" ? (fa?"پاسخ هوش مصنوعی":"AI response") : (fa?"از متن سایت":"From the site story")}</small>}</>}
    </>}</div>
    <form onSubmit={e=>{e.preventDefault(); void ask(input);}}>
      <input aria-label={fa?"سؤال":"Question"} maxLength={300} placeholder={fa?"سؤالت رو بنویس":"Ask a question"} value={input} onChange={e=>setInput(e.target.value)}/>
      <button disabled={pending || !input.trim()}>{fa?"ارسال":"Send"}</button>
    </form>
    <small className="privacy">{fa?"ممکنه سؤالت برای پاسخ به هوش مصنوعی از طریق Vercel فرستاده بشه. اطلاعات خصوصی ننویس.":"Questions may be sent through Vercel AI Gateway. Keep personal details out."}</small>
  </div>;
}
