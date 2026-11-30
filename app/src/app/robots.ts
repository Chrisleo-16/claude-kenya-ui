import type { MetadataRoute } from "next";

// TODO(deploy): set NEXT_PUBLIC_SITE_URL. This preview blocks indexing until Peter launches it.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
