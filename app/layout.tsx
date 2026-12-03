import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { Header } from "@/components/layout/header/Header";
import { Footer } from "@/components/layout/footer/Footer";
import { LiveEditShell } from "@/components/live-edit/LiveEditShell";
import { SiteThemeApplier } from "@/components/theme/SiteThemeApplier";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  icons: { icon: "/HeroImg.png", apple: "/HeroImg.png" },
  verification: { google: siteConfig.verification.google },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="h-full" suppressHydrationWarning>
      <body
        className="relative flex min-h-screen flex-col bg-[var(--site-surface,#fafbfc)] text-slate-900 antialiased dark:bg-[#050811] dark:text-slate-100"
        suppressHydrationWarning
      >
        <SiteThemeApplier />
        <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,color-mix(in_srgb,var(--site-primary,#03231c)_10%,transparent),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,color-mix(in_srgb,var(--site-secondary,#d4af37)_12%,transparent),transparent)]" />
        <LiveEditShell>
          <Suspense fallback={<div className="h-[72px]" />}><Header /></Suspense>
          <main className="relative z-10 flex-1">{children}</main>
          <Suspense fallback={null}><Footer /></Suspense>
        </LiveEditShell>
      </body>
    </html>
  );
}
