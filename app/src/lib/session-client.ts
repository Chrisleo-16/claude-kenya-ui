"use client";

import { mockMember } from "@/data/session";

/**
 * Client-side session for prefilling forms.
 * TODO(auth): replace with `const { data } = useSession()` from next-auth/react and return null when signed out.
 */
export function useMember() {
  return mockMember;
}
