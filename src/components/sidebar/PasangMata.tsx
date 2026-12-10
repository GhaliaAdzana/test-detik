import Link from "next/link";
import CardImage from "@/components/ui/CardImage";
import MoreLink from "./MoreLink";

export default function PasangMata() {
  return (
    <section className="flex flex-col items-center gap-4">
      <div className="flex w-full flex-col gap-4">
        <div className="h-0.5 bg-white-dark-2" />
        <img src="/images/sidebar-pasangmata.webp" alt="Pasang Mata" width={205} height={34} className="h-[34px] w-auto self-start" />
      </div>
      <p className="w-full text-xxs font-semibold tracking-label text-black-lighter-2">
        Kirim Foto dan Video yang Berkaitan dengan Corona ke Pasangmata.com
      </p>
      <MoreLink tone="primary">Kirim</MoreLink>
      <Link href="/" className="group flex w-full flex-col gap-4">
        <CardImage src="/images/sidebar-pasang-photob.webp" className="h-[188px] w-full rounded" />
        <span className="text-xs font-semibold text-blue underline-offset-2 group-hover:underline">
          Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya
        </span>
      </Link>
      <div className="flex w-full items-center gap-2">
        <img src="/images/sidebar-avatarb.webp" alt="" width={25} height={25} className="size-[25px] rounded-full object-cover" />
        <span className="text-xxs font-semibold tracking-label text-black">Rizky Sinulga</span>
      </div>
      <MoreLink tone="ghost">Ke Halaman Pasangmata</MoreLink>
    </section>
  );
}
