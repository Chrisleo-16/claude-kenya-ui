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
  { slug: "courses", number: "04", title: "Courses and Learning Paths", summary: "Free official courses from Claude Academy, from Claude 101 to building with the API.", minutes: 6, sections: [
    { heading: "Claude Academy", body: ["Claude Academy is Anthropic's own free home for courses and tutorials on Claude and AI. You will find it at academy.claude.com. It replaces the older list of separate Anthropic courses.", "Courses that are listed there today: Claude 101, Claude Code 101, Claude Platform 101, Building with the Claude API, Introduction to Model Context Protocol, Introduction to agent skills, Introduction to evals, and AI Fluency: Framework and foundations. The catalogue changes, so check the site for the current list."] },
    { heading: "A suggested path", body: ["Start with Claude 101 to learn the everyday basics. If you write software, add Claude Code 101 and then Building with the Claude API. Come back to our guides for local examples, then come to a workshop and go further with people who will help in person.", "Work through the courses with a study buddy from the WhatsApp group. It is easier to finish them together."] },
  ] },
  { slug: "api-guide", number: "05", title: "Claude API Guide", summary: "Authentication, models, streaming, tool use, and code examples.", minutes: 15, sections: [
    { heading: "Claude API overview", body: ["The Messages API takes a list of messages and returns Claude's reply. Everything else, including tools, vision and streaming, builds on that."] },
    { heading: "Keep your key safe", body: ["Store your key in an environment file and never commit it."], code: "# Store your key securely\necho 'ANTHROPIC_API_KEY=sk-ant-...' >> .env.local\n\n# Never commit this file to git\necho '.env.local' >> .gitignore" },
    { heading: "Your first request", body: ["Using the TypeScript SDK. The model ID below was current in December 2026. Check the models overview for the latest IDs before you ship."], code: "import Anthropic from \"@anthropic-ai/sdk\";\n\nconst client = new Anthropic();\nconst msg = await client.messages.create({\n  model: \"claude-sonnet-5-5\",\n  max_tokens: 512,\n  messages: [{ role: \"user\", content: \"Hello! Explain prompt caching in two lines.\" }],\n});" },
  ] },
  { slug: "production-guide", number: "06", title: "Production Guide", summary: "Error handling, rate limits, cost optimisation, and security.", minutes: 16, sections: [
    { heading: "Request flow", body: ["Validate input, call Claude with a timeout, retry on 429 and 529 with backoff, then log usage and cost per request."] },
    { heading: "Rate limits and retries", body: ["Respect the retry-after header. Back off exponentially with jitter. Show people a friendly message, not a stack trace."] },
    { heading: "Cost", body: ["Cache long system prompts, keep sessions on one model, and trim context you do not need. Measure before you optimise."] },
  ] },
];
