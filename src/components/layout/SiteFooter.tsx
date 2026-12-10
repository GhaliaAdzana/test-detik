import Link from "next/link";
import Container from "./Container";

const columns = [
  {
    title: "Kategori",
    groups: [
      [
        "detikNews",
        "detikEdukasi",
        "detikFinance",
        "detikInet",
        "detikHot",
        "detikSport",
        "Sepakbola",
        "detikOto",
        "detikProperti",
      ],
      [
        "detikTravel",
        "detikFood",
        "detikHealth",
        "Wolipop",
        "detikX",
        "20detik",
        "detikFoto",
        "detikHikmah",
      ],
    ],
  },
  {
    title: "Layanan",
    groups: [
      [
        "berbuatbaik.id",
        "Pasangmata",
        "Forum",
        "Adsmart",
        "detikEvent",
        "Trans Snow World",
        "Trans Studio",
      ],
    ],
  },
  {
    title: "Informasi",
    groups: [
      [
        "Redaksi",
        "Pedoman Media Siber",
        "Karir",
        "Kotak Pos",
        "Media Partner",
        "Info Iklan",
        "Privacy Policy",
        "Disclaimer",
      ],
    ],
  },
  {
    title: "Jaringan Media",
    groups: [
      [
        "CNN Indonesia",
        "CNBC Indonesia",
        "Haibunda",
        "Insertlive",
        "Beautynesia",
        "Female Daily",
        "CXO Media",
      ],
    ],
  },
];

const socials = [
  { src: "/images/socmed-whatsapp.svg", label: "WhatsApp" },
  { src: "/images/socmed-facebook.svg", label: "Facebook" },
  { src: "/images/socmed-x.svg", label: "X" },
  { src: "/images/socmed-instagram.svg", label: "Instagram" },
  { src: "/images/socmed-linkedin.svg", label: "LinkedIn" },
  { src: "/images/socmed-youtube.svg", label: "YouTube" },
  { src: "/images/socmed-tiktok.svg", label: "TikTok" },
];

const stores = [
  { src: "/images/store-google.webp", alt: "Google Play", width: 98, height: 34 },
  { src: "/images/store-apple.webp", alt: "App Store", width: 98, height: 34 },
  { src: "/images/store-huawei.webp", alt: "AppGallery", width: 113, height: 34 },
];

const mobileLinks = [
  ["Redaksi", "Pedoman Media Siber", "Karir", "Kotak Pos"],
  ["Info Iklan", "Privacy Policy", "Disclaimer"],
];

function BrandMark({ logoClassName, partClassName }: { logoClassName: string; partClassName: string }) {
  return (
    <>
      <img src="/images/logo-footer.webp" alt="detikcom" className={logoClassName} />
      <p className={`flex items-center gap-2 ${partClassName}`}>
        Part Of
        <img src="/images/logo-network.svg" alt="detiknetwork" className="h-5 w-[95px]" />
      </p>
    </>
  );
}

function SocialLinks({ size }: { size: number }) {
  return (
    <ul className="flex justify-center gap-1.5">
      {socials.map((social) => (
        <li key={social.label}>
          <Link href="/" aria-label={social.label} className="inline-block transition-opacity duration-200 hover:opacity-80">
            <img src={social.src} alt="" width={size} height={size} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SiteFooter() {
  return (
    <footer className="mt-10 bg-white-dark-2">
      <div className="h-[5px] bg-blue" />
      <div className="flex flex-col items-center gap-6 px-[18px] py-8 text-center md:px-8 xl:hidden">
        <div className="flex flex-col items-center gap-2">
          <BrandMark logoClassName="h-[35px] w-auto object-contain" partClassName="text-[10px] font-semibold leading-4 text-black-lighter-2" />
        </div>
        <nav aria-label="Informasi" className="flex flex-col items-center gap-[5px]">
          {mobileLinks.map((row) => (
            <ul key={row[0]} className="flex flex-wrap items-center justify-center gap-x-[3px] gap-y-1">
              {row.map((item, index) => (
                <li key={item} className="flex items-center gap-[3px]">
                  {index > 0 ? <span className="size-0.5 rounded-full bg-black-lighter-2" aria-hidden="true" /> : null}
                  <Link href="/" className="text-xxs font-medium tracking-label whitespace-nowrap text-black-lighter-2 transition-colors duration-200 hover:text-blue">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>
        <SocialLinks size={28} />
        <div className="flex flex-col items-center gap-4">
          <p className="text-xxs font-medium tracking-label text-black-lighter-2">Download aplikasi detikcom</p>
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {stores.map((store) => (
              <li key={store.alt}>
                <Link href="/" className="inline-block transition-opacity duration-200 hover:opacity-80">
                  <img src={store.src} alt={store.alt} width={store.width} height={store.height} className="h-[34px] w-auto" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-xxs font-medium tracking-label text-black-lighter-2">
            Copyright @ 2026 detikcom, All right reserved
          </p>
        </div>
      </div>
      <div className="hidden xl:block">
        <Container className="flex flex-row gap-8 py-8">
          <div className="flex w-[244px] shrink-0 flex-col items-center gap-4 text-center">
            <BrandMark logoClassName="h-[50px] w-auto object-contain" partClassName="text-xxs font-semibold" />
            <p className="text-xxs">Connect With Us</p>
            <SocialLinks size={32} />
            <p className="text-xxs">
              Copyright @ 2023 detikcom.
              <br />
              All right reserved
            </p>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-black">{column.title}</p>
              <div className="flex gap-6">
                {column.groups.map((group) => (
                  <ul key={group[0]} className="flex flex-col gap-3">
                    {group.map((item) => (
                      <li key={item}>
                        <Link href="/" className="text-xxs text-black transition-colors duration-200 hover:text-blue">
                          {item}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </nav>
          ))}
        </Container>
      </div>
    </footer>
  );
}
