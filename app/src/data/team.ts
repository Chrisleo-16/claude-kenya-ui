import type { TeamMember } from "./types";
import { billyPortrait, peterPortrait } from "./media";

/**
 * The people shown on the home page, /team and /about#team. Only the two organisers we can verify
 * publicly. Sources (checked 30 November 2026):
 * - Peter Kibet: role and LinkedIn from the live site, https://www.claudekenya.org/about
 *   ("Founder & Lead Organizer", https://linkedin.com/in/peter-kibet).
 * - Billy Mwangi: role from his LinkedIn headline ("Claude Community Ambassador, Nairobi") and the
 *   Mombasa event page, https://www.claudekenya.org/events/claude-for-everyone-mombasa-mvgeiejs
 *   ("Hosted by Peter Kibet and Billy Mwangi, Claude Community Ambassadors for Kenya").
 *   LinkedIn: https://www.linkedin.com/in/billy-mwangi-5b6b5926a. Photo source: see billyPortrait.
 * TODO(prisma): `prisma.teamMember.findMany({ where: { visible: true }, orderBy: { order: "asc" } })`.
 */
export const team: TeamMember[] = [
  {
    id: "peter-kibet",
    name: "Peter Kibet",
    role: "Founder and lead organiser",
    city: "Nairobi",
    bio: "Claude Community Ambassador for Kenya. Started CCK in January 2026 and still runs the rooms.",
    photo: peterPortrait,
    links: [{ label: "LinkedIn", href: "https://linkedin.com/in/peter-kibet" }],
  },
  {
    id: "billy-mwangi",
    name: "Billy Mwangi",
    role: "Claude Community Ambassador",
    city: "Nairobi",
    bio: "Co-hosts the meetups and workshops and looks after event logistics for the community.",
    photo: billyPortrait,
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/billy-mwangi-5b6b5926a" }],
  },
];
