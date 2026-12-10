import AdSlot from "@/components/article/AdSlot";
import ArticleActions from "@/components/article/ArticleActions";
import ArticleBody from "@/components/article/ArticleBody";
import ArticleTags from "@/components/article/ArticleTags";
import Comments from "@/components/article/Comments";
import Breadcrumb from "@/components/article/Breadcrumb";
import RelatedNews from "@/components/article/RelatedNews";
import Container from "@/components/layout/Container";
import Sidebar from "@/components/layout/Sidebar";
import DetailSidebar from "@/components/sidebar/DetailSidebar";

export function generateStaticParams() {
  return [{ slug: "contoh-berita" }, { slug: "bank-mandiri-komisaris" }];
}

export default async function NewsDetailPage({ params }: PageProps<"/berita/[slug]">) {
  await params;

  return (
    <Container className="flex flex-col gap-4 py-4 xl:gap-6 xl:py-6">
      <div className="hidden xl:block">
        <AdSlot width={400} height={250} className="mx-auto" />
      </div>
      <div className="hidden xl:block">
        <Breadcrumb />
      </div>
      <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:gap-[26px]">
        <main className="flex min-w-0 flex-1 flex-col gap-6 xl:w-main xl:flex-none">
          <header className="flex flex-col items-center gap-4 xl:gap-5">
            <div className="flex flex-col items-center gap-4 text-center">
              <h1 className="text-xl font-bold text-blue">
                Bank Mandiri Segarkan Komisaris, Pertebal Pengawasan di Tengah Ekspansi
              </h1>
              <p className="text-xxs font-semibold tracking-label xl:text-xs xl:tracking-normal">
                <span className="text-black-lighter-2">Tiara Aliya Azahra - </span>
                <span className="text-orange-light-1">detikNews</span>
              </p>
              <p className="text-[11px] text-black-lighter-2 xl:text-xxs xl:text-black-lighter-3">Senin, 05 Jul 2021 01:43 WIB</p>
            </div>
            <div className="hidden h-px w-full bg-black-lighter-5 xl:block" />
            <ArticleActions compact likeCount="2K" commentCount="124" />
          </header>
          <figure className="-mx-[18px] flex flex-col gap-2 md:-mx-8 xl:mx-0">
            <img src="/images/article-photo.webp" alt="" className="aspect-video w-full object-cover xl:h-[390px]" />
            <figcaption className="px-[18px] font-body text-xxs leading-[18px] text-black-lighter-2 md:px-8 xl:px-0">
              Foto: Banjir rendam 8 desa di Kabupaten Luwu, Sulsel (Muhammad Riyas/detikcom)
            </figcaption>
          </figure>
          <div className="flex items-start gap-4">
            <article className="min-w-0 flex-1">
              <ArticleBody />
            </article>
            <AdSlot width={160} height={600} className="hidden shrink-0 xl:block" />
          </div>
          <ArticleActions commentCount="124" />
          <ArticleTags />
          <Comments />
          <div className="hidden xl:block">
            <RelatedNews />
          </div>
        </main>
        <div className="hidden xl:contents">
          <Sidebar>
            <DetailSidebar />
          </Sidebar>
        </div>
      </div>
      <div className="flex flex-col gap-7 xl:hidden">
        <DetailSidebar afterLive={<RelatedNews />} />
      </div>
    </Container>
  );
}
