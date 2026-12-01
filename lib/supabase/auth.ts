import { supabase } from "./client";

export interface AdminCheckResult {
  isAdmin: boolean;
  email?: string;
  name?: string | null;
  reason?: string;
  error?: unknown;
}

export async function checkIsAdmin(): Promise<AdminCheckResult> {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user?.email) {
      return { isAdmin: false, reason: "No active session in browser" };
    }

    const res = await fetch("/api/auth/check-admin", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.access_token}`,
        "Content-Type": "application/json",
      },
    });

    if (res.ok) {
      return await res.json();
    }

    return { isAdmin: false, reason: `API returned HTTP ${res.status}` };
  } catch (err) {
    return { isAdmin: false, reason: err instanceof Error ? err.message : "Network error" };
  }
}
