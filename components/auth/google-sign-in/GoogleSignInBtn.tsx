"use client";

import Link from "next/link";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { LogoutBtn } from "@/components/auth/logout/LogoutBtn";
import { GoogleLoginTrigger } from "./GoogleLoginTrigger";

export function GoogleSignInBtn() {
  const { isAdmin, adminUser, currentUserEmail } = useAdminAuth();

  if (isAdmin) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-800"
        >
          <span>لوحة التحكم ({adminUser?.name || "المسؤول"})</span>
        </Link>
        <LogoutBtn />
      </div>
    );
  }

  if (currentUserEmail) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden max-w-[120px] truncate text-xs font-medium text-slate-500 sm:inline dark:text-slate-400">
          {currentUserEmail}
        </span>
        <LogoutBtn />
      </div>
    );
  }

  return <GoogleLoginTrigger />;
}
