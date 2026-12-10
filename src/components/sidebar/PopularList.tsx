import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";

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
            <Link href="/berita/contoh-berita" className="flex gap-2">
              <span className="w-[29px] shrink-0 text-center text-md font-semibold text-black-lighter-3">#{index + 1}</span>
              <span className="flex w-[297px] flex-col gap-1">
                <span className={`text-sm text-black ${item.meta ? "font-semibold" : "font-medium"}`}>{item.title}</span>
                {item.meta && <span className="text-xxs text-black-lighter-3">{item.meta}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      {showMore && (
        <Link href="/" className="flex items-center gap-3 rounded bg-white-dark-1 px-4 py-2 text-xs font-semibold text-orange-light-1">
          Lihat Selengkapnya
          <img src="/images/icon-chevron-right.svg" alt="" width={8} height={12} />
        </Link>
      )}
    </section>
  );
}
