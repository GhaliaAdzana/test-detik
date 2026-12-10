"use client";

import Link from "next/link";
import { useRef } from "react";

const videos = [
  "/images/video-1.webp",
  "/images/video-2.webp",
  "/images/video-3.webp",
  "/images/video-4.webp",
  "/images/video-1.webp",
  "/images/video-2.webp",
  "/images/video-3.webp",
  "/images/video-4.webp",
];

export default function VideoStrip() {
  const scroller = useRef<HTMLDivElement>(null);

  function scrollBy(direction: number) {
    scroller.current?.scrollBy({ left: direction * 117, behavior: "smooth" });
  }

  return (
    <div className="relative h-[191px]">
      <div ref={scroller} className="flex gap-3 overflow-hidden py-0.5">
        {videos.map((src, index) => (
          <Link key={`${src}-${index}`} href="/berita/contoh-berita" className="relative h-[186.84px] w-[105px] shrink-0 overflow-hidden rounded-[5.455px]">
            <img src={src} alt="" className="size-full object-cover" />
            <img src="/images/icon-play.svg" alt="" width={17} height={17} className="absolute top-1.5 right-1.5" />
          </Link>
        ))}
      </div>
      <button
        type="button"
        aria-label="Sebelumnya"
        onClick={() => scrollBy(-1)}
        className="absolute top-1/2 left-0 -translate-y-1/2 rounded-full bg-white/60 p-2"
      >
        <img src="/images/icon-arrow.svg" alt="" width={18} height={18} />
      </button>
      <button
        type="button"
        aria-label="Berikutnya"
        onClick={() => scrollBy(1)}
        className="absolute top-1/2 right-px -translate-y-1/2 rounded-full bg-white/60 p-2"
      >
        <img src="/images/icon-arrow.svg" alt="" width={18} height={18} className="rotate-180" />
      </button>
    </div>
  );
}
