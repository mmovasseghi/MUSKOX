import { useEffect, useRef, useState } from "react";
import { prompts, stories, type Language } from "../lib/story";
import { trainGuide } from "../lib/guide";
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
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const fa = lang === "fa";
  const title = fa ? "از ماسک‌آکس بپرس" : "Ask MUSKOX";
  const suggestions = turns.length
    ? (fa ? ["تخصص سینا چیه؟", "معنی لوگو چیه؟", "راه همکاری؟"] : ["Sina’s skills?", "Why the M?", "How to collaborate?"])
    : prompts[lang];

  function ask(value: string) {
    const question = value.trim();
    if (!question) return;
    guide ??= trainGuide(topics);
    const turn = { id: nextId.current++, question, reply: guide(question, lang) };
    setTurns(previous => [...previous.slice(-19), turn]);
    setInput("");
  }

  useEffect(() => {
    const node = log.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [turns]);

  return <div className="guide" dir={fa ? "rtl" : "ltr"}>
    <h2><Spark/>{title}</h2>
    <div className="conversation" ref={log}>
      {!turns.length && <p>{fa ? "از اولین خط کد سینا تا داستان شاخ‌های نشانش، از کجا شروع کنیم؟" : "From Sina’s first lines of code to the horns in his mark, where should we start?"}</p>}
      <div role="log" aria-label={title} aria-relevant="additions">
        {turns.map(({id, question, reply}) => {
          const {lang: language, answer, chapter} = reply;
          return <div className="turn" key={id}>
            <div className="question"><bdi>{question}</bdi></div>
            <div lang={language} dir={language === "fa" ? "rtl" : "ltr"}>
              <p>{answer}</p>
              {chapter !== undefined && <button className="see" onClick={() => jump(chapter)}>
                {language === "fa" ? "دیدن فصل" : "View chapter"} · {stories[language][chapter][0]}
                <span aria-hidden>{language === "fa" ? "←" : "→"}</span>
              </button>}
            </div>
          </div>;
        })}
      </div>
      <div className="suggestions">{suggestions.map(q => <button key={q} onClick={() => ask(q)}>{q}</button>)}</div>
    </div>
    <form onSubmit={e => { e.preventDefault(); ask(input); }} autoComplete="off">
      <input dir="auto" aria-label={fa ? "سؤال" : "Question"} maxLength={300} spellCheck={false}
        placeholder={fa ? "سؤالت رو بنویس" : "Ask a question"} enterKeyHint="send"
        value={input} onChange={e => setInput(e.target.value)}/>
      <button disabled={!input.trim()}>{fa ? "ارسال" : "Send"}</button>
    </form>
    <small className="privacy">{fa ? "رایگان · پردازش روی دستگاه شما · با بستن چت پاک می‌شه" : "Free · On this device · Chat clears when closed"}</small>
  </div>;
}
