"use client";

import { Suspense, useState } from "react";
import { AdminSidebar } from "./sidebar/AdminSidebar";
import styles from "./admin-layout.module.css";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={styles.adminWrapper}>
      <Suspense fallback={null}>
        <AdminSidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />
      </Suspense>
      <div className={styles.mainContainer}>
        <main className={styles.contentArea}>
          {children}
        </main>
      </div>
    </div>
  );
}
