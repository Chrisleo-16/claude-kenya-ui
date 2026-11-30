import type { Photo } from "./types";

/**
 * Placeholder photo factory. Every slot renders as a woven placeholder that says
 * "Community photo goes here" until `src` is set.
 * TODO(r2): set `src` to the R2 public URL once real Nairobi, Mombasa and Kisumu photos are uploaded.
 */
export function photo(id: string, alt: string, caption?: string, w = 1600, h = 1067): Photo {
  return { id, src: null, alt, caption, width: w, height: h };
}
