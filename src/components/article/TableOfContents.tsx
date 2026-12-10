"use client";

import { useState } from "react";

const items = [
  {
    href: "#kemenangan-100",
    label: "100 kemenangan di Liga Champions",
    children: ["Kemenangan di Kasta Tertinggi Kompetisi", "Ronaldo Menjadi Starter Saat Juventus Menjamu Valenci"],
  },
  { href: "#catatan-tertinggi", label: "Catatan Kemenangan Tertinggi" },
  { href: "#babak-16", label: "Langkah ke Babak 16 Besar Liga Champions" },
];

export default function TableOfContents() {
  const [open, setOpen] = useState(true);

  return (
    <nav aria-label="Daftar Isi" className="w-full rounded border border-black-lighter-4 bg-white-dark-1 p-4 xl:w-[518px]">
      <button type="button" onClick={() => setOpen((value) => !value)} className="flex w-full items-center justify-between" aria-expanded={open}>
        <span className="font-body text-xs font-bold text-black xl:text-body">Daftar Isi</span>
        <img src="/images/icon-chevron-up.svg" alt="" width={24} height={24} className={open ? "" : "rotate-180"} />
      </button>
      {open && (
        <ul className="mt-4 flex flex-col gap-1 font-body text-xs text-blue xl:mt-5 xl:text-body">
          {items.map((item) => (
            <li key={item.href} className="flex items-start">
              <span className="w-6 text-center text-black">•</span>
              <div>
                <a href={item.href} className="leading-5 xl:leading-[27px]">
                  {item.label}
                </a>
                {item.children && (
                  <ol className="list-decimal pl-7">
                    {item.children.map((child) => (
                      <li key={child} className="leading-5 xl:leading-[27px]">
                        {child}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
