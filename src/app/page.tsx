import Sidebar from "@/components/layout/Sidebar";
import HomeSidebar from "@/components/sidebar/HomeSidebar";
import TagList from "@/components/sidebar/TagList";
import Container from "@/components/layout/Container";
import FeaturedStories from "@/components/news/FeaturedStories";
import Headline from "@/components/news/Headline";
import LivestreamCard from "@/components/news/LivestreamCard";
import LivePipBar from "@/components/news/LivePipBar";
import NewsListItem from "@/components/news/NewsListItem";
import VideoStrip from "@/components/news/VideoStrip";
import SectionTitle from "@/components/ui/SectionTitle";

const feed = [
  {
    slug: "ppkm-darurat-jakarta",
    image: "/images/news-1.webp",
    channel: "detikNews",
    title: "Wajib Tahu! Daftar 63 Titik Penyekatan PPKM Darurat di Jakarta",
    meta: "detikNews | 20 menit yang lalu",
  },
];

export default function HomePage() {
  return (
    <Container className="flex flex-col gap-4 py-4 xl:gap-6 xl:py-6">
      <div className="xl:hidden">
        <VideoStrip />
      </div>
      <LivePipBar />
      <FeaturedStories />
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-[26px]">
        <main className="flex min-w-0 flex-1 flex-col gap-4 xl:w-main xl:flex-none xl:gap-6">
          <Headline />
          <div className="hidden xl:block">
            <VideoStrip />
          </div>
          <div className="xl:hidden">
            <TagList />
          </div>
          <div className="-mx-[18px] md:-mx-8 xl:mx-0">
            <LivestreamCard />
          </div>
          <div className="hidden xl:block">
            <SectionTitle title="News Feed" href="/" action="Indeks Berita" />
          </div>
          <ul className="flex flex-col gap-4 xl:gap-6">
            {feed.map((item) => (
              <li key={item.slug}>
                <NewsListItem {...item} />
              </li>
            ))}
          </ul>
        </main>
        <div className="hidden xl:contents">
          <Sidebar>
            <HomeSidebar />
          </Sidebar>
        </div>
      </div>
      <div className="flex flex-col gap-7 xl:hidden">
        <HomeSidebar tags={false} />
      </div>
    </Container>
  );
}
