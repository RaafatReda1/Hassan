"use client";

import { Search } from "lucide-react";
import { useState } from "react";

export function HeaderSearch() {
  const [val, setVal] = useState("");

  return (
    <div className="relative hidden md:block">
      <Search
        size={16}
        className="absolute top-1/2 -translate-y-1/2 start-3 text-slate-400"
      />
      <input
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="بحث في لوحة التحكم..."
        className="h-9 w-52 rounded-xl border border-slate-200/80 bg-white/80 pe-3 ps-9 text-xs font-medium text-slate-800 placeholder-slate-400 transition-all focus:w-64 focus:border-emerald-600 focus:outline-hidden dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100"
      />
    </div>
  );
}
