import Link from "next/link";
import CardImage from "@/components/ui/CardImage";
import LiveBadge from "@/components/news/LiveBadge";

const segments = [
  { time: "15.00", title: "Editorial Review: SE Guru Non-ASN, Akhiri Era Guru Honorer?", current: true },
  { time: "15.30", title: "Bernus: Penipuan Jual-Beli Mobil Skema Segitiga di Jatim" },
  { time: "15.30", title: "Trending Today" },
  { time: "15.30", title: "Bernus: 11 Bayi Dievakuasi dari Penampungan Ilegal di Sleman" },
];

export default function LiveWidget() {
  return (
    <section className="overflow-hidden rounded-lg bg-navy pb-6 text-white">
      <Link href="/" className="flex items-center gap-2 px-[15px] pt-4 pb-3.5 transition-opacity duration-200 hover:opacity-80">
        <LiveBadge />
        <span className="h-8 w-px bg-white/40" />
        <span className="min-w-0 flex-1 text-xs font-extrabold">SE Guru Non-ASN, Akhiri Era Guru Honorer?</span>
        <img src="/images/icon-arrow-forward.svg" alt="" width={20} height={20} />
      </Link>
      <Link href="/" className="group block">
        <CardImage src="/images/live-sidebar.webp" className="h-[188px] w-full" />
      </Link>
      <div className="mt-4 flex gap-1 px-[17px]">
        <div className="min-w-0 flex-1">
          <p className="text-schedule font-bold">SEGMEN BERIKUTNYA</p>
          <ol className="mt-4 flex max-h-40 flex-col gap-1 overflow-y-auto pl-1.5">
            {segments.map((segment, index) => (
              <li key={segment.title} className="flex gap-[26px]">
                <span className="flex w-3 shrink-0 flex-col items-center gap-1">
                  <span className={`size-3 rounded-full ${segment.current ? "bg-live" : "border-2 border-schedule-line"}`} />
                  {index < segments.length - 1 && (
                    <span className={`w-0.5 flex-1 rounded-sm ${segment.current ? "bg-live" : "bg-schedule-line"}`} />
                  )}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1 pb-4">
                  <span className="text-schedule text-black-lighter-2">{segment.time}</span>
                  <span className={`line-clamp-2 text-schedule ${segment.current ? "font-semibold" : ""}`}>{segment.title}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <span aria-hidden className="mt-9 flex w-4 justify-center self-stretch">
          <span className="h-1/2 w-1.5 rounded-sm bg-navy-bar" />
        </span>
      </div>
    </section>
  );
}
