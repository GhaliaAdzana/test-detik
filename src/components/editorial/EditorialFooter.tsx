"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { CHANNELS, type NewsCategory } from "@/data/editorial";
import { useCategory } from "./CategoryProvider";

const channels: NewsCategory[] = CHANNELS.filter((channel) => channel !== "Semua");

export default function EditorialFooter() {
  const router = useRouter();
  const { setCategory } = useCategory();

  function openChannel(channel: NewsCategory) {
    setCategory(channel);
    router.push("/");
  }

  return (
    <footer id="footer-info" className="mt-16 bg-white-dark-2">
      <div className="h-[5px] bg-blue" aria-hidden="true" />
      <div className="mx-auto max-w-[1054px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-black-lighter-5 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="mb-2 text-xl font-extrabold tracking-tight">
              <span className="text-blue">detik</span>
              <span className="text-orange-light-1">news</span>
            </p>
            <p className="mb-4 text-xs leading-relaxed text-black-lighter-2">Redaksi, Pedoman Media Siber, Karir, Kotak Pos, Media Partner, Info Iklan, Privacy Policy, Disclaimer.</p>
            <p className="mb-2.5 text-xs font-bold text-night-black">Ikuti Kami</p>
            <ul className="flex flex-wrap gap-2">
              {[
                ["instagram", "/images/socmed-instagram.svg"],
                ["x", "/images/socmed-x.svg"],
                ["facebook", "/images/socmed-facebook.svg"],
                ["youtube", "/images/socmed-youtube.svg"],
                ["tiktok", "/images/socmed-tiktok.svg"],
              ].map(([label, src]) => (
                <li key={label}>
                  <span className="flex size-8 items-center justify-center rounded-sm border border-black-lighter-5 bg-white">
                    <img src={src} alt={label} className="size-4" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-bold text-night-black">Kanal Berita</p>
            <ul className="space-y-2 text-xs text-black-lighter-2">
              {channels.map((channel) => (
                <li key={channel}>
                  <button type="button" onClick={() => openChannel(channel)} className="transition-colors duration-200 hover:text-blue">
                    {channel}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-bold text-night-black">Layanan & Informasi</p>
            <ul className="space-y-2 text-xs text-black-lighter-2">
              <li>
                <Link href="/berita/bank-mandiri-komisaris" className="transition-colors duration-200 hover:text-blue">
                  Berita Pilihan
                </Link>
              </li>
              <li>
                <Link href="/" className="transition-colors duration-200 hover:text-blue">
                  Arsip & Pencarian
                </Link>
              </li>
              <li>
                <button type="button" onClick={() => openChannel("detikNews")} className="transition-colors duration-200 hover:text-blue">
                  Info Iklan & Adsmart
                </button>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-bold text-night-black">Akses Cepat</p>
            <div className="flex flex-col items-start gap-2.5">
              <Link href="/berita/damkar-evakuasi-buaya-bekasi" className="text-xs font-semibold text-blue hover:underline">
                Damkar Butuh Waktu 2 Jam Saat Evakuasi Buaya Besar dari Sawah di Bekasi
              </Link>
              <Link href="/" className="text-xs font-medium text-black-lighter-2 transition-colors duration-200 hover:text-blue">
                Cari Berita Lainnya
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-black-lighter-2">
          <span>Copyright @ 2023 detikcom</span>
          <span>Redaksi · Pedoman Media Siber · Info Iklan · Kebijakan Privasi</span>
        </div>
      </div>
    </footer>
  );
}
