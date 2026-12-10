import Link from "next/link";

type SectionTitleProps = {
  title: string;
  href?: string;
  action?: string;
};

export default function SectionTitle({ title, href, action }: SectionTitleProps) {
  return (
    <div className="h-11">
      <div className="h-0.5 bg-white-dark-2" />
      <div className="flex items-end justify-between pt-3.5">
        <h2 className="text-md font-semibold text-blue">{title}</h2>
        {href && action && (
          <Link href={href} className="flex items-center gap-2 text-xxs text-black transition-colors duration-200 hover:text-blue">
            {action}
            <img src="/images/icon-chevron-right.svg" alt="" width={8} height={12} />
          </Link>
        )}
      </div>
    </div>
  );
}
