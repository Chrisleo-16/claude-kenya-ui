"use client";

import { useEffect } from "react";
import { ErrorScreen } from "@/components/states/ErrorScreen";
import { useErrorModal } from "@/components/states/ErrorModalProvider";

/** Route-level error boundary: friendly page plus the Pole sana modal with Try again. */
export default function RouteError({ error, retry }: { error: unknown; retry: () => void }) {
  const { show } = useErrorModal();
  const digest = error instanceof Error && "digest" in error ? String((error as Error & { digest?: string }).digest ?? "") : undefined;
  useEffect(() => {
    // TODO(observability): report to Sentry or Vercel logs here. Never show the raw message to people.
    console.error(error);
    show(typeof navigator !== "undefined" && !navigator.onLine ? "offline" : "server", { onRetry: retry });
  }, [error, retry, show]);
  return <ErrorScreen kind="server" onRetry={retry} code={digest || undefined} />;
}
