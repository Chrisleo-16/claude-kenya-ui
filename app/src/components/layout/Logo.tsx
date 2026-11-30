import Image from "next/image";

/** The community logo, from the live site (public/images/cck-logo.webp). */
export function LogoMark({ size = 38 }: { size?: number }) {
  return <Image src="/images/cck-logo.webp" alt="Claude Community Kenya logo" width={size} height={size} className="rounded-full" priority />;
}

export function Wordmark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-serif text-[19px] leading-none tracking-[-0.01em] ${tone === "light" ? "text-on-dark" : "text-ink"}`}>
        Claude Community <span className="italic text-clay-dark">Kenya</span>
      </span>
    </span>
  );
}
