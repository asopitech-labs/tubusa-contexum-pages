import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = new URL("/og.png", origin).toString();
  return {
    metadataBase: new URL(origin),
    title: "TUBUSA/備 — 同じ今から、次を決める。",
    description: "事業全体を細部まで捉え、人材、案件、作業、売上、資金をひとつながりの仕事として共有し、判断し、動かすための備え。",
    keywords: ["業務システム", "Excel管理", "業務アプリ", "全体最適", "現場最適", "事業管理", "経営管理", "業務プロセス"],
    alternates: { canonical: origin, languages: { "ja-JP": origin, "en-US": new URL("/en", origin).toString() } },
    openGraph: { type: "website", locale: "ja_JP", alternateLocale: ["en_US"], url: origin, siteName: "TUBUSA/備", title: "TUBUSA/備 — 同じ今から、次を決める。", description: "事業全体を細部まで捉え、ひとつながりの仕事として共有し、判断し、動かすための備え。", images: [{ url: socialImage, width: 1672, height: 941, alt: "TUBUSA/備 — 同じ今から、次を決める。" }] },
    twitter: { card: "summary_large_image", title: "TUBUSA/備 — 同じ今から、次を決める。", description: "One business. Not one system.", images: [socialImage] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}