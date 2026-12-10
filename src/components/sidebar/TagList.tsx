import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";

const tags = ["virus corona", "formula e", "pembunuhan slenderman", "keris pangeran diponegoro", "bpjs kesehatan"];

const mobileTags = [
  "pilpres 2024",
  "debat pilpres 2024",
  "pilpres 2024",
  "debat pilpres 2024",
  "pilpres 2024",
  "debat pilpres 2024",
];

export default function TagList() {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-bold text-blue xl:hidden">Tag Terpopuler</h2>
      <ul className="grid grid-cols-2 gap-x-2.5 gap-y-4 xl:hidden">
        {mobileTags.map((tag, index) => (
          <li key={`${tag}-${index}`}>
            <Link href="/" className="group flex items-center gap-2 text-xs font-bold">
              <span className="text-orange transition-colors duration-200 group-hover:text-blue">#</span>
              <span className="text-black transition-colors duration-200 group-hover:text-blue">{tag}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden xl:contents">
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
      </div>
    </section>
  );
}
