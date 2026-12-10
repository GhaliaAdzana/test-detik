import Link from "next/link";
import CardImage from "@/components/ui/CardImage";
import { cardTitleClass } from "@/components/ui/cardTitle";
import SectionTitle from "@/components/ui/SectionTitle";
import MoreLink from "./MoreLink";
import { sidebarThumbs } from "./stories";

type Intro = { text: string; button: string };

export type ThumbItem = {
  image: string;
  title: string;
  meta: string;
};

type ThumbListProps = {
  title?: string;
  logo?: { src: string; alt: string; width: number; height: number };
  items?: ThumbItem[];
  action?: string;
  actionTone?: "ghost" | "primary" | "muted" | "fill";
  square?: boolean;
  intro?: Intro;
};

export default function ThumbList({
  title,
  logo,
  items = sidebarThumbs,
  action,
  actionTone = "ghost",
  square = false,
  intro,
}: ThumbListProps) {
  return (
    <section className="flex flex-col items-center gap-4">
      <div className="w-full">
        {title ? <SectionTitle title={title} /> : null}
        {logo ? (
          <div className="flex flex-col gap-4">
            <div className="h-0.5 bg-white-dark-2" />
            <img
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="self-start"
              style={{ height: logo.height, width: "auto" }}
            />
          </div>
        ) : null}
      </div>
      {intro ? (
        <div className="flex w-full flex-col items-start gap-4 rounded bg-blue-light-5 p-4">
          <p className="text-xxs text-black">{intro.text}</p>
          <MoreLink tone="primary">{intro.button}</MoreLink>
        </div>
      ) : null}
      <ul className="flex w-full flex-col gap-4">
        {items.map((item, index) => (
          <li key={`${item.title}-${index}`}>
            <Link href="/berita/contoh-berita" className="group flex items-start gap-4">
              <CardImage src={item.image} className={`shrink-0 rounded ${square ? "size-[100px]" : "h-[75px] w-[100px]"}`} />
              <span className="flex min-w-0 flex-1 flex-col gap-2">
                <span className={`text-xs text-black ${square ? "font-medium" : ""} ${cardTitleClass}`}>{item.title}</span>
                <span className={`text-xxs ${square ? "text-black" : "text-black-lighter-3"}`}>{item.meta}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {action ? <MoreLink tone={actionTone}>{action}</MoreLink> : null}
    </section>
  );
}
