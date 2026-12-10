import LiveBadge from "./LiveBadge";
import CardImage from "@/components/ui/CardImage";

const segments = [
  {
    title: "Editorial Review: SE Guru Non-ASN, Akhiri Era Guru Honorer?",
    current: true,
  },
  {
    title: "Bernus: Penipuan Jual-Beli Mobil Skema Segitiga di Jatim",
    current: false,
  },
];

export default function LivestreamCard() {
  return (
    <div className="flex flex-col gap-2 bg-white-dark-2 px-[18px] py-4 xl:flex-row xl:items-center xl:gap-[13px] xl:bg-transparent xl:p-0">
      <div className="flex items-center gap-3 xl:hidden">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <LiveBadge />
          <p className="text-xs font-semibold text-black">SE Guru Non-ASN, Akhiri Era Guru Honorer?</p>
        </div>
        <div className="group relative h-[101px] w-[135px] shrink-0">
          <CardImage src="/images/live.webp" className="absolute inset-0 rounded" />
          <img
            src="/images/icon-play-circle.svg"
            alt=""
            width={36}
            height={36}
            className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          />
        </div>
      </div>

      <div className="hidden w-[279px] flex-col gap-4 xl:flex">
        <div className="flex flex-col gap-2">
          <LiveBadge />
          <p className="text-lg font-semibold text-black">SE Guru Non-ASN, Akhiri Era Guru Honorer?</p>
        </div>
        <Schedule />
      </div>

      <div className="xl:hidden">
        <Schedule />
      </div>

      <div className="group relative hidden h-[225.476px] w-[400px] shrink-0 xl:block">
        <CardImage src="/images/live.webp" className="absolute inset-0" />
        <img
          src="/images/icon-play-circle.svg"
          alt=""
          width={88}
          height={88}
          className="absolute top-[69px] left-1/2 z-10 -translate-x-1/2"
        />
      </div>
    </div>
  );
}

function Schedule() {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xxs font-semibold tracking-label text-black">SEGMEN BERIKUTNYA</p>
      <div className="flex gap-1.5">
        {segments.map((segment) => (
          <div key={segment.title} className="min-w-0 flex-1">
            <div className="mb-2 flex items-center gap-1.5">
              <span className={`size-2 shrink-0 rounded-full ${segment.current ? "bg-live" : "bg-black-lighter-2"}`} />
              <span className={`h-0.5 flex-1 rounded-sm ${segment.current ? "bg-live" : "bg-black-lighter-2"}`} />
            </div>
            <p className={`text-xxs text-black ${segment.current ? "font-semibold tracking-label" : ""}`}>{segment.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
