import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, findArticle, MOST_COMMENTED, MOST_READ, type Article } from "@/data/editorial";
import ArticleDiscussion from "@/components/editorial/ArticleDiscussion";
import ArticleToolbar from "@/components/editorial/ArticleToolbar";
import EditorialImage from "@/components/editorial/EditorialImage";
import PromoSlot from "@/components/editorial/PromoSlot";
import VideoClip from "@/components/editorial/VideoClip";
import { IconArrowLeft, IconArrowRight, IconChevron, IconClock } from "@/components/editorial/icons";

export function generateStaticParams() {
  return [...ARTICLES.map((article) => ({ slug: article.id })), { slug: "contoh-berita" }];
}

function ArticleCopy({ article, inlineRelated }: { article: Article; inlineRelated: Article }) {
  if (article.body.length === 0) return null;

  return (
    <div className="max-w-[65ch]">
      {article.body.map((paragraph, index) => {
        const inserts = article.inserts?.filter((item) => item.after === index) ?? [];
        return (
          <div key={`${index}-${paragraph.slice(0, 24)}`}>
            {inserts.map((insert) => {
              if (insert.kind === "h2") {
                return (
                  <h2 key={insert.text} className="mt-8 mb-3 font-serif text-2xl font-semibold text-night-black">
                    {insert.text}
                  </h2>
                );
              }
              if (insert.kind === "ad") return <PromoSlot key="ad" variant="in-article-mr" />;
              return (
                <div key="baca" className="my-7 rounded-sm border border-blue-sky/25 bg-blue-light-5/55 p-4">
                  <p className="mb-1 text-xs font-bold text-blue">Baca Juga</p>
                  <Link href={`/berita/${inlineRelated.id}`} className="group flex w-full items-start justify-between gap-3">
                    <span className="text-sm leading-snug font-bold text-night-black transition-colors duration-200 group-hover:text-blue sm:text-base">{inlineRelated.title}</span>
                    <IconArrowRight className="mt-1 size-4 shrink-0 text-blue transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              );
            })}
            <p className={`mb-6 text-[16px] leading-[1.8] text-night-black sm:text-[17px] ${index === 0 ? "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:font-bold first-letter:text-blue" : ""}`}>
              {paragraph}
            </p>
          </div>
        );
      })}
      {article.video && (
        <>
          <VideoClip image={article.video.image} imageAlt={article.video.title} kicker="LIHAT JUGA VIDEO" title={article.video.title} durationLabel="02:18" playLabel="Putar Cuplikan" pauseLabel="Jeda Video" className="my-8 overflow-hidden rounded-sm border border-black-lighter-5 bg-white-dark-1" />
          <p className="px-4 pb-3 text-xs text-black-lighter-2">
            Lihat juga Video: {article.video.title}. <span className="font-mono text-blue">{article.video.credit}</span>
          </p>
        </>
      )}
      {article.tags && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-black-lighter-5 pt-6 text-xs">
          <span className="font-semibold text-black-lighter-2">Topik Terkait:</span>
          {article.tags.map((tag) => (
            <Link key={tag} href="/" className="font-semibold text-blue transition-colors duration-200 hover:text-orange-light-1 hover:underline">
              #{tag.replace(/\s+/g, "")}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default async function NewsDetailPage({ params }: PageProps<"/berita/[slug]">) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();

  const relatedPool = article.relatedIds?.length
    ? article.relatedIds.flatMap((id) => {
        const match = ARTICLES.find((item) => item.id === id);
        return match ? [match] : [];
      })
    : ARTICLES.filter((item) => item.id !== article.id);
  const related = article.relatedIds?.length ? relatedPool : relatedPool.slice(0, 4);
  const inlineRelated = related[0] ?? ARTICLES.find((item) => item.id !== article.id) ?? article;

  return (
    <div>
      <PromoSlot variant="leaderboard" />
      <div className="mx-auto max-w-[1054px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6 border-b border-black-lighter-5 pb-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-black-lighter-2">
            <Link href="/" className="inline-flex items-center gap-1 font-semibold text-blue hover:underline">
              <IconArrowLeft className="size-3.5" />
              Beranda
            </Link>
            <IconChevron className="size-3.5" />
            <span className="font-medium text-blue">{article.category}</span>
            {article.section && (
              <>
                <IconChevron className="size-3.5" />
                <span className="font-medium text-night-black">{article.section}</span>
              </>
            )}
          </nav>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            <header className="mb-6">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-[13px] text-black-lighter-2">
                <span className="font-bold text-blue">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{article.date ?? article.publishedAt}</span>
                {article.readTime && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <IconClock className="size-3.5" />
                      {article.readTime}
                    </span>
                  </>
                )}
              </div>
              <h1 className="mb-4 font-serif text-3xl leading-[1.18] font-semibold tracking-tight text-night-black sm:text-4xl lg:text-[2.5rem]">{article.title}</h1>
              {article.deck && <p className="mb-5 max-w-[65ch] text-base leading-relaxed text-black-lighter-2 sm:text-lg">{article.deck}</p>}
              <div className="flex flex-wrap items-center justify-between gap-4 border-y border-black-lighter-5 py-3.5">
                <p className="text-sm text-black-lighter-2">
                  <span className="font-semibold text-night-black">{article.author}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="text-orange-light-1">{article.category}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono text-xs tabular-nums">{article.publishedAt}</span>
                </p>
                <ArticleToolbar />
              </div>
            </header>

            {article.image && (
              <figure className="mb-8">
                <EditorialImage src={article.image} alt={article.title} aspectClass="aspect-[16/9]" priority />
                {article.imageCaption && <figcaption className="mt-2.5 font-serif text-xs leading-relaxed text-black-lighter-2 italic">{article.imageCaption}</figcaption>}
              </figure>
            )}

            <ArticleCopy article={article} inlineRelated={inlineRelated} />

            <section className="mt-12 border-t border-black-lighter-5 pt-8">
              <h2 className="mb-5 border-b-2 border-blue pb-3 text-base font-bold text-blue">Berita Terkait Lainnya</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {related.map((item) => (
                  <Link key={item.id} href={`/berita/${item.id}`} className="group border-b border-black-lighter-5 pb-4 transition-colors duration-200 hover:border-blue">
                    <p className="mb-1 text-xs text-black-lighter-2">
                      <span className="font-bold text-blue">{item.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.publishedAt}</span>
                    </p>
                    <p className="font-serif text-base leading-snug font-semibold text-night-black transition-colors duration-200 group-hover:text-blue">{item.title}</p>
                  </Link>
                ))}
              </div>
            </section>
            <ArticleDiscussion />
          </article>

          <aside className="space-y-10 lg:border-l lg:border-black-lighter-5 lg:pl-6">
            <PromoSlot variant="sidebar-halfpage" />
            <section>
              <div className="mb-4 flex items-baseline justify-between border-b-2 border-blue pb-3">
                <h2 className="text-sm font-bold text-blue">Berita Terpopuler</h2>
                <span className="font-mono text-xs text-black-lighter-2">24 JAM</span>
              </div>
              <ol className="divide-y divide-black-lighter-5">
                {MOST_READ.map((item) => (
                  <li key={item.rank} className="py-3.5 first:pt-0">
                    <Link href={`/berita/${item.articleId}`} className="group flex items-start gap-3.5">
                      <span className="shrink-0 pt-0.5 font-mono text-base font-bold text-blue tabular-nums">{item.rank}</span>
                      <span className="min-w-0">
                        <span className="mb-1 block text-sm leading-snug font-semibold text-night-black transition-colors duration-200 group-hover:text-blue">{item.title}</span>
                        <span className="text-xs text-black-lighter-2">
                          {item.category}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{item.views}</span>
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
            <section>
              <div className="mb-4 flex items-baseline justify-between border-b-2 border-blue pb-3">
                <h2 className="text-sm font-bold text-blue">Komentar Terbanyak</h2>
                <span className="text-xs text-black-lighter-2">Aktif</span>
              </div>
              <ul className="divide-y divide-black-lighter-5">
                {MOST_COMMENTED.map((item) => (
                  <li key={item.articleId} className="py-3.5 first:pt-0">
                    <Link href={`/berita/${item.articleId}`} className="group flex items-start gap-3.5">
                      <span className="w-14 shrink-0 pt-0.5 text-center">
                        <span className="block font-mono text-sm font-bold text-orange-light-1 tabular-nums">{item.rank}</span>
                        <span className="text-[11px] text-black-lighter-2">{item.views}</span>
                      </span>
                      <span className="text-sm leading-snug font-semibold text-night-black transition-colors duration-200 group-hover:text-blue">{item.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
