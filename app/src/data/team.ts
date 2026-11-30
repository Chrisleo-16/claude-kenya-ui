import type { TeamMember } from "./types";
import { photo } from "./photos";

/**
 * People shown on /team and /about#team.
 * Only Peter Kibet is a confirmed public profile on the live site. Every other card is a
 * clearly marked placeholder slot for city hosts and regular volunteers.
 * TODO(prisma): `prisma.teamMember.findMany({ where: { visible: true }, orderBy: { order: "asc" } })`.
 */
const slot = (id: string, role: string, city: TeamMember["city"], bio: string): TeamMember => ({
  id, name: "Volunteer name", role, city, bio, placeholder: true,
  photo: photo(`team-${id}`, `Portrait of the ${role.toLowerCase()} for ${city}`, undefined, 800, 800),
  links: [],
});

export const team: TeamMember[] = [
  {
    id: "peter-kibet",
    name: "Peter Kibet",
    role: "Founder and Lead Organiser",
    city: "Nairobi",
    bio: "Kenya's Claude Community Ambassador. Started CCK with a handful of people swapping notes in Nairobi and still runs the rooms.",
    photo: photo("team-peter", "Peter Kibet, founder and lead organiser of Claude Community Kenya", undefined, 800, 800),
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/company/claude-community-kenya" },
      { label: "X", href: "https://twitter.com/ClaudeCommunityKE" },
    ],
  },
  slot("nairobi-host", "City Host", "Nairobi", "Runs the Nairobi meetups and keeps the WhatsApp room friendly."),
  slot("mombasa-host", "City Host", "Mombasa", "Leads the coast chapter and the university career talks."),
  slot("kisumu-host", "City Host", "Kisumu", "Grows the Kisumu chapter with Zone01 Kisumu."),
  slot("workshops-lead", "Workshops Lead", "Nairobi", "Designs the hands-on sessions and the Learn guides."),
  slot("impact-lab-lead", "Impact Lab Lead", "Nairobi", "Plans the overnight builds, tracks and judging."),
  slot("community-volunteer", "Volunteer", "Mombasa", "Sets up chairs, answers questions, and keeps the rooms warm."),
  slot("design-volunteer", "Design Volunteer", "Nairobi", "Makes the posters, photos and recaps look good."),
];
