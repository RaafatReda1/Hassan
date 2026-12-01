"use client";

import { useState } from "react";
import { PageTabs } from "./PageTabs";
import { SectionListItem } from "./SectionListItem";
import { RealisticSectionStudio } from "./RealisticSectionStudio";
import { saveSection, toggleSectionVisibility, reorderSections } from "@/lib/data/cms-actions";
import type { CMSPage, CMSSection } from "@/types/cms";
import type { HeroConfig } from "@/types/hero-config";

interface Props {
  initialPages: CMSPage[];
  initialSections: Record<number, CMSSection[]>;
  heroConfig: HeroConfig;
}

export function PagesManager({ initialPages, initialSections, heroConfig }: Props) {
  const [activePageId, setActivePageId] = useState<number>(initialPages[0]?.id || 1);
  const [sectionsMap, setSectionsMap] = useState<Record<number, CMSSection[]>>(initialSections);
  const [selectedId, setSelectedId] = useState<number | null>(initialSections[initialPages[0]?.id || 1]?.[0]?.id || null);
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const list = sectionsMap[activePageId] || [];
  const activePage = initialPages.find((p) => p.id === activePageId);
  const selected = list.find((s) => s.id === selectedId) || list[0] || null;

  const updateSection = (next: CMSSection) => {
    setSectionsMap((p) => ({ ...p, [activePageId]: list.map((s) => (s.id === next.id ? next : s)) }));
  };

  const handleToggle = async (s: CMSSection) => {
    updateSection({ ...s, is_visible: !s.is_visible });
    await toggleSectionVisibility(s.id, !s.is_visible);
  };

  const handleDrop = async (targetIdx: number) => {
    if (dragIdx === null || dragIdx === targetIdx) return;
    const next = [...list];
    const [moved] = next.splice(dragIdx, 1);
    next.splice(targetIdx, 0, moved);
    setSectionsMap((p) => ({ ...p, [activePageId]: next }));
    setDragIdx(null);
    await reorderSections(next);
  };

  return (
    <div className="space-y-4">
      <PageTabs pages={initialPages} activePageId={activePageId} onSelect={(id) => { setActivePageId(id); setSelectedId(sectionsMap[id]?.[0]?.id || null); }} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr]">
        <div className="space-y-2">
          <p className="text-[11px] font-bold text-slate-500">اضغط على أي قسم لمعاينته وتعديله مباشرة (واسحب للترتيب):</p>
          {list.map((s, idx) => <SectionListItem key={s.id} section={s} selected={selected?.id === s.id} onSelect={() => setSelectedId(s.id)} onToggleVisible={() => handleToggle(s)} onDragStart={() => setDragIdx(idx)} onDrop={() => handleDrop(idx)} />)}
        </div>
        <div>{selected && <RealisticSectionStudio section={selected} pageSlug={activePage?.slug || "home"} heroConfig={heroConfig} onChange={updateSection} onSave={async (sec) => { await saveSection(sec); }} />}</div>
      </div>
    </div>
  );
}
