import Link from "next/link";

const crumbs = [
  { label: "detikFinance", href: "/" },
  { label: "Moneter", href: "/" },
];

export default function Breadcrumb() {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1">
        {crumbs.map((crumb, index) => (
          <li key={crumb.label} className="flex items-center gap-1">
            {index > 0 && (
              <img src="/images/icon-chevron-breadcrumb.svg" alt="" width={12} height={12} />
            )}
            <Link
              href={crumb.href}
              className="text-xxs font-semibold tracking-label whitespace-nowrap text-black-lighter-3 transition-colors duration-200 hover:text-blue"
            >
              {crumb.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
