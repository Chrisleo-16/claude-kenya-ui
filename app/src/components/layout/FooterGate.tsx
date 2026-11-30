"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Auth screens are focused: navbar plus the auth card, with no site footer or pre-footer bands. */
export const AUTH_ROUTES = ["/login", "/signup", "/forgot-password", "/reset-password", "/verify-email"];

export function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.some((r) => pathname === r || pathname.startsWith(r + "/"));
}

/** Renders the (server-rendered) site footer everywhere except the auth routes. */
export function FooterGate({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "";
  return isAuthRoute(pathname) ? null : <>{children}</>;
}
