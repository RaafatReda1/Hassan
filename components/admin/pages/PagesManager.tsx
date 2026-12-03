"use client";

import { useState } from "react";
import { PageTabs } from "./PageTabs";
import { SectionListItem } from "./SectionListItem";
import { RealisticSectionStudio } from "./RealisticSectionStudio";
import { AddSectionBar } from "./AddSectionBar";
import { CreatePageModal } from "./CreatePageModal";
import { usePagesState } from "./usePagesState";
import type { CMSPage, CMSSection } from "@/types/cms";
import type { HeroConfig } from "@/types/hero-config";

interface Props {
  initialPages: CMSPage[];
  initialSections: Record<number, CMSSection[]>;
  heroConfig: HeroConfig;
}

export function PagesManager({ initialPages, initialSections, heroConfig }: Props) {
  const st = usePagesState(initialPages, initialSections);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="space-y-4">
      <PageTabs pages={st.pages} activePageId={st.activePageId} onSelect={(id) => { st.setActivePageId(id); st.setSelectedId(null); }} onNewPage={() => setShowCreate(true)} onDeletePage={st.handleDeletePage} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr]">
        <div className="space-y-2">
          <p className="text-[11px] font-bold text-slate-500">اضغط على أي قسم لمعاينته وتعديله (واسحب للترتيب):</p>
          {st.list.map((s, idx) => (
            <SectionListItem key={`${s.section_type}-${s.id}`} section={s} selected={st.selected?.id === s.id} onSelect={() => st.setSelectedId(s.id)} onToggleVisible={() => st.handleToggle(s)} onDragStart={() => setDragIdx(idx)} onDrop={() => { if (dragIdx !== null) { st.handleDrop(dragIdx, idx); setDragIdx(null); } }} />
          ))}
          <AddSectionBar adding={st.adding} onAdd={st.handleAddSection} />
        </div>
        <div>
          {st.selected && <RealisticSectionStudio section={st.selected} pageSlug={st.activePage?.slug || "home"} heroConfig={heroConfig} onChange={st.updateSection} onSave={st.handleSave} onDelete={st.handleDeleteSection} />}
        </div>
      </div>
      {showCreate && <CreatePageModal onCreated={st.onPageCreated} onClose={() => setShowCreate(false)} />}
    </div>
  );
}
