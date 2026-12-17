"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ARTICLES, type NewsCategory } from "@/data/editorial";
import EditorialImage from "./EditorialImage";
import { IconChevron, IconChevronLeft } from "./icons";

const picks = ARTICLES.filter((article) => article.home && article.image && article.tier !== "lead");
const themes = ["Semua", ...new Set(picks.map((article) => article.category))] as ("Semua" | Exclude<NewsCategory, "Semua">)[];

export default function EditorPicks() {
  const scroller = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<(typeof themes)[number]>("Semua");
  const visible = theme === "Semua" ? picks : picks.filter((article) => article.category === theme);

  function slide(direction: number) {
    const el = scroller.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  }

  return (
    <section id="pilihan-editor" aria-labelledby="editor-pick-heading" className="scroll-mt-6 border-y border-black-lighter-5 bg-white-dark-1 py-6">
      <div className="mx-auto max-w-[1054px] px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-col justify-between gap-3 border-b border-black-lighter-5 pb-3.5 md:flex-row md:items-center">
          <h2 id="editor-pick-heading" className="font-serif text-lg font-semibold text-blue sm:text-xl">
            Pilihan Editor
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap gap-1 rounded-sm border border-black-lighter-5 bg-white p-0.5" role="tablist" aria-label="Filter pilihan editor">
              {themes.map((item) => (
                <button key={item} type="button" role="tab" aria-selected={theme === item} onClick={() => setTheme(item)} className={`shrink-0 rounded-sm px-2 py-1 text-[11px] font-semibold whitespace-nowrap ${theme === item ? "bg-blue text-white" : "text-black-lighter-2 hover:text-blue"}`}>
                  {item === "Semua" ? "Semua" : item}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => slide(-1)} aria-label="Geser pilihan editor ke kiri" className="flex size-8 items-center justify-center rounded-sm border border-black-lighter-5 bg-white text-night-black hover:border-blue hover:text-blue">
              <IconChevronLeft className="size-4" />
            </button>
            <button type="button" onClick={() => slide(1)} aria-label="Geser pilihan editor ke kanan" className="flex size-8 items-center justify-center rounded-sm border border-black-lighter-5 bg-white text-night-black hover:border-blue hover:text-blue">
              <IconChevron className="size-4" />
            </button>
          </div>
        </div>
        <div ref={scroller} className="flex gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] snap-x snap-mandatory [&::-webkit-scrollbar]:hidden">
          {visible.map((article) => (
            <article key={article.id} className="w-[72%] shrink-0 snap-start rounded-sm border border-black-lighter-5 bg-white transition-colors duration-200 hover:border-blue/45 sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-48px)/4)]">
              <Link href={`/berita/${article.id}`} className="group flex h-full flex-col p-2.5">
                <EditorialImage src={article.image} alt={article.title} aspectClass="aspect-video" className="mb-2.5" />
                <p className="mb-1 text-[11px] font-bold text-blue">{article.category}</p>
                <h3 className="line-clamp-2 font-serif text-sm leading-snug font-semibold text-night-black transition-colors duration-200 group-hover:text-blue">{article.title}</h3>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
