"use client";

import { useEffect, useState } from "react";
import { registerDialogHandler, type DialogRequest } from "@/lib/utils/app-dialog";
import { AppDialogModal } from "./AppDialogModal";

export function AppDialogHost() {
  const [queue, setQueue] = useState<DialogRequest[]>([]);
  const active = queue[0];

  useEffect(() => {
    registerDialogHandler((req) => setQueue((prev) => [...prev, req]));
    return () => registerDialogHandler(null);
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      active.resolve(false);
      setQueue((prev) => prev.slice(1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const finish = (confirmed: boolean) => {
    if (!active) return;
    active.resolve(confirmed);
    setQueue((prev) => prev.slice(1));
  };

  if (!active) return null;
  return <AppDialogModal opts={active.opts} onConfirm={() => finish(true)} onCancel={() => finish(false)} />;
}
