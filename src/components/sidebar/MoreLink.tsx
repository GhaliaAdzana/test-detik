import Link from "next/link";

type MoreLinkProps = {
  href?: string;
  children: React.ReactNode;
  tone?: "fill" | "ghost" | "primary" | "muted";
};

const tones = {
  fill: "gap-3 bg-white-dark-1 px-4 py-2 text-xs font-semibold text-orange-light-1",
  ghost: "gap-2 bg-white-dark-1 px-2 py-1 text-xxs font-semibold tracking-label text-orange-light-1",
  muted: "gap-2 bg-black-lighter-5 px-2 py-1 text-xxs font-semibold tracking-label text-orange-light-2",
  primary: "gap-2 bg-orange-light-1 px-2 py-1 text-xxs font-semibold tracking-label text-white",
};

export default function MoreLink({ href = "/", children, tone = "fill" }: MoreLinkProps) {
  return (
    <Link href={href} className={`inline-flex items-center rounded transition-opacity duration-200 hover:opacity-80 ${tones[tone]}`}>
      {children}
      {tone === "primary" ? (
        <img src="/images/icon-arrow-white.svg" alt="" width={12} height={10} />
      ) : (
        <img src="/images/icon-chevron-right.svg" alt="" width={8} height={12} />
      )}
    </Link>
  );
}
