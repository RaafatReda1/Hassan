"use client";

import { X, RotateCcw } from "lucide-react";
import { fetchActiveSiteTemplate } from "@/lib/data/site-template";
import { applySiteTemplateToDom } from "@/lib/templates/site-templates";
import { SiteTemplateGallery } from "@/components/templates/SiteTemplateGallery";

export function LiveTemplatesDrawer({ onClose }: { onClose: () => void }) {
  const handleClose = async () => {
    const saved = await fetchActiveSiteTemplate();
    applySiteTemplateToDom(saved);
    onClose();
  };

  return (
    <div className="fixed inset-x-0 bottom-20 z-50 flex justify-center px-3 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-4xl overflow-hidden rounded-3xl border-2 border-[#d4af37]/50 bg-white/95 shadow-2xl backdrop-blur-xl dark:bg-slate-950/95">
        <div className="flex items-center justify-between bg-[#03231c] px-4 py-2.5 text-white">
          <span className="text-xs font-black">معاينة قوالب المظهر العام مباشرة على الموقع</span>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={handleClose} className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold hover:bg-white/20 cursor-pointer"><RotateCcw size={12} /> تراجع</button>
            <button type="button" onClick={onClose} className="rounded-lg bg-white/10 p-1 hover:bg-white/20 cursor-pointer"><X size={15} /></button>
          </div>
        </div>
        <div className="max-h-[45vh] overflow-y-auto p-3">
          <SiteTemplateGallery compact />
        </div>
      </div>
    </div>
  );
}
