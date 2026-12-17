import type { Language } from "./story";

type Topic = { en: string; fa: string; chapter?: number; examples: string[] };
type Vector = Map<string, number>;

const fillers = new Set(("a an the is are was do does did it his he she to for this of in him on about me my tell please can could you " +
  "what when why how where who which and get has been " +
  "از با در یه یک که رو را می و به تا برای این اون تو برام درباره مورد لطفا بگو توضیح بده بیشتر راجع مفهوم انتخاب کرده کردی داره هایی های ها هم شه گرفت توی داشت گذرونده چیست چیه کیه کیست چه چی چرا چطور چگونه چجوری آیا هست است میشه کن میکنی بدی میتونی کدوم").split(" "));

function normalize(input: string) {
  return input.normalize("NFKC").toLowerCase()
    .replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[أإآ]/g, "ا")
    .replace(/[\p{M}ـ]/gu, "").replace(/[۰-۹٠-٩]/g, d => String(d.charCodeAt(0) & 15))
    .replace(/['’]s\b/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    .replace(/^(?:good morning|hi|hey|hello|سلام|درود) /, "")
    .replace(/وکت/g, "ویکت")
    .replace(/musk ox\b/g, "muskox").replace(/we swap\b/g, "weswap")
    .replace(/وی ?سواپ(?: ?(?:ایکس|اکس))?/g, "weswapx")
    .replace(/ماسک ?اکس/g, "muskox");
}

// A word feature carries most of the weight. Trigrams let close spellings
// share evidence without making a single common letter a strong match.
function features(text: string) {
  const v: Vector = new Map();
  for (const word of text.split(" ")) {
    if (!word || fillers.has(word)) continue;
    v.set(word, 1);
    if (word.length < 3) continue;
    const padded = "^" + word + "$";
    for (let i = 0; i < word.length; i++) v.set("#" + padded.slice(i, i + 3), 1 / Math.sqrt(word.length));
  }
  return v;
}

function weight(v: Vector, frequencies: Vector, size: number) {
  let sum = 0;
  for (const [key, value] of v) {
    const w = value * (1 + Math.log((size + 1) / (1 + (frequencies.get(key) ?? 0))));
    v.set(key, w);
    sum += w * w;
  }
  const norm = Math.sqrt(sum);
  for (const [key, value] of v) v.set(key, value / norm);
  return v;
}

function similarity(a: Vector, b: Vector) {
  let score = 0;
  for (const [key, value] of a) score += value * (b.get(key) ?? 0);
  return score;
}

// Fit a TF-IDF nearest-neighbour classifier on reviewed examples only.
// No input to reply() can change the corpus or the learned weights.
export function trainGuide(corpus: Record<string, Topic>) {
  const frequencies: Vector = new Map();
  const rows = Object.entries(corpus).flatMap(([id, topic]) => topic.examples.map(example => {
    const text = normalize(example);
    const vector = features(text);
    for (const key of vector.keys()) frequencies.set(key, (frequencies.get(key) ?? 0) + 1);
    return { id, text, vector };
  }));
  for (const row of rows) weight(row.vector, frequencies, rows.length);

  return function reply(question: string, language: Language) {
    const raw = question.trim().slice(0, 300);
    const text = normalize(raw);
    const lang = /\p{Script=Arabic}/u.test(raw) ? "fa"
      : /[a-z]/i.test(text.replace(/\b(?:weswapx?|muskox|weket|github|ai|m|sina|net|gsap)\b/g, "")) ? "en" : language;

    const query = weight(features(text), frequencies, rows.length);
    let best = 0, id = "";
    for (const row of rows) {
      // Exact examples take precedence over ties after removing filler words.
      if (row.text === text) { id = row.id; best = 1; break; }
      const score = similarity(query, row.vector);
      if (score > best) { best = score; id = row.id; }
    }
    // Decline private, transactional and unsupported biographical questions
    // even if they contain a high-scoring project or person name.
    const unrelated = /\b(?:password|secret|token|key|address|birth\w*|age|old|married|salary|live[sd]?|safe|price|investment|wallet|buy|sell|profit|born)\b|where (?:is|was) .+ from|اهل کجا|تولد|سن سینا|سالشه|ساله است|رمز|ادرس|خونه|حقوق|خرید|فروش|قیمت|سرمایه|کیف پول|امنیت|سود|متاهل|ازدواج/.test(text);
    const wantsContact = /\b(?:phone|mobile|call|email|e mail|contact|reach|hire)\b|شماره|تلفن|ایمیل|تماس|همکاری/.test(text);
    if (wantsContact && !unrelated && !/\b(?:bank|card|account|support)\b|کارت|حساب|پشتیبانی|بانک/.test(text)) {
      id = "contact";
      best = 1;
    }
    const topic = !unrelated && best >= 0.47 ? corpus[id] : undefined;
    return {
      lang, id: topic ? id : "unknown", chapter: topic?.chapter,
      answer: topic?.[lang] ?? (lang === "fa"
        ? "برای این سؤال در روایت سینا جوابی پیدا نکردم. می‌تونی درباره‌ی تخصصش، لوگو یا راه همکاری بپرسی."
        : "I couldn’t find that in Sina’s story. Try asking about his skills, the logo or how to collaborate."),
    };
  };
}
