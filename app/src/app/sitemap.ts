import type { MetadataRoute } from "next";
import { cityChapters } from "@/data/cities";
import { getEvents, getGuides, getImpactLabs, getPosts, getSeasons } from "@/lib/repository";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.claudekenya.org";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, posts, guides, labs, seasons] = await Promise.all([getEvents(), getPosts(), getGuides(), getImpactLabs(), getSeasons()]);
  const pages = ["", "/about", "/team", "/events", "/gallery", "/blog", "/projects", "/reports", "/showcase", "/join", "/resources", "/faq", "/get-involved", "/code-of-conduct", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...events.map((e) => ({ url: `${base}/events/${e.slug}` })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}` })),
    ...guides.map((g) => ({ url: `${base}/resources/${g.slug}` })),
    ...labs.map((l) => ({ url: `${base}/impact-lab/${l.slug}` })),
    ...cityChapters.map((c) => ({ url: `${base}/cities/${c.slug}` })),
    ...seasons.map((s) => ({ url: `${base}/season/${s.slug}` })),
  ];
}
