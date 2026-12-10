import Link from "next/link";

const related = [
  "Hiiii... Ada Buaya Besar Muncul di Tengah Sawah Bantargebang Bekasi",
  "Kapolri pantau Arus Nataru di Bekasi, Cek Teknologi Terbaru Korlantas Layani Masyarakat",
];

export default function Headline() {
  return (
    <article className="overflow-hidden rounded-lg">
      <Link href="/berita/damkar-evakuasi-buaya-bekasi" className="relative block h-[390px]">
        <img src="/images/headline.webp" alt="" className="size-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-b from-transparent via-black/63 to-black p-4 text-white">
          <h2 className="text-xl font-semibold">
            Damkar Butuh Waktu 2 Jam Saat Evakuasi Buaya Besar dari Sawah di Bekasi
          </h2>
          <p className="text-xxs">detikNews | 4 Menit yang lalu</p>
        </div>
      </Link>
      <div className="bg-[linear-gradient(97deg,var(--color-blue)_0%,var(--color-blue)_60.53%,var(--color-blue-sky)_99.28%)] px-4 pt-1.5 pb-4">
        <div className="flex items-center gap-3">
          <p className="shrink-0 text-xs font-semibold text-yellow-light-1">Berita Terkait</p>
          <span className="h-px flex-1 bg-white/20" />
        </div>
        <ul className="mt-1 flex gap-4">
          {related.map((title) => (
            <li key={title} className="w-[323px]">
              <Link href="/berita/damkar-evakuasi-buaya-bekasi" className="text-xs font-semibold text-white">
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
