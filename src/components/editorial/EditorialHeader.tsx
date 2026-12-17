"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ARTICLES, type Article, type NewsCategory } from "@/data/editorial";
import { useCategory } from "./CategoryProvider";
import { IconArrowRight, IconChevronDown, IconClose, IconMenu, IconSearch } from "./icons";

const primary: { label: string; category: NewsCategory }[] = [
  { label: "Terbaru", category: "Semua" },
  { label: "Nasional", category: "detikNews" },
  { label: "Ekonomi", category: "detikFinance" },
  { label: "Olahraga", category: "detikSport" },
];

const extra: { label: string; category?: NewsCategory; href?: string }[] = [
  { label: "Wisata", category: "detikTravel" },
  { label: "Daerah", category: "detikNews" },
  { label: "Pilihan Editor", href: "/#pilihan-editor" },
  { label: "Terpopuler", href: "/#berita-terpopuler" },
  { label: "20Detik", href: "/#laporan-video" },
  { label: "Hoax or Not", href: "/#cek-fakta" },
  { label: "Info Iklan", href: "/#footer-info" },
];

const drawerChannels: { label: string; category: NewsCategory }[] = [
  { label: "Terbaru", category: "Semua" },
  { label: "detikNews", category: "detikNews" },
  { label: "detikFinance", category: "detikFinance" },
  { label: "detikSport", category: "detikSport" },
  { label: "detikTravel", category: "detikTravel" },
  { label: "Daerah", category: "detikNews" },
];

export default function EditorialHeader() {
  const router = useRouter();
  const { category, setCategory } = useCategory();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [auth, setAuth] = useState<"signin" | "signup" | null>(null);
  const [user, setUser] = useState<string | null>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  function selectChannel(next: NewsCategory) {
    setCategory(next);
    setMoreOpen(false);
    setDrawerOpen(false);
    router.push("/");
  }

  function selectExtra(item: (typeof extra)[number]) {
    setMoreOpen(false);
    setDrawerOpen(false);
    if (item.category) {
      selectChannel(item.category);
      return;
    }
    if (item.href) router.push(item.href);
  }

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) setMoreOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setDrawerOpen(false);
        setSearchOpen(false);
        setAuth(null);
      }
    }
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const wisataActive = category === "detikTravel";

  return (
    <header className="relative z-30 bg-white">
      <div className="mx-auto flex h-16 max-w-[1054px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Buka semua kanal menu" className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-black-lighter-5 text-blue transition-colors duration-200 hover:border-blue/40 hover:bg-blue-light-5/60">
            <IconMenu className="size-4" />
          </button>
          <Link href="/" onClick={() => setCategory("Semua")} className="shrink-0 text-2xl font-extrabold tracking-tight whitespace-nowrap">
            <span className="text-blue">detik</span>
            <span className="text-orange-light-1">news</span>
          </Link>
        </div>

        <nav aria-label="Kanal utama" className="hidden items-center gap-1.5 lg:flex">
          {primary.map((item) => {
            const active = category === item.category && !(item.category === "detikNews" && wisataActive);
            return (
              <button key={item.label} type="button" onClick={() => selectChannel(item.category)} className={`shrink-0 rounded-sm border-b-2 px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${active ? "border-blue bg-blue-light-5 text-blue" : "border-transparent text-black-lighter-2 hover:bg-white-dark-1 hover:text-blue"}`}>
                {item.label}
              </button>
            );
          })}
          <div className="relative" ref={moreRef}>
            <button type="button" aria-expanded={moreOpen} aria-haspopup="true" onClick={() => setMoreOpen((open) => !open)} className={`inline-flex shrink-0 items-center gap-1 rounded-sm border-b-2 px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${wisataActive ? "border-blue bg-blue-light-5 text-blue" : "border-transparent text-black-lighter-2 hover:bg-white-dark-1 hover:text-blue"}`}>
              <span>{wisataActive ? "Wisata" : "Lainnya"}</span>
              <IconChevronDown className={`size-3.5 transition-transform duration-150 ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            {moreOpen && (
              <div className="absolute right-0 z-40 mt-2 w-60 rounded-sm border border-black-lighter-5 bg-white py-2 shadow-lg">
                <p className="mb-1 border-b border-black-lighter-5 px-3.5 py-1.5 font-mono text-[11px] text-black-lighter-2">KANAL & LAYANAN LAINNYA</p>
                {extra.map((item) => (
                  <button key={item.label} type="button" onClick={() => selectExtra(item)} className="flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-semibold text-night-black transition-colors duration-200 hover:bg-white-dark-1 hover:text-blue">
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => setSearchOpen(true)} aria-label="Cari berita" className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-black-lighter-5 text-night-black transition-colors duration-200 hover:border-blue hover:text-blue">
            <IconSearch className="size-4" />
          </button>
          {user ? (
            <button type="button" onClick={() => setUser(null)} className="inline-flex shrink-0 items-center rounded-sm border border-black-lighter-5 px-3 py-2 text-xs font-semibold whitespace-nowrap text-black-lighter-2 transition-colors duration-200 hover:border-red hover:text-red">
              Keluar
            </button>
          ) : (
            <>
              <button type="button" onClick={() => setAuth("signin")} className="hidden shrink-0 items-center rounded-sm border border-blue/30 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-blue transition-colors duration-200 hover:bg-blue-light-5/60 sm:inline-flex">
                Masuk
              </button>
              <button type="button" onClick={() => setAuth("signup")} className="inline-flex shrink-0 items-center rounded-sm bg-orange-light-1 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors duration-200 hover:bg-orange">
                Daftar
              </button>
            </>
          )}
        </div>
      </div>
      <div className="h-[3px] w-full bg-[linear-gradient(90deg,#21409a_0%,#007cbd_70%,#ef672f_100%)]" aria-hidden="true" />
      {drawerOpen && <ChannelDrawer onClose={() => setDrawerOpen(false)} onSelect={selectChannel} onExtra={selectExtra} onSearch={() => { setDrawerOpen(false); setSearchOpen(true); }} onAuth={(mode) => { setDrawerOpen(false); setAuth(mode); }} user={user} onSignOut={() => setUser(null)} />}
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
      {auth && (
        <AuthModal
          mode={auth}
          onClose={() => setAuth(null)}
          onSuccess={(name) => {
            setUser(name);
            setAuth(null);
          }}
        />
      )}
    </header>
  );
}

function ChannelDrawer({
  onClose,
  onSelect,
  onExtra,
  onSearch,
  onAuth,
  user,
  onSignOut,
}: {
  onClose: () => void;
  onSelect: (category: NewsCategory) => void;
  onExtra: (item: (typeof extra)[number]) => void;
  onSearch: () => void;
  onAuth: (mode: "signin" | "signup") => void;
  user: string | null;
  onSignOut: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-start bg-navy/50 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-label="Menu kanal berita" onClick={onClose}>
      <div className="flex h-full w-full max-w-xs flex-col overflow-hidden border-r border-black-lighter-5 bg-white shadow-2xl sm:max-w-sm" onClick={(event) => event.stopPropagation()}>
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-black-lighter-5 px-5">
          <span className="text-xl font-extrabold tracking-tight">
            <span className="text-blue">detik</span>
            <span className="text-orange-light-1">news</span>
          </span>
          <button type="button" onClick={onClose} aria-label="Tutup menu" className="flex size-9 items-center justify-center rounded-sm text-black-lighter-2 hover:bg-white-dark-1 hover:text-night-black">
            <IconClose className="size-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="mb-2 font-mono text-[11px] text-black-lighter-2">KANAL</p>
          <ul className="mb-6 space-y-1">
            {drawerChannels.map((item) => (
              <li key={item.label}>
                <button type="button" onClick={() => onSelect(item.category)} className="flex w-full items-center justify-between rounded-sm px-2 py-2 text-left text-sm font-semibold text-night-black hover:bg-white-dark-1 hover:text-blue">
                  {item.label}
                  <IconArrowRight className="size-3.5 text-blue" />
                </button>
              </li>
            ))}
          </ul>
          <p className="mb-2 font-mono text-[11px] text-black-lighter-2">LAYANAN</p>
          <ul className="space-y-1">
            {extra.filter((item) => item.href).map((item) => (
              <li key={item.label}>
                <button type="button" onClick={() => onExtra(item)} className="w-full rounded-sm px-2 py-2 text-left text-sm font-semibold text-night-black hover:bg-white-dark-1 hover:text-blue">
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex shrink-0 gap-2 border-t border-black-lighter-5 px-5 py-4">
          <button type="button" onClick={onSearch} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-black-lighter-5 py-2 text-xs font-semibold text-night-black hover:border-blue hover:text-blue">
            <IconSearch className="size-3.5" />
            Cari
          </button>
          {user ? (
            <button type="button" onClick={onSignOut} className="flex-1 rounded-sm border border-black-lighter-5 py-2 text-xs font-semibold text-black-lighter-2 hover:border-red hover:text-red">
              Keluar
            </button>
          ) : (
            <>
              <button type="button" onClick={() => onAuth("signin")} className="flex-1 rounded-sm border border-blue/30 py-2 text-xs font-semibold text-blue">
                Masuk
              </button>
              <button type="button" onClick={() => onAuth("signup")} className="flex-1 rounded-sm bg-orange-light-1 py-2 text-xs font-semibold text-white">
                Daftar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function AuthModal({ mode, onClose, onSuccess }: { mode: "signin" | "signup"; onClose: () => void; onSuccess: (name: string) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const clean = email.trim();
    if (!clean.includes("@")) return;
    const display = mode === "signup" && name.trim() ? name.trim() : clean.split("@")[0];
    onSuccess(display);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 p-4 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="auth-title" onClick={onClose}>
      <form className="w-full max-w-md overflow-hidden rounded-sm border border-black-lighter-5 bg-white shadow-2xl" onClick={(event) => event.stopPropagation()} onSubmit={submit}>
        <div className="h-[3px] w-full bg-[linear-gradient(90deg,#21409a_0%,#007cbd_70%,#ef672f_100%)]" />
        <div className="flex items-center justify-between border-b border-black-lighter-5 px-6 py-4">
          <div>
            <p className="text-lg font-extrabold tracking-tight">
              <span className="text-blue">detik</span>
              <span className="text-orange-light-1">news</span>
            </p>
            <h2 id="auth-title" className="text-xs text-black-lighter-2">{mode === "signin" ? "Masuk ke akun pembaca" : "Buat akun pembaca"}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Tutup jendela akun" className="flex size-9 items-center justify-center rounded-sm text-black-lighter-2 hover:bg-white-dark-1">
            <IconClose className="size-4" />
          </button>
        </div>
        <div className="space-y-3 px-6 py-5">
          {mode === "signup" && (
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama" className="w-full rounded-sm border border-black-lighter-5 px-3 py-2 text-sm outline-none focus:border-blue" />
          )}
          <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className="w-full rounded-sm border border-black-lighter-5 px-3 py-2 text-sm outline-none focus:border-blue" />
          <button type="submit" className="w-full rounded-sm bg-orange-light-1 py-2.5 text-sm font-semibold text-white hover:bg-orange">
            {mode === "signin" ? "Masuk" : "Daftar"}
          </button>
        </div>
      </form>
    </div>
  );
}

function SearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? ARTICLES.filter((article) => article.title.toLowerCase().includes(trimmed) || article.deck.toLowerCase().includes(trimmed) || article.category.toLowerCase().includes(trimmed))
    : ARTICLES.filter((article) => article.home).slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-navy/50 px-4 pt-16 backdrop-blur-[2px] sm:pt-24" role="dialog" aria-modal="true" aria-label="Cari berita" onClick={onClose}>
      <div className="w-full max-w-2xl overflow-hidden rounded-sm border border-black-lighter-5 bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-black-lighter-5 px-5 py-4">
          <IconSearch className="size-5 shrink-0 text-blue" />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari judul berita" className="w-full bg-transparent text-base text-night-black outline-none placeholder:text-black-lighter-2/70" />
          <button type="button" onClick={onClose} aria-label="Tutup pencarian" className="flex size-9 shrink-0 items-center justify-center rounded-sm text-black-lighter-2 hover:bg-white-dark-1 hover:text-night-black">
            <IconClose className="size-4" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-5">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-black-lighter-2">Tidak ditemukan artikel yang cocok.</p>
          ) : (
            <ul className="divide-y divide-black-lighter-5">
              {results.map((article) => (
                <li key={article.id}>
                  <SearchResult article={article} onClose={onClose} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function SearchResult({ article, onClose }: { article: Article; onClose: () => void }) {
  return (
    <Link href={`/berita/${article.id}`} onClick={onClose} className="group flex items-start justify-between gap-4 py-3">
      <span>
        <span className="mb-1 block text-xs font-bold text-blue">{article.category}</span>
        <span className="block text-sm leading-snug font-semibold text-night-black transition-colors duration-200 group-hover:text-blue">{article.title}</span>
      </span>
      <IconArrowRight className="mt-1 size-4 shrink-0 text-blue transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}
