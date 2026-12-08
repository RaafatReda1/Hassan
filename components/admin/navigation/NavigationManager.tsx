"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { chipCls } from "@/lib/utils/ui-selection";
import type { NavItem } from "@/types/cms";
import { NavItemRow } from "./NavItemRow";
import { NavItemModal } from "./NavItemModal";
import { saveNavItem, deleteNavItem, toggleNavItemVisible } from "@/lib/data/navigation-actions";
import { confirmDialog } from "@/lib/utils/app-dialog";

export function NavigationManager({ initialItems }: { initialItems: NavItem[] }) {
  const [items, setItems] = useState<NavItem[]>(initialItems);
  const [activeTab, setActiveTab] = useState<"header" | "footer">("header");
  const [modalItem, setModalItem] = useState<Partial<NavItem> | null | undefined>(undefined);
  const currentItems = items.filter((i) => i.location === activeTab).sort((a, b) => a.sort_order - b.sort_order);
  const handleSave = async (item: Partial<NavItem>) => {
    await saveNavItem(item);
    setItems((prev) => item.id ? prev.map((i) => (i.id === item.id ? { ...i, ...item } as NavItem : i)) : [...prev, { ...item, id: Date.now() } as NavItem]);
    setModalItem(undefined);
  };
  const handleDelete = async (id: number) => {
    if (!(await confirmDialog({ title: "حذف رابط من القائمة", message: "هل أنت متأكد من رغبتك في حذف هذا الرابط من قائمة التنقل؟", confirmText: "نعم، حذف الرابط", tone: "danger" }))) return;
    await deleteNavItem(id); setItems((prev) => prev.filter((i) => i.id !== id));
  };
  const handleToggle = async (id: number, current: boolean) => {
    await toggleNavItemVisible(id, !current);
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, is_visible: !current } : i)));
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button onClick={() => setActiveTab("header")} aria-selected={activeTab === "header"} type="button" className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${chipCls(activeTab === "header")}`}>روابط القائمة العلوية (Header)</button>
          <button onClick={() => setActiveTab("footer")} aria-selected={activeTab === "footer"} type="button" className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${chipCls(activeTab === "footer")}`}>روابط تذييل الصفحة (Footer)</button>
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
