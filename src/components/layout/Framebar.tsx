import Container from "./Container";

export default function Framebar() {
  return (
    <div className="hidden bg-white shadow-medium xl:block">
      <Container className="flex h-[46px] items-center">
        <div className="flex items-center gap-4">
          <button type="button" className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-70">
            <span className="rounded-full bg-blue p-1">
              <img src="/images/icon-menu.svg" alt="" width={12} height={12} />
            </span>
            <span className="text-xxs font-semibold tracking-label text-black-lighter-1">MENU</span>
          </button>
          <span className="h-[46px] w-px bg-black-lighter-5" />
        </div>

        <form action="/search" role="search" className="mx-auto">
          <label htmlFor="search" className="sr-only">
            Cari Berita
          </label>
          <div className="relative h-[34px] w-[380px]">
            <input
              id="search"
              name="q"
              type="search"
              placeholder="Cari Berita"
              className="size-full rounded-2xl border border-white-dark-2 bg-white pr-9 pl-[11px] text-xs text-black outline-none placeholder:text-black-lighter-4"
            />
            <img
              src="/images/icon-search.svg"
              alt=""
              width={18}
              height={18}
              className="absolute top-[7px] right-[11px]"
            />
          </div>
        </form>

        <div className="flex items-center gap-4">
          <span className="h-[46px] w-px bg-black-lighter-5" />
          <a
            href="https://id.detik.com"
            className="rounded-2xl bg-blue px-4 py-1 text-xxs font-semibold tracking-label text-white transition-opacity duration-200 hover:opacity-80"
          >
            Daftar detikID
          </a>
          <a
            href="https://id.detik.com"
            className="rounded-2xl border border-blue px-4 py-1 text-xxs font-semibold tracking-label text-blue transition-colors duration-200 hover:bg-blue hover:text-white"
          >
            Masuk
          </a>
        </div>
      </Container>
    </div>
  );
}
