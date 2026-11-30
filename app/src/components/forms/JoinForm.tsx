"use client";

import { useState } from "react";
import { ChoiceCards, FormCard, SelectField, SubmitButton, SuccessPanel, TextField } from "./Fields";
import { isEmail, useFormSubmit } from "./useFormSubmit";
import { site } from "@/data/site";

type V = { name: string; email: string; city: string; town: string; level: string; interests: string[] };
const towns = ["Nairobi", "Mombasa", "Kisumu", "Somewhere else in Kenya"];

export function JoinForm() {
  const [v, setV] = useState<V>({ name: "", email: "", city: "Nairobi", town: "", level: "Beginner", interests: [] });
  const { errors, pending, done, setDone, run } = useFormSubmit<V>("join", (x): Record<string, string> => {
    const e: Record<string, string> = {};
    if (!x.name.trim()) e.name = "Tell us what to call you.";
    if (!isEmail(x.email)) e.email = "Enter an email address like you@example.com.";
    if (x.city === "Somewhere else in Kenya" && !x.town.trim()) e.town = "Which town should we start a chapter in?";
    return e;
  });
  if (done) {
    return (
      <SuccessPanel title="Karibu sana!" onReset={() => setDone(false)}>
        <p>You are on the list. The fastest way in is the WhatsApp group.</p>
        <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-12 items-center rounded-full bg-clay px-6 font-semibold text-paper-card">Open WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
      </SuccessPanel>
    );
  }
  return (
    <form id="join-form" noValidate onSubmit={(e) => { e.preventDefault(); run(v); }} className="space-y-6">
      <FormCard title="Say hello" step="1">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Name" name="name" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} error={errors.name} />
          <TextField label="Email" name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} />
        </div>
        <SelectField label="Where are you?" name="city" options={towns} value={v.city} onChange={(e) => setV({ ...v, city: e.target.value })} />
        {v.city === "Somewhere else in Kenya" && (
          <TextField label="Request a chapter in" name="town" placeholder="For example: Eldoret, Nakuru, Nyeri" value={v.town} onChange={(e) => setV({ ...v, town: e.target.value })} error={errors.town} hint="Five or more people in a town and we will help you host the first meetup." />
        )}
      </FormCard>
      <FormCard title="Where you are starting" step="2">
        <ChoiceCards legend="Experience with Claude" name="level" value={v.level} onChange={(x) => setV({ ...v, level: x as string })} options={[{ value: "Beginner", label: "Just curious", hint: "Never or rarely used it" }, { value: "Intermediate", label: "Regular user", hint: "Chat, writing, some code" }, { value: "Advanced", label: "Builder", hint: "API, Claude Code, agents" }]} />
        <ChoiceCards multiple columns={2} legend="I am interested in" name="interests" value={v.interests} onChange={(x) => setV({ ...v, interests: x as string[] })} options={["Meetups", "Workshops", "Impact Labs", "Speaking", "Volunteering", "Hiring and careers"].map((o) => ({ value: o, label: o }))} />
      </FormCard>
      <SubmitButton pending={pending}>Join the community</SubmitButton>
    </form>
  );
}
