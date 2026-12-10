import Link from "next/link";
import Container from "./Container";

const channels = [
  "detikNews",
  "detikFinance",
  "detikHot",
  "detikInet",
  "detikSport",
  "detikOto",
  "detikTravel",
  "detikFood",
  "detikHealth",
  "Wolipop",
  "20Detik",
];

const subChannels = ["Terpopuler", "Hoax or Not", "Suara Pembaca"];

export default function SiteHeader() {
  return (
    <header>
      <Container className="flex flex-col items-center gap-4 pt-6">
        <div className="flex h-[90px] w-full items-center justify-between">
          <Link href="/" className="block w-[284px]">
            <img src="/images/logo-detikcom.webp" alt="detikcom" className="h-[57px] w-auto" />
          </Link>
          <div className="relative h-[90px] w-[728px] shrink-0 overflow-hidden">
            <img src="/images/ad-leaderboard.webp" alt="" className="size-full object-cover" />
            <p className="absolute right-2 bottom-1 bg-white px-1 text-[14px] leading-[18px] text-black">
              <span className="font-bold">LEADERBOARD</span>{" "}
              <span>728x90px</span>
            </p>
          </div>
        </div>

        <div className="w-full overflow-hidden rounded">
          <nav aria-label="Kanal" className="flex h-11 items-center bg-cover" style={{ backgroundImage: "url(/images/nav-gradient.webp)" }}>
            {channels.map((channel, index) => (
              <Link
                key={channel}
                href="/"
                className={`px-1.5 py-3 text-xs font-bold whitespace-nowrap text-white ${index === 0 ? "pl-4" : ""}`}
              >
                {channel}
              </Link>
            ))}
            <button type="button" className="flex items-center gap-1.5 px-2 py-3 text-xs font-bold text-yellow">
              Daerah
              <img src="/images/icon-chevron-down.svg" alt="" width={12} height={12} />
            </button>
          </nav>
          <nav aria-label="Kanal lainnya" className="flex h-11 items-center bg-white-dark-2">
            <Link href="/" className="flex items-start gap-px p-3 text-xs font-bold text-green-light-3">
              Adsmart
              <span className="size-1 rounded-full bg-red-light-1" />
            </Link>
            {subChannels.map((channel) => (
              <Link key={channel} href="/" className="p-3 text-xs font-bold text-black">
                {channel}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </header>
  );
}
