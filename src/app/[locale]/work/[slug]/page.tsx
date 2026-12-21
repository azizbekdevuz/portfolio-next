import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CaseGallery } from "@/components/transit/CaseGallery";
import { CaseSystem } from "@/components/transit/CaseSystem";
import { SiteHeader } from "@/components/transit/SiteHeader";
import { additionalProjects, allProjects } from "@/content/additional-projects";
import { caseEvidence, caseLabels } from "@/content/case-evidence";
import { copy, lines } from "@/content/transit";
import { isLocale, locales } from "@/i18n/config";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = allProjects.find((item) => item.slug === slug);
  if (!isLocale(locale) || !project) return {};
  return {
    title: project.name,
    description: project.summary[locale],
    alternates: {
      canonical: `/${locale}/work/${slug}`,
      languages: Object.fromEntries(locales.map((language) => [language, `/${language}/work/${slug}`])),
    },
    openGraph: { title: `${project.name} | Azizbek Arzikulov`, description: project.summary[locale], images: [`/work/${project.image}.webp`] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  const project = allProjects.find((item) => item.slug === slug);
  if (!isLocale(locale) || !project) notFound();
  const line = lines.find((item) => item.id === project.accent) ?? lines[0];
  const next = allProjects[(allProjects.indexOf(project) + 1) % allProjects.length];
  const isAdditional = additionalProjects.includes(project);
  const { highlight, captures } = caseEvidence[project.slug];
  const highlightText = <><strong>{highlight.value}</strong><span>{highlight.label[locale]}</span></>;

  return (
    <>
      <SiteHeader locale={locale} slug={slug} />
      <main id="main" className="shell detail" style={{ "--case-accent": line.color } as React.CSSProperties}>
        <Link className="detail-back" href={`/${locale}#${isAdditional ? "more-work" : "work"}`}>
          <ArrowLeft size={17} aria-hidden />{isAdditional ? caseLabels.more[locale] : copy.back[locale]}
        </Link>
        <div className="detail-hero">
          <div>
            <p className="location"><span className="detail-station">{line.number}{project.number}</span>{project.kind[locale]}</p>
            <h1>{project.name}</h1>
            <p className="detail-summary">{project.summary[locale]}</p>
            <ul className="detail-stack">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
            {project.links.length > 0 && <div className="detail-links">
              {project.links.map(({ label, url }) => <a key={url} href={url}>{label[locale]} <ArrowUpRight size={16} aria-hidden /></a>)}
            </div>}
          </div>
          {highlight.source ? <a className="case-highlight" href={highlight.source}>
            {highlightText}<ArrowUpRight size={17} aria-hidden />
          </a> : <div className="case-highlight">{highlightText}</div>}
        </div>
        <CaseGallery key={project.slug} captures={captures} locale={locale} />
        <CaseSystem slug={project.slug} locale={locale} />
        <section className="case-section" aria-labelledby="decisions">
          <div className="case-section-head"><h2 id="decisions">{caseLabels.decisions[locale]}</h2></div>
          <div className="detail-reading">
            {project.details.map(({ title, body }) => <section key={title.en}><h3>{title[locale]}</h3><p>{body[locale]}</p></section>)}
          </div>
        </section>
        <Link className="case-next" href={`/${locale}/work/${next.slug}`}>
          <span>{caseLabels.nextProject[locale]}<strong>{next.name}</strong></span><ArrowRight aria-hidden />
        </Link>
      </main>
    </>
  );
}
