import Link from "next/link";
import { useId } from "react";

type SectionProps = {
  title: string;
  href?: string;
  children?: React.ReactNode;
};

export default function Section({ title, href, children }: SectionProps) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId}>
      <div className="mb-4 flex items-center justify-between">
        <h2 id={titleId} className="text-lg font-semibold text-black-lighter-1">
          {title}
        </h2>
        {href && (
          <Link href={href} className="text-xs font-semibold text-blue hover:underline">
            Lihat Semua
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
