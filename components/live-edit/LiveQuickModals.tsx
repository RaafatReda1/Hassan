"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { X, FileText, BarChart3 } from "lucide-react";
import { useLiveEdit } from "./LiveEditContext";
import { CreatePageModal } from "@/components/admin/pages/CreatePageModal";
import { ArticleEditorModal } from "@/components/admin/articles/ArticleEditorModal";
import { LogoSettingsCard } from "@/components/admin/settings/LogoSettingsCard";
import { createCmsSection } from "@/lib/data/cms-create";
import { saveAdminArticle } from "@/lib/data/articles-mutations";
import { categories } from "@/lib/data/categories";

export function LiveQuickModals() {
  const ctx = useLiveEdit();
  const router = useRouter();
  const pathname = usePathname();
  const [busy, setBusy] = useState(false);

  if (!ctx?.isAdmin || !ctx.quickModal) return null;
  const pageSlug = !pathname || pathname === "/" ? "home" : decodeURIComponent(pathname.replace(/^\//, "").split("/")[0]);

  if (ctx.quickModal === "page") return <CreatePageModal onClose={() => ctx.setQuickModal(null)} onCreated={(p) => { ctx.setQuickModal(null); router.push(`/${p.slug}`); }} />;
  if (ctx.quickModal === "article") return <ArticleEditorModal article={{}} categories={categories} onClose={() => ctx.setQuickModal(null)} onSave={async (art) => { await saveAdminArticle(art); ctx.setQuickModal(null); router.refresh(); }} />;
  if (ctx.quickModal === "logo") {
    return (
      <div onClick={() => ctx.setQuickModal(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
        <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-xl">
          <button type="button" onClick={() => ctx.setQuickModal(null)} className="absolute top-3 end-3 z-10 rounded-lg bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200 cursor-pointer"><X size={15} /></button>
          <LogoSettingsCard onSaved={() => setTimeout(() => ctx.setQuickModal(null), 900)} />
        </div>
      </div>
    );
  }

  const addSec = async (type: string, title: string) => {
    setBusy(true); const res = await createCmsSection(pageSlug, type, title, 10); setBusy(false); ctx.setQuickModal(null);
    if (res.section) { ctx.setEditMode(true); router.refresh(); }
  };

  return (
    <div onClick={() => ctx.setQuickModal(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900">
        <div className="flex items-center justify-between bg-[#03231c] px-5 py-3.5 text-white"><span className="text-sm font-black">إضافة قسم جديد لهذه الصفحة</span><button type="button" onClick={() => ctx.setQuickModal(null)} className="rounded-lg bg-white/10 p-1 cursor-pointer"><X size={16} /></button></div>
        <div className="grid grid-cols-2 gap-3 p-5">
          <button disabled={busy} type="button" onClick={() => addSec("about", "قسم نص وصورة")} className="flex flex-col items-center gap-2 rounded-2xl border-2 border-slate-200 p-4 text-xs font-black hover:border-emerald-600 hover:bg-emerald-50 cursor-pointer"><FileText size={24} className="text-emerald-700" /> نص وصورة</button>
          <button disabled={busy} type="button" onClick={() => addSec("statistics", "بطاقات أرقام")} className="flex flex-col items-center gap-2 rounded-2xl border-2 border-slate-200 p-4 text-xs font-black hover:border-emerald-600 hover:bg-emerald-50 cursor-pointer"><BarChart3 size={24} className="text-emerald-700" /> بطاقات أرقام</button>
        </div>
      </div>
    </div>
  );
}
