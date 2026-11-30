import type { Metadata } from "next";
import { EditProfileForm } from "@/components/member/EditProfileForm";
import { getCurrentMember } from "@/lib/repository";

export const metadata: Metadata = { title: "Edit profile", description: "Update your Claude Community Kenya profile." };

export default async function EditProfilePage() {
  const m = await getCurrentMember();
  return (
    <div className="mx-auto max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-clay">Profile</p>
      <h1 className="mt-3 text-5xl text-ink">Edit your <em className="font-display text-clay">profile.</em></h1>
      <p className="mt-2 text-ink-soft">Organisers use this to form balanced Impact Lab teams.</p>
      <div className="mt-8"><EditProfileForm member={m} /></div>
    </div>
  );
}
