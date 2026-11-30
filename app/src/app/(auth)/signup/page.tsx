import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignupForm } from "@/components/auth/AuthForms";
import { media } from "@/data/media";

export const metadata: Metadata = { title: "Create an account", description: "Create a free Claude Community Kenya account." };

export default function SignupPage() {
  return (
    <AuthShell title={<>Join the <em className="font-display text-clay">builders.</em></>} lead="A free account lets you join Impact Labs, form teams and share your work." photo={media.laptops} quote="Free, always. Beginners welcome." footer={<>Already a member? <Link href="/login" className="font-semibold text-clay hover:underline">Sign in</Link></>}>
      <SignupForm />
    </AuthShell>
  );
}
