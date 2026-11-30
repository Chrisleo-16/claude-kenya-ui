import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StatesDemo } from "@/components/states/StatesDemo";
import { Container } from "@/components/ui/Primitives";

export const metadata: Metadata = { title: "Loading and error states", robots: { index: false } };

/**
 * Dev-only gallery of every loader and modal. Hidden in production unless CCK_SHOW_STATES=1 at
 * build time, or the build is the protected review project (claude-kenya-ui-preview on Vercel).
 */
const reviewBuild = (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "").startsWith("claude-kenya-ui-preview");

export default function StatesPage() {
  if (process.env.NODE_ENV === "production" && process.env.CCK_SHOW_STATES !== "1" && !reviewBuild) notFound();
  return (
    <Container className="py-16">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-clay">Development only</p>
      <h1 className="mt-3 text-6xl text-ink">States</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-soft">Every loader, skeleton, toast and error modal in one place, so they can be reviewed without breaking anything.</p>
      <div className="mt-12"><StatesDemo /></div>
    </Container>
  );
}
