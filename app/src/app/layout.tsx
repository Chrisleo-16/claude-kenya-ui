import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FooterGate } from "@/components/layout/FooterGate";
import { Splash, SPLASH_PREPAINT_SCRIPT } from "@/components/intro/Splash";
import { ErrorModalProvider } from "@/components/states/ErrorModalProvider";
import { HeroProvider } from "@/components/layout/HeroProvider";
import { site } from "@/data/site";
import { SearchPalette } from "@/components/layout/SearchPalette";
import { buildSearchIndex } from "@/lib/search-index";
import { Toaster } from "@/components/states/Toast";
import { THEME_PREPAINT_SCRIPT } from "@/lib/theme";


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // The site name appears once: "Events | Claude Community Kenya".
  title: { default: "Claude Community Kenya | Build with Claude in Kenya", template: "%s | Claude Community Kenya" },
  description: site.description,
  openGraph: { siteName: site.name, locale: "en_KE", type: "website" },
};

export const viewport: Viewport = { themeColor: "#262624", colorScheme: "dark light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-KE" suppressHydrationWarning className={`${fontVariables} dark`} style={{ colorScheme: "dark" }}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_PREPAINT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: SPLASH_PREPAINT_SCRIPT }} />
      </head>
      <body className="min-h-dvh">
        <HeroProvider>
        <ErrorModalProvider>
          <Splash />
          <SiteHeader />
          <main id="main-content">{children}</main>
          <FooterGate><SiteFooter /></FooterGate>
          <SearchPalette items={buildSearchIndex()} />
          <Toaster />
        </ErrorModalProvider>
        </HeroProvider>
      </body>
    </html>
  );
}
