/**
 * Mock signed-in member for the dashboard, profile and prefilled forms.
 * TODO(auth): replace with `const session = await auth()` from Auth.js (credentials provider),
 * then load the member with `prisma.user.findUnique({ where: { id: session.user.id } })`.
 */
export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  city: "Nairobi" | "Mombasa" | "Kisumu";
  memberSince: string;
  role: "member" | "organiser";
  headline: string;
  bio: string;
  skills: string[];
  experience: "Beginner" | "Intermediate" | "Advanced";
  links: { github?: string; linkedin?: string; website?: string };
}

export const mockMember: Member = {
  id: "usr_demo",
  firstName: "Wanjiru",
  lastName: "Mwangi",
  email: "wanjiru@example.com",
  city: "Nairobi",
  memberSince: "2026-09-01",
  role: "member",
  headline: "Frontend developer learning to ship with Claude Code",
  bio: "I build web apps for small businesses in Nairobi and I am exploring agents for M-Pesa reconciliation.",
  skills: ["React", "TypeScript", "Prompting"],
  experience: "Intermediate",
  links: { github: "https://github.com/", linkedin: "https://linkedin.com/" },
};

/** Impact Lab cohort and team for /dashboard/impact-lab. TODO(prisma): Cohort, Team, TeamMember, Submission tables. */
export interface Cohort {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
  venue: string;
  host: string;
  scoring: { label: string; points: number }[];
  rules: string[];
  tracks: { id: string; name: string; tagline: string; problem: string; whoItHelps: string; rules: string[]; question: string }[];
}

export const cohorts: Cohort[] = [
  {
    id: "health-2026-11",
    title: "Nairobi | Claude Impact Lab: Health",
    startsAt: "2026-11-28T18:00:00+03:00",
    endsAt: "2026-11-29T08:00:00+03:00",
    venue: "Hackhouse Africa, Nairobi",
    host: "With a partner hospital in Nairobi",
    scoring: [
      { label: "Impact on the named beneficiary", points: 25 },
      { label: "A working demo", points: 25 },
      { label: "Use of AI", points: 20 },
      { label: "Beneficiary clarity", points: 15 },
      { label: "Presentation", points: 15 },
    ],
    rules: [
      "Fictional data only: no real patient records, screenshots or voice notes.",
      "All code goes in a public GitHub repository, donated to the hospital.",
      "Staff decide, not the tool.",
      "Hand in by 5:00 AM: repository link and a three-minute screen recording.",
    ],
    tracks: [
      { id: "clinical", name: "Clinical and staffing", tagline: "Clinical and staffing", problem: "Medicine requests get sent back: requests to add a medicine bounce back over a missing file or an unclear field. Cover for a missed shift: someone calls in sick. Who is free and qualified to cover? Ward notes that take too long.", whoItHelps: "Clinicians, the pharmacy and whoever runs the duty rota.", rules: ["Fictional data only: invent your own", "A clinician checks and approves anything that matters", "No invented values", "Public GitHub repository, donated to the hospital"], question: "Would a clinician trust it and save time checking it?" },
      { id: "records", name: "Records (flagship)", tagline: "Records: one patient, one record", problem: "The same patient appears three times under three spellings. Find, merge and explain duplicates safely.", whoItHelps: "Records officers and anyone who has to find a file fast.", rules: ["Fictional data only", "Never delete, only suggest merges", "Explain every suggestion"], question: "Would a records officer accept the merge suggestions?" },
      { id: "front-desk", name: "Front desk and outreach", tagline: "Front desk and outreach", problem: "Long queues and missed follow-ups. Help the front desk triage, remind and follow up in Swahili and English.", whoItHelps: "Front desk staff and community health volunteers.", rules: ["Fictional data only", "No medical advice to patients", "Swahili and English"], question: "Would the front desk use it on a busy Monday?" },
    ],
  },
  {
    id: "fable-2026-09",
    title: "Nairobi | Fable 5.1 Build Day",
    startsAt: "2026-09-19T18:00:00+03:00",
    endsAt: "2026-09-20T08:00:00+03:00",
    venue: "Hackhouse Africa, Nairobi",
    host: "Fable 5.1 launch week",
    scoring: [{ label: "Delight", points: 34 }, { label: "Working demo", points: 33 }, { label: "Presentation", points: 33 }],
    rules: ["Demo at dawn", "Any stack"],
    tracks: [{ id: "delight", name: "Delight", tagline: "Delight", problem: "You would send it to a friend.", whoItHelps: "Everyone", rules: ["Have fun"], question: "Would you share it?" }],
  },
  {
    id: "mashinani-2026-09",
    title: "Impact Lab: AI Mashinani 02",
    startsAt: "2026-09-03T09:00:00+03:00",
    endsAt: "2026-09-03T17:40:00+03:00",
    venue: "Nairobi",
    host: "AI Mashinani",
    scoring: [{ label: "Impact", points: 50 }, { label: "Demo", points: 50 }],
    rules: ["Close at 5:40 PM"],
    tracks: [{ id: "kilimo", name: "Kilimo", tagline: "Kilimo", problem: "Tools for farmers.", whoItHelps: "Farmers", rules: ["Fictional data only"], question: "Would a farmer use it?" }],
  },
];

export interface TeamMate {
  id: string;
  name: string;
  role: "Student" | "Professional" | "Founder";
  skill: "Generalist" | "Frontend" | "Backend" | "Design" | "Domain expert";
  checkedIn: boolean;
  isYou?: boolean;
  leader?: boolean;
  contact: string | null;
}

export const myTeam = {
  name: "Clinical and staffing 3",
  table: "Table 2",
  trackId: "clinical",
  score: 49.43,
  scoreOutOf: 100,
  mix: "5 members: 2 advanced, 1 intermediate, 2 beginners",
  strengths: ["Strong skill diversity", "Strong experience balance", "Strong availability overlap", "Strong teammate preferences"],
  members: [
    { id: "m1", name: "Teammate One", role: "Student", skill: "Generalist", checkedIn: true, contact: null },
    { id: "m2", name: "Teammate Two", role: "Student", skill: "Generalist", checkedIn: false, contact: null },
    { id: "m3", name: "Teammate Three", role: "Professional", skill: "Backend", checkedIn: true, contact: null },
    { id: "m4", name: "Teammate Four", role: "Student", skill: "Design", checkedIn: false, contact: null },
    { id: "m5", name: "Wanjiru Mwangi", role: "Professional", skill: "Frontend", checkedIn: false, isYou: true, leader: false, contact: "wanjiru@example.com" },
  ] as TeamMate[],
};
