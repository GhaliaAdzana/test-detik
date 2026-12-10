"use client";

import { useState } from "react";
import LiveBadge from "./LiveBadge";

export default function LivePipBar() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="relative flex h-[99px] items-center gap-3 overflow-hidden bg-navy pr-4 xl:hidden">
      <div className="relative h-full w-[152px] shrink-0">
        <img src="/images/live-popup.webp" alt="" className="h-[85px] w-full object-cover" />
        <img src="/images/live-popup-bar.webp" alt="" className="h-[14px] w-full object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-2 py-2">
        <LiveBadge compact />
        <p className="text-[11px] font-extrabold leading-[15px] text-white">SE Guru Non-ASN, Akhiri Era Guru Honorer?</p>
      </div>
      <button type="button" onClick={() => setOpen(false)} aria-label="Tutup siaran" className="absolute top-1.5 right-1.5 transition-opacity duration-200 hover:opacity-70">
        <img src="/images/icon-close-pip.svg" alt="" width={14} height={14} />
      </button>
    </div>
  );
}
