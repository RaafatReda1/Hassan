"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { checkIsAdmin } from "@/lib/supabase/auth";

export default function AuthCallbackPage() {
  const [status, setStatus] = useState("جاري التحقق من تسجيل الدخول...");

  useEffect(() => {
    async function processAuth() {
      try {
        const code = new URLSearchParams(window.location.search).get("code");
        if (code) {
          console.log("[Callback] Exchanging code for session...");
          await supabase.auth.exchangeCodeForSession(code);
        }

        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user?.email) {
          console.log("[Callback] Logged in email:", session.user.email);
          const res = await checkIsAdmin();
          console.log("[Callback] Admin check result:", res);
          if (res.isAdmin) {
            console.log(`admin user ....${res.name || res.email}`);
            setStatus("أهلاً بك! جاري فتح لوحة التحكم...");
            window.location.href = "/admin";
            return;
          }
        }
      } catch (err) {
        console.error("[Callback] Error:", err);
      }
      window.location.href = "/";
    }

    processAuth();
  }, []);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
      <p className="mt-4 text-sm font-bold text-slate-700 dark:text-slate-300">{status}</p>
    </div>
  );
}
