import type { ReactNode } from "react";
import { MemberShell } from "@/components/member/MemberShell";

// TODO(auth): guard this group. In a Server Component: const session = await auth(); if (!session) redirect("/login?callbackUrl=...")
// or use middleware (proxy.ts) matching /dashboard, /profile and /account.
export default function MemberLayout({ children }: { children: ReactNode }) {
  return <MemberShell>{children}</MemberShell>;
}
