"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SubmitButton, SuccessPanel, TextField } from "@/components/forms/Fields";
import { isEmail, useFormSubmit } from "@/components/forms/useFormSubmit";
import { signIn, submitForm } from "@/lib/api";
import { toast } from "@/components/states/Toast";
import { cn } from "@/lib/format";

function PasswordField({ label, name, value, onChange, error, autoComplete, meter }: { label: string; name: string; value: string; onChange: (v: string) => void; error?: string; autoComplete: string; meter?: boolean }) {
  const [show, setShow] = useState(false);
  const score = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) => r.test(value)).length;
  const words = ["Too short", "Weak", "Okay", "Good", "Strong"];
  return (
    <div className="space-y-2">
      <div className="relative">
        <TextField label={label} name={name} type={show ? "text" : "password"} value={value} onChange={(e) => onChange(e.target.value)} autoComplete={autoComplete} error={error} className="[&_input]:pr-20" />
        <button type="button" onClick={() => setShow(!show)} aria-pressed={show} className="absolute right-3 top-[2.15rem] rounded-full px-3 py-1.5 text-xs font-semibold text-clay hover:bg-paper-alt">{show ? "Hide" : "Show"}<span className="sr-only"> password</span></button>
      </div>
      {meter && value && (
        <div aria-live="polite">
          <div className="flex gap-1" aria-hidden="true">{[0, 1, 2, 3].map((i) => <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < score ? (score < 2 ? "bg-error" : score < 4 ? "bg-clay-light" : "bg-clay") : "bg-sand")} />)}</div>
          <p className="mt-1 text-xs text-ink-muted">Password strength: {words[score]}</p>
        </div>
      )}
    </div>
  );
}

const callback = () => (typeof window === "undefined" ? "/dashboard" : new URLSearchParams(window.location.search).get("callbackUrl") || "/dashboard");

export function LoginForm() {
  const router = useRouter();
  const [v, setV] = useState({ email: "", password: "", remember: true });
  const { errors, pending, run } = useFormSubmit<typeof v>(
    "login",
    (x): Record<string, string> => {
      const e: Record<string, string> = {};
      if (!isEmail(x.email)) e.email = "Enter the email you signed up with.";
      if (!x.password) e.password = "Enter your password.";
      return e;
    },
    async (x) => {
      await signIn(x.email, x.password);
      toast({ tone: "success", title: "Karibu tena", text: "You are signed in." });
      router.push(callback());
    },
  );
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run(v); }} className="space-y-5">
      <TextField label="Email" name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} />
      <PasswordField label="Password" name="password" autoComplete="current-password" value={v.password} onChange={(p) => setV({ ...v, password: p })} error={errors.password} />
      <div className="flex items-center justify-between text-sm">
        <label className="flex cursor-pointer items-center gap-2 text-ink-soft"><input type="checkbox" className="cck-check" checked={v.remember} onChange={(e) => setV({ ...v, remember: e.target.checked })} />Keep me signed in</label>
        <Link href="/forgot-password" className="font-semibold text-clay hover:underline">Forgot password?</Link>
      </div>
      <SubmitButton pending={pending}>Sign in</SubmitButton>
    </form>
  );
}

export function SignupForm() {
  const router = useRouter();
  const [v, setV] = useState({ name: "", email: "", password: "", agree: false });
  const { errors, pending, run } = useFormSubmit<typeof v>(
    "signup",
    (x): Record<string, string> => {
      const e: Record<string, string> = {};
      if (!x.name.trim()) e.name = "Tell us what to call you.";
      if (!isEmail(x.email)) e.email = "Enter an email address like you@example.com.";
      if (x.password.length < 8) e.password = "Use at least 8 characters.";
      if (!x.agree) e.agree = "Tick the box to agree to the Code of Conduct.";
      return e;
    },
    async (x) => {
      await submitForm("signup", x);
      router.push(`/verify-email?email=${encodeURIComponent(x.email)}`);
    },
  );
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run(v); }} className="space-y-5">
      <TextField label="Full name" name="name" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} error={errors.name} />
      <TextField label="Email" name="email" type="email" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} />
      <PasswordField meter label="Password" name="password" autoComplete="new-password" value={v.password} onChange={(p) => setV({ ...v, password: p })} error={errors.password} />
      <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" className="cck-check mt-0.5" checked={v.agree} onChange={(e) => setV({ ...v, agree: e.target.checked })} aria-invalid={errors.agree ? true : undefined} />
        <span>I agree to the <Link href="/code-of-conduct" className="font-semibold text-clay underline underline-offset-2">Code of Conduct</Link>.</span>
      </label>
      {errors.agree && <p className="text-sm font-medium text-error">{errors.agree}</p>}
      <SubmitButton pending={pending}>Create my account</SubmitButton>
    </form>
  );
}

export function ForgotForm() {
  const [email, setEmail] = useState("");
  const { errors, pending, done, run } = useFormSubmit<{ email: string }>("forgot-password", (x): Record<string, string> => (isEmail(x.email) ? {} : { email: "Enter the email you signed up with." }));
  if (done) return <SuccessPanel title="Check your inbox.">If an account exists for <strong className="text-ink">{email}</strong>, a reset link is on its way. It works for one hour.</SuccessPanel>;
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run({ email }); }} className="space-y-5">
      <TextField label="Email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} hint="We will send a link to reset your password." />
      <SubmitButton pending={pending}>Send reset link</SubmitButton>
    </form>
  );
}

export function ResetForm() {
  const [v, setV] = useState({ password: "", confirm: "" });
  const { errors, pending, done, run } = useFormSubmit<typeof v>("reset-password", (x): Record<string, string> => {
    const e: Record<string, string> = {};
    if (x.password.length < 8) e.password = "Use at least 8 characters.";
    if (x.confirm !== x.password) e.confirm = "The two passwords do not match.";
    return e;
  });
  // TODO(auth): read the token from ?token= and POST it with the new password.
  if (done) return <SuccessPanel title="Password updated."><p>You can sign in with your new password now.</p><Link href="/login" className="mt-6 inline-flex h-12 items-center rounded-full bg-clay px-6 font-semibold text-paper-card">Sign in</Link></SuccessPanel>;
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run(v); }} className="space-y-5">
      <PasswordField meter label="New password" name="password" autoComplete="new-password" value={v.password} onChange={(p) => setV({ ...v, password: p })} error={errors.password} />
      <PasswordField label="Confirm new password" name="confirm" autoComplete="new-password" value={v.confirm} onChange={(p) => setV({ ...v, confirm: p })} error={errors.confirm} />
      <SubmitButton pending={pending}>Update password</SubmitButton>
    </form>
  );
}

export function VerifyForm() {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState("your email");
  const [wait, setWait] = useState(30);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const code = digits.join("");
  const { errors, pending, done, run } = useFormSubmit<{ code: string }>("verify-email", (x): Record<string, string> => (/^\d{6}$/.test(x.code) ? {} : { code: "Enter all six digits from the email." }));

  useEffect(() => {
    const e = new URLSearchParams(window.location.search).get("email");
    // Read the address from the URL once on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (e) setEmail(e);
  }, []);
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  if (done) return <SuccessPanel title="Email confirmed."><p>Your account is ready.</p><Link href="/dashboard" className="mt-6 inline-flex h-12 items-center rounded-full bg-clay px-6 font-semibold text-paper-card">Go to my dashboard</Link></SuccessPanel>;

  const setAt = (i: number, val: string) => {
    const d = val.replace(/\D/g, "");
    if (d.length > 1) {
      const next = [...digits];
      d.slice(0, 6 - i).split("").forEach((c, k) => { next[i + k] = c; });
      setDigits(next);
      refs.current[Math.min(i + d.length, 5)]?.focus();
      return;
    }
    const next = [...digits];
    next[i] = d;
    setDigits(next);
    if (d && i < 5) refs.current[i + 1]?.focus();
  };

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run({ code }); }} className="space-y-6">
      <p className="text-sm text-ink-soft">We sent a six-digit code to <strong className="text-ink">{email}</strong>.</p>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-ink">Verification code</legend>
        <div className="grid grid-cols-6 gap-2">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${i + 1}`}
              value={d}
              onChange={(e) => setAt(i, e.target.value)}
              onKeyDown={(e) => { if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus(); }}
              aria-invalid={errors.code ? true : undefined}
              className="h-14 w-full rounded-xl border-[1.5px] border-sand-2 bg-paper text-center font-serif text-2xl text-ink focus:border-clay focus:outline-none focus:ring-4 focus:ring-clay/15 aria-[invalid=true]:border-error"
            />
          ))}
        </div>
        {errors.code && <p className="mt-2 text-sm font-medium text-error">{errors.code}</p>}
      </fieldset>
      <SubmitButton pending={pending}>Confirm my email</SubmitButton>
      <p className="text-center text-sm text-ink-soft">
        {wait > 0 ? <>You can resend the code in {wait} seconds.</> : <button type="button" className="font-semibold text-clay underline underline-offset-4" onClick={() => { setWait(30); toast({ tone: "info", title: "Code sent", text: "Check your inbox and spam folder." }); }}>Resend the code</button>}
      </p>
    </form>
  );
}
