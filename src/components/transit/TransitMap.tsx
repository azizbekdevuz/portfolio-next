"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { copy, lines, projects, type LineId, type ProjectSlug } from "@/content/transit";
import type { Locale } from "@/i18n/config";
import { MapTrain } from "./MapTrain";
import { useRailAudio } from "./useRailAudio";

// Designed around the Line 2 loop and the Line 4/6 interchange pattern.
const routes = {
  product: { path: "M256 74H704L826 196V240L724 342H288L176 230V154Z", duration: 29, start: 6, color: "#56f4a2", badge: [27.2, 18.5] },
  data: { path: "M310 -66L450 74V130L540 220H602L724 342L811 429", duration: 23, start: 8, color: "#55ceff", badge: [45, 30] },
  tools: { path: "M282 179H499L540 220H558L704 74H782L858 150H1060", duration: 26, start: 17, color: "#ffba62", badge: [28.2, 44.75] },
};

const labels = {
  en: { audio: "Subway sound", on: "On", off: "Off", ready: "Ready", motion: "Pause trains", scope: "This stop", previous: "Previous project", next: "Next project" },
  ko: { audio: "지하철 사운드", on: "켜짐", off: "꺼짐", ready: "대기", motion: "열차 일시정지", scope: "이번 역", previous: "이전 프로젝트", next: "다음 프로젝트" },
  uz: { audio: "Metro ovozi", on: "Yoniq", off: "Oʻchiq", ready: "Tayyor", motion: "Poyezdlarni toʻxtatish", scope: "Bu bekat", previous: "Avvalgi loyiha", next: "Keyingi loyiha" },
};

const reducedMotion = "(prefers-reduced-motion: reduce)";

function watchMotion(listener: () => void) {
  const media = window.matchMedia(reducedMotion);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

const motionPreference = () => window.matchMedia(reducedMotion).matches;
const initialMotionPreference = () => false;

export default function TransitMap({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<LineId | null>(null);
  const [selected, setSelected] = useState(projects[0].slug);
  const [hasSelected, setHasSelected] = useState(false);
  const [motion, setMotion] = useState<boolean | null>(null);
  const prefersReduced = useSyncExternalStore(watchMotion, motionPreference, initialMotionPreference);
  const trainsMoving = motion ?? !prefersReduced;
  const trackGeometry = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const geometry = trackGeometry.current;
    if (!geometry || !trainsMoving) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) geometry.unpauseAnimations();
      else geometry.pauseAnimations();
    });
    observer.observe(geometry);
    return () => observer.disconnect();
  }, [trainsMoving]);
  const current = projects.find((project) => project.slug === selected) ?? projects[0];
  const { enabled, playing, toggle, play } = useRailAudio();
  const label = labels[locale];
  const route = lines.find((line) => line.id === (filter ?? current.accent)) ?? lines[0];
  const visibleStations = filter ? projects.filter((project) => project.lines.includes(filter)) : projects;
  const stationIndex = visibleStations.indexOf(current);
  const previous = visibleStations[stationIndex - 1];
  const next = visibleStations[stationIndex + 1];
  const style = { "--route-color": route.color } as React.CSSProperties;

  function selectLine(line: LineId | null) {
    if (line === filter) return;
    setFilter(line);
    if (line && !current.lines.includes(line)) {
      const station = projects.find((project) => project.lines.includes(line));
      if (station) {
        setSelected(station.slug);
        setHasSelected(true);
      }
    }
    if (line) play("transfer");
  }

  function selectStation(slug: ProjectSlug) {
    if (slug === current.slug) return;
    const station = projects.find((project) => project.slug === slug);
    if (!station) return;
    setSelected(slug);
    setHasSelected(true);
    const interchange = station.lines.length > 1 || (!filter && station.accent !== current.accent);
    play(interchange ? "transfer" : "station");
  }

  return (
    <div className="route-board" style={style} data-motion={motion ?? "auto"}>
      <div className="route-map">
        <div className="map-heading">
          <div><h3>{copy.map[locale]}</h3><p>{copy.mapGuide[locale]}</p></div>
          <div className="map-transport">
            <button type="button" className="transport-button" aria-pressed={enabled}
              aria-label={label.audio} onClick={toggle}>
              {enabled ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
              <span>{label.audio}</span><small>{enabled ? (playing ? label.on : label.ready) : label.off}</small>
            </button>
            <button type="button" className="transport-button motion-switch" aria-label={label.motion}
              aria-pressed={!trainsMoving} data-state={motion ?? "auto"}
              onClick={() => setMotion(!trainsMoving)}>
              <Pause className="pause-motion" size={17} aria-hidden />
              <Play className="play-motion" size={17} aria-hidden />
            </button>
          </div>
        </div>
        <div className="map-field" data-motion={motion ?? "auto"}>
          <svg ref={trackGeometry} className="track-geometry" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
            <path className="hangang-edge" d="M-50 314C95 334 192 301 289 278S456 268 557 291S733 308 832 282S980 239 1050 254" />
            <path className="hangang" d="M-50 314C95 334 192 301 289 278S456 268 557 291S733 308 832 282S980 239 1050 254" />
            {lines.map((line) => (
              <g key={line.id} className="track-group" opacity={!filter || filter === line.id ? 1 : 0.19} color={line.color}>
                <path d={routes[line.id].path} className="track-casing" strokeWidth="12" vectorEffect="non-scaling-stroke" fill="none" />
                <path d={routes[line.id].path} className="track-line" stroke={routes[line.id].color}
                  strokeWidth="3.5" vectorEffect="non-scaling-stroke" fill="none" />
              </g>
            ))}
            {trainsMoving && lines.filter((line) => !filter || line.id === filter).map((line) => (
              <MapTrain key={line.id} {...routes[line.id]} />
            ))}
          </svg>
          <span className="river-label" aria-hidden="true">한강 <span>Hangang</span></span>
          {lines.map((line) => (
            <span key={line.id} className="terminal-line-badge" aria-hidden="true"
              style={{ left: `${routes[line.id].badge[0]}%`, top: `${routes[line.id].badge[1]}%`, background: routes[line.id].color,
                opacity: !filter || filter === line.id ? 1 : 0.28 }}>
              {line.number}
            </span>
          ))}
          {projects.map((project) => {
            const color = routes[project.accent].color;
            const active = current.slug === project.slug;
            const visible = !filter || project.lines.includes(filter);
            return (
              <button key={project.slug} type="button"
                className={`map-station ${project.label}${active ? " active" : ""}${project.lines.length > 1 ? " interchange" : ""}`}
                style={{ left: `${project.x}%`, top: `${project.y}%`, "--station-color": color } as React.CSSProperties}
                aria-pressed={active} aria-controls="station-detail" disabled={!visible}
                onClick={() => selectStation(project.slug)}>
                <span className="station-ring" aria-hidden="true">
                  {project.lines.length > 1 && project.lines.map((id) => (
                    <i key={id} style={{ background: routes[id].color }} />
                  ))}
                </span>
                <span className="station-label">{project.name}</span>
              </button>
            );
          })}
        </div>
        <div className="map-controls" aria-label={copy.mapGuide[locale]}>
          <button type="button" aria-pressed={filter === null} onClick={() => selectLine(null)}>{copy.all[locale]}</button>
          {lines.map((line) => (
            <button key={line.id} type="button" aria-pressed={filter === line.id}
              onClick={() => selectLine(filter === line.id ? null : line.id)}>
              <span className="line-marker" style={{ background: line.color }}>{line.number}</span>
              <span>{line.label[locale]}</span>
            </button>
          ))}
        </div>
      </div>
      <article className="station-card" id="station-detail">
        <div className="station-sign" aria-live="polite" aria-atomic="true">
          <div className="station-sign-top">
            <span><i className="sign-light" aria-hidden="true" />{label.scope}</span>
            <span className="station-number">{route.number}{current.number}</span>
          </div>
          <h3 key={current.slug}>{current.name}</h3>
        </div>
        <div className="station-card-photo">
          <Image key={current.image} src={`/work/${current.image}.webp`} alt={current.imageAlt[locale]} fill
            quality={92} sizes="(max-width: 760px) 90vw, 460px" />
          {hasSelected && trainsMoving && (
            <div key={current.slug} className="carriage-doors" aria-hidden="true">
              <i /><i />
            </div>
          )}
        </div>
        <div className="station-card-body">
          <div className="station-kicker">{current.kind[locale]}</div>
          <p>{current.summary[locale]}</p>
          <div className="station-actions">
            <Link className="case-link" href={`/${locale}/work/${current.slug}`}>
              {copy.open[locale]} <ArrowUpRight size={17} aria-hidden />
            </Link>
            <div className="station-steppers">
              <button type="button" aria-label={label.previous} disabled={!previous}
                onClick={() => previous && selectStation(previous.slug)}>
                <ArrowLeft size={16} aria-hidden />
              </button>
              <button type="button" aria-label={label.next} disabled={!next}
                onClick={() => next && selectStation(next.slug)}>
                <ArrowRight size={16} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
