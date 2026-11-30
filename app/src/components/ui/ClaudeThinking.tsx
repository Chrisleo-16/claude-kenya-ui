/**
 * ClaudeThinking: the community's one loading indicator, built from scratch to Chrisben's spec.
 * A filled twelve-ray Claude spark (#D97757, 22px in a 24px box) turns 0 to 180 to
 * 360 degrees, breathes from 0.85 to 1.1 scale and 0.75 to 1 opacity over 2.4s on
 * cubic-bezier(0.4, 0, 0.2, 1). The optional label pulses 0.5 to 1 over 1.8s.
 * Reduced motion: no rotation or scale, only a gentle opacity pulse. Styles live in globals.css.
 */
import { cn } from "@/lib/format";

/**
 * The Claude spark as one filled path: twelve organic rays of varied length and width that taper
 * to rounded ends and meet at a solid centre (redrawn by hand in a 24 box, not traced from a file).
 */
const SPARK = "M13.45 11.92Q13.03 7.35 12.25 2.52A0.75 0.75 0 0 0 10.76 2.6Q10.49 7.48 10.55 12.08ZM12.95 12.64Q14.88 9.55 16.69 6.12A0.6 0.6 0 0 0 15.7 5.45Q13.2 8.41 11.05 11.36ZM12.82 13.31Q16.38 10.86 19.89 8.02A0.8 0.8 0 0 0 19.04 6.66Q14.94 8.56 11.18 10.69ZM11.9 12.99Q15.22 13.24 18.75 13.26A0.55 0.55 0 0 0 18.87 12.17Q15.41 11.45 12.1 11.01ZM11.41 13.27Q15.72 15.09 20.47 16.74A0.72 0.72 0 0 0 21.08 15.44Q16.76 12.87 12.59 10.73ZM10.9 12.59Q12.86 15.92 15.2 19.34A0.62 0.62 0 0 0 16.29 18.75Q14.77 14.91 13.1 11.41ZM10.5 12.1Q10.97 16.18 11.8 20.35A0.78 0.78 0 0 0 13.36 20.25Q13.6 15.99 13.5 11.9ZM11.14 11.4Q9.22 14.34 7.39 17.61A0.56 0.56 0 0 0 8.31 18.25Q10.75 15.41 12.86 12.6ZM11.35 10.82Q7.49 13.14 3.53 15.9A0.7 0.7 0 0 0 4.21 17.12Q8.64 15.22 12.65 13.18ZM11.87 10.81Q8.18 11.35 4.28 12.21A0.6 0.6 0 0 0 4.4 13.4Q8.39 13.43 12.13 13.19ZM12.87 10.66Q9.21 8.53 5.22 6.65A0.8 0.8 0 0 0 4.35 7.99Q7.7 10.86 11.13 13.34ZM12.94 11.43Q11.07 8.57 8.88 5.68A0.58 0.58 0 0 0 7.89 6.28Q9.4 9.57 11.06 12.57ZM9.3 12a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z";

export function ClaudeStar({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-grid size-6 shrink-0 place-items-center", className)}>
      <svg viewBox="0 0 24 24" width="22" height="22" className="cck-think-star" fill="none">
        <path d={SPARK} fill="#D97757" />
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
