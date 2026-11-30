import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Keep the live site's URL contract. Old and guessed URLs should land somewhere useful.
  async redirects() {
    return [
      { source: "/learn", destination: "/resources", permanent: true },
      { source: "/learn/:slug", destination: "/resources/:slug", permanent: true },
      { source: "/community", destination: "/showcase", permanent: true },
      { source: "/team/:slug", destination: "/team", permanent: false },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/admin", destination: "/login", permanent: false },
    ];
  },
};

export default nextConfig;
