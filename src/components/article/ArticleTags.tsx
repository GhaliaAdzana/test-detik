import Link from "next/link";

const tags = ["varian corona", "mutasi corona", "varian delta", "politik 2024", "indonesia", "jakarta hari ini"];

export default function ArticleTags() {
  return (
    <ul className="flex flex-wrap gap-3">
      {tags.map((tag) => (
        <li key={tag}>
          <Link href="/" className="block rounded bg-white-dark-2 px-3 py-2 text-xs font-semibold text-black transition-colors duration-200 hover:text-blue">
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
