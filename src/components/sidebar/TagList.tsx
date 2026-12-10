import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";

const tags = ["virus corona", "formula e", "pembunuhan slenderman", "keris pangeran diponegoro", "bpjs kesehatan"];

export default function TagList() {
  return (
    <section className="flex flex-col gap-4">
      <SectionTitle title="Tag Populer" />
      <ul className="flex flex-col gap-4">
        {tags.map((tag) => (
          <li key={tag}>
            <Link href="/" className="group flex items-baseline gap-2 text-sm font-semibold">
              <span className="w-4 text-center text-black-lighter-3 transition-colors duration-200 group-hover:text-blue">#</span>
              <span className="text-black transition-colors duration-200 group-hover:text-blue">{tag}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
