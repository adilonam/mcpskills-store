/**
 * Generate lib/blog/translations/{locale}.json from English blog posts.
 * Run: node --experimental-strip-types scripts/generate-blog-translations.mjs [locale]
 */
import { readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const SEP = "\n⟦SEP⟧\n";

const LOCALES = {
  es: { google: "es", readingTime: (n) => `${n} min de lectura` },
  de: { google: "de", readingTime: (n) => `${n} Min. Lesezeit` },
  ja: { google: "ja", readingTime: (n) => `約${n}分` },
  fr: { google: "fr", readingTime: (n) => `${n} min de lecture` },
  pt: { google: "pt", readingTime: (n) => `${n} min de leitura` },
  ru: { google: "ru", readingTime: (n) => `${n} мин чтения` },
  it: { google: "it", readingTime: (n) => `${n} min di lettura` },
  zh: { google: "zh-CN", readingTime: (n) => `阅读约 ${n} 分钟` },
  nl: { google: "nl", readingTime: (n) => `${n} min lezen` },
  ar: { google: "ar", readingTime: (n) => `${n} دقائق قراءة` },
  hi: { google: "hi", readingTime: (n) => `${n} मिनट पढ़ें` },
};

const BRANDS = [
  "MCP Skills Store",
  "Model Context Protocol",
  "Fetch MCP",
  "Firecrawl",
  "Tavily",
  "Exa",
  "Playwright MCP",
  "Context7",
  "GitHub MCP",
  "Supabase MCP",
  "Memory MCP",
  "Filesystem MCP",
  "Sequential Thinking MCP",
  "Git MCP",
  "Claude Code",
  "Claude Desktop",
  "Claude",
  "Cursor",
  "Windsurf",
  "VS Code",
  "ChatGPT",
  "Gemini",
  "Anthropic",
  "Upstash",
  "Microsoft",
  "GitHub",
  "Supabase",
  "Postgres",
  "Docker",
  "SKILL.md",
  "Agent Skills",
  "Agent Skill",
  "mcp-server-fetch",
  "uvx",
  "npx",
  "llms.txt",
  "JSON-RPC",
  "OAuth",
  "stdio",
  "Chromium",
  "Next.js",
  "Tailwind CSS",
  "React",
  "Zod",
  "Prisma",
  "Edge Function",
  "Row-Level Security",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function protectText(text) {
  const tokens = [];
  let out = text;
  // Longer brands first
  const brands = [...BRANDS].sort((a, b) => b.length - a.length);
  for (const brand of brands) {
    const re = new RegExp(brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
    out = out.replace(re, (m) => {
      const id = `⟦B${tokens.length}⟧`;
      tokens.push({ id, value: m });
      return id;
    });
  }
  out = out.replace(/`[^`]+`/g, (m) => {
    const id = `⟦C${tokens.length}⟧`;
    tokens.push({ id, value: m });
    return id;
  });
  out = out.replace(/https?:\/\/[^\s)]+/g, (m) => {
    const id = `⟦U${tokens.length}⟧`;
    tokens.push({ id, value: m });
    return id;
  });
  out = out.replace(/--[a-z0-9-]+/g, (m) => {
    const id = `⟦F${tokens.length}⟧`;
    tokens.push({ id, value: m });
    return id;
  });
  return { protected: out, tokens };
}

function unprotectText(text, tokens) {
  let out = text;
  for (const tok of tokens) {
    out = out.split(tok.id).join(tok.value);
  }
  return out;
}

async function translateText(text, targetLang, retries = 5) {
  if (!text.trim()) return text;
  const { protected: prot, tokens } = protectText(text);
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
    encodeURIComponent(targetLang) +
    "&dt=t&q=" +
    encodeURIComponent(prot);
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(url);
      if (res.status === 429) {
        await sleep(2500 * (attempt + 1));
        continue;
      }
      if (!res.ok) throw new Error(`Translate failed ${res.status}`);
      const data = await res.json();
      const translated = data[0].map((x) => x[0]).join("");
      return unprotectText(translated, tokens);
    } catch (e) {
      if (attempt === retries - 1) throw e;
      await sleep(1500 * (attempt + 1));
    }
  }
  return text;
}

async function translateMany(strings, targetLang) {
  // Chunk to avoid URL length limits
  const chunkSize = 8;
  const out = [];
  for (let i = 0; i < strings.length; i += chunkSize) {
    const chunk = strings.slice(i, i + chunkSize);
    const combined = chunk.join(SEP);
    const translated = await translateText(combined, targetLang);
    let parts = translated.split(/\n?⟦SEP⟧\n?/);
    if (parts.length !== chunk.length) {
      parts = [];
      for (const s of chunk) {
        parts.push(await translateText(s, targetLang));
        await sleep(100);
      }
    }
    out.push(...parts);
    await sleep(150);
  }
  return out;
}

function localizeReadingTime(en, readingTimeFn) {
  const m = en.match(/(\d+)/);
  if (m) return readingTimeFn(Number(m[1]));
  return en;
}

async function translatePost(post, cfg) {
  const strings = [
    post.title,
    post.description,
    ...post.keyTakeaways,
    ...post.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bullets ?? []),
      ...(s.codeBlock ? [s.codeBlock.label] : []),
    ]),
    ...(post.faqs ?? []).flatMap((f) => [f.question, f.answer]),
  ];

  const translated = await translateMany(strings, cfg.google);
  let idx = 0;
  const title = translated[idx++];
  const description = translated[idx++];
  const keyTakeaways = post.keyTakeaways.map(() => translated[idx++]);
  const sections = post.sections.map((s) => {
    const heading = translated[idx++];
    const paragraphs = s.paragraphs.map(() => translated[idx++]);
    const section = { heading, paragraphs };
    if (s.bullets?.length) {
      section.bullets = s.bullets.map(() => translated[idx++]);
    }
    if (s.codeBlock) {
      section.codeBlock = { label: translated[idx++] };
    }
    return section;
  });
  const faqs = (post.faqs ?? []).map(() => ({
    question: translated[idx++],
    answer: translated[idx++],
  }));

  const result = {
    title,
    description,
    readingTime: localizeReadingTime(post.readingTime, cfg.readingTime),
    keyTakeaways,
    sections,
  };
  if (faqs.length) result.faqs = faqs;
  return result;
}

async function main() {
  const sourcePath = join(root, "lib/blog/translations/_en-source.json");
  const posts = JSON.parse(readFileSync(sourcePath, "utf8"));
  const only = process.argv[2];
  const localeEntries = Object.entries(LOCALES).filter(([code]) => !only || code === only);

  for (const [locale, cfg] of localeEntries) {
    console.log(`\n=== ${locale} ===`);
    const out = {};
    for (const post of posts) {
      console.log(`  ${post.slug}`);
      out[post.slug] = await translatePost(post, cfg);
      await sleep(250);
    }
    const path = join(root, "lib/blog/translations", `${locale}.json`);
    writeFileSync(path, JSON.stringify(out, null, 2) + "\n", "utf8");
    console.log(`Wrote ${path} (${Object.keys(out).length} posts)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
