import AdSlot from "@/components/article/AdSlot";
import ArticleActions from "@/components/article/ArticleActions";
import ArticleBody from "@/components/article/ArticleBody";
import ArticleTags from "@/components/article/ArticleTags";
import Breadcrumb from "@/components/article/Breadcrumb";
import RelatedNews from "@/components/article/RelatedNews";
import Container from "@/components/layout/Container";
import Sidebar from "@/components/layout/Sidebar";
import LiveWidget from "@/components/sidebar/LiveWidget";
import PopularList, { popularItems } from "@/components/sidebar/PopularList";

export function generateStaticParams() {
  return [{ slug: "contoh-berita" }, { slug: "bank-mandiri-komisaris" }];
}

export default async function NewsDetailPage({ params }: PageProps<"/berita/[slug]">) {
  await params;

  return (
    <Container className="flex flex-col gap-6 py-6">
      <AdSlot width={400} height={250} label="400x250" className="mx-auto" />
      <Breadcrumb />
      <div className="flex items-start gap-[26px]">
        <main className="flex w-main flex-col gap-6">
          <header className="flex flex-col items-center gap-5">
            <div className="flex flex-col items-center gap-4 text-center">
              <h1 className="text-xl font-bold text-blue">
                Bank Mandiri Segarkan Komisaris, Pertebal Pengawasan di Tengah Ekspansi
              </h1>
              <p className="text-xs font-semibold">
                <span className="text-black-lighter-2">Tiara Aliya Azahra - </span>
                <span className="text-orange-light-1">detikNews</span>
              </p>
              <p className="text-xxs text-black-lighter-3">Senin, 05 Jul 2021 01:43 WIB</p>
            </div>
            <div className="h-px w-full bg-black-lighter-5" />
            <ArticleActions compact likeCount="2K" commentCount="124" />
          </header>
          <figure className="flex flex-col gap-2">
            <img src="/images/article-photo.webp" alt="" className="h-[390px] w-full object-cover" />
            <figcaption className="font-body text-xxs leading-[18px] text-black-lighter-2">
              Foto: Banjir rendam 8 desa di Kabupaten Luwu, Sulsel (Muhammad Riyas/detikcom)
            </figcaption>
          </figure>
          <div className="flex items-start gap-4">
            <article className="flex flex-col gap-6">
              <ArticleBody />
              <ArticleActions commentCount="124" />
            </article>
            <AdSlot width={160} height={600} label="160x600" className="shrink-0" />
          </div>
          <ArticleTags />
          <RelatedNews />
        </main>
        <Sidebar>
          <LiveWidget />
          <PopularList
            items={popularItems.map((item) => ({ ...item, meta: "detikFinance | 1 jam yang lalu" }))}
            showMore
          />
        </Sidebar>
      </div>
    </Container>
  );
}
