export interface CatalogCapability {
  title: string;
  description: string;
}

export interface CatalogProductContent {
  handle: string;
  title: string;
  type: "mcp" | "skills";
  tagline: string;
  license: string;
  repoUrl: string;
  compatibility: string[];
  agentPrompt: string;
  quickConfigLabel: string;
  quickConfig: string;
  overview: string[];
  capabilities: CatalogCapability[];
  useCases: string[];
  prerequisites: string[];
  examplePrompts: string[];
}

export const CATALOG_PRODUCTS: Record<string, CatalogProductContent> = {
  "github-mcp-server": {
    handle: "github-mcp-server",
    title: "GitHub MCP Server",
    type: "mcp",
    tagline:
      "Connect AI coding agents directly to GitHub repositories, pull requests, issues, Actions workflows, and code security alerts.",
    license: "MIT",
    repoUrl: "https://github.com/github/github-mcp-server",
    compatibility: ["Cursor", "Claude Code", "Claude Desktop", "Windsurf", "VS Code"],
    agentPrompt: `Install and configure the official GitHub MCP Server for my AI client.

1. Add the remote GitHub MCP server to my MCP configuration file (e.g. .cursor/mcp.json, claude_desktop_config.json, or ~/.codeium/windsurf/mcp_config.json):
{
  "mcpServers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    }
  }
}

2. If my environment requires a local stdio server instead of the hosted HTTP endpoint, configure it with Docker and a GITHUB_PERSONAL_ACCESS_TOKEN environment variable:
   docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server

3. After updating the config, verify the connection by listing my 3 most recently updated GitHub repositories and confirming read access works.`,
    quickConfigLabel: "Remote HTTP MCP config",
    quickConfig: `{
  "mcpServers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    }
  }
}`,
    overview: [
      "GitHub's official Model Context Protocol (MCP) Server bridges your AI coding assistant directly with the GitHub platform. Instead of manually copying diffs, issue threads, or failing CI logs into chat, your agent can inspect repositories, read commit history, review pull requests, triage issues, and query GitHub Actions runs using structured tool calls.",
      "Built and maintained by GitHub under the MIT license, the server supports both a hosted remote HTTP endpoint (authenticated via OAuth or personal access token) and a self-hosted local Docker container for air-gapped or custom enterprise workflows. It exposes fine-grained toolsets so you can enable only the scopes your team needs—from read-only code exploration to full PR creation and workflow automation.",
    ],
    capabilities: [
      {
        title: "Repository & Code Navigation",
        description:
          "Search code across organizations, read files at specific branches or SHAs, inspect directory trees, and compare commits without cloning locally.",
      },
      {
        title: "Pull Request Lifecycle Management",
        description:
          "Create pull requests, read line-by-line diffs, post inline review comments, summarize reviewer feedback, and check mergeability or branch protection status.",
      },
      {
        title: "Issue Triage & Project Tracking",
        description:
          "List, filter, create, label, and update GitHub Issues, link issues to PRs, and draft release notes straight from closed milestones.",
      },
      {
        title: "GitHub Actions & CI Debugging",
        description:
          "Inspect workflow runs, fetch failed job logs, diagnose build or test errors automatically, and re-run failed checks from your editor.",
      },
      {
        title: "Code Security & Dependabot Insights",
        description:
          "Query code scanning alerts, secret scanning findings, and Dependabot vulnerability advisories to prioritize security patches.",
      },
    ],
    useCases: [
      "Automated PR review preparation: ask your agent to read an open PR diff, check failing GitHub Actions logs, and propose targeted fixes.",
      "Cross-repo architecture research: search how an internal SDK or API contract is consumed across multiple repositories in your organization.",
      "Weekly engineering digests: summarize merged PRs, closed issues, and open security alerts into a clean changelog.",
      "Rapid issue reproduction: pull full issue context, linked comments, and stack traces directly into your coding session.",
    ],
    prerequisites: [
      "A GitHub account with access to the target repositories.",
      "For the remote server: an MCP client that supports Streamable HTTP / OAuth (Cursor, VS Code, Claude Code, Windsurf).",
      "For the local Docker server: Docker installed and a fine-grained GitHub Personal Access Token (PAT) scoped to the minimum required permissions.",
      "Security tip: start with read-only scopes or specific repositories before granting write permissions to production repos.",
    ],
    examplePrompts: [
      "List the 5 most recent open pull requests in adilonam/mcpskills-store and highlight any with failing CI checks.",
      "Inspect the latest failed GitHub Actions workflow on main, read the error log, and explain the root cause.",
      "Search across this repo for all occurrences of generateMetadata and summarize any missing OpenGraph fields.",
      "Draft a structured release changelog from all PRs merged into main over the last 14 days.",
    ],
  },

  "playwright-mcp": {
    handle: "playwright-mcp",
    title: "Playwright MCP",
    type: "mcp",
    tagline:
      "Give AI agents fast, deterministic browser automation powered by structured accessibility snapshots instead of fragile screenshots.",
    license: "Apache-2.0",
    repoUrl: "https://github.com/microsoft/playwright-mcp",
    compatibility: ["Cursor", "Claude Code", "Claude Desktop", "Windsurf", "VS Code"],
    agentPrompt: `Install and configure Microsoft's Playwright MCP server for my AI client.

1. Add the following entry to my MCP configuration file (.cursor/mcp.json, claude_desktop_config.json, or equivalent):
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}

2. Ensure Node.js 18+ is available and install Playwright browsers if needed (npx playwright install chromium).
3. Verify the installation by opening https://mcpskills.store in Playwright, reading the accessibility tree snapshot, and reporting the page title and main navigation links.`,
    quickConfigLabel: "Stdio MCP config",
    quickConfig: `{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}`,
    overview: [
      "Playwright MCP is Microsoft's official Model Context Protocol server for browser automation. Rather than relying solely on slow, token-heavy vision screenshots to guess pixel coordinates, Playwright MCP exposes the browser's structured accessibility tree—allowing LLMs to read semantic roles, labels, and element references with speed and precision.",
      "Because it runs on Playwright's battle-tested engine (Chromium, Firefox, and WebKit), coding agents can launch local dev servers, click through multi-step user flows, fill forms, inspect console errors and network requests, verify responsive layouts, and generate reproducible Playwright end-to-end tests in one loop.",
    ],
    capabilities: [
      {
        title: "Accessibility-Tree Navigation",
        description:
          "Reads structured DOM semantics and ARIA roles so agents click, type, and assert accurately without brittle XPath or vision guesses.",
      },
      {
        title: "Full Browser Interaction",
        description:
          "Navigate URLs, click buttons, fill forms, select dropdowns, upload files, handle dialogs, and switch tabs programmatically.",
      },
      {
        title: "Console & Network Diagnostics",
        description:
          "Capture JavaScript runtime errors, failed HTTP requests, and console warnings while testing your frontend.",
      },
      {
        title: "Visual & PDF Capture on Demand",
        description:
          "Take targeted full-page or element screenshots and inspect rendered states when visual QA is needed.",
      },
      {
        title: "Headless or Headed Execution",
        description:
          "Run silently in CI/local verification loops or launch a visible browser window to watch and debug flows interactively.",
      },
    ],
    useCases: [
      "End-to-end feature verification: have your coding agent start localhost:3000, walk through checkout or signup, and confirm zero console errors.",
      "Automated test authoring: explore an existing web app interactively and output clean Playwright .spec.ts tests.",
      "Visual & responsive audits: check mobile and desktop viewports for overflow, broken images, or missing ARIA labels.",
      "Live web scraping & research: extract structured tables or documentation from JavaScript-rendered single-page apps.",
    ],
    prerequisites: [
      "Node.js 18 or newer with npx available in your PATH.",
      "First run may download the Chromium binary automatically, or run npx playwright install chromium ahead of time.",
      "Security tip: avoid logging into sensitive production banking or admin accounts inside an unsupervised browser session.",
    ],
    examplePrompts: [
      "Open http://localhost:3000, test the All / MCP / Skills filter tabs, and report any console or network errors.",
      "Navigate to /products/github-mcp-server, click the Copy prompt button, and verify the UI feedback state updates.",
      "Resize the viewport to 390x844 (mobile), check for horizontal overflow on /blog, and list any layout issues.",
      "Walk through the search modal flow and write a Playwright E2E test covering what you observed.",
    ],
  },

  context7: {
    handle: "context7",
    title: "Context7",
    type: "mcp",
    tagline:
      "Inject live, version-specific library documentation and real code examples directly into your coding agent's prompt context.",
    license: "MIT",
    repoUrl: "https://github.com/upstash/context7",
    compatibility: ["Cursor", "Claude Code", "Claude Desktop", "Windsurf", "VS Code"],
    agentPrompt: `Install and configure the Context7 MCP server so you can fetch up-to-date, version-specific library documentation while coding.

1. Run the official setup CLI or add Context7 directly to my MCP configuration file:
   CLI option: npx ctx7 setup

   Manual MCP JSON option:
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"]
    }
  }
}

2. After configuring Context7, verify it works by resolving the library ID for "next.js" and fetching a brief summary of Next.js 16 App Router metadata APIs.`,
    quickConfigLabel: "CLI & Stdio MCP config",
    quickConfig: `{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"]
    }
  }
}`,
    overview: [
      "One of the biggest pain points with AI coding assistants is stale training data: models routinely hallucinate deprecated flags, old Next.js or Tailwind v3 syntax, or removed SDK methods. Context7, built by Upstash, eliminates that problem by fetching live, version-exact documentation and verified code snippets straight from source repositories at prompt time.",
      "Whenever you are working with fast-moving frameworks—Next.js 16, Tailwind CSS v4, React 19, Prisma, Supabase, Vercel AI SDK, or Shadcn UI—Context7 resolves the exact library and pulls only the relevant doc chunks into context. The result is cleaner first-try code, fewer TypeScript errors, and dramatically less manual tab-switching.",
    ],
    capabilities: [
      {
        title: "Version-Exact Documentation Retrieval",
        description:
          "Resolves specific library names and versions so your agent reads the docs matching your package.json instead of outdated training weights.",
      },
      {
        title: "Token-Efficient Code Snippets",
        description:
          "Returns concise, topic-filtered examples and API signatures rather than dumping entire 50-page manuals into the context window.",
      },
      {
        title: "Broad Ecosystem Coverage",
        description:
          "Indexes thousands of popular JavaScript, TypeScript, Python, Go, Rust, and cloud SDK documentation repositories.",
      },
      {
        title: "Zero-Friction Setup",
        description:
          "Works out of the box via npx ctx7 setup or a standard stdio MCP server entry with no complex local database required.",
      },
    ],
    useCases: [
      "Upgrading major frameworks (e.g., Next.js 15 to 16 or Tailwind CSS v3 to v4) without fighting deprecated APIs.",
      "Integrating new SDKs like Vercel AI SDK, Stripe, or Supabase where method signatures change frequently.",
      "Writing accurate configuration files (next.config.ts, eslint, oxlint, Prisma schema) using current syntax.",
      "Pair-programming with an agent that cites real documentation before proposing architectural changes.",
    ],
    prerequisites: [
      "Node.js 18+ and internet access to reach the Context7 documentation index.",
      "Optional: a free Context7 API key from context7.com for higher rate limits and private repository indexing.",
    ],
    examplePrompts: [
      "Use Context7 to check the latest Next.js App Router sitemap and robots.ts conventions, then update our SEO routes.",
      "Fetch Tailwind CSS v4 @theme inline documentation via Context7 and refactor our globals.css tokens.",
      "Look up the current @base-ui/react Dialog API with Context7 before building our modal component.",
      "Use Context7 to verify the exact Zod v4 error formatting API and fix our validation helper.",
    ],
  },

  "filesystem-mcp-server": {
    handle: "filesystem-mcp-server",
    title: "Filesystem MCP Server",
    type: "mcp",
    tagline:
      "Give any MCP-compatible AI assistant safe, directory-scoped read, write, search, and file management capabilities.",
    license: "MIT",
    repoUrl: "https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem",
    compatibility: ["Claude Desktop", "Cursor", "Claude Code", "Windsurf", "Custom MCP Clients"],
    agentPrompt: `Install and configure the official reference Filesystem MCP Server with strict directory scoping.

1. Add the following entry to my MCP configuration file, replacing /path/to/allowed/directory with the exact workspace folder I want to expose:
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/path/to/allowed/directory"
      ]
    }
  }
}

2. Ask me which absolute directory path(s) I want allowed if you don't already know my project path.
3. Verify the setup by calling list_allowed_directories and listing the top-level files in the allowed workspace.`,
    quickConfigLabel: "Stdio MCP config",
    quickConfig: `{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/path/to/allowed/directory"
      ]
    }
  }
}`,
    overview: [
      "The Filesystem MCP Server is one of the official Model Context Protocol reference servers. It empowers desktop AI apps (like Claude Desktop) and custom agent runtimes with structured, sandboxed access to local files and directories—strictly limited to the explicit directory paths you whitelist at startup.",
      "Every read, write, edit, move, and search operation is validated against the allowed roots, preventing path-traversal attacks while giving your assistant full power to inspect logs, refactor multi-file projects, batch-organize documents, or generate structured reports right on your machine.",
    ],
    capabilities: [
      {
        title: "Sandboxed Allowed Roots",
        description:
          "Enforces strict path validation so the agent can only touch folders you explicitly pass as command-line arguments.",
      },
      {
        title: "Targeted File Reading & Line Edits",
        description:
          "Read single or multiple files, inspect file metadata, and apply clean, diff-friendly edits without rewriting unrelated content.",
      },
      {
        title: "Recursive Search & Directory Trees",
        description:
          "Walk nested folder structures and glob-search filenames across large codebases or document archives.",
      },
      {
        title: "Safe File & Folder Operations",
        description:
          "Create directories, write new files, and move or rename assets cleanly from natural-language instructions.",
      },
    ],
    useCases: [
      "Turning Claude Desktop into a local project assistant that can read specs, edit Markdown docs, and organize research folders.",
      "Batch-cleaning CSV exports, renaming media assets, or standardizing frontmatter across hundreds of blog posts.",
      "Analyzing local server logs, crash dumps, or configuration files without manually uploading them to a browser.",
      "Building custom local AI workflows that need auditable, least-privilege file access.",
    ],
    prerequisites: [
      "Node.js 18+ with npx installed.",
      "One or more explicit absolute directory paths to allowlist.",
      "Security tip: never pass your entire home directory (/) or (~); scope access to a dedicated project or workspace folder.",
    ],
    examplePrompts: [
      "List all Markdown files in my docs folder and flag any that are missing a title or description.",
      "Read package.json and tsconfig.json in my workspace and summarize our build toolchain.",
      "Search the src directory for TODO comments and group them by module in a new TODO-audit.md file.",
      "Organize the loose receipts in my allowed folder into YYYY-MM subdirectories.",
    ],
  },

  "memory-mcp-server": {
    handle: "memory-mcp-server",
    title: "Memory MCP Server",
    type: "mcp",
    tagline:
      "Give AI assistants persistent, structured long-term memory across sessions using a local knowledge graph of entities and relations.",
    license: "MIT",
    repoUrl: "https://github.com/modelcontextprotocol/servers/tree/main/src/memory",
    compatibility: ["Claude Desktop", "Cursor", "Claude Code", "Windsurf", "Custom MCP Clients"],
    agentPrompt: `Install and configure the official Knowledge Graph Memory MCP Server so you can persist project decisions, preferences, and architecture facts across chats.

1. Add the following entry to my MCP configuration file:
{
  "mcpServers": {
    "memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"]
    }
  }
}

2. Optionally set MEMORY_FILE_PATH in "env" if I want the knowledge graph stored inside a specific project folder.
3. Verify the setup by reading the current graph and storing a test entity for this project (name, tech stack, and primary goal).`,
    quickConfigLabel: "Stdio MCP config",
    quickConfig: `{
  "mcpServers": {
    "memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"]
    }
  }
}`,
    overview: [
      "Most AI chat sessions start from a blank slate—forcing you to repeatedly explain your coding conventions, deployment architecture, client preferences, and naming rules. The official Memory MCP Server solves this by providing a lightweight, local knowledge graph persisted to disk as JSONL.",
      "Instead of flat, noisy text notes, the server models knowledge as typed Entities, directional Relations, and atomic Observations. Your assistant can create, search, open, and prune graph nodes over time, maintaining crisp institutional memory across weeks of engineering work.",
    ],
    capabilities: [
      {
        title: "Structured Entity-Relation Graph",
        description:
          "Store people, repositories, services, conventions, and decisions as interconnected nodes with explicit typed relationships.",
      },
      {
        title: "Atomic Observations",
        description:
          "Append or remove individual facts on any entity without overwriting the rest of its history.",
      },
      {
        title: "Fast Semantic & Keyword Graph Search",
        description:
          "Query relevant entities and their connected neighbors at the start of a session to load exactly the context needed.",
      },
      {
        title: "Portable Local Persistence",
        description:
          "Saves to a simple local file (configurable via MEMORY_FILE_PATH) that you fully own, inspect, back up, or reset anytime.",
      },
    ],
    useCases: [
      "Remembering repository conventions (e.g. shadcn/ui Zinc tokens, pnpm commands, deployment branch rules) across fresh agent chats.",
      "Tracking multi-week client engagements, stakeholder preferences, and architectural decision records (ADRs).",
      "Maintaining a personal engineering knowledge base linking microservices, owners, and runbooks.",
      "Building continuity in Claude Desktop or Cursor without pasting the same system prompt every morning.",
    ],
    prerequisites: [
      "Node.js 18+ with npx installed.",
      "Optional: set MEMORY_FILE_PATH in the server's env object to keep separate memory graphs per project.",
      "Privacy tip: avoid storing raw passwords, API keys, or secrets in plain memory observations.",
    ],
    examplePrompts: [
      "Store in memory that mcpskills.store uses Next.js 16, Tailwind v4, Shopify Storefront API, and GTM-KG7NMQ85.",
      "Before we start refactoring, search memory for all recorded design system rules and deployment constraints.",
      "Add a relation connecting our checkout service to the Stripe webhook handler and note its retry policy.",
      "Review our memory graph for outdated facts about the old API v1 and remove them.",
    ],
  },

  "sequential-thinking-mcp-server": {
    handle: "sequential-thinking-mcp-server",
    title: "Sequential Thinking MCP Server",
    type: "mcp",
    tagline:
      "Equip AI agents with a structured, revisable step-by-step reasoning scratchpad for complex debugging and system architecture.",
    license: "MIT",
    repoUrl: "https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking",
    compatibility: ["Cursor", "Claude Code", "Claude Desktop", "Windsurf", "VS Code"],
    agentPrompt: `Install and configure the official Sequential Thinking MCP Server so you can break complex engineering and architecture tasks into explicit, revisable reasoning steps.

1. Add the following entry to my MCP configuration file:
{
  "mcpServers": {
    "sequential-thinking": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sequential-thinking"]
    }
  }
}

2. Verify the tool is registered by running a quick 3-step sequential thinking check on how to structure a zero-downtime database migration.`,
    quickConfigLabel: "Stdio MCP config",
    quickConfig: `{
  "mcpServers": {
    "sequential-thinking": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-sequential-thinking"]
    }
  }
}`,
    overview: [
      "When tackling subtle race conditions, large-scale refactors, or multi-constraint architectural tradeoffs, LLMs often jump to an implementation too early and miss edge cases. The Sequential Thinking MCP Server provides an explicit, dynamic thinking tool where the agent decomposes problems into numbered thought steps, revises earlier assumptions when new evidence appears, and explores alternative branches before writing a single line of code.",
      "Because it is a lightweight official MCP reference server with zero external API keys or network dependencies, it pairs effortlessly with code-navigation servers like GitHub, Git, and Context7 to produce noticeably higher-quality engineering plans.",
    ],
    capabilities: [
      {
        title: "Dynamic Multi-Step Decomposition",
        description:
          "Breaks open-ended problems into manageable, numbered thoughts while dynamically expanding or shrinking the estimated step count.",
      },
      {
        title: "Explicit Revision Tracking",
        description:
          "Allows the agent to flag and revise an earlier flawed assumption without losing the rest of the reasoning trail.",
      },
      {
        title: "Branching Hypothesis Exploration",
        description:
          "Compare two competing designs (for example, Edge Middleware vs. Route Handlers) in separate reasoning branches before converging.",
      },
      {
        title: "Hypothesis Generation & Verification",
        description:
          "Encourages formulating concrete root-cause hypotheses and validating each against code or logs before editing.",
      },
    ],
    useCases: [
      "Root-cause debugging of intermittent production bugs, caching mismatches, or hydration errors.",
      "Designing database schemas, API contracts, and migration plans with rollback paths.",
      "Planning large multi-file refactors so dependencies are updated in a safe, non-breaking order.",
      "Evaluating security threat models and edge cases before shipping authentication or billing changes.",
    ],
    prerequisites: [
      "Node.js 18+ with npx installed.",
      "No API keys, tokens, or network access required—runs 100% locally.",
    ],
    examplePrompts: [
      "Use sequential thinking to diagnose why our ISR cache invalidation is serving stale product pages after a Shopify webhook.",
      "Think step by step through migrating our authentication from session cookies to OAuth without logging out active users.",
      "Branch into two architectural options for adding multi-tenant rate limiting, compare pros/cons, and recommend the simplest one.",
      "Plan the exact file-by-file refactor to introduce TypeScript strict mode with zero downtime.",
    ],
  },

  "fetch-mcp-server": {
    handle: "fetch-mcp-server",
    title: "Fetch MCP Server",
    type: "mcp",
    tagline:
      "Fetch live web pages, API docs, and articles and convert HTML cleanly into LLM-ready Markdown on demand.",
    license: "MIT",
    repoUrl: "https://github.com/modelcontextprotocol/servers/tree/main/src/fetch",
    compatibility: ["Cursor", "Claude Code", "Claude Desktop", "Windsurf", "VS Code"],
    agentPrompt: `Install and configure the official Fetch MCP Server so you can retrieve live web pages and convert them to clean Markdown.

1. Add the following entry to my MCP configuration file (requires uv / uvx, or Python pip):
{
  "mcpServers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}

2. If uvx is not installed, help me install uv (or fall back to python -m mcp_server_fetch).
3. Verify the setup by fetching https://mcpskills.store/llms.txt and summarizing the listed catalog.`,
    quickConfigLabel: "uvx Stdio MCP config",
    quickConfig: `{
  "mcpServers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}`,
    overview: [
      "The Fetch MCP Server is the official Model Context Protocol reference tool for reading the live web. Given any public URL, it retrieves the HTTP response, strips noisy navigation boilerplate and scripts, and converts HTML into crisp, token-efficient Markdown that an LLM can immediately reason over.",
      "It supports paginated chunked reading via start_index and max_length parameters so agents can read long RFCs, changelogs, API specifications, or llms.txt files without overflowing their context window, while respecting robots.txt conventions by default.",
    ],
    capabilities: [
      {
        title: "Clean HTML-to-Markdown Conversion",
        description:
          "Strips styling and layout chrome to deliver structured headings, lists, links, and code blocks ready for LLM consumption.",
      },
      {
        title: "Chunked Reading for Long Pages",
        description:
          "Supports max_length and start_index offsets so agents can read massive documentation pages incrementally.",
      },
      {
        title: "Raw Content Mode",
        description:
          "Optionally retrieve raw HTML, JSON, XML sitemaps, or plain text (like robots.txt and llms.txt) without Markdown conversion.",
      },
      {
        title: "Lightweight & Fast",
        description:
          "Runs directly over HTTP without spinning up a full headless browser—ideal for static docs, feeds, and APIs.",
      },
    ],
    useCases: [
      "Reading fresh vendor changelogs, release notes, and migration guides right inside your IDE.",
      "Inspecting live SEO artifacts such as robots.txt, sitemap.xml, and llms.txt on your production domain.",
      "Pulling OpenAPI specs, RFCs, or blog tutorials into context when implementing a third-party integration.",
      "Comparing competitor feature matrices or pricing pages during product research.",
    ],
    prerequisites: [
      "uv (recommended, provides uvx) or Python 3.10+ with pip.",
      "Outbound internet access for fetching public URLs.",
      "Note: for heavy JavaScript SPAs or interactive pages requiring clicks, pair Fetch MCP with Playwright MCP.",
    ],
    examplePrompts: [
      "Fetch https://mcpskills.store/llms.txt and verify all 10 products and blog guides are listed cleanly.",
      "Read the latest release notes from the Next.js blog and summarize any breaking changes for App Router.",
      "Fetch https://mcpskills.store/sitemap.xml in raw mode and check that all expected routes are present.",
      "Read the Stripe webhook signature verification docs and compare them against our current route handler.",
    ],
  },

  "git-mcp-server": {
    handle: "git-mcp-server",
    title: "Git MCP Server",
    type: "mcp",
    tagline:
      "Inspect local Git repositories with structured tools for status, staged/unstaged diffs, commit logs, branches, and blame history.",
    license: "MIT",
    repoUrl: "https://github.com/modelcontextprotocol/servers/tree/main/src/git",
    compatibility: ["Claude Desktop", "Cursor", "Claude Code", "Windsurf", "Custom MCP Clients"],
    agentPrompt: `Install and configure the official Git MCP Server for my local repository.

1. Add the following entry to my MCP configuration file, replacing /path/to/git/repo with my repository's absolute path:
{
  "mcpServers": {
    "git": {
      "command": "uvx",
      "args": ["mcp-server-git", "--repository", "/path/to/git/repo"]
    }
  }
}

2. If you don't know my repository path yet, use my current workspace root.
3. Verify the setup by calling git_status and git_log (last 5 commits) and reporting the current branch and recent history.`,
    quickConfigLabel: "uvx Stdio MCP config",
    quickConfig: `{
  "mcpServers": {
    "git": {
      "command": "uvx",
      "args": ["mcp-server-git", "--repository", "path/to/git/repo"]
    }
  }
}`,
    overview: [
      "The official Git MCP Server gives AI assistants structured, reliable access to local Git repositories without needing unrestricted shell execution. Agents can inspect working tree status, read staged and unstaged diffs, browse commit history, switch or create branches, and prepare clean, well-scoped commits.",
      "It is especially valuable in desktop AI clients (like Claude Desktop) or locked-down agent environments where you want an assistant to review your local changes, draft conventional commit messages, or hunt down regressions in git history without granting arbitrary bash access.",
    ],
    capabilities: [
      {
        title: "Structured Status & Diff Inspection",
        description:
          "View modified, untracked, and staged files alongside clean unified diffs across working tree, index, or any two refs.",
      },
      {
        title: "Commit History & Regression Analysis",
        description:
          "Read commit logs, inspect individual commit patches with git_show, and trace when a bug or config change was introduced.",
      },
      {
        title: "Branch & Staging Workflows",
        description:
          "List branches, create feature branches, stage specific files, and create clean conventional commits on request.",
      },
      {
        title: "No Unrestricted Shell Required",
        description:
          "Exposes typed Git operations scoped to a single repository path instead of broad terminal execution.",
      },
    ],
    useCases: [
      "Pre-commit code review: ask your assistant to inspect git_diff_unstaged and catch bugs, leftover console.logs, or missing edge cases.",
      "Writing crisp conventional commit messages and PR descriptions directly from your staged diff.",
      "Investigating regressions by inspecting the last 20 commits touching a broken module.",
      "Preparing release notes and summarizing branch divergence before rebasing or merging.",
    ],
    prerequisites: [
      "Git installed locally and an initialized Git repository path.",
      "uv (uvx) or Python 3.10+ installed.",
    ],
    examplePrompts: [
      "Inspect my unstaged diff and review every changed file for TypeScript issues or unintended side effects.",
      "Look at the last 10 commits on main and summarize what changed in the storefront UI.",
      "Review my staged changes and draft a concise conventional commit message with a bulleted body.",
      "Compare my current feature branch against main and list all modified routes and components.",
    ],
  },

  "supabase-mcp-server": {
    handle: "supabase-mcp-server",
    title: "Supabase MCP Server",
    type: "mcp",
    tagline:
      "Connect AI agents directly to Supabase to inspect schemas, run SQL, manage migrations, check logs, and configure Edge Functions.",
    license: "Apache-2.0",
    repoUrl: "https://github.com/supabase/mcp",
    compatibility: ["Cursor", "Claude Code", "Claude Desktop", "Windsurf", "VS Code"],
    agentPrompt: `Install and configure the official Supabase MCP Server for my AI client.

1. Add the hosted Supabase MCP server to my MCP configuration file (.cursor/mcp.json, claude_desktop_config.json, or equivalent):
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp"
    }
  }
}

2. Complete the OAuth sign-in flow when prompted (or scope the URL with ?project_ref=YOUR_PROJECT_REF&read_only=true if I want read-only access to a specific project).
3. Verify the connection by listing my Supabase tables in the public schema without modifying any data.`,
    quickConfigLabel: "Remote HTTP MCP config",
    quickConfig: `{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp"
    }
  }
}`,
    overview: [
      "The official Supabase MCP Server connects your AI coding agent straight to your Supabase backend. Instead of manually copying table definitions, Row-Level Security (RLS) policies, and Postgres error messages into chat, your assistant can inspect live schemas, generate TypeScript database types, author migrations, debug Edge Function logs, and query development databases directly.",
      "Maintained by Supabase under the Apache-2.0 license, the hosted MCP endpoint supports OAuth authentication, project-ref scoping, and a dedicated read-only mode so teams can safely let agents explore schemas and diagnose production issues while keeping destructive writes locked down.",
    ],
    capabilities: [
      {
        title: "Schema Inspection & Type Generation",
        description:
          "List tables, columns, foreign keys, indexes, and RLS policies, and generate up-to-date TypeScript types for your frontend.",
      },
      {
        title: "SQL Queries & Safe Migrations",
        description:
          "Run read-only diagnostic queries or apply versioned DDL migrations on development and staging branches.",
      },
      {
        title: "Database Branching Support",
        description:
          "Create, test, and merge isolated Supabase preview branches before promoting schema changes to production.",
      },
      {
        title: "Logs & Security Advisors",
        description:
          "Inspect Postgres, Auth, Storage, and Edge Function logs alongside built-in performance and RLS security advisories.",
      },
      {
        title: "Scoped & Read-Only Controls",
        description:
          "Restrict the server to a single project_ref and enable read_only=true for safe production observability.",
      },
    ],
    useCases: [
      "Full-stack feature delivery: design a new Postgres table, write its RLS policies, apply the migration, and regenerate TypeScript types in one session.",
      "Debugging Auth or RLS permission errors by inspecting live policies and Auth logs side-by-side.",
      "Running performance audits to identify missing indexes or slow queries via Supabase advisors.",
      "Prototyping analytics dashboards and verifying SQL aggregations against real staging data.",
    ],
    prerequisites: [
      "A Supabase account and at least one Supabase project.",
      "An MCP client supporting remote HTTP + OAuth (Cursor, Claude Code, VS Code, Windsurf).",
      "Security tip: always use read_only=true and project_ref scoping when pointing an agent at a production database, and test migrations on a dev branch first.",
    ],
    examplePrompts: [
      "List all tables in the public schema and check whether every table has Row-Level Security (RLS) enabled.",
      "Run the Supabase security and performance advisors and list the top 5 issues to fix.",
      "Generate a clean SQL migration to add an index on orders(user_id, created_at) and explain its impact.",
      "Check the latest Edge Function logs for any 500 errors over the last hour.",
    ],
  },

  "anthropic-agent-skills": {
    handle: "anthropic-agent-skills",
    title: "Anthropic Agent Skills",
    type: "skills",
    tagline:
      "Official open-source library of modular SKILL.md playbooks, scripts, and resources that teach AI agents specialized workflows.",
    license: "Apache-2.0 (see individual skill licenses)",
    repoUrl: "https://github.com/anthropics/skills",
    compatibility: ["Claude Code", "Cursor", "Windsurf", "Codex", "Any Agent Skills-compatible client"],
    agentPrompt: `Install Anthropic Agent Skills into my local workspace or agent skills directory.

1. Clone the official Anthropic skills repository into a temporary folder:
   git clone https://github.com/anthropics/skills.git /tmp/anthropic-skills

2. List the available skill folders (each folder contains a SKILL.md file plus optional scripts and reference docs) and ask me which skills I want enabled—or install the ones most relevant to this project.

3. Copy the selected skill folder(s) into my project's skills directory (.claude/skills/ or .agents/skills/), keeping each folder's SKILL.md and helper files intact.

4. Confirm the installed skill names and summarize when you will load each SKILL.md automatically.`,
    quickConfigLabel: "Git clone & install",
    quickConfig: `git clone https://github.com/anthropics/skills.git
# Copy any skill folder (containing SKILL.md) into your agent's skills directory:
# e.g. .claude/skills/<skill-name>/ or .agents/skills/<skill-name>/`,
    overview: [
      "Agent Skills are lightweight, portable folders of instructions, scripts, and reference files—anchored by a SKILL.md manifest—that transform a general-purpose AI model into a domain specialist on demand. Instead of stuffing thousands of tokens of permanent rules into every chat, your agent discovers available skills from their short descriptions and loads the full SKILL.md playbook only when a matching task arises.",
      "Anthropic's public Agent Skills repository is the canonical open-source collection of production-grade skills. It spans document creation and editing (DOCX, PDF, PPTX, XLSX), frontend design craft, MCP server authoring, web application testing, and internal workflow templates—and also serves as the gold-standard blueprint for writing your own team skills.",
    ],
    capabilities: [
      {
        title: "Progressive Disclosure via SKILL.md",
        description:
          "Keeps base context windows lean by loading detailed instructions, scripts, and assets only when the task matches the skill.",
      },
      {
        title: "Document & Office Automation Skills",
        description:
          "Includes battle-tested workflows for generating, editing, and inspecting Word (.docx), PowerPoint (.pptx), Excel (.xlsx), and PDF files.",
      },
      {
        title: "Engineering & MCP Builder Skills",
        description:
          "Provides structured playbooks for building new MCP servers, running automated webapp tests, and crafting polished UI components.",
      },
      {
        title: "Portable Across AI Coding Agents",
        description:
          "Because skills are plain Markdown and helper scripts in a folder, the same skill works across Claude Code, Cursor, Windsurf, and custom agents.",
      },
      {
        title: "Easy to Fork & Customize",
        description:
          "Use any skill as a starting template to codify your own company's code review checklist, SEO playbook, or deployment workflow.",
      },
    ],
    useCases: [
      "Standardizing how your coding agent generates client reports, decks, or spreadsheets with consistent styling.",
      "Teaching an agent your team's exact MCP server architecture and testing conventions via a reusable SKILL.md.",
      "Sharing domain playbooks across an engineering team simply by committing .agents/skills/ to Git.",
      "Pairing Agent Skills (how to do a task well) with MCP Servers (live tools and data access) for end-to-end autonomy.",
    ],
    prerequisites: [
      "Git installed to clone the repository.",
      "An AI agent or IDE that reads SKILL.md folders (Claude Code, Cursor, Windsurf, or any Agent Skills runner).",
      "Review individual skill folders for any Python or Node helper dependencies before running bundled scripts.",
    ],
    examplePrompts: [
      "Load the mcp-builder skill and scaffold a new TypeScript MCP server for our internal REST API.",
      "Use the frontend-design skill to audit our landing page hierarchy, typography, and responsive spacing.",
      "Follow the skill-creator pattern to turn our deployment runbook into a reusable SKILL.md in .agents/skills/.",
      "Use the webapp-testing skill to verify our checkout and blog routes end to end.",
    ],
  },
};

export function getCatalogProductContent(handle: string): CatalogProductContent | undefined {
  return CATALOG_PRODUCTS[handle];
}

export function getAllCatalogProducts(): CatalogProductContent[] {
  return Object.values(CATALOG_PRODUCTS);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildShopifyDescriptionHtml(product: CatalogProductContent): string {
  const capabilitiesHtml = product.capabilities
    .map(
      (cap) =>
        `<li><strong>${escapeHtml(cap.title)}:</strong> ${escapeHtml(cap.description)}</li>`,
    )
    .join("\n");

  const useCasesHtml = product.useCases
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("\n");

  const prerequisitesHtml = product.prerequisites
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("\n");

  const promptsHtml = product.examplePrompts
    .map((item) => `<li><code>${escapeHtml(item)}</code></li>`)
    .join("\n");

  const overviewHtml = product.overview
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("\n");

  return [
    `<h2>What to paste to your agent</h2>`,
    `<p>Copy and paste the prompt below directly into Cursor, Claude Code, Claude Desktop, Windsurf, or VS Code to install and verify <strong>${escapeHtml(product.title)}</strong>:</p>`,
    `<pre><code>${escapeHtml(product.agentPrompt)}</code></pre>`,
    `<hr />`,
    `<h2>About ${escapeHtml(product.title)}</h2>`,
    overviewHtml,
    `<h3>Key Capabilities</h3>`,
    `<ul>\n${capabilitiesHtml}\n</ul>`,
    `<h3>Real-World Use Cases</h3>`,
    `<ul>\n${useCasesHtml}\n</ul>`,
    `<h3>${escapeHtml(product.quickConfigLabel)}</h3>`,
    `<pre><code>${escapeHtml(product.quickConfig)}</code></pre>`,
    `<h3>Prerequisites &amp; Setup Notes</h3>`,
    `<ul>\n${prerequisitesHtml}\n</ul>`,
    `<h3>Example Prompts to Try</h3>`,
    `<ul>\n${promptsHtml}\n</ul>`,
    `<p><strong>Source &amp; License:</strong> <a href="${escapeHtml(product.repoUrl)}">${escapeHtml(product.repoUrl)}</a> (${escapeHtml(product.license)}). Compatible with ${escapeHtml(product.compatibility.join(", "))}. Free open-source digital listing on MCP Skills Store.</p>`,
  ].join("\n");
}
