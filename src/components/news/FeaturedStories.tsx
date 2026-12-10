import Link from "next/link";
import CardImage from "@/components/ui/CardImage";
import { cardTitleClass } from "@/components/ui/cardTitle";

const stories = [
  { title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya", image: "/images/story-1.webp", slug: "menag-potensi-radikal" },
  { title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan", image: "/images/story-2.webp", slug: "skck-online" },
  { title: "Kania 'Bintang Pantura' Tersiksa saat Intim dengan Suami", image: "/images/story-3.webp", slug: "kania-bintang-pantura" },
  { title: "Jenazah di Blora Diantar Naik Sepeda, Kades: Itu Wasiat Almarhumah", image: "/images/story-4.webp", slug: "jenazah-blora" },
  { title: "Jorginho Sebut Timnas Italia Mirip Brasil", image: "/images/story-5.webp", slug: "jorginho-timnas-italia" },
];

export default function FeaturedStories() {
  return (
    <ul className="hidden gap-[26px] xl:flex">
      {stories.map((story) => (
        <li key={story.slug} className="w-[190px]">
          <Link href={`/berita/${story.slug}`} className="group flex flex-col gap-2">
            <CardImage src={story.image} className="h-[111.564px] w-[190px] rounded" />
            <p className={`text-xs text-black ${cardTitleClass}`}>{story.title}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
