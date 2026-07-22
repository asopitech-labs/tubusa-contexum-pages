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
    title: "Contexum — See the same now. Decide what’s next.",
    description: "See people, projects, work, revenue, and cash as one connected business. Understand the whole, trace every detail, decide, and act in the same context.",
    keywords: ["business operations platform", "Excel replacement", "ERP alternative", "connected operations", "project operations", "business context", "operational decision making"],
    alternates: { canonical: pageUrl, languages: { "en-US": pageUrl, "ja-JP": new URL("/", origin).toString() } },
    openGraph: { type: "website", locale: "en_US", alternateLocale: ["ja_JP"], url: pageUrl, siteName: "Contexum", title: "Contexum — See the same now. Decide what’s next.", description: "See the whole business, down to the detail. Keep context intact from understanding to action.", images: [{ url: socialImage, width: 1672, height: 941, alt: "Contexum — See the same now. Decide what’s next." }] },
    twitter: { card: "summary_large_image", title: "Contexum — See the same now. Decide what’s next.", description: "One business. Not one system.", images: [socialImage] },
  };
}

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
