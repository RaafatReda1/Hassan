"use client";

import { Suspense } from "react";
import { LiveEditProvider } from "./LiveEditContext";
import { LiveEditToolbar } from "./LiveEditToolbar";
import { LiveQuickModals } from "./LiveQuickModals";

export function LiveEditShell({ children }: { children: React.ReactNode }) {
  return (
    <LiveEditProvider>
      {children}
      <Suspense fallback={null}>
        <LiveEditToolbar />
        <LiveQuickModals />
      </Suspense>
    </LiveEditProvider>
  );
}
