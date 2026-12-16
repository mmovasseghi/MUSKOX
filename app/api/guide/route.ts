import { generateText } from "ai";
import { stories, type Language } from "../../../lib/story";

function localAnswer(question: string, lang: Language) {
  const topics: [RegExp, number][] = [
    [/logo|mark|letter|horn|نشان|لوگو|شاخ|حرف/i, 2],
    [/contact|collaborat|hire|touch|همکاری|تماس|ارتباط/i, 6],
    [/swap|project|exchange|صرافی|پروژه|تبادل/i, 4],
    [/why|musk.?ox|animal|چرا|مشکین|گاومیش|ماسک/i, 1],
    [/start|teach|journey|code|2015|شروع|مسیر|تدریس|برنامه/i, 3],
    [/\bai\b|learn|academy|vault|هوش|مدرک|یادگیری/i, 5],
    [/who|sina|weket|cto|سینا|وکت|کیه|کیست/i, 0],
  ];
  const index = topics.find(([pattern]) => pattern.test(question))?.[1];
  if (index === undefined) return lang === "fa"
    ? "در روایت سایت جوابی براش پیدا نکردم. می‌تونی درباره‌ی سینا، نشان، مسیر کاری یا همکاری بپرسی."
    : "I couldn’t find that in the story. Try asking about Sina, the emblem, his work or collaboration.";
  return stories[lang][index][2] + (index === 6 ? (lang === "fa" ? " راه تماس در فصل آخره." : " Find the contact link in the last chapter.") : "");
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return new Response(null, {status: 415});
  if (Number(request.headers.get("content-length")) > 4096) return new Response(null, {status: 413});
  const input = await request.json().catch(() => null);
  const question = typeof input?.question === "string" ? input.question.trim() : "";
  if (!question || question.length > 300) return new Response(null, {status: 400});
  const lang: Language = input.lang === "fa" ? "fa" : "en";
  const model = process.env.MUSKOX_MODEL;
  // Vercel may supply OIDC through the request context instead of process.env.
  if (model && (process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN || process.env.VERCEL)) {
    try {
      const { text } = await generateText({
        model, maxOutputTokens: 800, maxRetries: 0,
        abortSignal: AbortSignal.any([request.signal, AbortSignal.timeout(12000)]),
        system: "Answer in " + (lang === "fa" ? "Persian" : "English") + " as a guide to Sina’s site, in two short plain text sentences. Use only the following public story. Do not present yourself as Sina. Decline unrelated requests. Do not speculate or give financial guidance. " + JSON.stringify(stories[lang]),
        prompt: question,
      });
      if (text.trim()) return Response.json({ answer: text, source: "ai" });
    } catch { /* The public story is also usable during a provider outage. */ }
  }
  return Response.json({ answer: localAnswer(question, lang), source: "story" });
}
