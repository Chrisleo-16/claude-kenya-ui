"use client";

import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { useState } from "react";
import { useScrollLock } from "@/hooks/useScrollLock";
import { submitForm } from "@/lib/api";
import { useErrorModal } from "@/components/states/ErrorModalProvider";
import { ClaudeThinking } from "@/components/ui/ClaudeThinking";
import { toast } from "@/components/states/Toast";

/** Export and delete, UI only. TODO(api): POST /api/account/export (queue a zip to R2, email a signed link) and DELETE /api/account. */
export function DataActions({ email }: { email: string }) {
  const { showError } = useErrorModal();
  const [exporting, setExporting] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  useScrollLock(open);
  const [confirm, setConfirm] = useState("");
  const [deleting, setDeleting] = useState(false);

  const doExport = async () => {
    setExporting(true);
    try {
      await submitForm("export", { email });
      setReady(true);
      toast({ tone: "success", title: "Your export is ready", text: "We also emailed you a link." });
    } catch (e) {
      showError(e, { onRetry: doExport });
    } finally {
      setExporting(false);
    }
  };
  const doDelete = async () => {
    setDeleting(true);
    try {
      await submitForm("delete-account", { email });
      setOpen(false);
      toast({ tone: "info", title: "Deletion requested", text: "Your account will be removed within 7 days. Goodbye for now." });
    } catch (e) {
      setOpen(false);
      showError(e, { onRetry: doDelete });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <section aria-labelledby="exp-h" className="flex flex-col rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-5">
        <h2 id="exp-h" className="text-[15px] font-medium text-ink">Download your data</h2>
        <p className="mt-1.5 flex-1 text-[13.5px] text-ink-soft">A zip with your profile, event registrations, Impact Lab teams and submissions, as JSON and CSV.</p>
        {ready ? (
          <a href="data:application/json,%7B%22demo%22%3Atrue%7D" download="cck-my-data.json" className="mt-5 inline-flex h-8 items-center justify-center self-start rounded-[6px] bg-ink px-3 text-[13px] font-medium text-paper hover:opacity-90">Download cck-my-data.zip</a>
        ) : (
          <button type="button" onClick={doExport} disabled={exporting} className="mt-5 inline-flex h-8 items-center justify-center gap-2 self-start rounded-[6px] bg-clay px-3 text-[13px] font-medium text-paper-card hover:bg-clay-dark disabled:cursor-wait">
            {exporting ? <ClaudeThinking label="Preparing your export..." tone="inherit" /> : "Prepare my export"}
          </button>
        )}
      </section>
      <section aria-labelledby="del-h" className="flex flex-col rounded-[10px] border border-error/40 bg-[var(--dash-surface)] p-5">
        <h2 id="del-h" className="text-[15px] font-medium text-ink">Delete your account</h2>
        <p className="mt-1.5 flex-1 text-[13.5px] text-ink-soft">This removes your profile, teams and submissions. Photos from public events stay in the gallery unless you ask us to remove them.</p>
        <AlertDialog.Root open={open} onOpenChange={(o) => { setOpen(o); if (!o) setConfirm(""); }}>
          <AlertDialog.Trigger asChild>
            <button type="button" className="mt-5 inline-flex h-8 items-center justify-center self-start rounded-[6px] border border-error px-3 text-[13px] font-medium text-error hover:bg-error hover:text-paper-card">Delete my account</button>
          </AlertDialog.Trigger>
          <AlertDialog.Portal>
            <AlertDialog.Overlay className="animate-fade fixed inset-0 z-[90] bg-night/60 backdrop-blur-sm" />
            <AlertDialog.Content className="animate-rise fixed left-1/2 top-1/2 z-[91] w-[min(480px,92vw)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.5rem] bg-paper-card shadow-[var(--shadow-lift)]">
              <div aria-hidden="true" className="kanga-strip h-2.5" />
              <div className="p-7">
                <AlertDialog.Title className="font-serif text-3xl text-ink">Delete your account?</AlertDialog.Title>
                <AlertDialog.Description className="mt-3 text-ink-soft">This cannot be undone. Type <strong className="text-ink">DELETE</strong> to confirm.</AlertDialog.Description>
                <label htmlFor="confirm-delete" className="sr-only">Type DELETE to confirm</label>
                <input id="confirm-delete" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="off" className="mt-5 h-12 w-full rounded-xl border-[1.5px] border-sand-2 bg-paper px-4 font-mono text-ink focus:border-error focus:outline-none focus:ring-4 focus:ring-error/15" />
                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <AlertDialog.Cancel className="inline-flex h-12 items-center justify-center rounded-full border-[1.5px] border-ink/80 px-6 font-semibold text-ink hover:bg-ink hover:text-paper-card">Keep my account</AlertDialog.Cancel>
                  <button type="button" disabled={confirm !== "DELETE" || deleting} onClick={doDelete} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-error px-6 font-semibold text-paper-card disabled:cursor-not-allowed disabled:opacity-50">
                    {deleting ? <ClaudeThinking label="Deleting..." tone="inherit" /> : "Delete forever"}
                  </button>
                </div>
              </div>
            </AlertDialog.Content>
          </AlertDialog.Portal>
        </AlertDialog.Root>
      </section>
    </div>
  );
}
