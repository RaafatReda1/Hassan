import type { ReactNode } from "react";

export interface NavItemDef {
  path: string;
  icon: ReactNode;
  label: string;
  group: string;
  end?: boolean;
}
