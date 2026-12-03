"use client";

import { Suspense, createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import type { CMSSection } from "@/types/cms";

export interface EditTarget { sectionType: string; label: string; pageSlug: string; section?: CMSSection; }
export type QuickModal = "page" | "section" | "article" | "logo" | "templates" | null;

interface Ctx {
  isAdmin: boolean; editMode: boolean; setEditMode: (v: boolean) => void;
  target: EditTarget | null; openEditor: (t: EditTarget) => void; closeEditor: () => void;
  quickModal: QuickModal; setQuickModal: (m: QuickModal) => void;
}

const LiveEditCtx = createContext<Ctx | null>(null);
export const useLiveEdit = () => useContext(LiveEditCtx);

function PathnameSync({ onPath }: { onPath: (p: string) => void }) {
  const pathname = usePathname();
  useEffect(() => { onPath(pathname || ""); }, [pathname, onPath]);
  return null;
}

export function LiveEditProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [target, setTarget] = useState<EditTarget | null>(null);
  const [quickModal, setQuickModal] = useState<QuickModal>(null);
  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    if (isAdminRoute) return;
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session?.access_token) return;
      const res = await fetch("/api/auth/check-admin", { method: "POST", headers: { Authorization: `Bearer ${session.access_token}` } });
      const json = await res.json();
      if (json.isAdmin) setIsAdmin(true);
    }).catch(() => {});
  }, [isAdminRoute]);

  return (
    <LiveEditCtx.Provider value={{ isAdmin: isAdmin && !isAdminRoute, editMode, setEditMode, target, openEditor: setTarget, closeEditor: () => setTarget(null), quickModal, setQuickModal }}>
      <Suspense fallback={null}><PathnameSync onPath={setPathname} /></Suspense>
      {children}
    </LiveEditCtx.Provider>
  );
}
