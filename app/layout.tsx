import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { siteConfig, toAbsoluteUrl } from "@/lib/config/site";
import { SITE_PAUSED } from "@/lib/config/pause";
import { Header } from "@/components/layout/header/Header";
import { Footer } from "@/components/layout/footer/Footer";
import { LiveEditShell } from "@/components/live-edit/LiveEditShell";
import { SiteThemeApplier } from "@/components/theme/SiteThemeApplier";
import "./globals.css";

export const viewport: Viewport = { themeColor: SITE_PAUSED ? "#000000" : "#03231c", width: "device-width", initialScale: 1 };
const ogUrl = toAbsoluteUrl(siteConfig.defaultOgImage);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name, title: { default: siteConfig.defaultTitle, template: siteConfig.titleTemplate },
  description: siteConfig.description, keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }], creator: siteConfig.name, publisher: siteConfig.clanName,
  manifest: "/manifest.webmanifest",
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" }, { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], shortcut: "/favicon.ico", apple: "/icon-192.png" },
  verification: { google: siteConfig.verification.google },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website", locale: siteConfig.locale, url: siteConfig.url, siteName: siteConfig.name,
    title: siteConfig.defaultTitle, description: siteConfig.description,
    images: [{ url: ogUrl, secureUrl: ogUrl, width: 1200, height: 630, type: "image/jpeg", alt: siteConfig.defaultTitle }],
  },
  twitter: { card: "summary_large_image", title: siteConfig.defaultTitle, description: siteConfig.description, images: [{ url: ogUrl, alt: siteConfig.defaultTitle }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="h-full" suppressHydrationWarning>
      <body className={SITE_PAUSED ? "relative flex min-h-screen flex-col bg-black text-white antialiased" : "relative flex min-h-screen flex-col bg-[var(--site-surface,#fafbfc)] text-slate-900 antialiased dark:bg-[#050811] dark:text-slate-100"} suppressHydrationWarning>
        {SITE_PAUSED ? <main className="relative z-10 flex-1">{children}</main> : (<>
          <SiteThemeApplier />
          <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,color-mix(in_srgb,var(--site-primary,#03231c)_10%,transparent),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,color-mix(in_srgb,var(--site-secondary,#d4af37)_12%,transparent),transparent)]" />
          <LiveEditShell>
            <Suspense fallback={<div className="h-[72px]" />}><Header /></Suspense>
            <main className="relative z-10 flex-1">{children}</main>
            <Suspense fallback={null}><Footer /></Suspense>
          </LiveEditShell>
        </>)}
      </body>
    </html>
  );
}
