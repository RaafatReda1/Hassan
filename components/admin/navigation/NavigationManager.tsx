"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { NavItem } from "@/types/cms";
import { NavItemRow } from "./NavItemRow";
import { NavItemModal } from "./NavItemModal";
import { saveNavItem, deleteNavItem, toggleNavItemVisible } from "@/lib/data/navigation-actions";

export function NavigationManager({ initialItems }: { initialItems: NavItem[] }) {
  const [items, setItems] = useState<NavItem[]>(initialItems);
  const [activeTab, setActiveTab] = useState<"header" | "footer">("header");
  const [modalItem, setModalItem] = useState<Partial<NavItem> | null | undefined>(undefined);

  const currentItems = items
    .filter((i) => i.location === activeTab)
    .sort((a, b) => a.sort_order - b.sort_order);

  const handleSave = async (item: Partial<NavItem>) => {
    await saveNavItem(item);
    if (item.id) setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, ...item } as NavItem : i)));
    else setItems((prev) => [...prev, { ...item, id: Date.now() } as NavItem]);
    setModalItem(undefined);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("هل أنت متأكد من رغبتك في حذف هذا الرابط؟")) return;
    await deleteNavItem(id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleToggle = async (id: number, current: boolean) => {
    await toggleNavItemVisible(id, !current);
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, is_visible: !current } : i)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button onClick={() => setActiveTab("header")} type="button" className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${activeTab === "header" ? "bg-emerald-700 text-white" : "bg-white text-slate-700 border border-slate-200/80 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-800"}`}>روابط القائمة العلوية (Header)</button>
          <button onClick={() => setActiveTab("footer")} type="button" className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${activeTab === "footer" ? "bg-emerald-700 text-white" : "bg-white text-slate-700 border border-slate-200/80 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-800"}`}>روابط تذييل الصفحة (Footer)</button>
        </div>
        <button onClick={() => setModalItem({ location: activeTab, sort_order: currentItems.length + 1 })} type="button" className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 cursor-pointer justify-center"><Plus size={16} /> إضافة رابط جديد</button>
      </div>
      <div className="space-y-2.5">
        {currentItems.map((item) => (
          <NavItemRow key={item.id} item={item} onEdit={(i) => setModalItem(i)} onDelete={handleDelete} onToggleVisible={handleToggle} />
        ))}
      </div>
      {modalItem !== undefined && <NavItemModal item={modalItem} defaultLocation={activeTab} onClose={() => setModalItem(undefined)} onSave={handleSave} />}
    </div>
  );
}
