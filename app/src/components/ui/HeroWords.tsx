/**
 * Splits a headline into masked words that rise in as the splash curtain lifts
 * (see .hw rules in globals.css). Screen readers get the plain sentence.
 */
export function HeroWords({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  const words = text.split(/\s+/);
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="hw">
              <span style={{ ["--w" as string]: start + i }}>{w}</span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </span>
  );
}
