"use client";

import { useAdminAuth } from "@/hooks/useAdminAuth";

export function HeaderProfile() {
  const { adminUser, currentUserEmail } = useAdminAuth();
  const name = adminUser?.name || "المسؤول";
  const email = adminUser?.email || currentUserEmail || "";

  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-end sm:block">
        <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
          {name}
        </p>
        <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 leading-tight">
          {email || "مسؤول النظام"}
        </p>
      </div>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-800 text-xs font-black text-white shadow-xs">
        {name.charAt(0)}
      </div>
    </div>
  );
}
