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
    title: "TUBUSA/備 — ポストERPの事業実行基盤",
    description: "ERP、業務アプリ、Excelに分散した顧客、案件、契約、仕事、資源、金銭を、一つの共有された事業実体として扱い、観測・判断・実行をつなぐポストERPの事業実行基盤。",
    keywords: ["ポストERP", "ERPの次", "事業実行基盤", "共有事業実行環境", "ERP連携", "ERPとExcel", "ERPと業務アプリ", "ERP分断", "ERP補完", "業務実行基盤", "業務システム", "Excel管理", "事業管理"],
    alternates: { canonical: origin, languages: { "ja-JP": origin, "en-US": new URL("/en", origin).toString() } },
    openGraph: { type: "website", locale: "ja_JP", alternateLocale: ["en_US"], url: origin, siteName: "TUBUSA/備", title: "TUBUSA/備 — ポストERPの事業実行基盤", description: "ERP、業務アプリ、Excelに分散した仕事を、同じ事業実体として共有・操作するポストERPの事業実行基盤。", images: [{ url: socialImage, width: 1672, height: 941, alt: "TUBUSA/備 — ポストERPの事業実行基盤" }] },
    twitter: { card: "summary_large_image", title: "TUBUSA/備 — ポストERPの事業実行基盤", description: "ERPの先に、事業そのものを共有する環境を。", images: [socialImage] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}