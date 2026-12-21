import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { SITE_URL } from "@/content/site";
import { copy } from "@/content/transit";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const title = `${copy.name[locale]} · ${copy.role[locale]}`;
  return {
    title: { default: title, template: "%s | Azizbek Arzikulov" },
    description: copy.intro[locale],
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ko: "/ko", uz: "/uz", "x-default": "/en" },
    },
    openGraph: { type: "website", siteName: "Azizbek Arzikulov", title, description: copy.intro[locale] },
    authors: [{ name: "Azizbek Arzikulov" }],
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return children;
}
