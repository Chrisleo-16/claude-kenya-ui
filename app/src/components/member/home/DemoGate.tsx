"use client";

import type { ReactNode } from "react";
import { useNewMemberDemo } from "./useDemo";

/** Renders `empty` instead of `children` when the page is opened with ?demo=new-member. */
export function DemoGate({ children, empty }: { children: ReactNode; empty: ReactNode }) {
  return <>{useNewMemberDemo() ? empty : children}</>;
}

/** Renders only on the new-member demo. */
export function NewMemberOnly({ children }: { children: ReactNode }) {
  return useNewMemberDemo() ? <>{children}</> : null;
}
