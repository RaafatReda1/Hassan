"use client";

import { LiveEditProvider } from "./LiveEditContext";
import { LiveEditToolbar } from "./LiveEditToolbar";
import { LiveQuickModals } from "./LiveQuickModals";

export function LiveEditShell({ children }: { children: React.ReactNode }) {
  return (
    <LiveEditProvider>
      {children}
      <LiveEditToolbar />
      <LiveQuickModals />
    </LiveEditProvider>
  );
}
