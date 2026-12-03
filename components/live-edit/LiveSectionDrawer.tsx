"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X, Check, Loader2 } from "lucide-react";
import { useLiveEdit } from "./LiveEditContext";
import { LiveSectionDrawerBody } from "./LiveSectionDrawerBody";
import { getHeroConfig } from "@/lib/data/hero-config";
import { saveSection } from "@/lib/data/cms-actions";
import { ArticleEditorModal } from "@/components/admin/articles/ArticleEditorModal";
import { saveAdminArticle } from "@/lib/data/articles-mutations";
import { categories } from "@/lib/data/categories";
import type { CMSSection } from "@/types/cms";
import type { HeroConfig } from "@/types/hero-config";

export function LiveSectionDrawer() {
  const ctx = useLiveEdit();
  const router = useRouter();
  const [draft, setDraft] = useState<CMSSection | null>(null);
  const [heroCfg, setHeroCfg] = useState<HeroConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    setErr("");
    if (!ctx?.target) { setDraft(null); setHeroCfg(null); return; }
    if (ctx.target.sectionType === "hero") getHeroConfig().then(setHeroCfg);
    else if (ctx.target.section) setDraft(ctx.target.section);
  }, [ctx?.target]);

  if (!ctx?.isAdmin || !ctx.target) return null;
  if (ctx.target.sectionType === "articles") return <ArticleEditorModal article={{}} categories={categories} onClose={ctx.closeEditor} onSave={async (art) => { await saveAdminArticle(art); ctx.closeEditor(); router.refresh(); }} />;

  const closeAndRefresh = () => { router.refresh(); ctx.closeEditor(); };
  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    const res = await saveSection(draft, ctx.target!.pageSlug);
    setSaving(false);
    if (!res.ok) setErr(res.error || "تعذر الحفظ"); else closeAndRefresh();
  };

  return (
    <div onClick={closeAndRefresh} className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-xs">
      <div onClick={(e) => e.stopPropagation()} className="flex h-full w-full max-w-4xl flex-col bg-slate-50 shadow-2xl dark:bg-slate-950">
        <div className="flex items-center justify-between bg-[#03231c] px-5 py-3.5 text-white"><span className="text-sm font-black">تعديل مباشر: {ctx.target.label}</span><div className="flex items-center gap-2">{draft && <button disabled={saving} type="button" onClick={handleSave} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-black text-white hover:bg-emerald-500 cursor-pointer">{saving ? <Loader2 size={14} className="animate-spin" /> : <Check size={14} />} حفظ وتطبيق</button>}<button type="button" onClick={closeAndRefresh} className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"><X size={18} /></button></div></div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">{err && <p className="rounded-xl bg-rose-50 px-4 py-2 text-xs font-black text-rose-700">{err}</p>}<LiveSectionDrawerBody sectionType={ctx.target.sectionType} heroCfg={heroCfg} draft={draft} onChange={setDraft} /></div>
      </div>
    </div>
  );
}
