/**
 * Server-side data access. Every page reads through these functions, so connecting the real
 * backend means changing this file only.
 *
 * TODO(prisma): create `src/lib/db.ts` with a PrismaClient singleton, then replace each mock
 * return with the query in its comment. Keep the function signatures so pages do not change.
 */
import { events } from "@/data/events";
import { posts } from "@/data/posts";
import { team } from "@/data/team";
import { projects } from "@/data/projects";
import { reports } from "@/data/reports";
import { guides } from "@/data/guides";
import { faqs } from "@/data/faq";
import { albums, impactLabs, seasons } from "@/data/programmes";
import { mockMember, cohorts, myTeam } from "@/data/session";
import { mockMemberHome, type MemberHome } from "@/data/member-home";

// TODO(prisma): prisma.event.findMany({ orderBy: { startsAt: "desc" }, include: { photos: true } })
export async function getEvents() { return events; }
// TODO(prisma): prisma.event.findUnique({ where: { slug }, include: { photos: true } })
export async function getEvent(slug: string) { return events.find((e) => e.slug === slug) ?? null; }
// TODO(luma): merge upcoming events from the Luma API (GET /v1/calendar/list-events) and cache with "use cache" + cacheLife("hours").
export async function getUpcomingEvents() { return events.filter((e) => e.status === "upcoming"); }

// TODO(prisma): prisma.post.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, include: { author: true } })
export async function getPosts() { return posts; }
// TODO(prisma): prisma.post.findUnique({ where: { slug }, include: { author: true } })
export async function getPost(slug: string) { return posts.find((p) => p.slug === slug) ?? null; }

// TODO(prisma): prisma.teamMember.findMany({ where: { visible: true }, orderBy: { order: "asc" } })
export async function getTeam() { return team; }
// TODO(prisma): prisma.project.findMany()
export async function getProjects() { return projects; }
// TODO(prisma): prisma.report.findMany({ orderBy: { date: "desc" } })
export async function getReports() { return reports; }
export async function getGuides() { return guides; }
export async function getGuide(slug: string) { return guides.find((g) => g.slug === slug) ?? null; }
export async function getFaqs() { return faqs; }
// TODO(r2): build albums from R2 object listings under events/<slug>/
export async function getAlbums() { return albums; }
export async function getImpactLab(slug: string) { return impactLabs.find((l) => l.slug === slug) ?? null; }
export async function getImpactLabs() { return impactLabs; }
export async function getSeason(slug: string) { return seasons.find((s) => s.slug === slug) ?? null; }
export async function getSeasons() { return seasons; }

// TODO(auth): const session = await auth(); if (!session) redirect("/login?callbackUrl=/dashboard");
// then prisma.user.findUnique({ where: { id: session.user.id } })
export async function getCurrentMember() { return mockMember; }
// TODO(prisma): prisma.cohort.findMany({ where: { members: { some: { userId } } } })
export async function getMyCohorts() { return cohorts; }
// TODO(prisma): prisma.team.findFirst({ where: { cohortId, members: { some: { userId } } }, include: { members: { include: { user: true } } } })
export async function getMyTeam() { return myTeam; }

// MOCK: the member home modules (KPIs, upcoming Luma events with RSVP state, builds, certificates, community stats).
// TODO(luma): events from GET /v1/calendar/list-events joined with the member's guest status.
// TODO(prisma): builds from prisma.showcasePost.findMany({ where: { authorId } }), certificates from prisma.certificate.findMany({ where: { userId } }).
export async function getMemberHome(): Promise<MemberHome> { return mockMemberHome; }
