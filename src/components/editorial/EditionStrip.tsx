"use client";

import { useState } from "react";
import { EDITION, VIDEO_REPORT } from "@/data/editorial";
import { IconClose, IconPause, IconPlay } from "./icons";

export default function EditionStrip() {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-black-lighter-5 pb-4 text-xs text-black-lighter-2">
        <div className="flex items-center gap-2">
          <span className="font-bold text-blue">Edisi Hari Ini</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{EDITION}</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={`inline-flex shrink-0 items-center gap-2 rounded-sm border px-2.5 py-1 whitespace-nowrap transition-colors duration-200 ${open ? "border-red bg-red/8 text-red" : "border-black-lighter-5 bg-white-dark-1 text-night-black hover:border-blue hover:text-blue"}`}
        >
          <span className="font-mono font-bold text-red">LIVE</span>
          <span className="hidden max-w-[220px] truncate font-medium sm:inline">{VIDEO_REPORT.title}</span>
          <span className="font-semibold text-blue">{open ? "Tutup" : "Tonton"}</span>
        </button>
      </div>
      {open && (
        <aside aria-label="Pemutar siaran langsung" className="fixed right-4 bottom-4 z-40 w-[320px] overflow-hidden rounded-sm border border-black-lighter-5 bg-white shadow-xl">
          <div className="flex items-center justify-between gap-2 bg-navy px-3 py-2 text-white">
            <span className="font-mono text-[11px] font-bold tracking-wider text-yellow">LIVE</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Tutup siaran langsung" className="flex size-7 items-center justify-center rounded-sm text-white/75 hover:bg-white/10 hover:text-white">
              <IconClose className="size-4" />
            </button>
          </div>
          <div className="relative aspect-video bg-navy">
            <img src={VIDEO_REPORT.image} alt={VIDEO_REPORT.title} className={`h-full w-full object-cover ${playing ? "opacity-85" : "opacity-60"}`} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/30 to-transparent p-3">
              <p className="mb-2 text-xs leading-snug font-semibold text-white">{VIDEO_REPORT.title}</p>
              <button type="button" onClick={() => setPlaying((value) => !value)} className="inline-flex items-center gap-1 rounded-sm bg-orange-light-1 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-orange">
                {playing ? <IconPause className="size-3" /> : <IconPlay className="size-3" />}
                {playing ? "Jeda" : "Putar"}
              </button>
            </div>
          </div>
          <p className="px-3 py-2 text-xs text-black-lighter-2">{VIDEO_REPORT.caption}</p>
        </aside>
      )}
    </>
  );
}
