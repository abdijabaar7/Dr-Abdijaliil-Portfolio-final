import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export const hasSupabaseConfig = () => Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export async function createSupabaseServerClient() {
  if (!hasSupabaseConfig()) return null;
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (values) => { try { values.forEach(({ name, value, options }) => store.set(name, value, options)); } catch { /* proxy.ts refreshes server component sessions */ } },
    },
  });
}

export async function getAdminUser() {
  const client = await createSupabaseServerClient();
  if (!client) return { configured: false as const, user: null };
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) return { configured: true as const, user: null };
  const { data: member } = await client.from("admin_users").select("active").eq("user_id", user.id).maybeSingle();
  return member?.active ? { configured: true as const, user } : { configured: true as const, user: null };
}
