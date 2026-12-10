import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import { sidebarComments } from "./stories";

type CommentItem = {
  count: string;
  title: string;
};

type CommentListProps = {
  title?: string;
  items?: CommentItem[];
};

export default function CommentList({ title = "Komentar Terbanyak", items = sidebarComments }: CommentListProps) {
  return (
    <section className="flex flex-col gap-4">
      <SectionTitle title={title} />
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.title}>
            <Link href="/berita/contoh-berita" className="group flex items-start gap-3">
              <span className="flex w-16 shrink-0 flex-col items-center gap-1 text-center">
                <span className="text-sm font-semibold text-orange-light-1">{item.count}</span>
                <span className="text-xxs text-black-lighter-3">Komentar</span>
              </span>
              <span className="min-w-0 flex-1 text-sm font-medium text-black transition-colors duration-200 group-hover:text-blue">{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
