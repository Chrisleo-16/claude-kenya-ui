"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** ?demo=new-member shows the first-visit empty states, so they can be reviewed on the preview. */
export function useNewMemberDemo() {
  return useSyncExternalStore(noop, () => new URLSearchParams(window.location.search).get("demo") === "new-member", () => false);
}
