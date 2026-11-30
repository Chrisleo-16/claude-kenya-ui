import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { ForgotForm } from "@/components/auth/AuthForms";
import { media } from "@/data/media";

export const metadata: Metadata = { title: "Forgot password", description: "Reset your Claude Community Kenya password." };

export default function ForgotPage() {
  return (
    <AuthShell title={<>Forgot your <em className="font-display text-clay">password?</em></>} lead="It happens. Enter your email and we will send a reset link." photo={media.micQuestion} quote="Do not worry. We will get you back in." footer={<Link href="/login" className="font-semibold text-clay hover:underline">← Back to sign in</Link>}>
      <ForgotForm />
    </AuthShell>
  );
}
