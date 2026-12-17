import Link from "next/link";
import { IconArrowUpRight } from "./icons";

type PromoSlotProps = {
  variant: "leaderboard" | "billboard" | "skin" | "sidebar-mr" | "infeed" | "in-article-mr" | "sidebar-halfpage";
};

export default function PromoSlot({ variant }: PromoSlotProps) {
  if (variant === "leaderboard") {
    return (
      <div className="border-b border-black-lighter-5 bg-white-dark-1 py-3">
        <div className="mx-auto flex max-w-[1054px] flex-col items-center px-4 sm:px-6 lg:px-0">
          <div className="w-full max-w-[728px]">
            <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-black-lighter-2">
              <span>IKLAN</span>
              <span className="tabular-nums">728×90</span>
            </div>
            <div className="flex h-16 w-full items-center justify-between gap-4 overflow-hidden rounded-sm border border-black-lighter-5 bg-[linear-gradient(97deg,#21409a_0%,#21409a_58%,#007cbd_100%)] px-4 text-white sm:h-[90px] sm:px-6">
              <div className="min-w-0">
                <p className="mb-0.5 truncate font-mono text-[11px] tracking-wider text-yellow uppercase">Solusi Bisnis Nasional</p>
                <p className="truncate text-sm font-bold text-white sm:text-base">Kredit Usaha & Layanan Pembayaran Digital Terpadu</p>
              </div>
              <Link href="#footer-info" className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-orange-light-1 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors duration-200 hover:bg-orange">
                Info Iklan
                <IconArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "billboard") {
    return (
      <div className="mx-auto max-w-[1054px] px-4 pt-8 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[970px]">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-black-lighter-2">
            <span>IKLAN BILLBOARD</span>
            <span className="tabular-nums">970×250</span>
          </div>
          <div className="flex min-h-[120px] w-full flex-col justify-between gap-6 overflow-hidden rounded-sm border border-black-lighter-5 bg-[linear-gradient(110deg,#020c29_0%,#21409a_56%,#007cbd_100%)] p-5 text-white sm:p-8 md:h-[250px] md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="mb-2 font-mono text-[11px] tracking-wider text-yellow uppercase">Solusi Bisnis Nasional</p>
              <p className="font-serif text-xl leading-snug font-semibold text-white sm:text-3xl">Kredit Usaha & Layanan Pembayaran Digital Terpadu</p>
            </div>
            <Link href="#footer-info" className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-orange-light-1 px-5 py-3 text-sm font-semibold whitespace-nowrap text-white hover:bg-orange">
              Info Iklan
              <IconArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "skin") {
    return (
      <div className="w-[160px]">
        <p className="mb-1 font-mono text-[11px] text-black-lighter-2">160×600</p>
        <div className="flex h-[600px] flex-col justify-between rounded-sm border border-black-lighter-5 bg-navy p-4 text-white">
          <p className="font-mono text-[11px] text-yellow">IKLAN</p>
          <p className="font-serif text-lg leading-snug font-semibold">Info Iklan & Adsmart</p>
          <Link href="#footer-info" className="text-xs font-semibold text-orange-light-1 hover:text-white">
            Info Iklan
          </Link>
        </div>
      </div>
    );
  }

  if (variant === "infeed") {
    return (
      <div className="py-6">
        <div className="flex flex-col justify-between gap-4 rounded-sm border border-black-lighter-5 bg-blue-light-5/55 p-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="mb-1 font-mono text-[11px] font-semibold text-blue">Konten Bersponsor</p>
            <h3 className="mb-1 text-base leading-snug font-bold text-night-black">Paket Digitalisasi UKM: Kasir Terintegrasi & Laporan Pajak Otomatis</h3>
            <p className="text-xs leading-relaxed text-black-lighter-2">Kelola inventaris, transaksi nontunai, dan pembukuan harian usaha Anda dari satu dasbor terpadu.</p>
          </div>
          <Link href="#footer-info" className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-sm bg-blue px-4 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors duration-200 hover:bg-blue-sky sm:self-center">
            Pelajari
            <IconArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  if (variant === "sidebar-halfpage") {
    return (
      <div className="flex flex-col items-center lg:items-start">
        <div className="w-full max-w-[300px]">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-black-lighter-2">
            <span>IKLAN</span>
            <span className="tabular-nums">300×360</span>
          </div>
          <div className="flex h-[360px] w-full flex-col justify-between rounded-sm border border-black-lighter-5 bg-[linear-gradient(165deg,#21409a_0%,#020c29_100%)] p-6 text-white">
            <div>
              <p className="mb-3 font-mono text-[11px] text-yellow">Partner Penawaran</p>
              <p className="mb-3 font-serif text-2xl leading-snug font-semibold text-white">Layanan Internet Fiber Kantor & Hunian Cepat</p>
              <p className="text-xs leading-relaxed text-white/80">Koneksi stabil berkecepatan simetris untuk mendukung produktivitas kerja dan hiburan keluarga di rumah.</p>
            </div>
            <div className="flex items-center justify-between border-t border-white/15 pt-4">
              <span className="font-mono text-[11px] text-white/70">Sponsored</span>
              <Link href="#footer-info" className="inline-flex items-center gap-1.5 rounded-sm bg-orange-light-1 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-orange">
                Cek Penawaran
                <IconArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const inArticle = variant === "in-article-mr";

  return (
    <div className={`flex flex-col items-center ${inArticle ? "my-8 border-y border-black-lighter-5 bg-white-dark-1/70 py-4" : "lg:items-start"}`}>
      <div className="w-full max-w-[300px]">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-black-lighter-2">
          <span>IKLAN</span>
          <span className="tabular-nums">300×250</span>
        </div>
        <div className="flex h-[250px] w-full flex-col justify-between rounded-sm border border-black-lighter-5 bg-navy p-5 text-white">
          <div>
            <p className="mb-2 font-mono text-[11px] text-yellow">Advertisement</p>
            <p className="mb-2 font-serif text-xl leading-snug font-semibold text-white">{inArticle ? "Proteksi Kendaraan & Asuransi Perjalanan Keluarga" : "Jangkau 18 Juta Pembaca Aktif Setiap Pekan"}</p>
            <p className="text-xs leading-relaxed text-white/75">{inArticle ? "Perlindungan menyeluruh dengan proses klaim digital cepat di seluruh Indonesia." : "Ruang promosi efektif untuk brand nasional dan kampanye digital terarah."}</p>
          </div>
          <div className="flex items-center justify-between border-t border-white/15 pt-3">
            <span className="font-mono text-[11px] text-white/70">Adsmart</span>
            <Link href="#footer-info" className="inline-flex items-center gap-1 rounded-sm bg-orange-light-1 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-orange">
              Info Iklan
              <IconArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
