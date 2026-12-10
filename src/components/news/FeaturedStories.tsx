import Link from "next/link";

const stories = [
  { title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya", image: "/images/story-1.webp", slug: "menag-potensi-radikal" },
  { title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan", image: "/images/story-2.webp", slug: "skck-online" },
  { title: "Kania 'Bintang Pantura' Tersiksa saat Intim dengan Suami", image: "/images/story-3.webp", slug: "kania-bintang-pantura" },
  { title: "Jenazah di Blora Diantar Naik Sepeda, Kades: Itu Wasiat Almarhumah", image: "/images/story-4.webp", slug: "jenazah-blora" },
  { title: "Jorginho Sebut Timnas Italia Mirip Brasil", image: "/images/story-5.webp", slug: "jorginho-timnas-italia" },
];

export default function FeaturedStories() {
  return (
    <ul className="flex gap-[26px]">
      {stories.map((story) => (
        <li key={story.slug} className="w-[190px]">
          <Link href={`/berita/${story.slug}`} className="flex flex-col gap-2">
            <img src={story.image} alt="" className="h-[111.564px] w-[190px] rounded object-cover" />
            <p className="text-xs text-black">{story.title}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
