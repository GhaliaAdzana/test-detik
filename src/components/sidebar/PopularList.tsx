import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import MoreLink from "./MoreLink";

export type PopularItem = {
  title: string;
  meta?: string;
};

export const popularItems: PopularItem[] = [
  { title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya" },
  { title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan" },
  { title: "5 Pantai Asyik di Yogyakarta dan Sekitarnya" },
  { title: "Kania 'Bintang Pantura' Tersiksa saat Intim dengan Suami" },
  { title: "Jenazah di Blora Diantar Naik Sepeda, Kades: Itu Wasiat Almarhumah" },
];

type PopularListProps = {
  items?: PopularItem[];
  showMore?: boolean;
};

export default function PopularList({ items = popularItems, showMore = false }: PopularListProps) {
  return (
    <section className="flex flex-col items-center gap-4">
      <div className="w-full">
        <SectionTitle title="Berita Terpopuler" />
      </div>
      <ol className="flex w-full flex-col gap-4">
        {items.map((item, index) => (
          <li key={item.title}>
            <Link href="/berita/contoh-berita" className="group flex gap-2">
              <span className="w-[29px] shrink-0 text-center text-md font-semibold text-black-lighter-3">#{index + 1}</span>
              <span className="flex min-w-0 flex-1 flex-col gap-1 xl:w-[297px] xl:flex-none">
                <span className={`text-sm text-black transition-colors duration-200 group-hover:text-blue ${item.meta ? "font-semibold" : "font-medium"}`}>{item.title}</span>
                {item.meta && <span className="text-xxs text-black-lighter-3">{item.meta}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      {showMore && <MoreLink>Lihat Selengkapnya</MoreLink>}
    </section>
  );
}
