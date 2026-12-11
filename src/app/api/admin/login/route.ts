import { z } from "zod";
import { createSupabaseServerClient, hasSupabaseConfig } from "@/lib/supabase";

const schema = z.object({ email: z.string().trim().email().max(254), password: z.string().min(12).max(128) });

export async function POST(request: Request) {
  if (!hasSupabaseConfig()) return Response.json({ error: "Authentication is not configured." }, { status: 503 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Enter a valid email and password." }, { status: 400 });
  const client = await createSupabaseServerClient();
  if (!client) return Response.json({ error: "Authentication is not configured." }, { status: 503 });
  const { data, error } = await client.auth.signInWithPassword(parsed.data);
  if (error || !data.user) return Response.json({ error: "Sign-in failed. Check your credentials." }, { status: 401 });
  const { data: membership } = await client.from("admin_users").select("active").eq("user_id", data.user.id).maybeSingle();
  if (!membership?.active) { await client.auth.signOut(); return Response.json({ error: "This account is not authorized for the admin portal." }, { status: 403 }); }
  return Response.json({ ok: true });
}
