import Link from "next/link";
import CardImage from "@/components/ui/CardImage";
import { cardTitleClass } from "@/components/ui/cardTitle";

const cards = [
  {
    image: "/images/sidebar-editor-1.webp",
    title: "Tanda Ginjal Bermasalah yang Bisa Dirasakan di Perut dan Dada, Jangan Diabaikan!",
  },
  {
    image: "/images/sidebar-editor-2b.webp",
    title: "Vin Diesel Ngide soal Syuting Fast and Furious, Eh Diusir Bos Studio!",
  },
];

export default function EditorsPick() {
  return (
    <section className="overflow-hidden rounded-lg border border-blue bg-white">
      <div className="relative h-16">
        <img src="/images/sidebar-editor-header.webp" alt="" className="size-full object-cover" />
        <p className="absolute inset-0 flex items-center px-4 text-md font-extrabold tracking-[-0.9px] text-white italic">
          EDITOR&apos;S PICK
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 p-4">
        {cards.map((card) => (
          <Link key={card.title} href="/" className="group flex flex-col gap-2">
            <CardImage src={card.image} className="h-[88px] w-full rounded" />
            <span className={`line-clamp-4 text-xs font-semibold text-night-black ${cardTitleClass}`}>{card.title}</span>
          </Link>
        ))}
      </div>
      <div className="flex items-center justify-between px-4 pb-4">
        <span className="flex gap-2">
          <span className="rounded-full bg-blue/30 p-2">
            <img src="/images/icon-chevron-editor.svg" alt="" width={18} height={18} />
          </span>
          <span className="rounded-full bg-blue/30 p-2">
            <img src="/images/icon-chevron-editor.svg" alt="" width={18} height={18} className="rotate-180" />
          </span>
        </span>
        <span className="flex gap-1" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-blue" />
          <span className="size-1.5 rounded-full bg-black-lighter-4" />
          <span className="size-1.5 rounded-full bg-black-lighter-4" />
        </span>
      </div>
    </section>
  );
}
