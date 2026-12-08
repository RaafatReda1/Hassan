"use client";
import { useEffect, useState } from "react";
import { fetchPages, fetchSections } from "@/lib/data/cms-pages";
import { saveSection, toggleSectionVisibility, reorderSections, deleteSection } from "@/lib/data/cms-actions";
import { createCmsSection, deleteCmsPage } from "@/lib/data/cms-create";
import { confirmDialog } from "@/lib/utils/app-dialog";
import type { CMSPage, CMSSection } from "@/types/cms";
export function usePagesState(initialPages: CMSPage[], initialSections: Record<number, CMSSection[]>) {
  const [pages, setPages] = useState(initialPages), [activePageId, setActivePageId] = useState<number>(initialPages[0]?.id || 1);
  const [sectionsMap, setSectionsMap] = useState(initialSections), [adding, setAdding] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(initialSections[initialPages[0]?.id || 1]?.[0]?.id || null);
  useEffect(() => {
    fetchPages().then(async (live) => {
      const entries = await Promise.all(live.map(async (p) => [p.id, await fetchSections(p.id, p.slug)] as const));
      setPages(live); setSectionsMap(Object.fromEntries(entries));
      setActivePageId((cur) => (live.some((p) => p.id === cur) ? cur : live[0]?.id || 1));
    });
  }, []);
  const list = sectionsMap[activePageId] || [], activePage = pages.find((p) => p.id === activePageId) || pages[0], selected = list.find((s) => s.id === selectedId) || list[0] || null;
  const setList = (next: CMSSection[]) => setSectionsMap((p) => ({ ...p, [activePageId]: next })), updateSection = (next: CMSSection) => setList(list.map((s) => (s.id === next.id ? next : s)));
  const handleSave = async (sec: CMSSection) => {
    const res = await saveSection(sec, activePage?.slug || "home");
    if (res.ok && res.saved) { setList(list.map((s) => (s.id === sec.id ? res.saved! : s))); setSelectedId(res.saved.id); }
    return res;
  };
  const handleToggle = async (s: CMSSection) => {
    const next = !s.is_visible; updateSection({ ...s, is_visible: next });
    if (s.id > 0) await toggleSectionVisibility(s.id, next); else await handleSave({ ...s, is_visible: next });
  };
  const handleAddSection = async (type: string, title: string) => {
    setAdding(true); const res = await createCmsSection(activePage?.slug || "home", type, title, list.length + 1);
    if (res.section) { setList([...list, res.section]); setSelectedId(res.section.id); } setAdding(false);
  };
  const handleDeleteSection = async (id: number) => {
    if (!(await confirmDialog({ title: "حذف القسم", message: "هل تريد حذف هذا القسم من الصفحة نهائياً؟", confirmText: "نعم، حذف القسم", tone: "danger" }))) return;
    await deleteSection(id); const n = list.filter((s) => s.id !== id); setList(n); setSelectedId(n[0]?.id || null);
  };
  const handleDeletePage = async (page: CMSPage) => {
    if (!(await confirmDialog({ title: "حذف الصفحة نهائياً", message: `هل أنت متأكد من حذف صفحة "${page.title}" وجميع أقسامها نهائياً؟`, confirmText: "نعم، حذف الصفحة", tone: "danger" }))) return;
    await deleteCmsPage(page.id); const n = pages.filter((p) => p.id !== page.id); setPages(n); if (activePageId === page.id && n[0]) setActivePageId(n[0].id);
  };
  const handleDrop = async (dragIdx: number, targetIdx: number) => {
    if (dragIdx === targetIdx) return;
    const n = [...list]; const [m] = n.splice(dragIdx, 1); n.splice(targetIdx, 0, m); setList(n); await reorderSections(n);
  };
  const onPageCreated = (page: CMSPage, sec?: CMSSection) => { setPages((p) => [...p, page]); setSectionsMap((m) => ({ ...m, [page.id]: sec ? [sec] : [] })); setActivePageId(page.id); setSelectedId(sec?.id || null); };
  return { pages, activePageId, setActivePageId, list, activePage, selected, setSelectedId, adding, updateSection, handleToggle, handleSave, handleAddSection, handleDeleteSection, handleDeletePage, handleDrop, onPageCreated };
}
