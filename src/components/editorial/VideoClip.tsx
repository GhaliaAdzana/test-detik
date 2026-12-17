"use client";

import { useEffect, useState } from "react";
import { IconPause, IconPlay } from "./icons";

type VideoClipProps = {
  image: string;
  imageAlt: string;
  kicker: string;
  title: string;
  caption?: string;
  durationLabel: string;
  startSeconds?: number;
  totalSeconds?: number;
  playLabel?: string;
  pauseLabel?: string;
  className?: string;
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${rest < 10 ? "0" : ""}${rest}`;
}

export default function VideoClip({ image, imageAlt, kicker, title, caption, durationLabel, startSeconds = 0, totalSeconds = 484, playLabel = "Putar Video", pauseLabel = "Jeda", className = "" }: VideoClipProps) {
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(startSeconds);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setSeconds((current) => (current >= totalSeconds ? 0 : current + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, totalSeconds]);

  return (
    <figure className={className}>
      <div className="relative aspect-video bg-navy">
        <img src={image} alt={imageAlt} className={`size-full object-cover transition-opacity duration-300 ${playing ? "opacity-90" : "opacity-75"}`} />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/90 via-navy/35 to-transparent p-4">
          <p className="mb-1 font-mono text-xs text-yellow">{kicker} · {playing ? "SEDANG DIPUTAR" : durationLabel}</p>
          <p className="mb-3 font-serif text-base leading-snug font-semibold text-white">{title}</p>
          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={() => setPlaying((value) => !value)} className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-orange-light-1 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white transition-colors duration-200 hover:bg-orange">
              {playing ? <IconPause className="size-3.5" /> : <IconPlay className="size-3.5" />}
              {playing ? pauseLabel : playLabel}
            </button>
            {startSeconds > 0 && <span className="font-mono text-xs text-white/90 tabular-nums">{formatTime(seconds)} / {durationLabel}</span>}
          </div>
        </div>
      </div>
      {caption && <figcaption className="px-3.5 py-3 text-xs leading-relaxed text-black-lighter-2">{caption}</figcaption>}
    </figure>
  );
}
