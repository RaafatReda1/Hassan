import Image from "next/image";
import { ShieldCheck, MapPin, Calendar, Award, Landmark } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import type { Profile } from "@/types/profile";

export function ProfileDossier({ profile }: { profile: Profile }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-6 rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#03231c] to-[#063b2f] p-7 text-white shadow-lg sm:flex-row sm:p-8">
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-[#d4af37] bg-white/10 shadow-xl">
          <Image src={profile.img_url || "/NewHero.png"} alt={`${profile.name} — ${profile.profession}`} fill className="object-cover" />
        </div>
        <div className="space-y-2 text-center sm:text-start">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-white/10 px-3 py-1 text-[11px] font-black text-[#d4af37]">
            <ShieldCheck size={13} /> البطاقة التعريفية الرسمية الموثّقة
          </span>
          <h2 className="text-2xl font-black sm:text-3xl">{profile.name}</h2>
          <p className="text-xs font-semibold tracking-wide text-emerald-200/90" dir="ltr">{siteConfig.englishName}</p>
          <p className="text-sm font-bold text-white/90">{profile.profession}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#0d1424]">
          <Calendar size={16} className="mb-2 text-emerald-700 dark:text-emerald-400" />
          <span className="block text-[11px] font-bold text-slate-500">سنة الميلاد</span>
          <strong className="mt-1 block text-base font-black text-slate-900 dark:text-white">مواليد {profile.birth_year}</strong>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#0d1424]">
          <MapPin size={16} className="mb-2 text-emerald-700 dark:text-emerald-400" />
          <span className="block text-[11px] font-bold text-slate-500">المنشأ والمقر</span>
          <strong className="mt-1 block text-base font-black text-slate-900 dark:text-white">{profile.location}</strong>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#0d1424]">
          <Award size={16} className="mb-2 text-emerald-700 dark:text-emerald-400" />
          <span className="block text-[11px] font-bold text-slate-500">المقام القيادي</span>
          <strong className="mt-1 block text-base font-black text-slate-900 dark:text-white">الأمين العام</strong>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-[#0d1424]">
          <Landmark size={16} className="mb-2 text-emerald-700 dark:text-emerald-400" />
          <span className="block text-[11px] font-bold text-slate-500">الجهة الرسمية</span>
          <strong className="mt-1 block text-base font-black text-slate-900 dark:text-white">{profile.clan_title || "رئاسة الإمارة الجنيدية"}</strong>
        </div>
      </div>
    </div>
  );
}
