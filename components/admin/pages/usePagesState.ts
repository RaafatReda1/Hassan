"use client";

import { useEffect, useState } from "react";
import { fetchPages, fetchSections } from "@/lib/data/cms-pages";
import { saveSection, toggleSectionVisibility, reorderSections, deleteSection } from "@/lib/data/cms-actions";
import { createCmsSection, deleteCmsPage } from "@/lib/data/cms-create";
import type { CMSPage, CMSSection } from "@/types/cms";

export function usePagesState(initialPages: CMSPage[], initialSections: Record<number, CMSSection[]>) {
  const [pages, setPages] = useState(initialPages);
  const [activePageId, setActivePageId] = useState<number>(initialPages[0]?.id || 1);
  const [sectionsMap, setSectionsMap] = useState(initialSections);
  const [selectedId, setSelectedId] = useState<number | null>(initialSections[initialPages[0]?.id || 1]?.[0]?.id || null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchPages().then(async (livePages) => {
      const entries = await Promise.all(livePages.map(async (p) => [p.id, await fetchSections(p.id, p.slug)] as const));
      setPages(livePages); setSectionsMap(Object.fromEntries(entries));
      setActivePageId((cur) => (livePages.some((p) => p.id === cur) ? cur : livePages[0]?.id || 1));
    });
  }, []);

  const list = sectionsMap[activePageId] || [];
  const activePage = pages.find((p) => p.id === activePageId) || pages[0];
  const selected = list.find((s) => s.id === selectedId) || list[0] || null;
  const setList = (next: CMSSection[]) => setSectionsMap((p) => ({ ...p, [activePageId]: next }));
  const updateSection = (next: CMSSection) => setList(list.map((s) => (s.id === next.id ? next : s)));
  const handleToggle = async (s: CMSSection) => { updateSection({ ...s, is_visible: !s.is_visible }); await toggleSectionVisibility(s.id, !s.is_visible); };
  const handleSave = async (sec: CMSSection) => {
    const res = await saveSection(sec, activePage?.slug || "home");
    if (res.ok && res.saved) { setList(list.map((s) => (s.id === sec.id ? res.saved! : s))); setSelectedId(res.saved.id); }
    return res;
  };
  const handleAddSection = async (type: string, title: string) => {
    setAdding(true); const res = await createCmsSection(activePage?.slug || "home", type, title, list.length + 1);
    if (res.section) { setList([...list, res.section]); setSelectedId(res.section.id); } setAdding(false);
  };
  const handleDeleteSection = async (id: number) => {
    if (!confirm("هل تريد حذف هذا القسم؟")) return;
    await deleteSection(id); const next = list.filter((s) => s.id !== id); setList(next); setSelectedId(next[0]?.id || null);
  };
  const handleDeletePage = async (page: CMSPage) => {
    if (!confirm(`هل تريد حذف صفحة "${page.title}" نهائياً؟`)) return;
    await deleteCmsPage(page.id); const next = pages.filter((p) => p.id !== page.id); setPages(next); if (activePageId === page.id && next[0]) setActivePageId(next[0].id);
  };
  const handleDrop = async (dragIdx: number, targetIdx: number) => {
    if (dragIdx === targetIdx) return;
    const next = [...list]; const [moved] = next.splice(dragIdx, 1); next.splice(targetIdx, 0, moved); setList(next); await reorderSections(next);
  };
  const onPageCreated = (page: CMSPage, sec?: CMSSection) => { setPages((p) => [...p, page]); setSectionsMap((m) => ({ ...m, [page.id]: sec ? [sec] : [] })); setActivePageId(page.id); setSelectedId(sec?.id || null); };
  return { pages, activePageId, setActivePageId, list, activePage, selected, setSelectedId, adding, updateSection, handleToggle, handleSave, handleAddSection, handleDeleteSection, handleDeletePage, handleDrop, onPageCreated };
}
