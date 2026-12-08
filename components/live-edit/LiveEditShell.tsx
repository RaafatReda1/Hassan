"use client";

import { Suspense } from "react";
import { LiveEditProvider } from "./LiveEditContext";
import { LiveEditToolbar } from "./LiveEditToolbar";
import { LiveQuickModals } from "./LiveQuickModals";
import { AppDialogHost } from "@/components/ui/AppDialogHost";

export function LiveEditShell({ children }: { children: React.ReactNode }) {
  return (
    <LiveEditProvider>
      {children}
      <AppDialogHost />
      <Suspense fallback={null}>
        <LiveEditToolbar />
        <LiveQuickModals />
      </Suspense>
    </LiveEditProvider>
  );
}
