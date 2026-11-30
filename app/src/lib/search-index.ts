import { events } from "@/data/events";
import { posts } from "@/data/posts";
import { guides } from "@/data/guides";
import { site } from "@/data/site";

export interface SearchItem {
  group: "Pages" | "Events" | "Learn" | "Blog";
  label: string;
  hint?: string;
  href: string;
  keywords?: string;
}

/** Slim search index built on the server. TODO(search): swap for Postgres full-text search when content grows. */
export function buildSearchIndex(): SearchItem[] {
  const pages: SearchItem[] = [
    ...site.nav.map((n) => ({ group: "Pages" as const, label: n.label, href: n.href })),
    { group: "Pages", label: "Blog", href: "/blog" },
    { group: "Pages", label: "Team", href: "/team", keywords: "people organisers volunteers peter kibet" },
    { group: "Pages", label: "Join the community", href: "/join", keywords: "whatsapp discord welcome" },
    { group: "Pages", label: "Get involved: speak, volunteer, pitch", href: "/get-involved" },
    { group: "Pages", label: "Projects", href: "/projects" },
    { group: "Pages", label: "FAQ", href: "/faq", keywords: "questions help" },
    { group: "Pages", label: "Code of conduct", href: "/code-of-conduct" },
    { group: "Pages", label: "Privacy", href: "/privacy" },
    { group: "Pages", label: "Kenya Ships 2026 season", href: "/season/kenya-ships-2026" },
    { group: "Pages", label: "Dashboard", href: "/dashboard", keywords: "member account" },
    { group: "Pages", label: "Sign in", href: "/login" },
  ];
  return [
    ...pages,
    ...events.map((e) => ({ group: "Events" as const, label: e.title, hint: `${e.city} · ${e.kind}`, href: `/events/${e.slug}`, keywords: `${e.city} ${e.kind} ${e.venue}` })),
    ...guides.map((g) => ({ group: "Learn" as const, label: g.title, hint: g.summary, href: `/resources/${g.slug}` })),
    ...posts.map((p) => ({ group: "Blog" as const, label: p.title, hint: p.tags.slice(0, 2).join(" · "), href: `/blog/${p.slug}`, keywords: p.tags.join(" ") })),
  ];
}
