import type { Metadata } from "next";
import { headers } from "next/headers";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const pageUrl = new URL("/en", origin).toString();
  const socialImage = new URL("/og-en.png", origin).toString();
  return {
    metadataBase: new URL(origin),
    title: "Contexum — Post-ERP Business Execution Platform",
    description: "A post-ERP business execution platform that grounds work distributed across ERP, CRM, business apps, and spreadsheets in one shared business context for observation, decisions, and action.",
    keywords: ["post-ERP", "business execution platform", "shared business execution environment", "ERP integration", "ERP and spreadsheets", "connected operations", "business context", "operational decision making"],
    alternates: { canonical: pageUrl, languages: { "en-US": pageUrl, "ja-JP": new URL("/", origin).toString() } },
    openGraph: { type: "website", locale: "en_US", alternateLocale: ["ja_JP"], url: pageUrl, siteName: "Contexum", title: "Contexum — Post-ERP Business Execution Platform", description: "One business, not one system. Ground ERP, business apps, and spreadsheets in one shared, actionable context.", images: [{ url: socialImage, width: 1672, height: 941, alt: "Contexum — Post-ERP Business Execution Platform" }] },
    twitter: { card: "summary_large_image", title: "Contexum — Post-ERP Business Execution Platform", description: "Beyond ERP, into business execution.", images: [socialImage] },
  };
}

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
