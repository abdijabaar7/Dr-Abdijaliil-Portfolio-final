import { createSupabaseServerClient } from "@/lib/supabase";
export async function POST() { const client = await createSupabaseServerClient(); if (client) await client.auth.signOut(); return Response.json({ ok: true }); }
