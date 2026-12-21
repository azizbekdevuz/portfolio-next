import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { copy } from "@/content/transit";
import type { Locale } from "@/i18n/config";
import { LanguageLinks } from "./LanguageLinks";

export function SiteHeader({ locale, slug }: { locale: Locale; slug?: string }) {
  const path = slug ? `/work/${slug}` : "";
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">{copy.skip[locale]}</a>
      <div className="shell header-grid">
        <Link href={`/${locale}`} className="brand">
          <Image className="brand-mark" src="/icon.svg" alt="" width={36} height={36} unoptimized />
          <span>Azizbek <strong>Arzikulov</strong></span>
        </Link>
        <nav className="top-links" aria-label={locale === "ko" ? "사이트 메뉴" : locale === "uz" ? "Sayt menyusi" : "Main navigation"}>
          <Link href={`/${locale}#work`}>{copy.work[locale]}</Link>
          <Link href={`/${locale}#experience`}>{copy.experience[locale]}</Link>
          <Link href={`/${locale}#contact`}>{copy.contact[locale]} <ArrowUpRight size={14} aria-hidden /></Link>
        </nav>
        <LanguageLinks locale={locale} path={path} />
      </div>
    </header>
  );
}
