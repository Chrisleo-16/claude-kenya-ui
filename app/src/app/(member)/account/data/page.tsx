import type { Metadata } from "next";
import Link from "next/link";
import { DataActions } from "@/components/member/DataActions";
import { getCurrentMember } from "@/lib/repository";

export const metadata: Metadata = { title: "Your data", description: "Download or delete your Claude Community Kenya data." };

export default async function AccountDataPage() {
  const m = await getCurrentMember();
  return (
    <div className="space-y-8">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-clay">Account</p>
        <h1 className="mt-3 text-5xl text-ink">Your data, <em className="font-display text-clay">your call.</em></h1>
        <p className="mt-2 max-w-2xl text-ink-soft">Download a copy at any time, or delete your account. Read the <Link href="/privacy" className="font-semibold text-clay underline underline-offset-4">privacy notice</Link> for what we keep and why.</p>
      </header>
      <DataActions email={m.email} />
    </div>
  );
}
