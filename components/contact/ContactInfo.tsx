import { MapPin, Phone, Mail, Globe, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import type { SiteSettings } from "@/types/cms";

const SOCIAL_LABELS: Record<string, string> = { facebook: "فيسبوك الرسمي", telegram: "قناة تيليغرام", youtube: "يوتيوب الرسمي", x: "منصة إكس (X)" };

export function ContactInfo({ settings }: { settings?: SiteSettings }) {
  const address = settings?.contact_info?.address || siteConfig.author.location;
  const phone = settings?.contact_info?.phone || "";
  const email = settings?.contact_info?.email || "";
  const socials = Object.entries(settings?.social_links || {}).filter(([, url]) => typeof url === "string" && url.startsWith("http"));

  return (
    <address className="not-italic space-y-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-[#0d1424]">
      <div className="border-b border-slate-200/70 pb-5 dark:border-slate-800">
        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-800 dark:text-emerald-400"><ShieldCheck size={14} /> المكتب الإعلامي وديوان الأمانة العامة</span>
        <h2 className="mt-1 text-xl font-black text-slate-950 dark:text-white">{siteConfig.name}</h2>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{siteConfig.author.role}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900/70">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-400"><MapPin size={14} /> الموقع الجغرافي</span>
          <p className="mt-1 text-sm font-black text-slate-900 dark:text-white">{address}</p>
        </div>
        {phone && (
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900/70">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-400"><Phone size={14} /> الهاتف الرسمي</span>
            <p className="mt-1 text-sm font-black text-slate-900 dark:text-white" dir="ltr">{phone}</p>
          </div>
        )}
        {email && (
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900/70 sm:col-span-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-400"><Mail size={14} /> البريد الإلكتروني الرسمي</span>
            <a href={`mailto:${email}`} className="mt-1 block text-sm font-black text-emerald-800 hover:underline dark:text-emerald-300" dir="ltr">{email}</a>
          </div>
        )}
      </div>
      {socials.length > 0 && (
        <div className="space-y-2.5 border-t border-slate-200/70 pt-5 dark:border-slate-800">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-400"><Globe size={14} /> الحسابات الرسمية الموثّقة</span>
          <div className="flex flex-wrap gap-2">
            {socials.map(([key, url]) => <a key={key} href={url} target="_blank" rel="me noopener noreferrer" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-black text-slate-800 transition hover:border-emerald-600 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">{SOCIAL_LABELS[key] || key}</a>)}
          </div>
        </div>
      )}
    </address>
  );
}
