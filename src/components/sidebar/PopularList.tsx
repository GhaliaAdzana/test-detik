import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";

const items = [
  "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya",
  "SKCK Online: Cara, Syarat dan Biaya Pembuatan",
  "5 Pantai Asyik di Yogyakarta dan Sekitarnya",
  "Kania 'Bintang Pantura' Tersiksa saat Intim dengan Suami",
  "Jenazah di Blora Diantar Naik Sepeda, Kades: Itu Wasiat Almarhumah",
];

export default function PopularList() {
  return (
    <section className="flex flex-col gap-4">
      <SectionTitle title="Berita Terpopuler" />
      <ol className="flex flex-col gap-4">
        {items.map((title, index) => (
          <li key={title}>
            <Link href="/berita/contoh-berita" className="flex gap-2">
              <span className="w-[29px] shrink-0 text-center text-md font-semibold text-black-lighter-3">#{index + 1}</span>
              <span className="w-[297px] text-sm font-medium text-black">{title}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
