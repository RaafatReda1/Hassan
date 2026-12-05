import { MapPin, Phone, Mail, Globe, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { resolveSectionAppearance } from "@/lib/templates/section-templates";
import type { CMSSection, SiteSettings } from "@/types/cms";

const SOCIAL_LABELS: Record<string, string> = { facebook: "فيسبوك الرسمي", telegram: "قناة تيليغرام", youtube: "يوتيوب الرسمي", x: "منصة إكس (X)" };

export function ContactInfo({ settings, section }: { settings?: SiteSettings; section?: CMSSection }) {
  const c = section && section.id > 0 ? section.content || {} : {};
  const { className, style, isLight } = resolveSectionAppearance(section?.styles);
  const address = c.address || settings?.contact_info?.address || siteConfig.author.location;
  const phone = c.phone ?? settings?.contact_info?.phone ?? "";
  const email = c.email ?? settings?.contact_info?.email ?? "";
  const merged = { ...(settings?.social_links || {}), ...(c.facebook ? { facebook: c.facebook } : {}), ...(c.telegram ? { telegram: c.telegram } : {}), ...(c.youtube ? { youtube: c.youtube } : {}), ...(c.x ? { x: c.x } : {}) };
  const socials = Object.entries(merged).filter(([, url]) => typeof url === "string" && url.startsWith("http"));
  const boxCls = isLight ? "bg-white/10" : "bg-slate-50 dark:bg-slate-900/70";
  const lblCls = isLight ? "text-[#d4af37]" : "text-emerald-800 dark:text-emerald-400";

  return (
    <address id={section ? `section-${section.section_type}-${section.id}` : "section-contact_info"} style={style} className={`not-italic ${className} p-7 space-y-6`}>
      <div className="border-b border-slate-200/70 pb-5 dark:border-slate-800">
        <span className={`inline-flex items-center gap-1 text-xs font-extrabold ${lblCls}`}><ShieldCheck size={14} /> {c.badge || "المكتب الإعلامي وديوان الأمانة العامة"}</span>
        <h2 className="mt-1 text-xl font-black">{c.name || siteConfig.name}</h2>
        <p className={`text-xs font-bold ${isLight ? "text-white/75" : "text-slate-500 dark:text-slate-400"}`}>{c.role || siteConfig.author.role}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className={`rounded-2xl p-4 ${boxCls}`}><span className={`inline-flex items-center gap-1.5 text-xs font-bold ${lblCls}`}><MapPin size={14} /> الموقع الجغرافي</span><p className="mt-1 text-sm font-black">{address}</p></div>
        {phone && <div className={`rounded-2xl p-4 ${boxCls}`}><span className={`inline-flex items-center gap-1.5 text-xs font-bold ${lblCls}`}><Phone size={14} /> الهاتف الرسمي</span><p className="mt-1 text-sm font-black" dir="ltr">{phone}</p></div>}
        {email && <div className={`rounded-2xl p-4 sm:col-span-2 ${boxCls}`}><span className={`inline-flex items-center gap-1.5 text-xs font-bold ${lblCls}`}><Mail size={14} /> البريد الإلكتروني الرسمي</span><a href={`mailto:${email}`} className="mt-1 block text-sm font-black hover:underline" dir="ltr">{email}</a></div>}
      </div>
      {c.note && <p className={`text-sm leading-relaxed ${isLight ? "text-white/85" : "text-slate-600 dark:text-slate-300"}`}>{c.note}</p>}
      {socials.length > 0 && (
        <div className="space-y-2.5 border-t border-slate-200/70 pt-5 dark:border-slate-800">
          <span className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${lblCls}`}><Globe size={14} /> الحسابات الرسمية الموثّقة</span>
          <div className="flex flex-wrap gap-2">
            {socials.map(([key, url]) => <a key={key} href={url} target="_blank" rel="me noopener noreferrer" className={`rounded-xl border px-4 py-2 text-xs font-black transition ${isLight ? "border-white/25 bg-white/10 text-white hover:bg-white/20" : "border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"}`}>{SOCIAL_LABELS[key] || key}</a>)}
          </div>
        </div>
      )}
    </address>
  );
}
