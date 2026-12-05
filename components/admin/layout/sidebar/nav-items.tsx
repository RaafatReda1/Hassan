import { LayoutDashboard, Layers, Newspaper, Image as ImageIcon, Compass, Sliders } from "lucide-react";
import type { NavItemDef } from "./types";

export const NAV_ITEMS: NavItemDef[] = [
  { path: "/admin", icon: <LayoutDashboard size={20} />, label: "لوحة المتابعة", group: "الرئيسية", end: true },
  { path: "/admin/pages", icon: <Layers size={20} />, label: "الصفحات والأقسام", group: "إدارة المحتوى" },
  { path: "/admin/articles", icon: <Newspaper size={20} />, label: "المقالات والأخبار", group: "إدارة المحتوى" },
  { path: "/admin/media", icon: <ImageIcon size={20} />, label: "مكتبة الوسائط", group: "إدارة المحتوى" },
  { path: "/admin/navigation", icon: <Compass size={20} />, label: "القوائم والروابط", group: "المظهر والنظام" },
  { path: "/admin/settings", icon: <Sliders size={20} />, label: "إعدادات الموقع", group: "المظهر والنظام" },
];
