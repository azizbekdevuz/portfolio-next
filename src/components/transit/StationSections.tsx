import { ArrowDownToLine, ArrowDownRight, ArrowRight, ArrowUpRight, DoorOpen, GitBranch, Mail, Network, Ticket } from "lucide-react";
import { copy, email, github, l, linkedin, resumeHref } from "@/content/transit";
import type { Locale } from "@/i18n/config";
import { StationEmailCopy } from "./StationEmailCopy";

const labels = {
  exits: l("Choose an exit gate", "이용할 개찰구를 선택하세요", "Chiqish turniketini tanlang"),
  repositories: l("Repositories and code", "저장소 및 코드", "Repozitoriylar va kod"),
  network: l("Professional profile", "경력 프로필", "Kasbiy profil"),
  copy: l("Copy email", "이메일 주소 복사", "Emailni nusxalash"),
  copied: l("Email copied", "이메일 주소를 복사했습니다", "Email nusxalandi"),
  failed: l("Select the address to copy it manually.", "주소를 선택해 직접 복사해 주세요.", "Manzilni belgilab, qoʻlda nusxalang."),
  ticket: l("Take a résumé with you", "이력서 가져가기", "Rezyumeni olib keting"),
  credits: l("Media credits", "미디어 출처", "Media manbalari"),
};

function GateMechanism() {
  return (
    <span className="exit-mechanism" aria-hidden="true">
      <span className="exit-scene">
        <span className="exit-path"><ArrowDownRight className="exit-path-arrow" size={36} /></span>
        {["left", "right"].map((side) => (
          <span className={`exit-post exit-post-${side}`} key={side}>
            <span className="gate-face gate-front"><i className="gate-status" /></span>
            <span className="gate-face gate-side" />
            <span className="gate-face gate-top"><i className="exit-reader"><ArrowRight size={22} /></i></span>
          </span>
        ))}
        <span className="exit-wing exit-wing-left" />
        <span className="exit-wing exit-wing-right" />
      </span>
    </span>
  );
}

export function ContactGates({ locale }: { locale: Locale }) {
  const channels = [
    { title: copy.email[locale], detail: email, href: 'mailto:' + email, icon: Mail },
    { title: "GitHub", detail: labels.repositories[locale], href: github, icon: GitBranch },
    { title: "LinkedIn", detail: labels.network[locale], href: linkedin, icon: Network },
  ];

  return (
    <section className="contact-gates shell" id="contact" aria-labelledby="contact-title">
      <div className="section-head"><h2 id="contact-title">{copy.contact[locale]}</h2></div>
      <div className="exit-board">
        <header className="exit-board-head"><DoorOpen size={20} aria-hidden /><h3>{labels.exits[locale]}</h3><ArrowRight size={23} aria-hidden /></header>
        <ul className="exit-lanes">
          {channels.map(({ title, detail, href, icon: Icon }, index) => (
            <li key={href} className="exit-lane">
              <a className="exit-gate" href={href}>
                <span className="exit-sign">
                  <Icon size={23} aria-hidden /><span><strong>{title}</strong><small>{index === 0 ? <>{email.split("@")[0]}<wbr />@{email.split("@")[1]}</> : detail}</small></span><ArrowUpRight size={18} aria-hidden />
                </span>
                <GateMechanism />
              </a>
              {index === 0 && <div className="exit-copy-row"><StationEmailCopy address={email} copy={labels.copy[locale]} copied={labels.copied[locale]} failed={labels.failed[locale]} /></div>}
            </li>
          ))}
        </ul>
        <div className="exit-ticket">
          <div className="exit-ticket-stub"><Ticket size={30} aria-hidden /><div><strong>{copy.resume[locale]}</strong><small>{labels.ticket[locale]}</small></div></div>
          <div className="exit-ticket-options">
            <a href={resumeHref("en")} download aria-label={`${copy.resume[locale]} · English`}><span lang="en">English</span><ArrowDownToLine size={17} aria-hidden /></a>
            <a href={resumeHref("ko")} download aria-label={`${copy.resume[locale]} · 한국어`}><span lang="ko">한국어</span><ArrowDownToLine size={17} aria-hidden /></a>
          </div>
        </div>
      </div>
      <a className="exit-credits" href="#media-credits">{labels.credits[locale]} <ArrowRight size={14} aria-hidden /></a>
    </section>
  );
}
