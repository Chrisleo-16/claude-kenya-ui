import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Splash, SPLASH_PREPAINT_SCRIPT } from "@/components/intro/Splash";
import { ErrorModalProvider } from "@/components/states/ErrorModalProvider";
import { site } from "@/data/site";
import { SearchPalette } from "@/components/layout/SearchPalette";
import { buildSearchIndex } from "@/lib/search-index";
import { Toaster } from "@/components/states/Toast";

// Fonts: Anthropic Serif Display and Anthropic Sans Display, set in globals.css to match Claude Community Australia.

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // The site name appears once: "Events | Claude Community Kenya".
  title: { default: "Claude Community Kenya | Build with Claude in Kenya", template: "%s | Claude Community Kenya" },
  description: site.description,
  openGraph: { siteName: site.name, locale: "en_KE", type: "website" },
};

export const viewport: Viewport = { themeColor: "#a84e2d" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SPLASH_PREPAINT_SCRIPT }} />
      </head>
      <body className="min-h-dvh">
        <ErrorModalProvider>
          <Splash />
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <SearchPalette items={buildSearchIndex()} />
          <Toaster />
        </ErrorModalProvider>
      </body>
    </html>
  );
}
