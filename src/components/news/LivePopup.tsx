"use client";

import { useState } from "react";
import LiveBadge from "@/components/news/LiveBadge";

export default function LivePopup() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed right-0 bottom-4 z-50 hidden w-[320px] flex-col items-start gap-1 xl:flex">
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Tutup"
        className="flex size-6 items-center justify-center rounded-full bg-black-lighter-3 transition-opacity duration-200 hover:opacity-80"
      >
        <img src="/images/icon-close.svg" alt="" width={24} height={24} />
      </button>
      <div className="w-full overflow-hidden rounded-l-lg bg-navy">
        <div className="flex items-center gap-2 py-4 pr-[15px] pl-[15px]">
          <LiveBadge />
          <span className="h-[27px] w-px shrink-0 bg-white/70" />
          <p className="min-w-0 flex-1 text-xxs font-extrabold text-white">SE Guru Non-ASN, Akhiri Era Guru Honorer?</p>
        </div>
        <div className="relative h-[210px] bg-black">
          <img src="/images/live-popup.webp" alt="" className="h-[180px] w-full object-cover" />
          <div className="absolute inset-x-0 bottom-[30px] h-[33px] bg-black/55">
            <div className="absolute inset-x-0 top-0 h-[2.5px]">
              <div className="absolute inset-0 bg-white/30" />
              <div className="absolute inset-y-0 left-0 w-1/2 bg-white/80" />
              <div className="absolute inset-y-0 left-0 w-1/3 bg-red" />
            </div>
            <div className="flex h-full items-center justify-between pl-1">
              <div className="flex items-center gap-1">
                <img src="/images/icon-play-arrow.svg" alt="" width={24} height={24} />
                <img src="/images/icon-replay-10.svg" alt="" width={20} height={20} />
                <img src="/images/icon-forward-10.svg" alt="" width={20} height={20} />
                <img src="/images/icon-volume.svg" alt="" width={20} height={20} />
                <span className="font-body text-[11px] tracking-[0.11px] text-white/90">2:26 / 8:04</span>
              </div>
              <img src="/images/icon-fullscreen.svg" alt="" width={20} height={20} className="mr-2" />
            </div>
          </div>
          <img src="/images/live-popup-bar.webp" alt="LIVE, 14.329 sedang menonton" className="absolute inset-x-0 bottom-0 h-[30px] w-full object-cover" />
        </div>
      </div>
    </div>
  );
}
