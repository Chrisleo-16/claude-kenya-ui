import type { ShowcasePost } from "./types";

/**
 * Sample showcase posts. The live feed failed to load during the audit, so these are illustrative.
 * TODO(prisma): `prisma.showcasePost.findMany({ where: { status: "PUBLISHED" }, include: { author: true, _count: { select: { reactions: true, comments: true } } } })`.
 */
export const showcasePosts: ShowcasePost[] = [
  { id: "sc_001", title: "Shamba Shauri: crop advice over SMS", author: { name: "Sample member", city: "Nairobi" }, category: "Projects", summary: "Farmers text a question in Swahili or English and get a short answer back, written by Claude and checked against county extension notes.", tags: ["SMS", "Agriculture", "Swahili"], reactions: 42, comments: 9, createdAt: "2026-11-20" },
  { id: "sc_002", title: "M-Pesa statement explainer", author: { name: "Sample member", city: "Mombasa" }, category: "Tools", summary: "Upload a statement PDF and get a plain-language monthly summary with spending categories.", tags: ["Fintech", "PDF", "M-Pesa"], reactions: 31, comments: 6, createdAt: "2026-11-14" },
  { id: "sc_003", title: "A CLAUDE.md template for Kenyan startups", author: { name: "Sample member", city: "Nairobi" }, category: "Prompts", summary: "Opinionated defaults: KES formatting, Africa/Nairobi time, M-Pesa sandbox notes and Swahili copy rules.", tags: ["Claude Code", "Template"], reactions: 58, comments: 12, createdAt: "2026-11-09" },
  { id: "sc_004", title: "Matatu route finder MCP server", author: { name: "Sample member", city: "Nairobi" }, category: "MCP servers", summary: "An MCP server that answers route and stage questions from open transit data.", tags: ["MCP", "Transit"], reactions: 27, comments: 4, createdAt: "2026-11-02" },
  { id: "sc_005", title: "Clinic queue demo", author: { name: "Sample member", city: "Kisumu" }, category: "Demos", summary: "A two-minute demo of a front-desk triage helper built at the Kisumu mini-hackathon.", tags: ["Health", "Demo"], reactions: 19, comments: 3, createdAt: "2026-10-28" },
  { id: "sc_006", title: "Plan, build, review: a three-terminal workflow", author: { name: "Sample member", city: "Mombasa" }, category: "Workflows", summary: "How one team splits planning, building and reviewing across three Claude Code sessions with git worktrees.", tags: ["Workflows", "Git"], reactions: 36, comments: 7, createdAt: "2026-10-21" },
];
