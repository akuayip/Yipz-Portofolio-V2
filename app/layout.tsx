import type { Metadata } from "next";
import "./globals.css";
import "./portfolio-background.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import SwarmCursor from "@/components/SwarmCursor";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "M Arief Rahman Hakim — AI/ML Engineer", template: "%s — M Arief Rahman Hakim" },
  description: "AI/ML engineering portfolio covering research, model evaluation, and product integration.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <SwarmCursor
          className="site-swarm"
          aria-hidden="true"
          shape="dot"
          color="#ffffff"
          accentColor="#ffffff"
          clickEffect="burst"
          count={800}
          size={2.6}
          spread={90}
          swirl={0.6}
          speed={1}
          tail={0.5}
          trail={0.6}
          wander={0.5}
          depth={0.7}
          idle="roam"
          hideCursor={false}
          intro
          enabled
          targets="a[href], button:not(:disabled), summary"
          dpr={1}
        />
      </body>
    </html>
  );
}
