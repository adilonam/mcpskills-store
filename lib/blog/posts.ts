export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: {
    label: string;
    code: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  category: "Guide" | "Roundup" | "Tutorial" | "Architecture";
  tags: string[];
  author: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  relatedProductHandles: string[];
  /** Optional visible FAQ; rendered on the page and as FAQPage JSON-LD. */
  faqs?: BlogFaq[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "fetch-mcp-server-setup-guide",
    title: "Fetch MCP Server: Setup Guide & Fetch vs Firecrawl vs Tavily",
    description:
      "How to install the free Fetch MCP server (uvx mcp-server-fetch) in Cursor, Claude or VS Code, what it can and cannot fetch, and when to use Firecrawl, Tavily, Exa or Playwright MCP instead.",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    readingTime: "6 min read",
    category: "Tutorial",
    tags: ["MCP", "Fetch MCP", "Web Scraping", "Cursor", "Claude"],
    author: "MCP Skills Store Editorial",
    keyTakeaways: [
      "The Fetch MCP server is an official Model Context Protocol reference server that fetches a URL and returns its content as Markdown. It is free, open source and needs no API key: add \"command\": \"uvx\", \"args\": [\"mcp-server-fetch\"] to your MCP config.",
      "Fetch does not run page JavaScript, obeys robots.txt for model-initiated requests by default, and refuses private and loopback addresses unless you pass --allow-private-ips.",
      "Use Fetch for reading docs, changelogs and articles; use Firecrawl, Tavily or Exa when you need search, crawling or extraction at scale, and Playwright MCP when a page needs a real browser.",
    ],
    sections: [
      {
        heading: "What is the Fetch MCP server?",
        paragraphs: [
          "Fetch MCP is one of the official reference servers in the modelcontextprotocol/servers repository. It gives an AI agent a single fetch tool that downloads a web page and converts the HTML to Markdown, so models such as Claude, GPT or Gemini can read live documentation, release notes and articles instead of relying on stale training data.",
          "It runs locally on your machine as a Python package (mcp-server-fetch), launched by your MCP client over stdio. There is no account, no API key and no usage fee.",
        ],
      },
      {
        heading: "How do I install the Fetch MCP server?",
        paragraphs: [
          "Install uv (which provides uvx), then add the server to your client's MCP configuration file: .cursor/mcp.json for Cursor, claude_desktop_config.json for Claude Desktop, or your editor's MCP settings. Reload the client and ask it to fetch a URL to confirm the tool is available. You can also install it with pip install mcp-server-fetch or run the official Docker image.",
        ],
        codeBlock: {
          label: "mcp.json — Fetch MCP server via uvx",
          code: `{
  "mcpServers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}`,
        },
      },
      {
        heading: "What can the fetch tool do?",
        paragraphs: [
          "The server exposes one tool, fetch, and a matching fetch prompt. The tool arguments map directly to how agents read long pages:",
        ],
        bullets: [
          "url (required): the page to fetch.",
          "max_length: maximum characters returned, 5000 by default, so long pages do not flood the context window.",
          "start_index: where to continue reading, which lets the model page through a long document in chunks.",
          "raw: return the response body without HTML simplification.",
          "timeout_ms: per-call HTTP timeout (30 seconds by default unless configured).",
        ],
      },
      {
        heading: "What are the limits and safety defaults?",
        paragraphs: [
          "Fetch is deliberately simple. Knowing its defaults avoids confusion when a page comes back empty or refused:",
        ],
        bullets: [
          "No JavaScript: content that a script adds after page load is not visible. Use a browser tool such as Playwright MCP for single-page apps.",
          "robots.txt: requests made by the model through the tool obey the site's robots.txt by default; add --ignore-robots-txt to the args only when you are allowed to.",
          "Private networks blocked: private, loopback, link-local and cloud metadata addresses are refused by default (--allow-private-ips turns this off), and every redirect hop is checked.",
          "Allow-lists: --allowed-hosts restricts fetching to specific domains, for example docs.python.org.",
          "Size cap: at most 5 MiB of a response body is read.",
        ],
      },
      {
        heading: "Fetch vs Firecrawl vs Tavily vs Exa vs Playwright MCP",
        paragraphs: [
          "All five are listed free on MCP Skills Store, but they solve different problems. Fetch reads one known URL. Firecrawl (FIRECRAWL_API_KEY or a self-hosted instance) adds web search, scraping to Markdown, site mapping and crawling. Tavily (Tavily API key) offers search, extract, map and crawl tools tuned for research agents. Exa runs as a hosted MCP endpoint at https://mcp.exa.ai/mcp for neural web search and page fetching. Playwright MCP drives a real browser, so it handles JavaScript-heavy pages, forms and clicks.",
          "A practical rule: start with Fetch for documentation and articles you can name; add Firecrawl, Tavily or Exa when the agent must discover pages by searching or crawl a whole site; add Playwright MCP when the content only exists after JavaScript runs or behind interactions. Hosted providers need their own accounts, so check each provider's pricing and limits before relying on them.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the Fetch MCP server free?",
        answer:
          "Yes. Fetch MCP is an open-source reference server from the Model Context Protocol project. It runs locally with uvx, pip or Docker and needs no API key or account.",
      },
      {
        question: "Why does Fetch MCP return an empty or partial page?",
        answer:
          "Fetch does not execute JavaScript, so content rendered client-side is missing, and it returns 5000 characters by default. Ask the agent to continue with start_index, raise max_length, or use Playwright MCP for JavaScript-heavy sites.",
      },
      {
        question: "Can Fetch MCP access localhost or internal URLs?",
        answer:
          "Not by default. It refuses private, loopback, link-local and cloud metadata addresses. The --allow-private-ips argument disables that guard, which you should only do on a trusted machine.",
      },
      {
        question: "Does Fetch MCP respect robots.txt?",
        answer:
          "Yes for requests the model makes through the tool. User-initiated requests through the fetch prompt are not checked. The --ignore-robots-txt argument turns the check off.",
      },
    ],
    relatedProductHandles: [
      "fetch-mcp-server",
      "firecrawl-mcp-server",
      "tavily-mcp-server",
      "exa-mcp-server",
      "playwright-mcp",
      "apify-mcp-server",
    ],
  },
  {
    slug: "what-is-model-context-protocol-mcp",
    title: "What Is Model Context Protocol (MCP)? Complete Guide for AI Agents",
    description:
      "Learn how Model Context Protocol (MCP) standardizes how coding agents like Cursor, Claude, and Windsurf connect to GitHub, browsers, databases, and local tools.",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-26",
    readingTime: "6 min read",
    category: "Guide",
    tags: ["MCP", "AI Agents", "Architecture", "Cursor", "Claude"],
    author: "MCP Skills Store Editorial",
    keyTakeaways: [
      "Model Context Protocol (MCP) is an open JSON-RPC standard that lets AI models discover and call external tools, resources, and prompts through one uniform interface.",
      "MCP eliminates custom N×M glue code: build one MCP server and it works across Cursor, Claude Code, Claude Desktop, Windsurf, and VS Code.",
      "Servers run either locally over stdio (npx, uvx, Docker) or remotely over Streamable HTTP with OAuth.",
    ],
    sections: [
      {
        heading: "Why Model Context Protocol Exists",
        paragraphs: [
          "Before MCP, every AI coding assistant had to maintain bespoke integrations for GitHub, Postgres, browsers, issue trackers, and local files. If you switched from one IDE or desktop assistant to another, your custom tool bindings broke immediately.",
          "Model Context Protocol solves that fragmentation the same way LSP (Language Server Protocol) solved editor language support. An MCP server exposes structured tools, readable resources, and prompt templates using a standard JSON-RPC schema. Any MCP-compatible client—Cursor, Claude Code, Claude Desktop, Windsurf, or VS Code—can connect to that server in seconds.",
        ],
      },
      {
        heading: "How MCP Architecture Works",
        paragraphs: [
          "An MCP setup consists of three simple pieces: the Host (your IDE or AI app), the Client (the protocol handler inside the host), and one or more MCP Servers (lightweight processes or remote HTTP endpoints that expose real capabilities).",
        ],
        bullets: [
          "Tools: executable actions the model can invoke—such as creating a GitHub pull request, running a SQL query in Supabase, or clicking a button in Playwright.",
          "Resources: structured read-only data like files, database schemas, or documentation chunks.",
          "Prompts: reusable, parameterized prompt workflows exposed by the server.",
        ],
      },
      {
        heading: "Local Stdio vs. Remote HTTP MCP Servers",
        paragraphs: [
          "Most developers start with stdio servers launched locally via npx or uvx—for example, Playwright MCP, Filesystem MCP, Memory MCP, and Context7. Because they run on your machine, they have direct access to local files, localhost dev servers, and local Git repositories.",
          "Remote HTTP MCP servers—like the hosted GitHub MCP Server and Supabase MCP Server—run in the cloud and authenticate via OAuth. You simply paste a URL into your mcp.json config without managing local binaries or rotating personal access tokens by hand.",
        ],
        codeBlock: {
          label: "Example mcp.json combining remote HTTP and local stdio servers",
          code: `{
  "mcpServers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    },
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    },
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"]
    }
  }
}`,
        },
      },
      {
        heading: "Security Best Practices When Installing MCP Servers",
        paragraphs: [
          "Because MCP servers give AI agents real capabilities, apply least-privilege defaults from day one:",
        ],
        bullets: [
          "Scope local paths strictly: when configuring Filesystem MCP or Git MCP, pass only the specific project directory—never your home folder.",
          "Use read-only modes for production data: Supabase MCP supports ?read_only=true and ?project_ref=... so agents can debug schemas safely.",
          "Prefer verified open-source servers from official maintainers (GitHub, Microsoft, Upstash, Supabase, Anthropic, and the reference modelcontextprotocol/servers repository).",
        ],
      },
    ],
    relatedProductHandles: [
      "github-mcp-server",
      "playwright-mcp",
      "context7",
      "filesystem-mcp-server",
    ],
  },
  {
    slug: "top-free-mcp-servers-for-cursor-claude-windsurf",
    title: "Top Free MCP Servers for Cursor, Claude & Windsurf (2026)",
    description:
      "A curated, battle-tested roundup of the best free open-source MCP servers for full-stack coding, browser QA, live docs, Postgres, and persistent agent memory.",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-26",
    readingTime: "7 min read",
    category: "Roundup",
    tags: ["MCP", "Cursor", "Claude Code", "Windsurf", "Developer Tools"],
    author: "MCP Skills Store Editorial",
    keyTakeaways: [
      "You don't need 30 MCP servers—installing 4 to 6 high-signal servers avoids tool bloat while covering 95% of daily engineering workflows.",
      "Context7 + Playwright MCP + GitHub MCP form the highest-leverage core stack for web and full-stack developers.",
      "Every server listed below is 100% free, open source, and ready to install with a 1-click copyable agent prompt on MCP Skills Store.",
    ],
    sections: [
      {
        heading: "1. Context7 — Stop Fighting Outdated Framework Docs",
        paragraphs: [
          "If you install only one MCP server for web development, make it Context7. Built by Upstash, Context7 resolves the exact library version in your stack—Next.js 16, Tailwind CSS v4, React 19, Zod v4, Prisma—and injects fresh, version-accurate code snippets straight into your agent's context. Hallucinated deprecated APIs drop almost to zero.",
        ],
      },
      {
        heading: "2. Playwright MCP — Deterministic Browser Verification",
        paragraphs: [
          "Microsoft's Playwright MCP lets your coding agent drive Chromium via structured accessibility snapshots instead of slow pixel-guessing screenshots. Have your agent open localhost:3000, test forms, inspect console errors, check mobile layouts, and write Playwright E2E specs automatically.",
        ],
      },
      {
        heading: "3. GitHub MCP Server — Issues, PRs & Actions Without Tab Switching",
        paragraphs: [
          "GitHub's official MCP server connects Cursor, Claude, or Windsurf directly to your repositories, pull request diffs, code scanning alerts, and failing GitHub Actions logs. Connect via the hosted HTTP endpoint at https://api.githubcopilot.com/mcp/ or run it locally with Docker.",
        ],
      },
      {
        heading: "4. Supabase MCP Server — Schema, SQL & RLS Advisors",
        paragraphs: [
          "For full-stack apps backed by Postgres and Supabase, the official Supabase MCP server lets agents inspect live tables, check Row-Level Security policies, read Edge Function logs, and draft clean migrations—with built-in read-only and project-ref scoping for safety.",
        ],
      },
      {
        heading: "5. Sequential Thinking, Memory, Git, Fetch & Filesystem",
        paragraphs: [
          "The official Model Context Protocol reference servers round out any developer workstation:",
        ],
        bullets: [
          "Sequential Thinking MCP: gives your agent a structured, revisable reasoning scratchpad for complex debugging and system design.",
          "Memory MCP: persists project conventions, architecture decisions, and preferences in a local knowledge graph across sessions.",
          "Fetch MCP: pulls live web pages, changelogs, and llms.txt files as clean Markdown.",
          "Git & Filesystem MCP: ideal for Claude Desktop and sandboxed local assistants that need structured repository and file access.",
        ],
      },
    ],
    relatedProductHandles: [
      "context7",
      "playwright-mcp",
      "github-mcp-server",
      "supabase-mcp-server",
    ],
  },
  {
    slug: "how-to-install-and-use-ai-agent-skills",
    title: "How to Install and Use AI Agent Skills in 60 Seconds",
    description:
      "Step-by-step tutorial on installing SKILL.md Agent Skills in Claude Code, Cursor, and Windsurf so your AI assistant masters repeatable engineering workflows.",
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-26",
    readingTime: "5 min read",
    category: "Tutorial",
    tags: ["Agent Skills", "SKILL.md", "Claude Code", "Cursor", "Tutorial"],
    author: "MCP Skills Store Editorial",
    keyTakeaways: [
      "An Agent Skill is simply a folder containing a SKILL.md manifest plus optional helper scripts and reference files.",
      "Skills use progressive disclosure: agents read only the short skill description until a matching task triggers loading the full playbook.",
      "Drop skills into .claude/skills/ or .agents/skills/ in your repo to share them across your entire team via Git.",
    ],
    sections: [
      {
        heading: "What Is Inside an Agent Skill?",
        paragraphs: [
          "Unlike a monolithic system prompt that bloats every single chat turn, an Agent Skill is a modular folder. At its root sits a SKILL.md file with YAML frontmatter (name and description) followed by concise, step-by-step instructions, checklists, and links to any bundled scripts or reference docs.",
        ],
        codeBlock: {
          label: "Minimal SKILL.md folder layout",
          code: `.agents/skills/
└── seo-audit/
    ├── SKILL.md
    ├── references/
    │   └── schema-checklist.md
    └── scripts/
        └── check-meta.mjs`,
        },
      },
      {
        heading: "Install Anthropic Agent Skills in 3 Commands",
        paragraphs: [
          "The fastest way to try production-grade skills is Anthropic's open-source skills repository. Clone it, pick the skills you need, and copy their folders into your project or global skills directory:",
        ],
        codeBlock: {
          label: "Clone and copy a skill into your project",
          code: `git clone https://github.com/anthropics/skills.git /tmp/anthropic-skills
mkdir -p .agents/skills
cp -r /tmp/anthropic-skills/skills/mcp-builder .agents/skills/`,
        },
      },
      {
        heading: "Or Let Your Agent Install It for You",
        paragraphs: [
          "Every listing on MCP Skills Store opens with a 'What to paste to your agent' card. Copy the prompt on the Anthropic Agent Skills product page, paste it into Claude Code or Cursor, and your agent will clone the repository, list the available skills, and place the chosen folders in the right directory automatically.",
        ],
      },
      {
        heading: "Tips for Writing Your Own Team Skills",
        paragraphs: [
          "Once you install a few community skills, turning your team's internal runbooks into skills is straightforward:",
        ],
        bullets: [
          "Write a trigger-clear description in YAML frontmatter explaining exact user intents that should activate the skill.",
          "Keep SKILL.md focused on decision rules and verification checks; move long API tables into a references/ subfolder.",
          "Commit .agents/skills/ alongside AGENTS.md so every teammate and cloud coding agent shares the exact same standards.",
        ],
      },
    ],
    relatedProductHandles: [
      "anthropic-agent-skills",
      "filesystem-mcp-server",
      "memory-mcp-server",
      "sequential-thinking-mcp-server",
    ],
  },
  {
    slug: "mcp-vs-agent-skills-when-to-use-each",
    title: "MCP vs. Agent Skills: When to Use Each in Your Coding Workflow",
    description:
      "Understand the practical difference between Model Context Protocol (MCP) servers and SKILL.md Agent Skills—and how combining both unlocks reliable autonomous agents.",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-26",
    readingTime: "5 min read",
    category: "Architecture",
    tags: ["MCP", "Agent Skills", "Architecture", "Best Practices"],
    author: "MCP Skills Store Editorial",
    keyTakeaways: [
      "MCP gives your agent hands (live tools, APIs, databases, browsers); Agent Skills give your agent expertise (repeatable playbooks, quality bars, and domain workflows).",
      "Use an MCP server when the agent needs authenticated live data or actions; use an Agent Skill when the agent needs structured methodology.",
      "The strongest setups combine both: e.g. Playwright MCP + a webapp-testing Skill, or GitHub MCP + a PR-review Skill.",
    ],
    sections: [
      {
        heading: "The Core Distinction: Capabilities vs. Playbooks",
        paragraphs: [
          "Developers often ask whether Agent Skills replace MCP servers or vice versa. In practice, they solve two completely different layers of the agent stack and work best together.",
          "An MCP server is a runtime capability layer: it connects the model to external systems—GitHub, Supabase, Chromium, local Git, or live web pages—through typed tool schemas. An Agent Skill (SKILL.md) is a procedural knowledge layer: it teaches the model how to orchestrate tools, what pitfalls to avoid, what output structure to follow, and how to verify its own work.",
        ],
      },
      {
        heading: "When to Reach for an MCP Server",
        paragraphs: [
          "Choose or build an MCP server whenever your agent needs real-time state or side effects outside its built-in sandbox:",
        ],
        bullets: [
          "Reading or writing external platforms (GitHub issues, Supabase schemas, Slack, Shopify).",
          "Driving a real browser to test UI interactions and read runtime console logs (Playwright MCP).",
          "Fetching live, version-specific documentation (Context7) or web pages (Fetch MCP).",
          "Persisting structured long-term memory across chat sessions (Memory MCP).",
        ],
      },
      {
        heading: "When to Reach for an Agent Skill",
        paragraphs: [
          "Choose or write an Agent Skill whenever you want consistent quality, methodology, or domain conventions without maintaining a running server process:",
        ],
        bullets: [
          "Codifying your design system, shadcn/ui component rules, or SEO/GEO publishing checklists.",
          "Generating polished deliverables like DOCX reports, PPTX decks, or PDF summaries.",
          "Guiding multi-step engineering workflows such as building a new MCP server or running an end-to-end QA pass.",
        ],
      },
      {
        heading: "How They Multiply Each Other",
        paragraphs: [
          "Pairing an MCP server with a matching Agent Skill turns a good assistant into a dependable teammate. For example: pair Playwright MCP with a webapp-testing Skill so the agent not only knows how to click buttons, but systematically verifies desktop/mobile viewports, console errors, and accessibility states. Pair Supabase MCP with a migration-safety Skill so it always inspects RLS policies and tests on a branch before touching schemas.",
        ],
      },
    ],
    relatedProductHandles: [
      "anthropic-agent-skills",
      "playwright-mcp",
      "github-mcp-server",
      "supabase-mcp-server",
    ],
  },
];

export function getAllBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
