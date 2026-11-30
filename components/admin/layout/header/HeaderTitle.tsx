"use client";

import { usePathname } from "next/navigation";

const TITLES: Record<string, string> = {
  "/admin": "لوحة المتابعة",
  "/admin/pages": "إدارة الصفحات والأقسام",
  "/admin/articles": "المقالات والأخبار",
  "/admin/media": "مكتبة الوسائط",
  "/admin/navigation": "القوائم والروابط",
  "/admin/settings": "إعدادات الموقع",
};

export function HeaderTitle() {
  const pathname = usePathname();
  const title = TITLES[pathname] || "لوحة التحكم";

  return (
    <h1 className="text-lg font-black text-slate-900 dark:text-white sm:text-xl">
      {title}
    </h1>
  );
}
