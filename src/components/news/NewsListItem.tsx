import Link from "next/link";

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
      <Link href={`/berita/${slug}`} className="flex items-center gap-[26px]">
        <img src={image} alt="" className="h-[161px] w-[215px] shrink-0 rounded object-cover" />
        <div className="flex w-[453px] flex-col gap-2">
          <p className="text-xxs text-orange-light-1">{channel}</p>
          <h3 className="text-lg font-medium text-black">{title}</h3>
          <p className="text-xxs text-black-lighter-3">{meta}</p>
        </div>
      </Link>
    </article>
  );
}
