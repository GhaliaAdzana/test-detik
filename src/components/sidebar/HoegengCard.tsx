import Link from "next/link";
import CardImage from "@/components/ui/CardImage";

const cards = [
  {
    image: "/images/sidebar-hoegeng-1b.webp",
    title: "Dewan Pakar Rapat Tentukan Penerima Hoegeng Awards 2024",
  },
  {
    image: "/images/sidebar-hoegeng-2b.webp",
    title: "Cerita Iptu Dyah Vita Tak Mempan Suap-Intimidasi Saat Tangani Perkara",
  },
];

export default function HoegengCard() {
  return (
    <section className="relative overflow-hidden rounded-lg text-white">
      <img src="/images/sidebar-hoegeng-bgb.webp" alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-navy/75" />
      <div className="relative flex flex-col gap-4 p-4">
        <img src="/images/sidebar-hoegeng-logo.webp" alt="Hoegeng Awards" className="h-16 w-auto self-center object-contain" />
        <p className="text-center text-xxs font-medium tracking-label">
          Ajang Penghargaan Persembahan detikcom bersama Polri kepada sosok polisi teladan.
        </p>
        <Link href="/" className="self-center rounded bg-yellow px-4 py-1.5 text-xxs font-semibold text-night-black transition-opacity duration-200 hover:opacity-80">
          Kunjungi
        </Link>
        <div className="grid grid-cols-2 gap-3">
          {cards.map((card) => (
            <Link key={card.title} href="/" className="group flex flex-col gap-2">
              <CardImage src={card.image} className="h-[84px] w-full rounded" />
              <span className="text-xxs font-semibold tracking-label text-yellow-light-1">subjudul</span>
              <span className="text-xs font-semibold transition-colors duration-200 group-hover:text-yellow-light-1">{card.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
