"use client";

import { useState } from "react";
import { PageTabs } from "./PageTabs";
import { SectionCard } from "./SectionCard";
import { SectionEditorModal } from "./SectionEditorModal";
import { saveSection, toggleSectionVisibility } from "@/lib/data/cms-actions";
import type { CMSPage, CMSSection } from "@/types/cms";

interface Props {
  initialPages: CMSPage[];
  initialSections: Record<number, CMSSection[]>;
}

export function PagesManager({ initialPages, initialSections }: Props) {
  const [pages] = useState<CMSPage[]>(initialPages);
  const [activePageId, setActivePageId] = useState<number>(initialPages[0]?.id || 1);
  const [sectionsMap, setSectionsMap] = useState<Record<number, CMSSection[]>>(initialSections);
  const [editingSection, setEditingSection] = useState<CMSSection | null>(null);

  const currentSections = sectionsMap[activePageId] || [];

  const handleToggle = async (id: number, currentVisible: boolean) => {
    const next = !currentVisible;
    setSectionsMap(prev => ({
      ...prev,
      [activePageId]: (prev[activePageId] || []).map(s => s.id === id ? { ...s, is_visible: next } : s),
    }));
    await toggleSectionVisibility(id, next);
  };

  const handleSave = async (updated: CMSSection) => {
    setSectionsMap(prev => ({
      ...prev,
      [activePageId]: (prev[activePageId] || []).map(s => s.id === updated.id ? updated : s),
    }));
    await saveSection(updated);
    setEditingSection(null);
  };

  return (
    <div className="space-y-6">
      <PageTabs pages={pages} activePageId={activePageId} onSelect={setActivePageId} />
      <div className="space-y-3">
        {currentSections.map(s => (
          <SectionCard key={s.id} section={s} onEdit={setEditingSection} onToggleVisible={handleToggle} />
        ))}
      </div>
      {editingSection && (
        <SectionEditorModal section={editingSection} onClose={() => setEditingSection(null)} onSave={handleSave} />
      )}
    </div>
  );
}
