"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChoiceCards, FormCard, SelectField, SubmitButton, SuccessPanel, TextArea, TextField } from "./Fields";
import { isEmail, useFormSubmit } from "./useFormSubmit";
import { SignedInNote } from "./SignedInNote";
import { useMember } from "@/lib/session-client";
import { cn } from "@/lib/format";

const tabs = [
  { id: "speak", label: "Speak", blurb: "Give a talk, a demo or a lightning session." },
  { id: "volunteer", label: "Volunteer", blurb: "Host, set up, check people in, take photos." },
  { id: "idea", label: "Pitch an idea", blurb: "An event, a partnership or a programme." },
] as const;
type Tab = (typeof tabs)[number]["id"];

type V = { name: string; email: string; city: string; topic: string; details: string; format: string; roles: string[] };

/** Accessible tabs (arrow keys) over three prefilled forms. Feedback lives on /feedback, separate from Pitch an idea. */
export function GetInvolvedForms() {
  const m = useMember();
  const [tab, setTab] = useState<Tab>("speak");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const role = new URLSearchParams(window.location.search).get("role");
    // Deep link from /team and /join (?role=volunteer). Runs once on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (role === "volunteer" || role === "idea" || role === "speak") setTab(role);
  }, []);

  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const n = (i + d + tabs.length) % tabs.length;
    setTab(tabs[n].id);
    refs.current[n]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Ways to get involved" className="grid gap-3 sm:grid-cols-3">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn("rounded-[1.25rem] border-[1.5px] p-5 text-left transition", tab === t.id ? "border-clay bg-paper-card shadow-[var(--shadow-card)]" : "border-sand-2 bg-paper hover:border-ink-faint")}
          >
            <span className={cn("font-mono text-[11px] uppercase tracking-[0.2em]", tab === t.id ? "text-clay" : "text-ink-muted")}>0{i + 1}</span>
            <span className="mt-2 block font-serif text-2xl text-ink">{t.label}</span>
            <span className="mt-1 block text-sm text-ink-soft">{t.blurb}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="mt-8">
        <InvolvedForm key={tab} tab={tab} defaults={{ name: `${m.firstName} ${m.lastName}`, email: m.email, city: m.city }} />
      </div>
    </div>
  );
}

function InvolvedForm({ tab, defaults }: { tab: Tab; defaults: { name: string; email: string; city: string } }) {
  const [v, setV] = useState<V>({ ...defaults, topic: "", details: "", format: "Talk (15 to 20 minutes)", roles: [] });
  const { errors, pending, done, setDone, run } = useFormSubmit<V>(tab, (x): Record<string, string> => {
    const e: Record<string, string> = {};
    if (!isEmail(x.email)) e.email = "Enter an email address like you@example.com.";
    if (tab !== "volunteer" && !x.topic.trim()) e.topic = tab === "speak" ? "What would you like to talk about?" : "Give your idea a short name.";
    if (tab === "volunteer" && x.roles.length === 0) e.roles = "Pick at least one way to help.";
    if (tab === "idea" && x.details.trim().length < 20) e.details = "A sentence or two helps us understand it.";
    return e;
  });
  const titles = { speak: "Thank you for offering to speak.", volunteer: "Thank you for volunteering.", idea: "We love a good idea." };
  if (done) return <SuccessPanel title={titles[tab]} onReset={() => setDone(false)}>An organiser will reply by email within a week.</SuccessPanel>;

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run(v); }} className="space-y-6">
      <SignedInNote />
      <FormCard title="Your details" step="1">
        <div className="grid gap-5 sm:grid-cols-3">
          <TextField label="Name" name="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} autoComplete="name" />
          <TextField label="Email" name="email" type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} autoComplete="email" error={errors.email} />
          <SelectField label="City" name="city" options={["Nairobi", "Mombasa", "Kisumu", "Elsewhere"]} value={v.city} onChange={(e) => setV({ ...v, city: e.target.value })} />
        </div>
      </FormCard>
      <FormCard title={tab === "speak" ? "Your talk" : tab === "volunteer" ? "How you would like to help" : "Your idea"} step="2">
        {tab === "speak" && (
          <>
            <TextField label="Talk title" name="topic" value={v.topic} onChange={(e) => setV({ ...v, topic: e.target.value })} placeholder="For example: Shipping an M-Pesa bot with Claude Code" error={errors.topic} />
            <SelectField label="Format" name="format" options={["Talk (15 to 20 minutes)", "Lightning talk (5 minutes)", "Live demo", "Workshop (60 minutes or more)"]} value={v.format} onChange={(e) => setV({ ...v, format: e.target.value })} />
            <TextArea label="What will people leave with?" name="details" optional rows={4} value={v.details} onChange={(e) => setV({ ...v, details: e.target.value })} />
          </>
        )}
        {tab === "volunteer" && (
          <>
            <ChoiceCards multiple columns={2} legend="Pick any that suit you" name="roles" value={v.roles} onChange={(x) => setV({ ...v, roles: x as string[] })} error={errors.roles} options={[{ value: "host", label: "City host", hint: "Run events in your city" }, { value: "checkin", label: "Check-in and welcome", hint: "Be the first friendly face" }, { value: "photo", label: "Photos and video", hint: "Capture the room" }, { value: "mentor", label: "Table mentor", hint: "Unblock beginners" }]} />
            <TextArea label="Anything we should know?" name="details" optional rows={3} value={v.details} onChange={(e) => setV({ ...v, details: e.target.value })} />
          </>
        )}
        {tab === "idea" && (
          <>
            <TextField label="Idea name" name="topic" value={v.topic} onChange={(e) => setV({ ...v, topic: e.target.value })} placeholder="For example: Claude for Everyone in Eldoret" error={errors.topic} />
            <TextArea label="Tell us about it" name="details" rows={5} value={v.details} onChange={(e) => setV({ ...v, details: e.target.value })} error={errors.details} hint="Who is it for, what happens, and how could CCK help?" />
          </>
        )}
      </FormCard>
      <SubmitButton pending={pending}>{tab === "speak" ? "Send my talk idea" : tab === "volunteer" ? "Count me in" : "Pitch my idea"}</SubmitButton>
    </form>
  );
}
