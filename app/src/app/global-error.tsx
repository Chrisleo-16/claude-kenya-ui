"use client";

/**
 * Last-resort boundary for errors in the root layout. It must render its own <html> and <body>,
 * and cannot rely on the layout's fonts or providers, so it uses plain inline styles in brand colours.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en-KE" className="dark" style={{ colorScheme: "dark" }}>
      <body style={{ margin: 0, background: "#262624", color: "#faf9f5", fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.01em" }}>
        <div style={{ height: 8, background: "repeating-linear-gradient(90deg,#a84e2d 0 28px,#f4eee3 28px 31px,#23201b 31px 37px,#f4eee3 37px 40px,#e6906f 40px 58px,#e4dac8 58px 64px)" }} />
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "15vh 24px" }}>
          <p style={{ font: "500 12px/1 Inter, system-ui, sans-serif", letterSpacing: "-0.01em", textTransform: "uppercase", color: "#e6906f" }}>Sorry</p>
          <h1 style={{ fontSize: 52, lineHeight: 1.05, fontWeight: 500, margin: "16px 0" }}>Something went wrong on our side.</h1>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: 18, lineHeight: 1.6, color: "#c2c0b6" }}>
            The site could not finish loading. It is not something you did. Please try again, or come back in a few minutes.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 32, fontFamily: "system-ui, sans-serif" }}>
            <button type="button" onClick={() => retry()} style={{ height: 48, padding: "0 28px", borderRadius: 999, border: 0, background: "#d97757", color: "#141413", fontWeight: 500, fontSize: 16, cursor: "pointer" }}>Try again</button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ height: 48, padding: "0 24px", borderRadius: 999, border: "1.5px solid rgba(222,220,209,0.4)", color: "#faf9f5", fontWeight: 500, display: "inline-flex", alignItems: "center", textDecoration: "none" }}>Go home</a>
          </div>
        </main>
      </body>
    </html>
  );
}
