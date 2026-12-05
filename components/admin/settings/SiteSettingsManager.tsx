"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import type { SiteSettings } from "@/types/cms";
import { useSettingsState } from "./useSettingsState";
import { SettingsTabs, type SettingsTab } from "./SettingsTabs";
import { SettingsTabIdentity } from "./SettingsTabIdentity";
import { SettingsTabAppearance } from "./SettingsTabAppearance";
import { SettingsSectionSocial } from "./SettingsSectionSocial";
import { SettingsTabSeo } from "./SettingsTabSeo";
import { ThemeLivePreview } from "./ThemeLivePreview";

export function SiteSettingsManager({ initialSettings }: { initialSettings: SiteSettings }) {
  const [tab, setTab] = useState<SettingsTab>("identity");
  const s = useSettingsState(initialSettings);

  return (
    <form onSubmit={s.saveAll} className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <SettingsTabs active={tab} onChange={setTab} />
        {tab === "identity" && <SettingsTabIdentity logo={s.logo} onChange={s.setLogo} />}
        {tab === "appearance" && <SettingsTabAppearance templateId={s.templateId} primary={s.primary} secondary={s.secondary} onTemplate={s.applyTemplate} onPrimary={s.setPrimary} onSecondary={s.setSecondary} />}
        {tab === "contact" && <SettingsSectionSocial address={s.contact.address} phone={s.contact.phone} email={s.contact.email} facebook={s.contact.facebook} telegram={s.contact.telegram} youtube={s.contact.youtube} x={s.contact.x} onPatch={s.patchContact} />}
        {tab === "seo" && <SettingsTabSeo copyright={s.contact.footerCopyright} bio={s.contact.footerBio} onPatch={s.patchContact} />}
      </div>
      <div className="space-y-3 xl:sticky xl:top-6 self-start">
        <ThemeLivePreview logo={s.logo} primaryColor={s.primary} secondaryColor={s.secondary} phone={s.contact.phone} address={s.contact.address} footerCopyright={s.contact.footerCopyright} />
        {s.dirty && !s.savedMsg && <p className="rounded-xl bg-amber-50 px-3 py-2 text-center text-[11px] font-black text-amber-800 dark:bg-amber-950/50 dark:text-amber-200">لديك تعديلات غير محفوظة — اضغط حفظ لاعتمادها</p>}
        {s.savedMsg && <p className="flex items-center justify-center gap-1 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"><Check size={14} /> {s.savedMsg}</p>}
        <button disabled={s.saving} type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#03231c] py-3.5 text-xs font-black text-white shadow-lg transition hover:bg-emerald-900 disabled:opacity-50 cursor-pointer">
          {s.saving ? <Loader2 size={15} className="animate-spin text-[#d4af37]" /> : <Check size={15} className="text-[#d4af37]" />}
          <span>{s.saving ? "جاري حفظ الإعدادات..." : "حفظ جميع الإعدادات"}</span>
        </button>
      </div>
    </form>
  );
}
