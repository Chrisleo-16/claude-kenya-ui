/**
 * Client-side calls used by forms and live sections. All are mocks with a short delay.
 *
 * Demo switches so Peter can see every state without a backend:
 *   - an email ending in @fail.test   -> submit failure
 *   - an email ending in @limit.test  -> rate limited
 *   - an email ending in @expired.test -> session expired
 *   - add ?demo=load-failed to the showcase URL -> failed data load
 *
 * TODO(api): replace each body with a fetch to a Route Handler or a Server Action, and map
 * HTTP status codes with statusToKind() below (401 session-expired, 422 validation,
 * 429 rate-limited, 5xx server).
 */
import { ApiError, type ErrorKind } from "./errors";
import { showcasePosts } from "@/data/showcase";
import type { ShowcasePost } from "@/data/types";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function statusToKind(status: number): ErrorKind {
  if (status === 401 || status === 419) return "session-expired";
  if (status === 404) return "not-found";
  if (status === 422 || status === 400) return "validation";
  if (status === 429) return "rate-limited";
  return "server";
}

function simulate(email?: string) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) throw new ApiError("offline");
  const e = (email ?? "").toLowerCase();
  if (e.endsWith("@fail.test")) throw new ApiError("submit-failed");
  if (e.endsWith("@limit.test")) throw new ApiError("rate-limited");
  if (e.endsWith("@expired.test")) throw new ApiError("session-expired");
}

export async function submitForm(form: string, data: Record<string, unknown>): Promise<{ ok: true }> {
  // TODO(api): POST /api/forms/<form> (newsletter, join, speak, volunteer, idea, feedback, showcase, profile)
  await wait(900);
  simulate(typeof data.email === "string" ? data.email : undefined);
  void form;
  return { ok: true };
}

export async function signIn(email: string, password: string): Promise<{ ok: true }> {
  // TODO(auth): call signIn("credentials", { email, password, redirect: false }) from next-auth/react
  await wait(900);
  simulate(email);
  if (password.length < 8) throw new ApiError("validation", { password: "Your password has at least 8 characters." });
  return { ok: true };
}

export async function fetchShowcase(opts: { fail?: boolean } = {}): Promise<ShowcasePost[]> {
  // TODO(api): GET /api/showcase?category=... backed by prisma.showcasePost.findMany
  await wait(800);
  if (typeof navigator !== "undefined" && navigator.onLine === false) throw new ApiError("offline");
  if (opts.fail) throw new ApiError("load-failed");
  return showcasePosts;
}

export interface Submission { repoUrl: string | null; videoUrl: string | null; submittedAt: string | null; status: "not-started" | "draft" | "submitted" }

/** TODO(api): GET /api/impact-lab/<cohortId>/submission. Resolves or fails within 8 seconds, never hangs. */
export async function fetchSubmission(cohortId: string, opts: { fail?: boolean } = {}): Promise<Submission> {
  await wait(1000);
  if (typeof navigator !== "undefined" && navigator.onLine === false) throw new ApiError("offline");
  if (opts.fail) throw new ApiError("load-failed");
  return cohortId === "health-2026-11"
    ? { repoUrl: null, videoUrl: null, submittedAt: null, status: "not-started" }
    : { repoUrl: "https://github.com/example/project", videoUrl: "https://example.com/demo", submittedAt: "2026-09-20T04:41:00+03:00", status: "submitted" };
}
