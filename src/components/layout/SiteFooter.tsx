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

export default function SiteFooter() {
  return (
    <footer className="mt-10 bg-white-dark-2">
      <div className="h-[5px] bg-blue" />
      <Container className="flex gap-8 py-8">
        <div className="flex w-[244px] shrink-0 flex-col items-center gap-4">
          <img
            src="/images/logo-footer.webp"
            alt="detikcom"
            className="h-[50px] w-auto object-contain"
          />
          <p className="flex items-center gap-2 text-xxs font-semibold">
            Part Of
            <img
              src="/images/logo-network.svg"
              alt="detiknetwork"
              className="h-auto w-[95px]"
            />
          </p>
          <p className="text-xxs">Connect With Us</p>
          <ul className="flex gap-1.5">
            {socials.map((social) => (
              <li key={social.label}>
                <Link href="/" aria-label={social.label}>
                  <img src={social.src} alt="" width={32} height={32} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-center text-xxs">
            Copyright @ 2023 detikcom.
            <br />
            All right reserved
          </p>
        </div>
        {columns.map((column) => (
          <nav
            key={column.title}
            aria-label={column.title}
            className="flex flex-col gap-3"
          >
            <p className="text-xs font-semibold text-black">{column.title}</p>
            <div className="flex gap-6">
              {column.groups.map((group) => (
                <ul key={group[0]} className="flex flex-col gap-3">
                  {group.map((item) => (
                    <li key={item}>
                      <Link href="/" className="text-xxs text-black">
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
    </footer>
  );
}
