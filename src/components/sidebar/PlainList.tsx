import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import MoreLink from "./MoreLink";

type PlainItem = {
  title: string;
  meta: string;
  byline?: string;
};

type PlainListProps = {
  title: string;
  items: PlainItem[];
  action: string;
  intro?: { text: string; button: string };
};

export default function PlainList({ title, items, action, intro }: PlainListProps) {
  return (
    <section className="flex flex-col items-center gap-4">
      <div className="w-full">
        <SectionTitle title={title} />
      </div>
      {intro ? (
        <div className="flex w-full flex-col items-start gap-4 rounded bg-blue-light-5 p-4">
          <p className="text-xxs text-black">{intro.text}</p>
          <MoreLink tone="primary">{intro.button}</MoreLink>
        </div>
      ) : null}
      <ul className="flex w-full flex-col gap-3">
        {items.map((item) => (
          <li key={`${item.title}-${item.meta}`}>
            <Link href="/berita/contoh-berita" className="group flex flex-col gap-1">
              <span className="text-xs text-black transition-colors duration-200 group-hover:text-blue">{item.title}</span>
              {item.byline ? <span className="text-xxs text-black">{item.byline}</span> : null}
              <span className="text-xxs text-black-lighter-3">{item.meta}</span>
            </Link>
          </li>
        ))}
      </ul>
      <MoreLink tone="ghost">{action}</MoreLink>
    </section>
  );
}
