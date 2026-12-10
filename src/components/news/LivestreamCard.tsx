import LiveBadge from "./LiveBadge";

export default function LivestreamCard() {
  return (
    <div className="flex items-center gap-[13px]">
      <div className="flex w-[279px] flex-col gap-4">
        <div className="flex flex-col gap-2">
          <LiveBadge />
          <p className="text-lg font-semibold text-black">SE Guru Non-ASN, Akhiri Era Guru Honorer?</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="text-xxs font-semibold tracking-label text-black">SEGMEN BERIKUTNYA</p>
          <div className="flex gap-1.5">
            <div className="min-w-0 flex-1">
              <div className="mb-2 h-0.5 rounded-sm bg-live" />
              <p className="text-xxs font-semibold tracking-label text-black">
                Editorial Review: SE Guru Non-ASN, Akhiri Era Guru Honorer?
              </p>
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-2 h-0.5 rounded-sm bg-black-lighter-2" />
              <p className="text-xxs text-black">Bernus: Penipuan Jual-Beli Mobil Skema Segitiga di Jatim</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative h-[225.476px] w-[400px] shrink-0">
        <img src="/images/live.webp" alt="" className="size-full object-cover" />
        <img
          src="/images/icon-play-circle.svg"
          alt=""
          width={88}
          height={88}
          className="absolute top-[69px] left-1/2 -translate-x-1/2"
        />
      </div>
    </div>
  );
}
