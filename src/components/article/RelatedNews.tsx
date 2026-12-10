import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";

const items = [
  "Demo 'Polisi Bersepatu' Masuk Masjid, Massa FPI Tutup Jalan di Makassar",
  "Lawan Arus Busway, Gerombolan Pemotor Ngeyel Paksa Mundur TransJ",
  "Mobil Tangki BPBD Trenggalek Terguling Saat Kirim Bantuan Air Bersih",
  "Jenazah di Blora Diantar Naik Sepeda, Kades: Itu Wasiat Almarhumah",
  "Juara Dunia Mobile Legends, Tim Indonesia Gaet Rp 1,1 Miliar",
  "Cara Deteksi Penyekatan Jalan PPKM Darurat di Google Maps",
  "Soal ASI Sarwendah Diminum Anak Remaja: Ada Manfaat, Ngapain?",
  "SKCK Online: Cara, Syarat dan Biaya Pembuatan",
];

export default function RelatedNews() {
  return (
    <section className="flex flex-col gap-4">
      <SectionTitle title="Berita Terkait" />
      <ul className="flex flex-wrap gap-x-[26px] gap-y-4">
        {items.map((title) => (
          <li key={title} className="w-full border-b border-black-lighter-5 pb-3 xl:w-[334px]">
            <Link href="/berita/contoh-berita" className="line-clamp-2 text-xs font-semibold text-black transition-colors duration-200 hover:text-blue">
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
