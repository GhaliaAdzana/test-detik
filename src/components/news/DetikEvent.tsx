import Link from "next/link";
import CardImage from "@/components/ui/CardImage";

const events = [
  {
    title: "Bootcamp Analisis Data...",
    date: "13 Jan 2026 - 18 Feb 2026",
    image: "/images/event-card.webp",
  },
  {
    title: "Bootcamp Analisis Data...",
    date: "13 Jan 2026 - 18 Feb 2026",
    image: "/images/event-card.webp",
  },
  {
    title: "Bootcamp Analisis Data...",
    date: "13 Jan 2026 - 18 Feb 2026",
    image: "/images/event-card.webp",
  },
];

export default function DetikEvent() {
  return (
    <section className="flex flex-col items-center gap-2.5 overflow-hidden rounded-lg bg-white-dark-1 py-[22px] xl:hidden">
      <div className="flex w-full flex-col items-center gap-1 px-3 text-center">
        <img src="/images/logo-detikevent-sm.webp" alt="detikevent" width={109} height={22} className="h-[22px] w-auto" />
        <h2 className="text-lg font-bold text-orange">Bosan dengan rutinitas?</h2>
        <p className="text-[10px] font-medium tracking-[0.4px] text-blue">Saatnya Pilih Event Seru yang Cocok untukmu!</p>
      </div>
      <div className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[calc((100%-214px)/2)] px-[calc((100%-214px)/2)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {events.map((event, index) => (
          <article key={index} className="flex h-[236px] w-[214px] shrink-0 snap-center flex-col items-center gap-2.5 rounded-[10px] bg-white">
            <CardImage src={event.image} className="h-[120px] w-full rounded" />
            <div className="flex w-[202px] flex-col gap-1">
              <h3 className="text-xs font-semibold text-blue">
                <Link href="/">{event.title}</Link>
              </h3>
              <p className="flex items-center gap-1 text-xxs font-medium tracking-label text-black-light-3">
                <img src="/images/icon-calendar.svg" alt="" width={16} height={16} className="size-4 shrink-0" />
                <span className="truncate">{event.date}</span>
              </p>
            </div>
            <Link href="/" className="flex h-[37px] w-[202px] items-center justify-center rounded-lg bg-blue text-xs font-bold text-white transition-opacity duration-200 hover:opacity-80">
              Pesan Tiket
            </Link>
          </article>
        ))}
      </div>
      <Link
        href="/"
        className="flex h-8 w-[297px] max-w-[calc(100%-24px)] items-center justify-center gap-1 rounded border border-blue text-xxs font-semibold tracking-label text-blue transition-opacity duration-200 hover:opacity-80"
      >
        Tiket Lainnya
        <img src="/images/icon-arrow-event.svg" alt="" width={18} height={18} className="size-[18px]" />
      </Link>
    </section>
  );
}
