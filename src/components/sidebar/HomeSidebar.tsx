import Link from "next/link";
import CardImage from "@/components/ui/CardImage";
import { cardTitleClass } from "@/components/ui/cardTitle";
import SectionTitle from "@/components/ui/SectionTitle";
import CommentList from "./CommentList";
import EditorsPick from "./EditorsPick";
import HoegengCard from "./HoegengCard";
import MoreLink from "./MoreLink";
import PasangMata from "./PasangMata";
import PlainList from "./PlainList";
import PopularList from "./PopularList";
import TagList from "./TagList";
import DetikEvent from "@/components/news/DetikEvent";
import ThumbList from "./ThumbList";
import { sidebarThumbs } from "./stories";

const letters = [
  { title: "Opsi Penundaan Pilkada", meta: "Penulis : Allan Fatchan Gani Wardhana" },
  { title: "Opsi Penundaan Pilkada", meta: "Penulis : Allan Fatchan Gani Wardhana" },
  { title: "Opsi Penundaan Pilkada", meta: "Penulis : Allan Fatchan Gani Wardhana" },
];

const readerNotes = [
  { title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya", meta: "1 Jam yang lalu" },
  { title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan", meta: "5 Menit yang lalu" },
  { title: "5 Pantai Asyik di Yogyakarta dan Sekitarnya", meta: "10 Menit yang lalu" },
];

const forumPosts = [
  { title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya", byline: "Posted By : Rizky Sinulga", meta: "1 Jam yang lalu" },
  { title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan", byline: "Posted By : Rizky Sinulga", meta: "1 Jam yang lalu" },
];

type HomeSidebarProps = {
  tags?: boolean;
};

export default function HomeSidebar({ tags = true }: HomeSidebarProps) {
  return (
    <>
      {tags ? <TagList /> : null}
      <PopularList showMore />
      <DetikEvent />
      <CommentList />
      <div className="hidden xl:contents">
        <ThumbList title="Pro Kontra" action="Lihat Selengkapnya" actionTone="ghost" />
      </div>
      <EditorsPick />
      <HoegengCard />
      <div className="hidden xl:contents">
      <section className="flex flex-col items-center gap-4">
        <div className="w-full">
          <SectionTitle title="Infografis" />
        </div>
        <Link href="/" className="group flex w-full flex-col gap-4">
          <CardImage src="/images/sidebar-infografisb.webp" className="aspect-square w-full rounded" />
          <span className={`text-xs text-black ${cardTitleClass}`}>{sidebarThumbs[0].title}</span>
        </Link>
        <MoreLink tone="ghost">Lihat Selengkapnya</MoreLink>
      </section>
      </div>
      <div className="hidden xl:contents">
        <ThumbList logo={{ src: "/images/sidebar-abc.webp", alt: "ABC", width: 199, height: 33 }} />
        <ThumbList logo={{ src: "/images/sidebar-dw.webp", alt: "DW", width: 209, height: 45 }} />
        <ThumbList
          logo={{ src: "/images/sidebar-hoax.webp", alt: "Hoax or Not", width: 116, height: 31 }}
          action="Ke Halaman Hoax or Not"
          actionTone="muted"
        />
        <PasangMata />
      </div>
      <PlainList
        title="Suara Pembaca"
        intro={{
          text: "Kami tunggu tulisan Anda seputar politik, isu sosial dan peristiwa yang terjadi di sekitar Anda. Dapatkan poin dan jadilah bagian dari Kolomnis detikcom.",
          button: "Kirim Surat Anda",
        }}
        items={readerNotes}
        action="Ke Halaman Suara Pembaca"
      />
      <div className="hidden xl:contents">
        <ThumbList
          title="Kolom"
          intro={{
            text: "Kami tunggu tulisan Anda seputar politik, isu sosial dan peristiwa yang terjadi di sekitar Anda. Dapatkan poin dan jadilah bagian dari Kolomnis detikcom.",
            button: "Kirim Tulisan",
          }}
          items={letters.map((item) => ({ ...item, image: "/images/sidebar-thumb-3b.webp" }))}
          square
          action="Ke Halaman Kolom"
        />
        <PlainList title="Forum" items={forumPosts} action="Ke Halaman Forum" />
        <PopularList />
      </div>
    </>
  );
}
