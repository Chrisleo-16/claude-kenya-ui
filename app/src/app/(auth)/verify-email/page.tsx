import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { VerifyForm } from "@/components/auth/AuthForms";

export const metadata: Metadata = { title: "Confirm your email", description: "Confirm your email address to finish creating your account." };

export default function VerifyPage() {
  return (
    <AuthShell
      title="Confirm your email"
      lead="One last step, then you are in."
      panelTitle="Build with Claude in Nairobi, Kisumu and Mombasa."
      panelLead="The room is waiting. Confirm your email and you can join in."
    >
      <VerifyForm />
    </AuthShell>
  );
}
