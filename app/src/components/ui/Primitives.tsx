import type { ReactNode } from "react";
import { cn } from "@/lib/format";

export function Eyebrow({ children, className, tone = "clay" }: { children: ReactNode; className?: string; tone?: "clay" | "light" | "muted" }) {
  const color = tone === "light" ? "text-clay-light" : tone === "muted" ? "text-ink-muted" : "text-clay";
  return (
    <p className={cn("flex items-center gap-2.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.22em]", color, className)}>
      <span aria-hidden="true" className="inline-flex gap-[3px]">
        <span className="size-[5px] rounded-full bg-current" />
        <span className="size-[5px] rounded-full bg-current opacity-60" />
        <span className="size-[5px] rounded-full bg-current opacity-30" />
      </span>
      {children}
    </p>
  );
}

export function Container({ children, className, size = "xl" }: { children: ReactNode; className?: string; size?: "md" | "lg" | "xl" }) {
  const w = size === "md" ? "max-w-3xl" : size === "lg" ? "max-w-5xl" : "max-w-7xl";
  return <div className={cn("mx-auto w-full px-5 sm:px-8", w, className)}>{children}</div>;
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  action,
  tone = "light",
}: { eyebrow?: string; title: ReactNode; lead?: ReactNode; align?: "left" | "center"; className?: string; action?: ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", align === "center" && "items-center text-center md:flex-col md:items-center", className)}>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <Eyebrow tone={tone === "dark" ? "light" : "clay"} className={align === "center" ? "justify-center" : ""}>{eyebrow}</Eyebrow>}
        <h2 className={cn("mt-4 text-[2.25rem] leading-[1.05] sm:text-5xl", tone === "dark" ? "text-on-dark" : "text-ink")}>{title}</h2>
        {lead && <p className={cn("mt-4 text-lg leading-relaxed", tone === "dark" ? "text-on-dark-soft" : "text-ink-soft")}>{lead}</p>}
      </div>
      {action}
    </div>
  );
}

export function Chip({ children, className, tone = "sand" }: { children: ReactNode; className?: string; tone?: "sand" | "clay" | "ink" | "outline" }) {
  const t = {
    sand: "bg-sand text-ink-soft",
    clay: "bg-clay text-paper-card",
    ink: "bg-ink text-paper-card",
    outline: "border border-sand-2 text-ink-soft bg-paper-card",
  }[tone];
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", t, className)}>{children}</span>;
}

export function Card({ children, className, as: As = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" | "li" | "section" }) {
  return <As className={cn("rounded-[var(--radius-card)] border border-sand-2/70 bg-paper-card shadow-[var(--shadow-card)]", className)}>{children}</As>;
}

/** Big serif numerals and short labels. */
export function Stat({ value, label, tone = "light" }: { value: string; label: string; tone?: "light" | "dark" }) {
  return (
    <div>
      <p className={cn("font-serif text-5xl leading-none tracking-tight sm:text-6xl", tone === "dark" ? "text-on-dark" : "text-ink")}>{value}</p>
      <p className={cn("mt-2 font-mono text-[11px] uppercase tracking-[0.2em]", tone === "dark" ? "text-on-dark-muted" : "text-ink-muted")}>{label}</p>
    </div>
  );
}
