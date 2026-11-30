"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Member } from "@/data/session";
import { ChoiceCards, FormCard, SelectField, SubmitButton, TextArea, TextField } from "@/components/forms/Fields";
import { isEmail, useFormSubmit } from "@/components/forms/useFormSubmit";
import { submitForm } from "@/lib/api";
import { toast } from "@/components/states/Toast";

export function EditProfileForm({ member }: { member: Member }) {
  const router = useRouter();
  const [v, setV] = useState({ firstName: member.firstName, lastName: member.lastName, email: member.email, city: member.city as string, headline: member.headline, bio: member.bio, skills: member.skills.join(", "), experience: member.experience as string, github: member.links.github ?? "", linkedin: member.links.linkedin ?? "" });
  const { errors, pending, run } = useFormSubmit<typeof v>(
    "profile",
    (x): Record<string, string> => {
      const e: Record<string, string> = {};
      if (!x.firstName.trim()) e.firstName = "Enter your first name.";
      if (!isEmail(x.email)) e.email = "Enter an email address like you@example.com.";
      if (x.headline.length > 90) e.headline = "Keep the headline under 90 characters.";
      return e;
    },
    async (x) => {
      // TODO(prisma): server action -> prisma.user.update({ where: { id }, data })
      await submitForm("profile", x);
      toast({ tone: "success", title: "Profile saved", text: "Your changes are live." });
      router.push("/profile");
    },
  );
  const f = (k: keyof typeof v) => ({ value: v[k], onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run(v); }} className="space-y-6">
      <FormCard title="Basics" step="1">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="First name" name="firstName" autoComplete="given-name" error={errors.firstName} {...f("firstName")} />
          <TextField label="Last name" name="lastName" autoComplete="family-name" {...f("lastName")} />
          <TextField label="Email" name="email" type="email" autoComplete="email" error={errors.email} {...f("email")} />
          <SelectField label="City" name="city" options={["Nairobi", "Mombasa", "Kisumu"]} {...f("city")} />
        </div>
      </FormCard>
      <FormCard title="About you" step="2">
        <TextField label="Headline" name="headline" error={errors.headline} hint={`${v.headline.length}/90`} {...f("headline")} />
        <TextArea label="Bio" name="bio" rows={4} optional {...f("bio")} />
        <TextField label="Skills" name="skills" hint="Separate with commas" {...f("skills")} />
        <ChoiceCards legend="Experience with Claude" name="experience" value={v.experience} onChange={(x) => setV({ ...v, experience: x as string })} options={["Beginner", "Intermediate", "Advanced"].map((o) => ({ value: o, label: o }))} />
      </FormCard>
      <FormCard title="Links" step="3">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="GitHub" name="github" type="url" optional {...f("github")} />
          <TextField label="LinkedIn" name="linkedin" type="url" optional {...f("linkedin")} />
        </div>
      </FormCard>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <a href="/profile" className="inline-flex h-13 items-center justify-center rounded-full border-[1.5px] border-ink/80 px-7 font-semibold text-ink hover:bg-ink hover:text-paper-card">Cancel</a>
        <SubmitButton pending={pending} className="sm:w-auto">Save changes</SubmitButton>
      </div>
    </form>
  );
}
