import {
  LayoutDashboard,
  Layers,
  Newspaper,
  Image as ImageIcon,
  Compass,
  Sliders,
} from "lucide-react";
import type { NavItemDef } from "./types";

export const NAV_ITEMS: NavItemDef[] = [
  { path: "/admin", icon: <LayoutDashboard size={20} />, label: "لوحة المتابعة", end: true },
  { path: "/admin/pages", icon: <Layers size={20} />, label: "الصفحات والأقسام" },
  { path: "/admin/articles", icon: <Newspaper size={20} />, label: "المقالات والأخبار" },
  { path: "/admin/media", icon: <ImageIcon size={20} />, label: "مكتبة الوسائط" },
  { path: "/admin/navigation", icon: <Compass size={20} />, label: "القوائم والروابط" },
  { path: "/admin/settings", icon: <Sliders size={20} />, label: "إعدادات الموقع" },
];
