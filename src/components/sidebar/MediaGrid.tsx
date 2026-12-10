import Link from "next/link";
import CardImage from "@/components/ui/CardImage";
import { cardTitleClass } from "@/components/ui/cardTitle";
import SectionTitle from "@/components/ui/SectionTitle";
import MoreLink from "./MoreLink";

type MediaCard = {
  image: string;
  title: string;
  channel?: string;
  badge: string;
};

type MediaGridProps = {
  title: string;
  items: MediaCard[];
  icon: "camera" | "play";
};

export default function MediaGrid({ title, items, icon }: MediaGridProps) {
  return (
    <section className="flex flex-col items-center gap-4">
      <div className="w-full">
        <SectionTitle title={title} />
      </div>
      <ul className="grid w-full grid-cols-2 gap-x-[26px] gap-y-4">
        {items.map((item, index) => (
          <li key={`${item.title}-${index}`}>
            <Link href="/berita/contoh-berita" className="group flex flex-col gap-2">
              <span className="relative block h-[87px]">
                <CardImage src={item.image} className="absolute inset-0 rounded" />
                <span className="absolute top-1 right-1 z-10 flex items-center gap-1 rounded bg-black/50 px-1 py-0.5 text-xxs text-white">
                  <img
                    src={icon === "camera" ? "/images/icon-camera-bg.svg" : "/images/icon-play-bg.svg"}
                    alt=""
                    width={16}
                    height={16}
                  />
                  {item.badge}
                </span>
              </span>
              {item.channel ? (
                <span className="text-xxs font-semibold tracking-label text-orange-light-1">{item.channel}</span>
              ) : null}
              <span className={`text-xs font-semibold text-black ${cardTitleClass}`}>{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <MoreLink>Lihat Selengkapnya</MoreLink>
    </section>
  );
}
