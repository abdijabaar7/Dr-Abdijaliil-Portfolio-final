import type { MetadataRoute } from "next";

const publicRoutes = ["", "about", "expertise", "treatments", "anatomy", "testimonials", "booking", "contact"];
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!base) return [];
  return ["en", "so"].flatMap((locale) => publicRoutes.map((route) => ({
    url: `${base}/${locale}${route ? `/${route}` : ""}`,
    changeFrequency: "monthly" as const,
    priority: route ? 0.6 : 1,
  })));
}
