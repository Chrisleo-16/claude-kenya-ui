"use client";

import { useState } from "react";
import { ChoiceCards, FormCard, SubmitButton, SuccessPanel, TextArea, TextField } from "./Fields";
import { isEmail, useFormSubmit } from "./useFormSubmit";
import { SignedInNote } from "./SignedInNote";
import { useMember } from "@/lib/session-client";

const categories = ["Projects", "Demos", "Tools", "Prompts", "Workflows", "MCP servers"].map((c) => ({ value: c, label: c }));

type V = { name: string; email: string; category: string; title: string; summary: string; link: string; consent: boolean };

export function ShowcaseSubmitForm() {
  const m = useMember();
  const [v, setV] = useState<V>({ name: `${m.firstName} ${m.lastName}`, email: m.email, category: "Projects", title: "", summary: "", link: "", consent: false });
  const set = (k: keyof V) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });
  const { errors, pending, done, setDone, run } = useFormSubmit<V>("showcase", (x): Record<string, string> => {
    const e: Record<string, string> = {};
    if (!x.title.trim()) e.title = "Give your project a title.";
    if (x.summary.trim().length < 20) e.summary = "Write at least a sentence about what it does.";
    if (!isEmail(x.email)) e.email = "Enter an email address like you@example.com.";
    if (x.link && !/^https?:\/\//.test(x.link)) e.link = "Links start with https://";
    if (!x.consent) e.consent = "Tick the box to confirm we can feature it.";
    return e;
  });

  if (done) return <SuccessPanel title="Your work is in." onReset={() => { setDone(false); setV({ ...v, title: "", summary: "", link: "", consent: false }); }}>An organiser will review it within a few days. We will email you when it goes live.</SuccessPanel>;

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run(v); }} className="space-y-6">
      <SignedInNote />
      <FormCard title="About you" step="1">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Name" name="name" value={v.name} onChange={set("name")} autoComplete="name" />
          <TextField label="Email" name="email" type="email" value={v.email} onChange={set("email")} autoComplete="email" error={errors.email} />
        </div>
      </FormCard>
      <FormCard title="What you built" step="2">
        <ChoiceCards legend="Category" name="category" options={categories} value={v.category} onChange={(c) => setV({ ...v, category: c as string })} />
        <TextField label="Title" name="title" value={v.title} onChange={set("title")} placeholder="For example: Shamba Shauri, crop advice over SMS" error={errors.title} />
        <TextArea label="Summary" name="summary" rows={4} value={v.summary} onChange={set("summary")} placeholder="What does it do, who is it for, and how did Claude help?" error={errors.summary} />
        <TextField label="Link" name="link" type="url" optional value={v.link} onChange={set("link")} placeholder="https://github.com/..." error={errors.link} hint="A repository, demo video or live site." />
        {/* TODO(r2): screenshot upload with a presigned R2 PUT URL */}
        <label className="flex cursor-pointer items-start gap-3 text-[15px] text-ink-soft">
          <input type="checkbox" checked={v.consent} onChange={(e) => setV({ ...v, consent: e.target.checked })} className="cck-check mt-0.5" aria-invalid={errors.consent ? true : undefined} />
          <span>CCK may feature this on the showcase and social channels, with credit to me.</span>
        </label>
        {errors.consent && <p className="text-sm font-medium text-error">{errors.consent}</p>}
      </FormCard>
      <SubmitButton pending={pending}>Submit for review</SubmitButton>
      <p className="text-center text-sm text-ink-muted">Tip: try an email ending in @fail.test to see the friendly error.</p>
    </form>
  );
}
