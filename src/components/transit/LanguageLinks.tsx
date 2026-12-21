import { locales, localeLabels, type Locale } from "@/i18n/config";

export function LanguageLinks({ locale, path }: { locale: Locale; path: string }) {
  const label = locale === "ko" ? "언어" : locale === "uz" ? "Til" : "Language";

  return (
    <nav className="locale-picker" aria-label={label}>
      {locales.map((option) => (
        <a key={option} href={`/${option}${path}?language=${option}`} hrefLang={option} lang={option}
          aria-current={locale === option ? "page" : undefined}
          aria-label={localeLabels[option].native}>
          {localeLabels[option].short}
        </a>
      ))}
    </nav>
  );
}
