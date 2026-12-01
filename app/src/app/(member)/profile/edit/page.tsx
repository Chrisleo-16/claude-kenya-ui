import type { Metadata } from "next";
import { EditProfileForm } from "@/components/member/EditProfileForm";
import { getCurrentMember } from "@/lib/repository";

export const metadata: Metadata = { title: "Edit profile", description: "Update your Claude Community Kenya profile." };

export default async function EditProfilePage() {
  const m = await getCurrentMember();
  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-[12.5px] text-ink-muted">Profile</p>
      <h1 className="dash-title mt-1 text-[24px] leading-tight text-ink sm:text-[26px]">Edit your profile.</h1>
      <p className="mt-1 text-[13.5px] text-ink-muted">Organisers use this to form balanced Impact Lab teams.</p>
      <div className="mt-6"><EditProfileForm member={m} /></div>
    </div>
  );
}
