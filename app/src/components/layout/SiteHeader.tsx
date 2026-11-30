"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/format";
import { Wordmark } from "./Logo";
import { KikoiRule } from "@/components/patterns/Patterns";
import { openSearch } from "./SearchPalette";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const signedIn = pathname.startsWith("/dashboard") || pathname.startsWith("/profile") || pathname.startsWith("/account");

  return (
    <>
      <a href="#main-content" className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-paper-card focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to main content
      </a>
      <div className="bg-clay text-paper-card">
        <p className="mx-auto max-w-7xl px-5 py-2 text-center font-display text-[13.5px] sm:px-8">
          <span aria-hidden="true" className="mr-2 not-italic">✳</span>
          Kenya&apos;s independent Claude builder community<span className="hidden sm:inline">. Nairobi, Mombasa, Kisumu.</span>
        </p>
      </div>
      <KikoiRule height={5} />
      <header className={cn("sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300", scrolled ? "border-sand-2/80 bg-paper/88 shadow-[0_8px_30px_-18px_rgba(35,32,27,0.35)] backdrop-blur-md" : "border-transparent bg-paper")}>
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="rounded-lg" aria-label="Claude Community Kenya, home">
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-[14.5px] font-semibold transition-colors",
                      isActive(n.href) ? "text-ink" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    {n.label}
                    {isActive(n.href) && <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-0.5 h-[3px] rounded-full kikoi" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={openSearch} aria-label="Search the site" className="hidden h-10 items-center gap-2 rounded-full border border-sand-2 bg-paper-card pl-3.5 pr-2 text-sm text-ink-muted hover:border-ink-faint md:inline-flex">
              <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              <span className="hidden xl:inline">Search</span>
              <kbd className="rounded-md border border-sand-2 bg-paper px-1.5 py-0.5 font-[ui-sans-serif,system-ui,sans-serif] text-[13px]">⌘K</kbd>
            </button>
            <button type="button" onClick={openSearch} aria-label="Search the site" className="grid size-11 place-items-center rounded-full border border-sand-2 bg-paper-card md:hidden">
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            </button>
            {signedIn ? (
              <Link href="/dashboard" className="hidden h-10 items-center gap-2 rounded-full border border-sand-2 bg-paper-card pl-1.5 pr-4 text-sm font-semibold text-ink hover:border-clay sm:inline-flex">
                <span className="grid size-7 place-items-center rounded-full bg-clay text-xs text-paper-card">WM</span>
                Dashboard
              </Link>
            ) : (
              <Link href="/login" className="hidden rounded-full px-3.5 py-2 text-[14.5px] font-semibold text-ink-soft hover:text-ink sm:block">
                Sign in
              </Link>
            )}
            <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="hidden h-10 items-center rounded-full bg-clay px-5 text-sm font-semibold text-paper-card shadow-[0_10px_24px_-14px_rgba(168,78,45,0.9)] hover:bg-clay-dark sm:inline-flex">
              Join on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-sand-2 bg-paper-card lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <div id="mobile-menu" className="animate-fade border-t border-sand-2 bg-paper lg:hidden">
            <nav aria-label="Mobile" className="mx-auto max-w-7xl px-5 pb-8 pt-4">
              <ul className="divide-y divide-sand-2/70">
                {[...site.nav, { href: "/blog", label: "Blog" }, { href: "/join", label: "Join" }, { href: signedIn ? "/dashboard" : "/login", label: signedIn ? "Dashboard" : "Sign in" }].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} onClick={() => setOpen(false)} aria-current={isActive(n.href) ? "page" : undefined} className="flex items-center justify-between py-4 font-serif text-2xl text-ink">
                      {n.label}
                      <span aria-hidden="true" className={cn("size-2 rounded-full", isActive(n.href) ? "bg-clay" : "bg-sand-2")} />
                    </Link>
                  </li>
                ))}
              </ul>
              <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 flex h-12 items-center justify-center rounded-full bg-clay font-semibold text-paper-card">
                Join on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
