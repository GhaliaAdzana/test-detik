import Link from "next/link";
import CardImage from "@/components/ui/CardImage";

const related = [
  "Hiiii... Ada Buaya Besar Muncul di Tengah Sawah Bantargebang Bekasi",
  "Kapolri pantau Arus Nataru di Bekasi, Cek Teknologi Terbaru Korlantas Layani Masyarakat",
];

export default function Headline() {
  return (
    <article className="overflow-hidden rounded-lg">
      <Link href="/berita/damkar-evakuasi-buaya-bekasi" className="group relative block aspect-square xl:aspect-auto xl:h-[390px]">
        <CardImage src="/images/headline-mobile.webp" className="absolute inset-0 xl:hidden" />
        <CardImage src="/images/headline.webp" className="absolute inset-0 hidden xl:block" />
        <div className="absolute inset-x-0 bottom-0">
          <img
            src="/images/headline-mobile-gradient.webp"
            alt=""
            width={324}
            height={131}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full xl:hidden"
          />
          <div className="relative z-10 flex flex-col gap-2 px-4 pt-6 pb-4 text-white xl:bg-gradient-to-b xl:from-transparent xl:via-black/63 xl:to-black xl:pt-4">
            <h2 className="text-sm font-semibold xl:text-xl">
              <span className="xl:hidden">Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya</span>
              <span className="hidden xl:inline">Damkar Butuh Waktu 2 Jam Saat Evakuasi Buaya Besar dari Sawah di Bekasi</span>
            </h2>
            <p className="text-xxs text-white-dark-2 xl:text-white">
              <span className="xl:hidden">detikNews | 1 Menit yang lalu</span>
              <span className="hidden xl:inline">detikNews | 4 Menit yang lalu</span>
            </p>
          </div>
        </div>
      </Link>
      <div className="hidden bg-[linear-gradient(97deg,var(--color-blue)_0%,var(--color-blue)_60.53%,var(--color-blue-sky)_99.28%)] px-4 pt-1.5 pb-4 xl:block">
        <div className="flex items-center gap-3">
          <p className="shrink-0 text-xs font-semibold text-yellow-light-1">Berita Terkait</p>
          <span className="h-px flex-1 bg-white/20" />
        </div>
        <ul className="mt-1 flex gap-4">
          {related.map((title) => (
            <li key={title} className="w-full xl:w-[323px]">
              <Link href="/berita/damkar-evakuasi-buaya-bekasi" className="text-xs font-semibold text-white underline-offset-2 hover:underline">
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
