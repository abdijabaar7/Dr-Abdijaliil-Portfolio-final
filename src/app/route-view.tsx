import { Site } from "./site-utf8";
import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/supabase";

export default async function RouteView({ locale, slug = [] }: { locale: "en" | "so"; slug?: string[] }) {
  if (slug[0] === "admin" && slug[1] !== "login") {
    const { user } = await getAdminUser();
    if (!user) redirect(`/${locale}/admin/login`);
  }
  return <Site locale={locale} slug={slug} />;
}
