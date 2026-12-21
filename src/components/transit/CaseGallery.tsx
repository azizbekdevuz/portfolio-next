"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { caseLabels, type Capture } from "@/content/case-evidence";
import type { Locale } from "@/i18n/config";

export function CaseGallery({ captures, locale }: { captures: Capture[]; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbnails = useRef<HTMLUListElement>(null);
  const current = captures[index];

  useEffect(() => {
    const list = thumbnails.current;
    const selected = list?.querySelector('[aria-pressed="true"]');
    if (!list || !selected || list.scrollWidth <= list.clientWidth) return;
    const viewport = list.getBoundingClientRect();
    const item = selected.getBoundingClientRect();
    const distance = item.left < viewport.left ? item.left - viewport.left : Math.max(0, item.right - viewport.right);
    if (distance) list.scrollBy({ left: distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [index]);

  function move(by: number) {
    setIndex((active) => (active + by + captures.length) % captures.length);
  }

  return (
    <section className="case-section" aria-labelledby="walkthrough">
      <div className="case-section-head">
        <h2 id="walkthrough">{caseLabels.gallery[locale]}</h2>
        <span className="capture-count" aria-hidden="true">{index + 1} / {captures.length}</span>
      </div>
      <div className="capture-gallery">
        <figure className="capture-viewer">
          <button className="capture-image" type="button" aria-label={caseLabels.open[locale]}
            onClick={() => { dialog.current?.showModal(); setExpanded(true); }}>
            <Image key={current.src} src={current.src} alt={current.label[locale]} fill priority={index === 0}
              sizes="(max-width: 760px) 92vw, 850px" quality={92} />
            <span aria-hidden="true"><Maximize2 size={17} /></span>
          </button>
          <figcaption className="capture-caption">
            <div aria-live="polite" aria-atomic="true">
              <h3>{current.label[locale]}</h3>
              <p>{current.note[locale]}</p>
            </div>
            <div className="capture-controls">
              <button type="button" aria-label={caseLabels.previous[locale]} onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden /></button>
              <button type="button" aria-label={caseLabels.next[locale]} onClick={() => move(1)}><ArrowRight size={18} aria-hidden /></button>
            </div>
          </figcaption>
        </figure>
        <ul className="capture-list" ref={thumbnails} aria-label={caseLabels.gallery[locale]}>
          {captures.map((item, position) => (
            <li key={item.src}>
              <button type="button" aria-pressed={position === index} onClick={() => setIndex(position)}>
                <span className="capture-thumb"><Image src={item.src} alt="" fill sizes="150px" /></span>
                <span>{item.label[locale]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog ref={dialog} className="capture-dialog" aria-label={caseLabels.capture[locale]}
        onClose={() => setExpanded(false)} onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <button className="capture-close" type="button" aria-label={caseLabels.close[locale]} onClick={() => dialog.current?.close()}><X size={22} aria-hidden /></button>
        {expanded && <>
          <div className="capture-full"><Image src={current.src} alt={current.label[locale]} fill sizes="96vw" quality={92} /></div>
          <div className="capture-dialog-footer">
            <strong aria-live="polite">{current.label[locale]}</strong>
            <div className="capture-controls">
              <button type="button" aria-label={caseLabels.previous[locale]} onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden /></button>
              <button type="button" aria-label={caseLabels.next[locale]} onClick={() => move(1)}><ArrowRight size={18} aria-hidden /></button>
            </div>
          </div>
        </>}
      </dialog>
    </section>
  );
}
