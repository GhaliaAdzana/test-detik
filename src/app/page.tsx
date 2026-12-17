import Link from "next/link";
import { ARTICLES, FACT_CHECKS, MOST_READ, VIDEO_REPORT } from "@/data/editorial";
import EditionStrip from "@/components/editorial/EditionStrip";
import EditorPicks from "@/components/editorial/EditorPicks";
import EditorialImage from "@/components/editorial/EditorialImage";
import HomeFeed from "@/components/editorial/HomeFeed";
import PromoSlot from "@/components/editorial/PromoSlot";
import VideoClip from "@/components/editorial/VideoClip";
import { IconArrowRight, IconBook } from "@/components/editorial/icons";

export default function HomePage() {
  const lead = ARTICLES.find((article) => article.tier === "lead") ?? ARTICLES[0];
  const features = ARTICLES.filter((article) => article.tier === "feature");
  const feed = ARTICLES.filter((article) => article.home && article.id !== lead.id);
  const related = ARTICLES.filter((article) => lead.relatedIds?.includes(article.id));

  return (
    <div>
      <PromoSlot variant="leaderboard" />
      <div className="mx-auto max-w-[1054px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <EditionStrip />

        <section aria-labelledby="lead-story-heading" className="border-b border-black-lighter-5 pb-10">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col lg:col-span-7">
              <Link href={`/berita/${lead.id}`} className="group block w-full flex-1">
                <EditorialImage src={lead.image} alt={lead.title} aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[340px]" priority />
              </Link>
              {lead.imageCaption && <p className="mt-2.5 font-serif text-xs text-black-lighter-2 italic">{lead.imageCaption}</p>}
            </div>
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="mb-3 flex items-center gap-2 text-[13px] text-black-lighter-2">
                  <span className="font-bold text-blue">{lead.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{lead.publishedAt}</span>
                  {lead.readTime && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{lead.readTime}</span>
                    </>
                  )}
                </div>
                <Link href={`/berita/${lead.id}`} className="group">
                  <h1 id="lead-story-heading" className="mb-4 font-serif text-3xl leading-[1.16] font-semibold tracking-tight text-night-black transition-colors duration-200 group-hover:text-blue sm:text-[2.25rem] lg:text-[2.45rem]">
                    {lead.title}
                  </h1>
                </Link>
                {lead.deck && <p className="mb-6 text-[15px] leading-[1.65] text-black-lighter-2 sm:text-base">{lead.deck}</p>}
                <Link href={`/berita/${lead.id}`} className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-orange-light-1 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-200 hover:bg-orange">
                  <IconBook className="size-4" />
                  Baca Laporan Utama
                </Link>
              </div>
              <div className="mt-8 rounded-sm border border-blue-sky/20 bg-blue-light-5/65 p-4">
                <p className="mb-2.5 text-xs font-bold text-blue">Berita Terkait</p>
                <ul className="divide-y divide-blue-sky/15">
                  {related.map((article) => (
                    <li key={article.id} className="py-2 first:pt-0 last:pb-0">
                      <Link href={`/berita/${article.id}`} className="group flex w-full items-start justify-between gap-3">
                        <span className="text-sm leading-snug font-semibold text-night-black transition-colors duration-200 group-hover:text-blue">{article.title}</span>
                        <IconArrowRight className="mt-0.5 size-4 shrink-0 text-blue transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="secondary-features-heading" className="pt-10">
          <h2 id="secondary-features-heading" className="mb-6 font-serif text-xl font-semibold text-blue sm:text-2xl">
            Sorotan Utama
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((article) => (
              <article key={article.id} className="group flex flex-col">
                <Link href={`/berita/${article.id}`} className="flex h-full flex-col">
                  <EditorialImage src={article.image} alt={article.title} aspectClass="aspect-[4/3]" className="mb-4" />
                  <div className="mb-2 flex items-center gap-2 text-[13px] text-black-lighter-2">
                    <span className="font-bold text-blue">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{article.publishedAt}</span>
                  </div>
                  <h3 className="mb-2 font-serif text-xl leading-snug font-semibold text-night-black transition-colors duration-200 group-hover:text-blue">{article.title}</h3>
                  {article.deck && <p className="line-clamp-3 text-sm leading-relaxed text-black-lighter-2">{article.deck}</p>}
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>

      <EditorPicks />
      <PromoSlot variant="billboard" />

      <div className="mx-auto max-w-[1054px] px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <HomeFeed articles={feed} />
          <aside className="space-y-10 lg:border-l lg:border-black-lighter-5 lg:pl-6">
            <section id="berita-terpopuler" aria-labelledby="most-read-heading" className="scroll-mt-6">
              <div className="mb-4 flex items-baseline justify-between border-b-2 border-blue pb-3">
                <h2 id="most-read-heading" className="text-sm font-bold text-blue">
                  01. Berita Terpopuler
                </h2>
                <span className="font-mono text-xs text-black-lighter-2">24 JAM</span>
              </div>
              <ol className="divide-y divide-black-lighter-5">
                {MOST_READ.map((item) => (
                  <li key={item.rank} className="py-3.5 first:pt-0">
                    <Link href={`/berita/${item.articleId}`} className="group flex items-start gap-3.5">
                      <span className="shrink-0 pt-0.5 font-mono text-base font-bold text-blue tabular-nums">{item.rank}</span>
                      <span className="min-w-0">
                        <span className="mb-1 block text-sm leading-snug font-semibold text-night-black transition-colors duration-200 group-hover:text-blue">{item.title}</span>
                        <span className="flex items-center gap-2 text-xs text-black-lighter-2">
                          <span>{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{item.views}</span>
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
            <PromoSlot variant="sidebar-mr" />
            <section id="laporan-video" aria-labelledby="video-report-heading" className="scroll-mt-6">
              <div className="mb-4 border-b-2 border-blue pb-3">
                <h2 id="video-report-heading" className="text-sm font-bold text-blue">
                  02. Laporan Video Pilihan
                </h2>
              </div>
              <VideoClip image={VIDEO_REPORT.image} imageAlt={VIDEO_REPORT.title} kicker={VIDEO_REPORT.kicker} title={VIDEO_REPORT.title} caption={VIDEO_REPORT.caption} durationLabel="8:04" startSeconds={146} className="overflow-hidden rounded-sm border border-black-lighter-5 bg-white-dark-1" />
            </section>
            <section id="cek-fakta" aria-labelledby="fact-check-heading" className="scroll-mt-6">
              <div className="mb-4 flex items-baseline justify-between border-b-2 border-blue pb-3">
                <h2 id="fact-check-heading" className="text-sm font-bold text-blue">
                  03. Cek Fakta Redaksi
                </h2>
                <span className="text-xs text-black-lighter-2">Hoax or Not</span>
              </div>
              <ul className="divide-y divide-black-lighter-5">
                {FACT_CHECKS.map((item) => (
                  <li key={item.id} className="py-4 first:pt-0">
                    <p className="mb-1.5 text-xs text-black-lighter-2">{item.meta}</p>
                    <h3 className="text-sm leading-snug font-semibold text-night-black">{item.title}</h3>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </section>
      </div>
    </div>
  );
}
