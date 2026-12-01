import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader) return NextResponse.json({ isAdmin: false, reason: "No auth header" });

    const token = authHeader.replace(/^Bearer\s+/i, "");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

    const supabase = createClient(url, key, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false },
    });

    const { data: { user } } = await supabase.auth.getUser(token);
    if (!user?.email) return NextResponse.json({ isAdmin: false, reason: "No user email" });

    const { data: rpc, error: rpcErr } = await supabase.rpc("check_is_admin", { user_email: user.email });
    if (!rpcErr && rpc?.isAdmin !== undefined) {
      return NextResponse.json(rpc);
    }

    const { data: admin } = await supabase
      .from("Admins")
      .select("name, email")
      .ilike("email", user.email)
      .maybeSingle();

    return NextResponse.json({
      isAdmin: !!admin,
      email: user.email,
      name: admin?.name || null,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Error";
    return NextResponse.json({ isAdmin: false, error: msg }, { status: 500 });
  }
}
