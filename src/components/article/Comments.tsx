"use client";

import { useRef, useState } from "react";

const LIMIT = 1000;

const filters = [
  { id: "terbaru", label: "Terbaru", width: "w-[93px]" },
  { id: "terpilih", label: "Terpilih", width: "w-[93px]" },
  { id: "terpopuler", label: "Terpopuler", width: "w-[93px]" },
  { id: "teramai", label: "Teramai", width: "w-[93px]" },
  { id: "disematkan", label: "Komentar yang Disematkan", width: "w-[219px]" },
] as const;

const comment = {
  name: "Mbah Darmi",
  time: "16 Menit yang lalu",
  body: "turis asing yang sekarang ada di Bali... benarkah mereka memang ingin berwisata... sweeing dong",
};

type Vote = { up: boolean; down: boolean };

export default function Comments() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("terbaru");
  const [votes, setVotes] = useState<Vote[]>(() => Array.from({ length: 6 }, () => ({ up: false, down: false })));

  function vote(index: number, key: keyof Vote) {
    setVotes((current) =>
      current.map((item, itemIndex) => {
        if (itemIndex !== index) return item;
        const next = !item[key];
        return { up: key === "up" ? next : false, down: key === "down" ? next : false };
      }),
    );
  }

  return (
    <section id="komentar" className="flex w-full flex-col gap-[43px]">
      <div className="flex min-h-[212px] w-full items-center justify-center bg-grey-light-5 px-[17px] py-2.5">
        <div className="flex w-full max-w-[660px] flex-col gap-[21px]">
          <h2 className="text-md text-black">
            <span className="font-bold">Komentar </span>
            <span className="font-semibold">(4)</span>
          </h2>
          <form
            className="flex h-[129px] w-full flex-col justify-center rounded-lg bg-white px-[19px] py-2.5 shadow-medium"
            onSubmit={(event) => {
              event.preventDefault();
              if (!draft.trim()) return;
              setDraft("");
            }}
          >
            <div className="flex w-full flex-col gap-3">
              <textarea
                ref={field}
                value={draft}
                maxLength={LIMIT}
                rows={1}
                aria-label="Tulis Komentar"
                placeholder="Tulis Komentar"
                onChange={(event) => setDraft(event.target.value)}
                className="h-[22px] w-full resize-none overflow-y-auto bg-transparent text-sm text-black outline-none placeholder:text-black"
              />
              <img src="/images/comment-divider.svg" alt="" className="h-px w-full" />
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-black">
                  <span className="font-semibold">{LIMIT - draft.length}</span>
                  {" Karakter tersisa"}
                </p>
                <button
                  type="submit"
                  className="flex h-10 w-[83px] shrink-0 items-center justify-center gap-1 rounded-lg bg-blue text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-80"
                >
                  Kirim
                  <img src="/images/icon-send.svg" alt="" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter komentar">
        {filters.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={`${item.width} shrink-0 rounded-full border px-2.5 py-2.5 text-xxs font-semibold tracking-label whitespace-nowrap transition-opacity duration-200 hover:opacity-80 ${active ? "border-blue bg-blue text-white" : "border-black-lighter-4 text-black-lighter-2"}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <ul className="flex flex-col gap-[43px]">
        {votes.map((item, index) => (
          <li key={index} className="flex items-start gap-4">
            <img src="/images/comment-avatar.webp" alt="" width={54} height={54} className="size-[54px] shrink-0 rounded-full object-cover" />
            <div className="flex min-w-0 flex-1 flex-col gap-[21px]">
              <div className="flex flex-col gap-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 flex-col gap-1">
                    <p className="text-xs font-semibold text-black">{comment.name}</p>
                    <p className="text-xxs font-semibold tracking-label text-grey">{comment.time}</p>
                  </div>
                  <button type="button" aria-label="Opsi komentar" className="shrink-0 transition-opacity duration-200 hover:opacity-70">
                    <img src="/images/icon-comment-more.svg" alt="" width={24} height={24} />
                  </button>
                </div>
                <p className="text-xxs text-black">{comment.body}</p>
              </div>
              <div className="flex items-center gap-4">
                <button type="button" aria-pressed={item.up} onClick={() => vote(index, "up")} className="flex items-center gap-1 text-xs text-black-lighter-3 transition-opacity duration-200 hover:opacity-70">
                  <img src="/images/icon-thumb-up.svg" alt="" width={24} height={24} />
                  {item.up ? 1 : 0}
                </button>
                <button type="button" aria-pressed={item.down} onClick={() => vote(index, "down")} className="flex items-center gap-1 text-xs text-black-lighter-3 transition-opacity duration-200 hover:opacity-70">
                  <img src="/images/icon-thumb-down.svg" alt="" width={24} height={24} />
                  {item.down ? 1 : 0}
                </button>
                <button type="button" onClick={() => field.current?.focus()} className="text-xs text-black-lighter-3 transition-opacity duration-200 hover:opacity-70">
                  Balas
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
