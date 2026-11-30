/**
 * ClaudeThinking: the community's one loading indicator, built from scratch to Chrisben's spec.
 * An eight-ray starburst (round caps, stroke 2.2, #D97757, 22px in a 24px box) turns 0 to 180 to
 * 360 degrees, breathes from 0.85 to 1.1 scale and 0.75 to 1 opacity over 2.4s on
 * cubic-bezier(0.4, 0, 0.2, 1). The optional label pulses 0.5 to 1 over 1.8s.
 * Reduced motion: no rotation or scale, only a gentle opacity pulse. Styles live in globals.css.
 */
import { cn } from "@/lib/format";

/** Eight rays, every 45 degrees, from radius 3 to radius 10 around the centre of a 24 box. */
const RAYS = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4;
  const p = (r: number) => `${(12 + Math.cos(a) * r).toFixed(2)} ${(12 + Math.sin(a) * r).toFixed(2)}`;
  return `M${p(3)}L${p(10)}`;
}).join("");

export function ClaudeStar({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-grid size-6 shrink-0 place-items-center", className)}>
      <svg viewBox="0 0 24 24" width="22" height="22" className="cck-think-star" fill="none">
        <path d={RAYS} stroke="#D97757" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function ClaudeThinking({
  label = "Thinking...",
  showLabel = true,
  tone = "default",
  className,
  labelClassName,
}: {
  /** Read by screen readers always; shown beside the star when showLabel is true. */
  label?: string;
  showLabel?: boolean;
  /** "default" uses #78756E for the label (#C2C0B6 in dark mode); "inherit" takes the surrounding text colour (for dark buttons). */
  tone?: "default" | "inherit";
  className?: string;
  labelClassName?: string;
}) {
  return (
    <span role="status" aria-label={label} aria-live="polite" className={cn("inline-flex items-center gap-2", className)}>
      <ClaudeStar />
      {showLabel && (
        <span aria-hidden="true" className={cn("cck-think-label text-[14px] font-normal normal-case", tone === "default" && "cck-think-muted", labelClassName)}>
          {label}
        </span>
      )}
    </span>
  );
}
