import "./globals.css";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata = { ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}), title: "Dr. Abdijalil Abdiwahab Adan | Orthopaedics & Trauma Care", description: "Orthopaedics and Trauma Care in Mogadishu, Somalia.", alternates: { languages: { en: "/en", so: "/so" } }, openGraph: { type: "website", title: "Dr. Abdijalil Abdiwahab Adan", description: "Orthopaedics and Trauma Care in Mogadishu, Somalia.", siteName: "Dr. Abdijalil Portfolio" } };
export default function RootLayout({ children }) { return <html lang="en" suppressHydrationWarning><body>{children}</body></html>; }
