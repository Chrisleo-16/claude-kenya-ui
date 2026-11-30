"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/impact-lab", label: "Impact Lab" },
  { href: "/profile", label: "Profile" },
  { href: "/account/data", label: "Your data" },
];

/** Light member area frame (replaces the old dark terminal theme). */
export function MemberShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  return (
    <div className="relative isolate min-h-[70vh] bg-paper">
      <div aria-hidden="true" className="beads-field absolute inset-x-0 top-0 -z-10 h-72 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-6 sm:px-8">
        <nav aria-label="Member area" className="-mx-1 overflow-x-auto pb-1">
          <ul className="flex w-max gap-1 rounded-full border border-sand-2 bg-paper-card p-1">
            {nav.map((n) => {
              const active = n.href === "/dashboard" ? path === "/dashboard" : path.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link href={n.href} aria-current={active ? "page" : undefined} className={cn("inline-flex h-9 items-center rounded-full px-4 text-sm font-semibold transition-colors", active ? "bg-ink text-paper-card" : "text-ink-soft hover:text-ink")}>{n.label}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
