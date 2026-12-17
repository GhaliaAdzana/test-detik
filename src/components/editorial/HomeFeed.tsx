"use client";

import Link from "next/link";
import type { Article, NewsCategory } from "@/data/editorial";
import { useCategory } from "./CategoryProvider";
import EditorialImage from "./EditorialImage";
import PromoSlot from "./PromoSlot";

const categories: { label: string; value: NewsCategory }[] = [
  { label: "Semua", value: "Semua" },
  { label: "Nasional", value: "detikNews" },
  { label: "Ekonomi", value: "detikFinance" },
  { label: "Olahraga", value: "detikSport" },
  { label: "Wisata", value: "detikTravel" },
];

export default function HomeFeed({ articles }: { articles: Article[] }) {
  const { category, setCategory } = useCategory();
  const feed = category === "Semua" ? articles : articles.filter((article) => article.category === category);

  return (
    <div className="min-w-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-black-lighter-5 pb-4">
        <h2 className="font-serif text-xl font-semibold text-blue sm:text-2xl">Berita Terkini</h2>
        <div className="flex flex-wrap items-center gap-1 rounded-sm bg-white-dark-2 p-1" role="tablist" aria-label="Filter kanal berita">
          {categories.map((item) => {
            const active = category === item.value;
            return (
              <button key={item.value} type="button" role="tab" aria-selected={active} onClick={() => setCategory(item.value)} className={`shrink-0 rounded-sm px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${active ? "bg-blue text-white" : "text-black-lighter-2 hover:text-night-black"}`}>
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
      {feed.length === 0 ? (
        <p className="rounded-sm border border-black-lighter-5 py-12 text-center text-sm text-black-lighter-2">Belum ada berita pada kanal ini.</p>
      ) : (
        <div className="divide-y divide-black-lighter-5">
          {feed.map((article, index) => (
            <div key={article.id}>
              <article className="py-6 first:pt-0">
                <Link href={`/berita/${article.id}`} className="group flex w-full flex-col items-start gap-5 text-left sm:flex-row">
                  {article.image && (
                    <div className="w-full shrink-0 sm:w-48">
                      <EditorialImage src={article.image} alt={article.title} aspectClass="aspect-[4/3]" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex items-center gap-2 text-[13px] text-black-lighter-2">
                      <span className="font-bold text-blue">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{article.publishedAt}</span>
                      {article.readTime && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                        </>
                      )}
                    </div>
                    <h3 className="mb-2 font-serif text-xl leading-snug font-semibold text-night-black transition-colors duration-200 group-hover:text-blue">{article.title}</h3>
                    {article.deck && <p className="line-clamp-2 text-sm leading-relaxed text-black-lighter-2">{article.deck}</p>}
                  </div>
                </Link>
              </article>
              {index === 1 && <PromoSlot variant="infeed" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
