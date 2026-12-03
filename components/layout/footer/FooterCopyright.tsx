import { siteConfig } from "@/lib/config/site";

export function FooterCopyright() {
  return (
    <div className="space-y-1 text-center sm:text-start">
      <p className="text-xs font-black text-slate-800 dark:text-slate-100">
        {siteConfig.name} — {siteConfig.author.role}
      </p>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        &copy; 2026 جميع الحقوق محفوظة &bull; {siteConfig.clanName} ({siteConfig.englishName}).
      </p>
    </div>
  );
}
