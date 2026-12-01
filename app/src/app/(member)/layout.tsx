import type { ReactNode } from "react";
import { MemberShell } from "@/components/member/MemberShell";
import { getCurrentMember, getMemberHome } from "@/lib/repository";

// TODO(auth): guard this group. In a Server Component: const session = await auth(); if (!session) redirect("/login?callbackUrl=...")
// or use middleware (proxy.ts) matching /dashboard, /profile and /account.
export default async function MemberLayout({ children }: { children: ReactNode }) {
  const [m, home] = await Promise.all([getCurrentMember(), getMemberHome()]);
  return (
    <MemberShell member={{ firstName: m.firstName, lastName: m.lastName, email: m.email }} nextUp={home.nextUp}>
      {children}
    </MemberShell>
  );
}
