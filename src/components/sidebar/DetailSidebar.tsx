import type { ReactNode } from "react";
import AdSlot from "@/components/article/AdSlot";
import CommentList from "./CommentList";
import LiveWidget from "./LiveWidget";
import MediaGrid from "./MediaGrid";
import PopularList, { popularItems } from "./PopularList";

const photo = "/images/sidebar-thumb-2b.webp";
const title = "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya";

const photos = Array.from({ length: 4 }, () => ({
  image: photo,
  title,
  channel: "detikTravel",
  badge: "12 Foto",
}));

const videos = Array.from({ length: 4 }, () => ({
  image: photo,
  title,
  badge: "12:00",
}));

const ranked = popularItems.map((item) => ({ ...item, meta: "detikFinance | 1 jam yang lalu" }));

type DetailSidebarProps = {
  afterLive?: ReactNode;
};

export default function DetailSidebar({ afterLive }: DetailSidebarProps) {
  return (
    <>
      <LiveWidget />
      {afterLive}
      <PopularList items={ranked} showMore />
      <MediaGrid title="Foto" items={photos} icon="camera" />
      <AdSlot width={300} height={250} className="mx-auto" />
      <MediaGrid title="Video" items={videos} icon="play" />
      <AdSlot width={300} height={250} className="mx-auto" />
      <CommentList />
      <PopularList items={ranked} showMore />
    </>
  );
}
