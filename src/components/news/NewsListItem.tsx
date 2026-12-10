import Link from "next/link";
import CardImage from "@/components/ui/CardImage";
import { cardTitleClass } from "@/components/ui/cardTitle";

export type NewsListItemData = {
  slug: string;
  image: string;
  channel: string;
  title: string;
  meta: string;
};

export default function NewsListItem({ slug, image, channel, title, meta }: NewsListItemData) {
  return (
    <article>
      <Link href={`/berita/${slug}`} className="group flex items-start gap-3 xl:items-center xl:gap-[26px]">
        <CardImage src={image} className="size-[100px] shrink-0 rounded xl:h-[161px] xl:w-[215px]" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5 xl:w-[453px] xl:flex-none xl:gap-2">
          <p className="text-xs font-semibold text-orange-light-1 xl:text-xxs xl:font-normal">{channel}</p>
          <h3 className={`text-xs font-semibold text-black xl:text-lg xl:font-medium ${cardTitleClass}`}>{title}</h3>
          <p className="text-xxs text-black-lighter-3">{meta}</p>
        </div>
      </Link>
    </article>
  );
}
