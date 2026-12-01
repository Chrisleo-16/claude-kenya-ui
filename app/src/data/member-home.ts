/**
 * MOCK DATA for the member home (/dashboard). Every value here is invented for the demo member
 * Wanjiru Mwangi. Nothing in this file is real attendance, real builds or real certificates.
 *
 * The types are the contract for the backend. Peter: keep these shapes and replace the mock
 * returns in `src/lib/repository.ts` (getMemberHome and friends); the page will not need to change.
 */

export const MOCK_LABEL = "Mock data";

/** RSVP state as Luma reports it for the signed-in member. */
export type RsvpState = "going" | "waitlist" | "invited" | "none";

export interface MemberEvent {
  id: string;
  title: string;
  city: "Nairobi" | "Mombasa" | "Kisumu" | "Online";
  venue: string;
  /** ISO time with offset. Always shown in Africa/Nairobi. */
  startsAt: string;
  endsAt: string;
  rsvp: RsvpState;
  /** Luma event page, used for Register or View ticket. */
  url: string;
  kind: "Meetup" | "Workshop" | "Impact Lab" | "Office hours";
}

export interface MemberBuild {
  id: string;
  name: string;
  summary: string;
  status: "Shipped" | "In review" | "Draft";
  /** ISO date of the last update. */
  updatedAt: string;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  /** Where it came from, for example an Impact Lab cohort. */
  source?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuedAt: string;
  /** Short code shown on the badge, for example "IL". */
  code: string;
  kind: "Impact Lab" | "Workshop" | "Course";
  verifyUrl?: string;
}

export interface Kpi {
  id: "events" | "builds" | "lab" | "certificates";
  label: string;
  value: string;
  sublabel: string;
  /** Up to 12 values for the small spark bars, oldest first. */
  spark: number[];
  href: string;
}

export interface CommunityStats {
  /** Members who joined each month this season, oldest first. The last one is highlighted. */
  joins: { month: string; value: number }[];
  facts: { label: string; value: string }[];
}

/** Short "awaiting action" items shown in the sidebar, like Ace Studio's list. */
export interface NextUpItem {
  id: string;
  label: string;
  href: string;
}

export interface MemberHome {
  isMock: true;
  statusLine: string;
  nextUp: NextUpItem[];
  kpis: Kpi[];
  events: MemberEvent[];
  builds: MemberBuild[];
  certificates: Certificate[];
  community: CommunityStats;
}

export const mockMemberHome: MemberHome = {
  isMock: true,
  statusLine: "Your next meetup is Thursday in Nairobi, and your Health lab build is waiting for review.",
  nextUp: [
    { id: "n1", label: "Add a demo video to Ward notes helper", href: "/dashboard/impact-lab" },
    { id: "n2", label: "You are on the Mombasa waitlist", href: "/dashboard#events" },
    { id: "n3", label: "Finish your profile skills", href: "/profile/edit" },
  ],
  kpis: [
    { id: "events", label: "Events attended", value: "7", sublabel: "2 this season", spark: [0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1], href: "/dashboard#events" },
    { id: "builds", label: "Builds shipped", value: "3", sublabel: "1 in review", spark: [0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1], href: "/dashboard#builds" },
    { id: "lab", label: "Impact Lab points", value: "49.4", sublabel: "Team fit, out of 100", spark: [12, 18, 22, 25, 31, 33, 38, 41, 44, 46, 48, 49], href: "/dashboard/impact-lab" },
    { id: "certificates", label: "Certificates", value: "2", sublabel: "Latest in November", spark: [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0], href: "/dashboard#certificates" },
  ],
  events: [
    { id: "evt-nbo-dec", title: "Claude Code Nairobi: December meetup", city: "Nairobi", venue: "Hackhouse Africa, Kilimani", startsAt: "2026-12-03T18:00:00+03:00", endsAt: "2026-12-03T20:30:00+03:00", rsvp: "going", url: "https://luma.com/sbsa789m", kind: "Meetup" },
    { id: "evt-online-oh", title: "Office hours: prompts that ship", city: "Online", venue: "Discord stage", startsAt: "2026-12-05T11:00:00+03:00", endsAt: "2026-12-05T12:00:00+03:00", rsvp: "none", url: "https://luma.com/claudecommunity", kind: "Office hours" },
    { id: "evt-msa-dec", title: "Mombasa builders evening", city: "Mombasa", venue: "Swahilipot Hub", startsAt: "2026-12-10T17:30:00+03:00", endsAt: "2026-12-10T20:00:00+03:00", rsvp: "waitlist", url: "https://luma.com/vsf5re14", kind: "Workshop" },
    { id: "evt-ksm-dec", title: "Kisumu: agents for small business", city: "Kisumu", venue: "LakeHub", startsAt: "2026-12-12T10:00:00+03:00", endsAt: "2026-12-12T15:00:00+03:00", rsvp: "invited", url: "https://luma.com/claudecommunity", kind: "Workshop" },
  ],
  builds: [
    { id: "b-ward", name: "Ward notes helper", summary: "Turns a nurse's spoken handover into a short, checked ward note.", status: "In review", updatedAt: "2026-11-29", stack: ["Next.js", "Claude API"], repoUrl: "https://github.com/", source: "Impact Lab: Health" },
    { id: "b-mpesa", name: "M-Pesa reconciler", summary: "Matches till statements to invoices and flags the gaps.", status: "Shipped", updatedAt: "2026-10-14", stack: ["Python", "Claude Code"], repoUrl: "https://github.com/", demoUrl: "https://github.com/" },
    { id: "b-fable", name: "Bedtime story maker", summary: "A Fable build day toy that reads stories in English and Swahili voices.", status: "Shipped", updatedAt: "2026-09-20", stack: ["React", "Claude API"], repoUrl: "https://github.com/", source: "Fable 5.1 Build Day" },
    { id: "b-menu", name: "Menu translator", summary: "Photographs a menu and explains each dish in plain English.", status: "Shipped", updatedAt: "2026-09-03", stack: ["Expo", "Claude API"], source: "AI Mashinani 02" },
  ],
  certificates: [
    { id: "c-fable", title: "Fable 5.1 Build Day", issuedAt: "2026-09-21", code: "FB", kind: "Impact Lab" },
    { id: "c-cc101", title: "Claude Code 101", issuedAt: "2026-11-08", code: "CC", kind: "Workshop" },
  ],
  community: {
    joins: [
      { month: "Jun", value: 84 },
      { month: "Jul", value: 112 },
      { month: "Aug", value: 96 },
      { month: "Sep", value: 148 },
      { month: "Oct", value: 131 },
      { month: "Nov", value: 176 },
    ],
    facts: [
      { label: "Members in Nairobi", value: "1,240" },
      { label: "Labs this season", value: "3" },
      { label: "Guides published", value: "6" },
    ],
  },
};
