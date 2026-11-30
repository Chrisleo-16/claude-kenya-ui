import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/AuthForms";
import { media } from "@/data/media";

export const metadata: Metadata = { title: "Sign in", description: "Sign in to your Claude Community Kenya account." };

export default function LoginPage() {
  return (
    <AuthShell title={<>Welcome <em className="font-display text-clay">back.</em></>} lead="Sign in to see your dashboard, Impact Lab team and submissions." photo={media.workshopRoom} quote="Welcome back to the room." footer={<>New here? <Link href="/signup" className="font-semibold text-clay hover:underline">Create an account</Link></>}>
      <LoginForm />
    </AuthShell>
  );
}
