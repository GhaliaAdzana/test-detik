"use client";

import Link from "next/link";
import { useRef } from "react";
import CardImage from "@/components/ui/CardImage";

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
    <div className="relative h-[121px] xl:h-[191px]">
      <div ref={scroller} className="flex gap-2 overflow-x-auto py-0.5 [scrollbar-width:none] xl:gap-3 xl:overflow-hidden [&::-webkit-scrollbar]:hidden">
        {videos.map((src, index) => (
          <Link key={`${src}-${index}`} href="/berita/contoh-berita" className="group relative h-[121px] w-[68px] shrink-0 xl:h-[186.84px] xl:w-[105px]">
            <CardImage src={src} className="absolute inset-0 rounded xl:rounded-[5.455px]" />
            <img src="/images/icon-play.svg" alt="" width={17} height={17} className="absolute top-1.5 right-1.5 z-10" />
          </Link>
        ))}
      </div>
      <button
        type="button"
        aria-label="Sebelumnya"
        onClick={() => scrollBy(-1)}
        className="absolute top-1/2 left-0 hidden -translate-y-1/2 rounded-full bg-white/60 p-2 transition-opacity duration-200 hover:opacity-80 xl:block"
      >
        <img src="/images/icon-arrow.svg" alt="" width={18} height={18} />
      </button>
      <button
        type="button"
        aria-label="Berikutnya"
        onClick={() => scrollBy(1)}
        className="absolute top-1/2 right-px hidden -translate-y-1/2 rounded-full bg-white/60 p-2 transition-opacity duration-200 hover:opacity-80 xl:block"
      >
        <img src="/images/icon-arrow.svg" alt="" width={18} height={18} className="rotate-180" />
      </button>
    </div>
  );
}
