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

const mobileTopics = ["Pemilu 2024", "The Matchmaker"];

function MobileHeader() {
  return (
    <div className="xl:hidden">
      <div className="bg-white shadow-[0_2px_4px_rgb(0_0_0/0.08)]">
        <div className="flex h-[52px] items-center gap-2 px-[18px]">
          <button type="button" aria-label="Menu" className="shrink-0 transition-opacity duration-200 hover:opacity-70">
            <img src="/images/icon-menu-mobile.svg" alt="" width={23} height={23} />
          </button>
          <Link href="/" className="min-w-0">
            <img src="/images/logo-detikcom.webp" alt="detikcom" className="h-8 w-auto" />
          </Link>
          <div className="ml-auto flex shrink-0 items-center gap-4">
            <Link href="/search" aria-label="Cari Berita" className="transition-opacity duration-200 hover:opacity-70">
              <img src="/images/icon-search-mobile.svg" alt="" width={24} height={24} />
            </Link>
            <Link href="/" aria-label="Live" className="transition-opacity duration-200 hover:opacity-70">
              <img src="/images/icon-live.svg" alt="" width={24} height={24} />
            </Link>
          </div>
        </div>
        <div className="relative">
          <nav aria-label="Kanal" className="flex gap-4 overflow-x-auto px-[18px] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {channels.map((channel) => (
              <Link key={channel} href="/" className="shrink-0 text-xxs font-bold tracking-label text-black transition-colors duration-200 hover:text-green-light-3">
                {channel}
              </Link>
            ))}
          </nav>
          <span className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white" />
        </div>
      </div>
      <div className="flex flex-wrap gap-2 px-[18px] pt-3">
        {mobileTopics.map((topic) => (
          <Link
            key={topic}
            href="/"
            className="inline-flex items-start gap-px rounded bg-white-dark-1 px-2 py-1.5 text-xxs font-semibold tracking-label text-black transition-colors duration-200 hover:text-green-light-3"
          >
            {topic}
            <span className="size-1 rounded-full bg-red-light-1" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function SiteHeader() {
  return (
    <header>
      <MobileHeader />
      <div className="hidden xl:block">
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
                className={`px-1.5 py-3 text-xs font-bold whitespace-nowrap text-white transition-colors duration-200 hover:text-green-light-3 ${index === 0 ? "pl-4" : ""}`}
              >
                {channel}
              </Link>
            ))}
            <button type="button" className="flex items-center gap-1.5 px-2 py-3 text-xs font-bold text-yellow transition-colors duration-200 hover:text-green-light-3">
              Daerah
              <img src="/images/icon-chevron-down.svg" alt="" width={12} height={12} />
            </button>
          </nav>
          <nav aria-label="Kanal lainnya" className="flex h-11 items-center bg-white-dark-2">
            <Link href="/" className="flex items-start gap-px p-3 text-xs font-bold text-green-light-3 transition-opacity duration-200 hover:opacity-80">
              Adsmart
              <span className="size-1 rounded-full bg-red-light-1" />
            </Link>
            {subChannels.map((channel) => (
              <Link key={channel} href="/" className="p-3 text-xs font-bold text-black transition-colors duration-200 hover:text-green-light-3">
                {channel}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
      </div>
    </header>
  );
}
