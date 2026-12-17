"use client";

import { useState } from "react";
import { IconMessage } from "./icons";

type Comment = { id: string; author: string; time: string; text: string };

const initialComments: Comment[] = [
  {
    id: "c1",
    author: "Mbah Darmi",
    time: "16 Menit yang lalu",
    text: "turis asing yang sekarang ada di Bali... benarkah mereka memang ingin berwisata... sweeing dong",
  },
];

export default function ArticleDiscussion() {
  const [comments, setComments] = useState(initialComments);
  const [draft, setDraft] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((current) => [{ id: `c-${Date.now()}`, author: "Pembaca Terdaftar", time: "Baru saja", text }, ...current]);
    setDraft("");
  }

  return (
    <section className="mt-12 border-t border-black-lighter-5 pt-8">
      <div className="mb-5 flex items-center justify-between border-b-2 border-blue pb-3">
        <h2 className="inline-flex items-center gap-2 text-base font-bold text-blue">
          <IconMessage className="size-4" />
          Komentar Pembaca ({3 + comments.length})
        </h2>
        <span className="text-xs text-black-lighter-2">Diskusi Terbuka</span>
      </div>
      <form onSubmit={submit} className="mb-8">
        <label htmlFor="comment-box" className="mb-2 block text-xs font-semibold text-night-black">
          Tulis Komentar
        </label>
        <textarea id="comment-box" rows={3} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Tulis Komentar" className="w-full rounded-sm border border-black-lighter-5 bg-white-dark-1 px-4 py-3 text-sm text-night-black transition-colors duration-200 outline-none placeholder:text-black-lighter-2/70 focus:border-blue focus:bg-white" />
        <div className="mt-2.5 flex justify-end">
          <button type="submit" className="rounded-sm bg-orange-light-1 px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-orange">
            Kirim Komentar
          </button>
        </div>
      </form>
      <ul className="divide-y divide-black-lighter-5">
        {comments.map((comment) => (
          <li key={comment.id} className="py-4 first:pt-0">
            <div className="mb-1.5 flex items-center gap-2 text-xs">
              <span className="font-bold text-night-black">{comment.author}</span>
              <span aria-hidden="true" className="text-black-lighter-2">·</span>
              <span className="font-mono text-black-lighter-2 tabular-nums">{comment.time}</span>
            </div>
            <p className="text-sm leading-relaxed text-night-black">{comment.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
