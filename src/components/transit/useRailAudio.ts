"use client";

import { useEffect, useRef, useState } from "react";

type Cue = "station" | "transfer";

const preferenceKey = "portfolio-subway-muted";
const cabinVolume = 0.23;
const cueFiles = { station: "station-arrival", transfer: "station-transfer" };

function track(file: string, volume: number) {
  const audio = new Audio(`/transit/${file}.mp3`);
  audio.preload = "none";
  audio.volume = volume;
  return audio;
}

export function useRailAudio() {
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const controls = useRef<{ toggle: () => void; play: (cue: Cue) => void } | null>(null);

  useEffect(() => {
    let muted = true;
    try {
      muted = localStorage.getItem(preferenceKey) !== "0";
    } catch {}
    setEnabled(!muted);

    const cabin = track("rail-ambience", cabinVolume);
    cabin.loop = true;
    const cue = track(cueFiles.station, 0.52);
    let volumeFrame = 0;
    let cueRequest = 0;
    let cabinPending = false;
    let closed = false;

    function fadeCabin(target: number) {
      cancelAnimationFrame(volumeFrame);
      const initial = cabin.volume;
      const start = performance.now();
      function step(now: number) {
        const progress = Math.min((now - start) / 240, 1);
        cabin.volume = initial + (target - initial) * progress;
        if (progress < 1) volumeFrame = requestAnimationFrame(step);
      }
      volumeFrame = requestAnimationFrame(step);
    }

    function restoreCabin() {
      fadeCabin(cabinVolume);
    }

    function startCabin() {
      if (closed || muted || document.hidden || !cabin.paused || cabinPending) return;
      cabinPending = true;
      void cabin.play().catch(() => {}).finally(() => { cabinPending = false; });
    }

    function onPlaying() {
      if (!closed) setPlaying(!cabin.paused && !muted && !document.hidden);
    }

    function stop() {
      cueRequest += 1;
      cabin.pause();
      cue.pause();
      cancelAnimationFrame(volumeFrame);
      cabin.volume = cabinVolume;
    }

    function onVisibility() {
      if (document.hidden) stop();
      else startCabin();
    }

    controls.current = {
      toggle() {
        muted = !muted;
        setEnabled(!muted);
        try {
          localStorage.setItem(preferenceKey, muted ? "1" : "0");
        } catch {}
        if (muted) {
          stop();
          setPlaying(false);
        } else {
          startCabin();
        }
      },
      play(kind) {
        if (muted || document.hidden) return;
        const request = ++cueRequest;
        const file = `/transit/${cueFiles[kind]}.mp3`;
        cue.pause();
        if (!cue.src.endsWith(file)) cue.src = file;
        else cue.currentTime = 0;
        startCabin();
        fadeCabin(0.08);
        void cue.play().catch(() => {
          if (request === cueRequest) restoreCabin();
        });
      },
    };
    cabin.addEventListener("playing", onPlaying);
    cabin.addEventListener("pause", onPlaying);
    cue.addEventListener("ended", restoreCabin);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("click", startCabin);
    document.addEventListener("keydown", startCabin);
    return () => {
      closed = true;
      stop();
      controls.current = null;
      cabin.removeEventListener("playing", onPlaying);
      cabin.removeEventListener("pause", onPlaying);
      cue.removeEventListener("ended", restoreCabin);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("click", startCabin);
      document.removeEventListener("keydown", startCabin);
    };
  }, []);

  return { enabled, playing, toggle: () => controls.current?.toggle(), play: (cue: Cue) => controls.current?.play(cue) };
}
