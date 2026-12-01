"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { checkIsAdmin, type AdminCheckResult } from "@/lib/supabase/auth";

export function useAdminAuth() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminUser, setAdminUser] = useState<AdminCheckResult | null>(null);
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const syncAdmin = async () => {
    const res = await checkIsAdmin();
    console.log("[Auth] Check result:", res);
    if (res.isAdmin) {
      console.log(`admin user ....${res.name || res.email}`);
      setIsAdmin(true);
      setAdminUser(res);
    } else {
      setIsAdmin(false);
      setAdminUser(null);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      const email = session?.user?.email || null;
      setCurrentUserEmail(email);
      if (email) syncAdmin();
      else setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      const email = session?.user?.email || null;
      setCurrentUserEmail(email);
      if (email) syncAdmin();
      else {
        setIsAdmin(false);
        setAdminUser(null);
        setIsLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return { isAdmin, adminUser, currentUserEmail, isLoading };
}
