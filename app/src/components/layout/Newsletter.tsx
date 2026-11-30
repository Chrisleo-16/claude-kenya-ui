"use client";

import Link from "next/link";
import { useState } from "react";
import { isEmail, useFormSubmit } from "@/components/forms/useFormSubmit";
import { BeadSpinner } from "@/components/states/Loaders";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const { errors, pending, done, run } = useFormSubmit<{ email: string }>("newsletter", (v): Record<string, string> => (isEmail(v.email) ? {} : { email: "Enter an email address like you@example.com." }));

  if (done) {
    return <p role="status" className="rounded-2xl border border-dark-border bg-white/5 px-4 py-3 text-on-dark-soft">Asante. Check your inbox to confirm, and karibu.</p>;
  }
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run({ email }); }} className="space-y-2">
      <label htmlFor="footer-newsletter-email" className="block text-sm font-semibold text-on-dark">Community updates by email</label>
      <p id="footer-newsletter-hint" className="text-sm text-on-dark-muted">One short email when something is on. No spam.</p>
      <div className="flex gap-2">
        <input
          id="footer-newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby="footer-newsletter-hint"
          className="h-11 min-w-0 flex-1 rounded-full border border-dark-border bg-white/5 px-4 text-on-dark placeholder:text-on-dark-faint focus:border-clay-light focus:outline-none focus:ring-4 focus:ring-clay-light/20"
        />
        <button type="submit" disabled={pending} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-clay-light px-5 text-sm font-semibold text-ink hover:bg-paper-card disabled:opacity-80">
          {pending ? <BeadSpinner size={18} label="Subscribing" /> : null}
          {pending ? "Sending" : "Subscribe"}
        </button>
      </div>
      {errors.email && <p className="text-sm font-medium text-clay-light">{errors.email}</p>}
      <p className="text-xs text-on-dark-faint">We use your email only for community updates. Read the <Link href="/privacy" className="underline underline-offset-2 hover:text-on-dark">privacy notice</Link>.</p>
    </form>
  );
}
