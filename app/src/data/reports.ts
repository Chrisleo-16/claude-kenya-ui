import type { Report } from "./types";

/** TODO(prisma): `prisma.report.findMany({ orderBy: { date: "desc" } })`; PDFs live in R2. */
export const reports: Report[] = [
  { id: "rep_001", slug: "build-day-2026-09", title: "Nairobi | Fable 5.1 Build Day", kind: "Impact Lab", date: "2026-09-20", summary: "88 checked in, 42 teams formed, 19 projects submitted. Gleam took the champion title.", href: "/impact-lab/build-day-2026-09" },
  { id: "rep_002", slug: "impact-lab-2026-09", title: "Impact Lab: AI Mashinani 02", kind: "Impact Lab", date: "2026-09-03", summary: "Results and highlights from this Impact Lab cohort.", href: "/impact-lab/impact-lab-2026-09" },
  { id: "rep_003", slug: "afretec-makerthon-2026-08", title: "Afretec Makerthon 2026", kind: "Impact Lab", date: "2026-08-08", summary: "Results and highlights from this Impact Lab cohort.", href: "/impact-lab/afretec-makerthon-2026-08" },
  { id: "rep_004", slug: "impact-lab-2026-07", title: "Impact Lab: AI Mashinani", kind: "Impact Lab", date: "2026-07-28", summary: "136 builders shipped tools for the everyday Kenyan overnight.", href: "/impact-lab/impact-lab-2026-07" },
  // TODO(r2): host the PDF in R2 and point href at the public object URL.
  { id: "rep_005", slug: "claude-conversations-nairobi-2026-08-29", title: "Claude Conversations | Nairobi", kind: "Conversations", date: "2026-08-29", summary: "The published write-up from this Claude Conversations event (PDF).", href: "https://www.claudekenya.org/reports/claude-conversations-nairobi-2026-08-29.pdf", external: true },
];
