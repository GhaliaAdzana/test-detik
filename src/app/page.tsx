import Sidebar from "@/components/layout/Sidebar";
import PopularList from "@/components/sidebar/PopularList";
import TagList from "@/components/sidebar/TagList";
import Container from "@/components/layout/Container";
import FeaturedStories from "@/components/news/FeaturedStories";
import Headline from "@/components/news/Headline";
import LivestreamCard from "@/components/news/LivestreamCard";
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
    <Container className="flex flex-col gap-6 py-6">
      <FeaturedStories />
      <div className="flex items-start gap-[26px]">
        <main className="flex w-main flex-col gap-6">
          <Headline />
          <VideoStrip />
          <SectionTitle title="News Feed" href="/" action="Indeks Berita" />
          <LivestreamCard />
          <ul className="flex flex-col gap-6">
            {feed.map((item) => (
              <li key={item.slug}>
                <NewsListItem {...item} />
              </li>
            ))}
          </ul>
        </main>
        <Sidebar>
          <TagList />
          <PopularList />
        </Sidebar>
      </div>
    </Container>
  );
}
