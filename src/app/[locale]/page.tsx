import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import TransitMap from "@/components/transit/TransitMap";
import { SiteHeader } from "@/components/transit/SiteHeader";
import { CareerHistory } from "@/components/transit/CareerHistory";
import { ContactGates } from "@/components/transit/StationSections";
import { JourneyRoute, JourneyTransfer } from "@/components/transit/JourneyRoute";
import { additionalProjects } from "@/content/additional-projects";
import { caseLabels } from "@/content/case-evidence";
import { copy, lines, projects, resumeHref, resumeLanguage } from "@/content/transit";
import { isLocale } from "@/i18n/config";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main" className="home-main">
        <section className="terminal-hero" aria-labelledby="portfolio-title">
          <div className="terminal-copy shell">
            <p className="location"><MapPin size={16} aria-hidden />{copy.location[locale]}</p>
            <h1 id="portfolio-title">{locale === "ko" ? <>아지즈벡<br />아르지쿨로프</> : <>Azizbek<br />Arzikulov<span>.</span></>}</h1>
            <h2>{copy.role[locale]}</h2>
            <p className="terminal-description">{copy.intro[locale]}</p>
            <div className="intro-links">
              <a className="primary-link" href="#work">{copy.selected[locale]} <ArrowDown size={17} aria-hidden /></a>
              <a className="secondary-link" href={resumeHref(resumeLanguage(locale))}>
                {copy.resume[locale]}{locale === "uz" ? " (EN)" : ""} <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
          </div>
          <figure className="terminal-photo">
            <picture>
              <source type="image/webp" sizes="(max-width: 760px) 100vw, 61vw"
                srcSet="/transit/seoul-line-2-480.webp 480w, /transit/seoul-line-2-800.webp 800w, /transit/seoul-line-2-1200.webp 1200w, /transit/seoul-line-2-1680.webp 1680w" />
              <Image src="/transit/seoul-line-2-800.webp" alt={locale === "ko" ? "구로디지털단지역으로 진입하는 서울 지하철 2호선 열차" : locale === "uz" ? "Guro Digital Complex bekatiga kirayotgan Seul metrosining 2-yoʻnalish poyezdi" : "Seoul Metro Line 2 train approaching Guro Digital Complex"}
                fill unoptimized loading="eager" fetchPriority="high" />
            </picture>
          </figure>
          <div className="platform-sign">
            <div className="platform-inner shell">
              <span className="hero-line-no">2</span>
              <span><strong lang="ko">구로디지털단지</strong><small lang="en">Guro Digital Complex</small></span>
              <a href="#work" aria-label={copy.selected[locale]}><ArrowDown size={18} aria-hidden /></a>
            </div>
          </div>
        </section>

        <JourneyRoute locale={locale} />
        <JourneyTransfer destination="work" locale={locale} />

        <section id="work" className="work-section shell" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">{copy.selected[locale]}</h2>
          </div>
          <TransitMap locale={locale} />
          <ul className="case-index" aria-label={copy.selected[locale]}>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/${locale}/work/${project.slug}`}>
                  <span className="case-index-line" style={{ color: lines.find((line) => line.id === project.accent)?.color }}>{lines.find((line) => line.id === project.accent)?.number}{project.number}</span>
                  <span>{project.name}</span><ArrowUpRight size={14} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <section className="more-work" id="more-work" aria-labelledby="more-work-title">
            <div className="section-head"><h2 id="more-work-title">{caseLabels.more[locale]}</h2></div>
            <ul className="more-work-grid">
              {additionalProjects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/${locale}/work/${project.slug}`}>
                    <span className="more-work-image"><Image src={`/work/${project.image}.webp`} alt="" fill sizes="(max-width: 600px) 92vw, 420px" /></span>
                    <span className="more-work-caption"><strong>{project.name}</strong><span>{project.kind[locale]}</span><ArrowUpRight size={16} aria-hidden /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </section>

        <JourneyTransfer destination="experience" locale={locale} />
        <CareerHistory locale={locale} />
        <JourneyTransfer destination="contact" locale={locale} />
        <ContactGates locale={locale} />
        <section id="media-credits" className="media-credits shell" aria-labelledby="media-title">
          <h2 id="media-title">{locale === "ko" ? "미디어 출처" : locale === "uz" ? "Media manbalari" : "Media credits"}</h2>
          <ul>
            <li>{locale === "ko" ? "표지 사진" : locale === "uz" ? "Muqova fotosurati" : "Cover photograph"} · <a href="https://commons.wikimedia.org/wiki/File:Seoul_Metro_Line_2_train_arriving_at_Guro_Digital_Complex_(2-09).jpg">Mtattrain / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></li>
            <li><a href="https://english.seoul.go.kr/redesign-of-the-seoul-metro-subway-line-maps-for-the-first-time-in-40-years/">Seoul Metropolitan Government</a> · {locale === "ko" ? "노선도 디자인 참고" : locale === "uz" ? "Xarita dizayni manbasi" : "Map design reference"}</li>
            <li><a href="https://www.youtube.com/watch?v=mKE2-_hXFo8">Seoul Syndrome</a> · {locale === "ko" ? "도착 멜로디 발췌" : locale === "uz" ? "Bekatga kelish ohangidan parcha" : "Arrival melody excerpt"}</li>
            <li>{locale === "ko" ? "환승 음악과 열차 배경음: 제공된 녹음 발췌" : locale === "uz" ? "Almashish musiqasi va poyezd ovozi: taqdim etilgan yozuvlardan parchalar" : "Transfer music and cabin sound excerpts from supplied recordings."}</li>
          </ul>
        </section>
      </main>
    </>
  );
}
