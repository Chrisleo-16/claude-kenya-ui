import type { Metadata } from "next";
import Link from "next/link";
import { DataActions } from "@/components/member/DataActions";
import { getCurrentMember } from "@/lib/repository";

export const metadata: Metadata = { title: "Your data", description: "Download or delete your Claude Community Kenya data." };

export default async function AccountDataPage() {
  const m = await getCurrentMember();
  return (
    <div className="space-y-5">
      <header>
        <p className="text-[12.5px] text-ink-muted">Settings</p>
        <h1 className="dash-title mt-1 text-[24px] leading-tight text-ink sm:text-[26px]">Your data, your call.</h1>
        <p className="mt-1 max-w-2xl text-[13.5px] text-ink-muted">Download a copy at any time, or delete your account. Read the <Link href="/privacy" className="font-medium text-ink underline underline-offset-4">privacy notice</Link> for what we keep and why.</p>
      </header>
      <DataActions email={m.email} />
    </div>
  );
}
