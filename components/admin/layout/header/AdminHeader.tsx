"use client";

import { HeaderTitle } from "./HeaderTitle";
import { HeaderSearch } from "./HeaderSearch";
import { HeaderActions } from "./HeaderActions";
import { HeaderProfile } from "./HeaderProfile";
import styles from "./header.module.css";

export function AdminHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <HeaderTitle />
        <HeaderSearch />
      </div>
      <div className={styles.rightSection}>
        <HeaderActions />
        <div className={styles.divider} />
        <HeaderProfile />
      </div>
    </header>
  );
}
