"use client";

import { useState } from "react";
import { IconBookmark, IconCheck, IconShare } from "./icons";

export default function ArticleToolbar() {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  function share() {
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => undefined);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={share} className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-black-lighter-5 bg-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-200 hover:border-blue hover:text-blue">
        {copied ? (
          <>
            <IconCheck className="size-3.5 text-verified" />
            Tautan Disalin
          </>
        ) : (
          <>
            <IconShare className="size-3.5" />
            Bagikan
          </>
        )}
      </button>
      <button type="button" onClick={() => setSaved((value) => !value)} className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${saved ? "border-blue bg-blue-light-5 text-blue" : "border-black-lighter-5 bg-white hover:border-blue hover:text-blue"}`}>
        <IconBookmark className="size-3.5" />
        {saved ? "Tersimpan" : "Simpan"}
      </button>
    </div>
  );
}
