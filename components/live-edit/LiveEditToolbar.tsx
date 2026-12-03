"use client";

import Link from "next/link";
import { Pencil, Check, Plus, FilePlus2, Newspaper, LayoutDashboard, Image as ImageIcon, LayoutTemplate } from "lucide-react";
import { useLiveEdit } from "./LiveEditContext";

export function LiveEditToolbar() {
  const ctx = useLiveEdit();
  if (!ctx?.isAdmin) return null;

  return (
    <div className="fixed bottom-4 inset-x-0 z-40 flex justify-center px-3 pointer-events-none">
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#03231c]/95 px-3 py-2 text-white shadow-2xl backdrop-blur-md">
        <button
          type="button"
          onClick={() => ctx.setEditMode(!ctx.editMode)}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-black transition cursor-pointer ${ctx.editMode ? "bg-[#d4af37] text-[#03231c]" : "bg-emerald-600 text-white hover:bg-emerald-500"}`}
        >
          {ctx.editMode ? <Check size={14} /> : <Pencil size={14} />}
          <span>{ctx.editMode ? "إنهاء التعديل المباشر" : "تعديل الصفحة مباشرة"}</span>
        </button>
        <button type="button" onClick={() => ctx.setQuickModal(ctx.quickModal === "templates" ? null : "templates")} className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[11px] font-bold cursor-pointer ${ctx.quickModal === "templates" ? "bg-[#d4af37] text-[#03231c]" : "bg-white/10 hover:bg-white/20"}`}><LayoutTemplate size={13} className={ctx.quickModal === "templates" ? "text-[#03231c]" : "text-[#d4af37]"} /> القوالب</button>
        <button type="button" onClick={() => ctx.setQuickModal("logo")} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-[11px] font-bold hover:bg-white/20 cursor-pointer"><ImageIcon size={13} className="text-[#d4af37]" /> الشعار</button>
        <button type="button" onClick={() => ctx.setQuickModal("section")} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-[11px] font-bold hover:bg-white/20 cursor-pointer"><Plus size={13} className="text-[#d4af37]" /> قسم</button>
        <button type="button" onClick={() => ctx.setQuickModal("page")} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-[11px] font-bold hover:bg-white/20 cursor-pointer"><FilePlus2 size={13} className="text-[#d4af37]" /> صفحة</button>
        <button type="button" onClick={() => ctx.setQuickModal("article")} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-[11px] font-bold hover:bg-white/20 cursor-pointer"><Newspaper size={13} className="text-[#d4af37]" /> خبر</button>
        <Link href="/admin" className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-[11px] font-bold hover:bg-white/20"><LayoutDashboard size={13} className="text-emerald-300" /> اللوحة</Link>
      </div>
    </div>
  );
}
