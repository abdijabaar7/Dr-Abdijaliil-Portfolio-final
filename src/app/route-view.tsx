import { Site } from "./site-utf8";
export default function RouteView({ locale, slug = [] }: { locale: "en" | "so"; slug?: string[] }) { return <Site locale={locale} slug={slug} />; }
