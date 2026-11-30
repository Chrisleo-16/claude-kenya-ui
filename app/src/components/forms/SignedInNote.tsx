"use client";

import Link from "next/link";
import { useMember } from "@/lib/session-client";

/** Shows who is signed in on prefilled forms, with the email shown once. */
export function SignedInNote() {
  const m = useMember();
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-sand-2 bg-paper px-4 py-3 text-sm">
      <span className="bead-ring grid size-9 shrink-0 place-items-center rounded-full p-[2px]"><span className="grid size-full place-items-center rounded-full bg-paper-card font-semibold text-ink">{m.firstName[0]}</span></span>
      <p className="text-ink-soft">Signed in as <span className="font-semibold text-ink">{m.firstName} {m.lastName}</span>. We filled in your details. <Link href="/profile/edit" className="font-semibold text-clay underline underline-offset-4">Edit profile</Link></p>
    </div>
  );
}
