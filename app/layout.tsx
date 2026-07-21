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
    title: "Contexum — 同じ今から、次を決める。",
    description: "人材、案件、作業、売上、資金を別々の表やアプリではなく、ひとつながりの仕事として見る。状況を知るだけでなく、その場で判断し、動かせる共有事業実行環境の構想。",
    keywords: ["業務システム", "Excel管理", "業務アプリ", "全体最適", "現場最適", "事業管理", "経営管理", "業務プロセス"],
    openGraph: { type: "website", locale: "ja_JP", url: origin, siteName: "Contexum", title: "同じ今から、次を決める。", description: "人材、案件、作業、売上、資金。ひとつながりの仕事として見て、判断し、動かす。", images: [{ url: socialImage, width: 1730, height: 973, alt: "同じ今から、次を決める。" }] },
    twitter: { card: "summary_large_image", title: "同じ今から、次を決める。", description: "One business. Not one system.", images: [socialImage] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}