"use client";

import Link from "next/link";
import { LogoutBtn } from "@/components/auth/logout/LogoutBtn";

export function AdminHeader() {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 pb-6 dark:border-slate-800">
      <div>
        <span className="text-xs font-bold uppercase text-emerald-800 dark:text-emerald-400">
          إدارة النظام والديوان
        </span>
        <h1 className="mt-1 text-3xl font-black text-slate-950 dark:text-white">
          لوحة تحكم المسؤولين
        </h1>
      </div>
      <div className="flex items-center gap-2.5">
        <Link
          href="/"
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          العودة للموقع
        </Link>
        <LogoutBtn />
      </div>
    </div>
  );
}
