import { useEffect, useRef, useState } from "react";
import { prompts, stories, type Language } from "../lib/story";
import { trainGuide } from "../lib/guide";
import { Contacts } from "./Links";
import { topics } from "../lib/topics";

type Reply = ReturnType<typeof trainGuide>;
type Turn = { id: number; question: string; reply: ReturnType<Reply> };
let guide: Reply | undefined;

export function Spark() {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M10 1.5C11.7 9 12 10 19.5 12 12 13.6 11.5 15 10 22.5 8.4 15 8 13.8.5 12 8 10.2 8.5 9 10 1.5ZM19 0c.6 3.5 1.1 4 4.5 4.7C20 5.4 19.6 6 19 9.4c-.7-3.5-1.2-4-4.5-4.7C18 4 18.3 3.5 19 0Z"/>
  </svg>;
}

export default function Guide({lang, jump}: {lang: Language; jump: (index: number) => void}) {
  const [input, setInput] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const fa = lang === "fa";
  const title = fa ? "از ماسک آکس بپرس" : "Ask MUSKOX";
  const suggestions = turns.length
    ? (fa ? ["معنی لوگو چیه؟", "وی سوآپ چیه؟", "تماس با سینا"] : ["Why the M?", "What is WeSwapX?", "Contact Sina"])
    : prompts[lang];

  function ask(value: string) {
    const question = value.trim();
    if (!question || typing) return;
    guide ??= trainGuide(topics);
    const turn = { id: nextId.current++, question, reply: guide(question, lang) };
    setTyping(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    setTurns(previous => [...previous.slice(-19), turn]);
    setInput("");
  }

  useEffect(() => {
    const node = log.current;
    if (node) node.scrollTop = node.scrollHeight;
    if (!typing) return;
    const timer = setTimeout(() => setTyping(false), 720);
    return () => clearTimeout(timer);
  }, [turns, typing]);

  return <div className="guide" dir={fa ? "rtl" : "ltr"}>
    <div className="chatTitle">
      <img alt="" src="/mark.webp" width="44" height="44"/>
      <div><h2>{title}</h2>
        <small>{typing ? (fa?"در حال نوشتن…":"Typing…") : (fa?"راهنمای ماسک آکس":"MUSKOX guide")}</small>
      </div>
    </div>
    <div className="conversation" ref={log}>
      {!turns.length && <div className="response"><p>{fa ? "سلام! از مسیر سینا، تیم ویکت یا داستان ماسک آکس بپرس. برای تماس با سینا هم می‌تونم راهنماییت کنم." : "Hi! Ask me about Sina, Weket or the story behind MUSKOX. I can also help you get in touch."}</p></div>}
      <div role="log" aria-label={title} aria-relevant="additions">
        {turns.map(({id, question, reply}, i) => {
          const {lang: language, answer, chapter} = reply;
          const waiting = i === turns.length - 1 && typing;
          return <div className="turn" key={id}>
            <div className="question"><bdi>{question}</bdi>
              <svg className="ticks" viewBox="0 0 22 12" aria-hidden><path d="m1 6 4 4 9-9m-4 7 2 2 9-9"/></svg>
            </div>
            {waiting ? <div className="typing" aria-label={fa?"در حال نوشتن":"Typing"}><i/><i/><i/></div>
            : <div className="response" lang={language} dir={language === "fa" ? "rtl" : "ltr"}>
              <p>{answer}</p>
              {reply.id === "contact" ? <Contacts/> : chapter !== undefined &&
              <button className="see" onClick={() => jump(chapter)}>
                {language === "fa" ? "دیدن فصل" : "View chapter"} · {stories[language][chapter][0]}
                <span aria-hidden>{language === "fa" ? "←" : "→"}</span>
              </button>}
            </div>}
          </div>;
        })}
      </div>
      <div className="suggestions">{suggestions.map(q => <button key={q} disabled={typing} onClick={() => ask(q)}>{q}</button>)}</div>
    </div>
    <form onSubmit={e => { e.preventDefault(); ask(input); }} autoComplete="off">
      <input dir={input ? "auto" : fa ? "rtl" : "ltr"} aria-label={fa ? "سؤال" : "Question"} maxLength={300} spellCheck={false}
        placeholder={fa ? "پیامت رو بنویس…" : "Write a message…"} enterKeyHint="send"
        value={input} onChange={e => setInput(e.target.value)}/>
      <button disabled={typing || !input.trim()} aria-label={fa?"ارسال":"Send"}><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 2.8 23 12 2 21.2l1.7-7.9L16 12 3.7 10.7Z"/></svg></button>
    </form>
  </div>;
}
