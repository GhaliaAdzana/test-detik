"use client";

import { useState } from "react";

type ArticleActionsProps = {
  commentCount?: string;
  likeCount?: string;
  compact?: boolean;
};

export default function ArticleActions({ commentCount, likeCount, compact = false }: ArticleActionsProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className={`flex items-center ${compact ? "w-full justify-between gap-3 border-y border-black-lighter-5 py-1 xl:justify-center xl:gap-11 xl:border-0 xl:py-0" : "justify-between gap-3 border-t border-black-lighter-5 pt-6"}`}>
      <div className={`flex items-center ${compact ? "flex-1 justify-between xl:flex-none xl:gap-10" : "flex-1 justify-between px-1"}`}>
        <button type="button" onClick={() => setLiked((value) => !value)} className="flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-70" aria-pressed={liked}>
          <img src="/images/icon-like.svg" alt="" width={19} height={20} className={liked ? "opacity-100" : "opacity-70"} />
          {likeCount && <span className="text-xxs text-black-lighter-2">{liked ? "2K+" : likeCount}</span>}
        </button>
        <a href="#komentar" className="flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-70">
          <img src="/images/icon-comment.svg" alt="" width={22} height={22} />
          {commentCount && <span className="text-xxs text-black-lighter-2">{commentCount}</span>}
        </a>
        <button type="button" className="flex items-center transition-opacity duration-200 hover:opacity-70" aria-label="Bagikan">
          <img src="/images/icon-share.svg" alt="" width={19} height={20} />
        </button>
        <button type="button" onClick={() => setSaved((value) => !value)} aria-pressed={saved} aria-label="Simpan" className="transition-opacity duration-200 hover:opacity-70">
          <img src="/images/icon-bookmark.svg" alt="" width={20} height={20} className={saved ? "opacity-100" : "opacity-70"} />
        </button>
      </div>
      <a
        href="https://www.google.com/preferences/source?q=detik.com"
        className="flex h-[30px] shrink-0 items-center gap-1.5 rounded-md border border-black-lighter-3 bg-white px-2.5 transition-colors duration-200 hover:bg-white-dark-1"
      >
        <img src="/images/icon-google.svg" alt="" width={16} height={16} />
        <span className="text-[11px] text-black">Add on Google</span>
      </a>
    </div>
  );
}
