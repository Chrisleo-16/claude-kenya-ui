import type { Guide } from "./types";

/** Learn guides at /resources/[slug]. TODO(cms): move long-form content to MDX or the Post table. */
export const guides: Guide[] = [
  { slug: "getting-started", number: "01", title: "Getting Started", summary: "New to Claude? Start here. Learn what Claude is and how to begin.", minutes: 8, sections: [
    { heading: "What is Claude?", body: ["Claude is an AI assistant built by Anthropic. You can talk to it at claude.ai, build with it through the API, or direct it inside your codebase with Claude Code.", "Think of it as a capable colleague who reads quickly, writes clearly and never gets tired of your questions."] },
    { heading: "Your first useful prompt", body: ["Give Claude a role, the context, the task, and the shape of the answer you want. Short prompts get generic answers. Specific prompts get specific answers."], code: "You are helping a Nairobi bakery owner.\nContext: we sell 300 loaves a day and waste about 40.\nTask: suggest three ways to cut waste this month.\nFormat: a short table with cost in KES." },
    { heading: "Where to go next", body: ["Try the Claude Code guide if you write software, or come to a Claude for Everyone workshop if you do not."] },
  ] },
  { slug: "claude-code", number: "02", title: "Claude Code", summary: "Master the CLI tool that is changing how developers build software.", minutes: 12, sections: [
    { heading: "What is Claude Code?", body: ["A terminal tool that gives Claude direct access to your project. It reads files, runs commands and edits code where it lives."] },
    { heading: "Install and start", body: ["You need Node.js 18 or newer."], code: "# Install globally with npm\nnpm install -g @anthropic-ai/claude-code\n\n# Navigate to your project\ncd my-project\n\n# Start Claude Code\nclaude" },
    { heading: "Useful commands", body: ["These are the ones you will use every day."], code: "claude                 # start interactive session\nclaude \"fix the build\"  # direct task\n/plan                  # plan mode for complex tasks\n/help                  # show help\n/clear                 # clear conversation\n/cost                  # show token usage\n/compact               # compact conversation" },
    { heading: "Write a CLAUDE.md", body: ["Put your stack, commands and conventions in a CLAUDE.md file at the project root. It is the highest-leverage ten minutes you will spend."], code: "# My Project\n\n## Tech Stack\nNext.js, TypeScript, Prisma\n\n## Conventions\n- Small pull requests\n- Tests before merge\n\n## Testing\nnpm test" },
  ] },
  { slug: "workflows", number: "03", title: "Advanced Workflows", summary: "Agentic patterns, plan mode, git worktrees, and production strategies.", minutes: 14, sections: [
    { heading: "Agentic development patterns", body: ["Split big jobs into plan, build and review. Approve the plan before any code is written, then let Claude work in small, verifiable steps."] },
    { heading: "Parallel work with git worktrees", body: ["Run several Claude sessions on separate branches without them stepping on each other."], code: "# Create worktrees for parallel development\ngit worktree add ../feature-a feature-a\ngit worktree add ../feature-b feature-b\n\n# Run Claude in each worktree\ncd ../feature-a && claude" },
    { heading: "Three terminals", body: ["Terminal 1 for architecture and planning, terminal 2 for feature development, terminal 3 for tests and debugging."] },
  ] },
  { slug: "courses", number: "04", title: "Courses and Learning Paths", summary: "Free structured courses from Anthropic, from API basics to advanced tool use.", minutes: 6, sections: [
    { heading: "The Anthropic courses", body: ["Course 1: Anthropic API Fundamentals. Course 2: Prompt Engineering Interactive Tutorial. Course 3: Real World Prompting. Course 4: Prompt Evaluations. Course 5: Tool Use.", "Work through them in order, ideally with a study buddy from the WhatsApp group."] },
    { heading: "A suggested path", body: ["Prompt with confidence in an afternoon. Build a small app end to end with Claude Code. Then come to a workshop and go further with people who will help in person."] },
  ] },
  { slug: "api-guide", number: "05", title: "Claude API Guide", summary: "Authentication, models, streaming, tool use, and code examples.", minutes: 15, sections: [
    { heading: "Claude API overview", body: ["The Messages API takes a list of messages and returns Claude's reply. Everything else, including tools, vision and streaming, builds on that."] },
    { heading: "Keep your key safe", body: ["Store your key in an environment file and never commit it."], code: "# Store your key securely\necho 'ANTHROPIC_API_KEY=sk-ant-...' >> .env.local\n\n# Never commit this file to git\necho '.env.local' >> .gitignore" },
    { heading: "Your first request", body: ["Using the TypeScript SDK:"], code: "import Anthropic from \"@anthropic-ai/sdk\";\n\nconst client = new Anthropic();\nconst msg = await client.messages.create({\n  model: \"claude-sonnet-latest\",\n  max_tokens: 512,\n  messages: [{ role: \"user\", content: \"Karibu! Explain prompt caching in two lines.\" }],\n});" },
  ] },
  { slug: "production-guide", number: "06", title: "Production Guide", summary: "Error handling, rate limits, cost optimisation, and security.", minutes: 16, sections: [
    { heading: "Request flow", body: ["Validate input, call Claude with a timeout, retry on 429 and 529 with backoff, then log usage and cost per request."] },
    { heading: "Rate limits and retries", body: ["Respect the retry-after header. Back off exponentially with jitter. Show people a friendly message, not a stack trace."] },
    { heading: "Cost", body: ["Cache long system prompts, keep sessions on one model, and trim context you do not need. Measure before you optimise."] },
  ] },
];

export const curatedLinks: { group: string; links: { label: string; href: string }[] }[] = [
  { group: "From Anthropic", links: [
    { label: "Claude.ai", href: "https://claude.ai" },
    { label: "Anthropic API Documentation", href: "https://docs.anthropic.com" },
    { label: "Claude Code Documentation", href: "https://docs.anthropic.com/en/docs/claude-code" },
    { label: "Claude Models Overview", href: "https://docs.anthropic.com/en/docs/about-claude/models" },
    { label: "Anthropic Cookbook", href: "https://github.com/anthropics/anthropic-cookbook" },
    { label: "Anthropic Agent Skills", href: "https://github.com/anthropics/skills" },
  ] },
  { group: "Developer tools", links: [
    { label: "Anthropic Python SDK", href: "https://github.com/anthropics/anthropic-sdk-python" },
    { label: "Anthropic TypeScript SDK", href: "https://github.com/anthropics/anthropic-sdk-typescript" },
    { label: "Model Context Protocol (MCP)", href: "https://modelcontextprotocol.io" },
    { label: "Vercel", href: "https://vercel.com" },
  ] },
  { group: "Learning and tutorials", links: [
    { label: "Prompt Engineering Guide", href: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering" },
    { label: "Tool Use", href: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use" },
    { label: "Extended Thinking", href: "https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking" },
    { label: "Prompt Caching", href: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching" },
  ] },
  { group: "Community and Kenya tech", links: [
    { label: "CCK Discord Server", href: "https://discord.gg/CkD9QWjsHm" },
    { label: "CCK Nairobi Events (Luma)", href: "https://luma.com/sbsa789m" },
    { label: "CCK Mombasa Events (Luma)", href: "https://luma.com/vsf5re14" },
    { label: "Swahilipot Hub Foundation", href: "https://swahilipothub.co.ke" },
  ] },
];
