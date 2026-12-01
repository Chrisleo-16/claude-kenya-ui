import type { ReactNode } from "react";
import { cn } from "@/lib/format";

/** Card surface: 10px radius, hairline border, no shadow. */
export function Panel({ children, className, as: As = "section", ...rest }: { children: ReactNode; className?: string; as?: "section" | "div"; "aria-labelledby"?: string; id?: string }) {
  return <As {...rest} className={cn("rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)]", className)}>{children}</As>;
}

export function PanelHead({ id, title, children, className }: { id: string; title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-[44px] items-center justify-between gap-3 border-b border-[var(--dash-line)] px-4", className)}>
      <h2 id={id} className="text-[13px] font-medium text-ink">{title}</h2>
      {children && <div className="flex items-center gap-1.5">{children}</div>}
    </div>
  );
}

/** 24px badge with 6px radius. tone "strong" is the inverse fill; never clay. */
export function Badge({ children, tone = "muted", className }: { children: ReactNode; tone?: "muted" | "outline" | "strong"; className?: string }) {
  return (
    <span className={cn(
      "inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] px-2 text-[12px] font-medium",
      tone === "muted" && "bg-[var(--dash-hover)] text-ink-soft",
      tone === "outline" && "border border-[var(--dash-line)] text-ink-soft",
      tone === "strong" && "bg-ink text-paper",
      className,
    )}>{children}</span>
  );
}

/** Small spark bars for KPI tiles: equal width, rounded tops, one tone. */
export function SparkBars({ values, className }: { values: number[]; className?: string }) {
  if (values.length === 0) return null;
  const max = Math.max(1, ...values);
  return (
    <svg viewBox={`0 0 ${values.length * 5} 20`} className={cn("h-5 w-[60px]", className)} preserveAspectRatio="none" aria-hidden="true">
      {values.map((v, i) => {
        const h = Math.max(2, (v / max) * 20);
        return <rect key={i} x={i * 5} y={20 - h} width="3" height={h} rx="1" fill="var(--dash-bar)" />;
      })}
    </svg>
  );
}

export const btn = {
  base: "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] px-3 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
  quiet: "border border-[var(--dash-line)] bg-[var(--dash-surface)] text-ink-soft hover:bg-[var(--dash-hover)] hover:text-ink",
  strong: "bg-ink text-paper hover:opacity-90",
  ghost: "text-ink-soft hover:bg-[var(--dash-hover)] hover:text-ink",
};
