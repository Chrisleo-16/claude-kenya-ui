import Image from "next/image";

/** The community logo, from the live site (public/images/cck-logo.webp). */
export function LogoMark({ size = 38 }: { size?: number }) {
  return <Image src="/images/cck-logo.webp" alt="Claude Community Kenya logo" width={size} height={size} className="rounded-full" priority />;
}

export function Wordmark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-serif text-[15.5px] leading-none tracking-[-0.01em] min-[400px]:text-[17px] sm:text-[18px] ${tone === "light" ? "text-on-dark" : "text-ink"}`}>
        Claude Community <span className={tone === "light" ? "text-clay-light" : "text-clay"}>Kenya</span>
      </span>
    </span>
  );
}
