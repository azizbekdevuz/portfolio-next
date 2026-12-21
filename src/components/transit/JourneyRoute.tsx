"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, DoorOpen, GitBranch, TrainFront } from "lucide-react";
import { copy, l } from "@/content/transit";
import type { Locale } from "@/i18n/config";

const stops = [
  { id: "work", label: copy.work, icon: TrainFront },
  { id: "experience", label: copy.experience, icon: GitBranch },
  { id: "contact", label: copy.contact, icon: DoorOpen },
] as const;

const labels = {
  route: l("Journey stops", "여정 경로", "Sayohat bekatlari"),
  next: l("Next stop", "다음 역", "Keyingi bekat"),
  exit: l("Exit gates", "출구 개찰구", "Chiqish turniketlari"),
};

export function JourneyRoute({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = window.innerHeight * 0.45;
      const positions = stops.map((stop) => document.getElementById(stop.id)?.getBoundingClientRect().top ?? Infinity);
      const visible = positions.reduce((current, position, index) => position <= threshold ? index : current, 0);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 12;
      const current = atEnd ? stops.length - 1 : visible;
      const next = positions[current + 1];
      const fraction = next === undefined ? 0 : Math.min(1, Math.max(0, (threshold - positions[current]) / (next - positions[current])));
      rail.current?.style.setProperty("--journey-progress", String((current + fraction) / (stops.length - 1)));
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="journey-route" aria-label={labels.route[locale]}>
      <div className="shell journey-route-inner" ref={rail}>
        {stops.map(({ id, label, icon: Icon }, index) => (
          <a href={`#${id}`} key={id} className={index <= active ? "journey-stop reached" : "journey-stop"} aria-current={active === index ? "location" : undefined}>
            <span className="journey-stop-icon"><Icon size={17} aria-hidden /></span>
            <span>{label[locale]}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

const tunnelRibs = [0, -245, -490, -735, -980, -1225, -1470, -1800];

export function JourneyTransfer({ locale, destination }: { locale: Locale; destination: "work" | "experience" | "contact" }) {
  const passage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const stop = stops.find((item) => item.id === destination)!;
  const Icon = stop.icon;
  const label = destination === "contact" ? labels.exit[locale] : stop.label[locale];

  useEffect(() => {
    const element = passage.current;
    const scene = world.current;
    if (!element || !scene) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const distance = window.innerHeight + rect.height;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / distance));
      scene.style.transform = `translateZ(${Math.round(progress * 290 - 130)}px)`;
    };
    const schedule = () => {
      if (visible && !preference.matches && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else if (frame) { cancelAnimationFrame(frame); frame = 0; }
    });
    const resetMotion = () => {
      if (preference.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        scene.style.removeProperty("transform");
      } else schedule();
    };
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    preference.addEventListener("change", resetMotion);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", resetMotion);
    };
  }, []);

  return (
    <div className="journey-transfer" data-destination={destination} ref={passage}>
      <div className="tunnel-view" aria-hidden="true">
        <div className="tunnel-world" ref={world}>
          <div className="tunnel-wall tunnel-wall-left" />
          <div className="tunnel-wall tunnel-wall-right" />
          <div className="tunnel-ceiling" />
          <div className="tunnel-floor" />
          <div className="tunnel-portal" />
          {tunnelRibs.map((depth) => <div key={depth} className="tunnel-rib" style={{ transform: `translateZ(${depth}px)` }} />)}
        </div>
      </div>
      <a href={`#${destination}`}>
        <span className="transfer-emblem" aria-hidden="true"><Icon size={25} /></span>
        <span><small>{labels.next[locale]}</small><strong>{label}</strong></span>
        <ArrowRight size={21} className="transfer-arrow" aria-hidden />
      </a>
    </div>
  );
}
