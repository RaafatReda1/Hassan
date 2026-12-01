"use client";

import { useState } from "react";
import { AdminSidebar } from "./sidebar/AdminSidebar";
import styles from "./admin-layout.module.css";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={styles.adminWrapper}>
      <AdminSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
      />
      <div className={styles.mainContainer}>
        <main className={styles.contentArea}>
          {children}
        </main>
      </div>
    </div>
  );
}
