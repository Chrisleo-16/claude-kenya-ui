import type { Metadata } from "next";
import { ImpactLabBoard } from "@/components/member/ImpactLabBoard";
import { getMyCohorts, getMyTeam } from "@/lib/repository";

export const metadata: Metadata = { title: "Impact Lab", description: "Your Impact Lab team, track, checklist and submission." };

export default async function ImpactLabDashboard() {
  const [cohorts, team] = await Promise.all([getMyCohorts(), getMyTeam()]);
  return <ImpactLabBoard cohorts={cohorts} team={team} />;
}
