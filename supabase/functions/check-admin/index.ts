import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return new Response(JSON.stringify({ isAdmin: false }), { headers: cors });

    const token = authHeader.replace(/^Bearer\s+/i, "");
    const url = Deno.env.get("SUPABASE_URL") ?? "";
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || Deno.env.get("SUPABASE_ANON_KEY") || "";
    const client = createClient(url, key, { auth: { persistSession: false } });

    const { data: { user }, error: uErr } = await client.auth.getUser(token);
    if (uErr || !user?.email) return new Response(JSON.stringify({ isAdmin: false }), { headers: cors });

    const { data: rpc } = await client.rpc("check_is_admin", { user_email: user.email });
    if (rpc?.isAdmin !== undefined) {
      return new Response(JSON.stringify(rpc), { headers: { ...cors, "Content-Type": "application/json" } });
    }

    const { data: admin, error: dbErr } = await client
      .from("Admins")
      .select("name, email")
      .eq("email", user.email)
      .maybeSingle();

    if (dbErr) return new Response(JSON.stringify({ isAdmin: false, error: dbErr.message }), { headers: cors });
    return new Response(JSON.stringify({
      isAdmin: !!admin,
      email: user.email,
      name: admin?.name || null,
    }), { headers: { ...cors, "Content-Type": "application/json" } });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Error";
    return new Response(JSON.stringify({ isAdmin: false, error: msg }), {
      headers: { ...cors, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
