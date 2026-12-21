"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, GitBranch, GraduationCap } from "lucide-react";
import { copy, education, experience, l, lines, projects, resumeHref, resumeLanguage } from "@/content/transit";
import type { Locale } from "@/i18n/config";

const labels = {
  route: l("Career service diagram", "경력 노선도", "Kasbiy yoʻnalishlar chizmasi"),
  guide: l("Select a route to explore its work. Parallel tracks show overlapping roles.", "노선을 선택해 담당 업무를 확인하세요. 나란한 선은 기간이 겹치는 경력을 나타냅니다.", "Yoʻnalishni tanlab ish tafsilotlarini koʻring. Parallel yoʻllar bir vaqtdagi faoliyatni bildiradi."),
  connected: l("Connected projects", "연결된 프로젝트", "Bogʻliq loyihalar"),
};

const roles = [...experience].sort((a, b) => a.start.localeCompare(b.start));
const firstYear = Math.min(...roles.map((role) => Number(role.start.slice(0, 4))));
const lastYear = Math.max(...roles.map((role) => Number(role.end.slice(0, 4)))) + 1;
const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index);

function monthPosition(date: string, inclusiveEnd = false) {
  const [year, month] = date.split("-").map(Number);
  return ((year - firstYear) * 12 + month - 1 + Number(inclusiveEnd)) / ((lastYear - firstYear) * 12) * 100;
}

function dateRange(role: (typeof roles)[number]) {
  return <><time dateTime={role.start}>{role.start.replace("-", ".")}</time> – <time dateTime={role.end}>{role.end.replace("-", ".")}</time></>;
}

export function CareerHistory({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(roles.length - 1);
  const current = roles[active];
  const color = lines.find((line) => line.id === current.accent)?.color;

  return (
    <section className="experience shell" id="experience" aria-labelledby="experience-title">
      <div className="section-head"><h2 id="experience-title">{copy.experience[locale]}</h2></div>
      <div className="career-service">
        <header className="career-service-head">
          <div><p><GitBranch size={19} aria-hidden />{labels.route[locale]}</p><small>{labels.guide[locale]}</small></div>
          <a href={resumeHref(resumeLanguage(locale))}>{copy.resume[locale]}{locale === "uz" && " (EN)"} <ArrowDownToLine size={16} aria-hidden /></a>
        </header>
        <div className="career-network">
          <div className="career-chart">
            <div className="career-axis" aria-hidden="true">
              {years.map((year, index) => <span key={year} style={{ left: `${index / (years.length - 1) * 100}%` }}>{year}</span>)}
            </div>
            <div className="career-track-list" role="group" aria-label={labels.route[locale]}>
              {roles.map((role, index) => {
                const line = lines.find((item) => item.id === role.accent) ?? lines[0];
                return (
                  <button key={role.start} className="career-track" type="button" aria-pressed={active === index} aria-controls="career-work" onClick={() => setActive(index)}
                    style={{ "--career-color": line.color, "--from": `${monthPosition(role.start)}%`, "--to": `${monthPosition(role.end, true)}%`, "--tick": `${100 / (years.length - 1)}%` } as CSSProperties}>
                    <span className="career-track-name">
                      <span className="career-track-organization"><span className="career-line-marker" aria-hidden="true" title={line.label[locale]}>{line.number}</span><strong>{role.name[locale]}</strong></span>
                      <small>{dateRange(role)}</small>
                    </span>
                    <span className="career-track-plot" aria-hidden="true"><i className="career-track-span"><i /></i></span>
                  </button>
                );
              })}
            </div>
          </div>
          <article id="career-work" className="career-inspection" style={{ "--career-color": color } as CSSProperties}>
            <div className="career-inspection-title" aria-live="polite">
              <p className="career-inspection-date">{dateRange(current)}</p>
              <h3>{current.name[locale]}</h3><p>{current.role[locale]}</p>
            </div>
            <p className="career-contribution">{current.work[locale]}</p>
            {current.cases.length > 0 && <div className="career-connections">
              <p>{labels.connected[locale]}</p>
              {current.cases.map((slug) => <Link href={`/${locale}/work/${slug}`} key={slug}>
                <span className="career-connection-mark" aria-hidden="true" />{projects.find((project) => project.slug === slug)?.name}<ArrowUpRight size={15} aria-hidden />
              </Link>)}
            </div>}
          </article>
        </div>
        <div className="career-education">
          <GraduationCap size={24} aria-hidden />
          <div><strong>{education.school[locale]}</strong><span>{education.degree[locale]}</span></div>
          <p>{education.expected[locale]}</p>
        </div>
      </div>
    </section>
  );
}
