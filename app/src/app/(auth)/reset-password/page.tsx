import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { ResetForm } from "@/components/auth/AuthForms";
import { media } from "@/data/media";

export const metadata: Metadata = { title: "Reset password", description: "Choose a new password for your Claude Community Kenya account." };

export default function ResetPage() {
  return (
    <AuthShell title={<>Choose a new <em className="font-display text-clay">password.</em></>} lead="Use at least 8 characters. A short phrase is easier to remember." photo={media.audience} quote="Almost there.">
      <ResetForm />
    </AuthShell>
  );
}
