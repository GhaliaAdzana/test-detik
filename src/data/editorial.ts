export const CHANNELS = ["Semua", "detikNews", "detikFinance", "detikSport", "detikTravel"] as const;

export type NewsCategory = (typeof CHANNELS)[number];

export const EDITION = "Senin, 05 Jul 2021";

export type ArticleInsert =
  | { after: number; kind: "baca" | "ad" }
  | { after: number; kind: "h2"; text: string };

export interface Article {
  id: string;
  title: string;
  deck: string;
  category: Exclude<NewsCategory, "Semua">;
  author: string;
  publishedAt: string;
  date?: string;
  section?: string;
  readTime?: string;
  image?: string;
  imageCaption?: string;
  tier?: "lead" | "feature";
  tags?: string[];
  body: string[];
  inserts?: ArticleInsert[];
  relatedIds?: string[];
  video?: { image: string; title: string; credit: string };
  home?: boolean;
}

export interface RankedStory {
  rank: string;
  articleId: string;
  title: string;
  category: Exclude<NewsCategory, "Semua">;
  views: string;
}

export interface FactCheckItem {
  id: string;
  title: string;
  meta: string;
}

const champions =
  "Gracenotelive melansr data bahwa Ronaldo sudah membukukan 100 kemenangan di Liga Champions. Catatan kemenangan pemain 33 tahun itu di kasta tertinggi kompetisi antarklub Eropa bahkan lebih banyak dibandingkan 136 dari 140 tim yang pernah ambil bagian di Liga Champions.";

export const ARTICLES: Article[] = [
  {
    id: "damkar-evakuasi-buaya-bekasi",
    title: "Damkar Butuh Waktu 2 Jam Saat Evakuasi Buaya Besar dari Sawah di Bekasi",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "4 Menit yang lalu",
    image: "/images/headline.webp",
    tier: "lead",
    home: true,
    body: [],
    relatedIds: ["buaya-bantargebang", "kapolri-nataru-bekasi"],
  },
  {
    id: "menag-potensi-radikal",
    title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    image: "/images/story-1.webp",
    tier: "feature",
    home: true,
    body: [],
  },
  {
    id: "skck-online",
    title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    image: "/images/story-2.webp",
    tier: "feature",
    home: true,
    body: [],
  },
  {
    id: "kania-bintang-pantura",
    title: "Kania 'Bintang Pantura' Tersiksa saat Intim dengan Suami",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    image: "/images/story-3.webp",
    tier: "feature",
    home: true,
    body: [],
  },
  {
    id: "jenazah-blora",
    title: "Jenazah di Blora Diantar Naik Sepeda, Kades: Itu Wasiat Almarhumah",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    image: "/images/story-4.webp",
    home: true,
    body: [],
  },
  {
    id: "jorginho-timnas-italia",
    title: "Jorginho Sebut Timnas Italia Mirip Brasil",
    deck: "",
    category: "detikSport",
    author: "detikSport",
    publishedAt: "1 Menit yang lalu",
    image: "/images/story-5.webp",
    home: true,
    body: [],
  },
  {
    id: "ppkm-darurat-jakarta",
    title: "Wajib Tahu! Daftar 63 Titik Penyekatan PPKM Darurat di Jakarta",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "20 menit yang lalu",
    image: "/images/news-1.webp",
    home: true,
    body: [],
  },
  {
    id: "bank-mandiri-komisaris",
    title: "Bank Mandiri Segarkan Komisaris, Pertebal Pengawasan di Tengah Ekspansi",
    deck: "",
    category: "detikFinance",
    author: "Tiara Aliya Azahra",
    publishedAt: "01:43 WIB",
    date: "Senin, 05 Jul 2021",
    section: "Moneter",
    home: true,
    image: "/images/article-photo.webp",
    imageCaption: "Foto: Banjir rendam 8 desa di Kabupaten Luwu, Sulsel (Muhammad Riyas/detikcom)",
    tags: ["varian corona", "mutasi corona", "varian delta", "politik 2024", "indonesia", "jakarta hari ini"],
    relatedIds: ["wali-kota-solo", "demo-polisi-bersepatu", "lawan-arus-busway", "mobil-tangki-trenggalek", "jenazah-blora", "juara-dunia-mobile-legends", "deteksi-penyekatan-ppkm", "asi-sarwendah", "skck-online"],
    video: {
      image: "/images/article-video.webp",
      title: "Jakarta Tetap Level 1, Ini Daftar Lengkap PPKM di Jawa-Bali",
      credit: "(amw/isa)",
    },
    inserts: [
      { after: 3, kind: "baca" },
      { after: 4, kind: "h2", text: "100 kemenangan di Liga Champions" },
      { after: 5, kind: "ad" },
      { after: 7, kind: "h2", text: "Catatan Kemenangan Tertinggi" },
      { after: 9, kind: "h2", text: "Langkah ke Babak 16 Besar Liga Champions" },
    ],
    body: [
      "Jakarta - Cristiano Ronaldo kembali membukukan catatan oke di Liga Champions. Catatan kemenangan pemain asal Portugal itu kini sudah menembus tiga digit.",
      "Ronaldo menjadi starter saat Juventus menjamu Valencia. Dalam pertandingan di Allianz Stadium, Rabu (28/11/2018) dinihari WIB, Bianconeri memetik kemenangan dengan sk0r akhit 1-0.",
      "Mario Mandzukic yang menjadi penentu kemenangan Juventus itu. Tim asal kota Turin itu itu memastikan langkah ke babak 16 besar Liga Champions.",
      champions,
      champions,
      '"Kalau Beta dari Afrika Selatan ditemukan pertama, ini lebih mematikan. Beberapa kasus di Jakarta dan Bali, makanya di Bali meninggal ya, di Jakarta orang dirawat 1,5 bulan ICU orang ini kemudian selamat," ucapnya.',
      champions,
      champions,
      champions,
      champions,
      champions,
    ],
  },
  {
    id: "pantai-yogyakarta",
    title: "5 Pantai Asyik di Yogyakarta dan Sekitarnya",
    deck: "",
    category: "detikTravel",
    author: "detikTravel",
    publishedAt: "10 Menit yang lalu",
    image: "/images/sidebar-thumb-3b.webp",
    body: [],
  },
  {
    id: "buaya-bantargebang",
    title: "Hiiii... Ada Buaya Besar Muncul di Tengah Sawah Bantargebang Bekasi",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "4 Menit yang lalu",
    body: [],
  },
  {
    id: "kapolri-nataru-bekasi",
    title: "Kapolri pantau Arus Nataru di Bekasi, Cek Teknologi Terbaru Korlantas Layani Masyarakat",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "4 Menit yang lalu",
    body: [],
  },
  {
    id: "wali-kota-solo",
    title: "Wali Kota Solo Kumpulkan MKKS Ingatkan Pelajar Tak Ikut Demo",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    body: [],
  },
  {
    id: "demo-polisi-bersepatu",
    title: "Demo 'Polisi Bersepatu' Masuk Masjid, Massa FPI Tutup Jalan di Makassar",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    body: [],
  },
  {
    id: "lawan-arus-busway",
    title: "Lawan Arus Busway, Gerombolan Pemotor Ngeyel Paksa Mundur TransJ",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    body: [],
  },
  {
    id: "mobil-tangki-trenggalek",
    title: "Mobil Tangki BPBD Trenggalek Terguling Saat Kirim Bantuan Air Bersih",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    body: [],
  },
  {
    id: "juara-dunia-mobile-legends",
    title: "Juara Dunia Mobile Legends, Tim Indonesia Gaet Rp 1,1 Miliar",
    deck: "",
    category: "detikSport",
    author: "detikSport",
    publishedAt: "1 Menit yang lalu",
    body: [],
  },
  {
    id: "deteksi-penyekatan-ppkm",
    title: "Cara Deteksi Penyekatan Jalan PPKM Darurat di Google Maps",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    body: [],
  },
  {
    id: "asi-sarwendah",
    title: "Soal ASI Sarwendah Diminum Anak Remaja: Ada Manfaat, Ngapain?",
    deck: "",
    category: "detikNews",
    author: "detikNews",
    publishedAt: "1 Menit yang lalu",
    body: [],
  },
];

const alias: Record<string, string> = {
  "contoh-berita": "bank-mandiri-komisaris",
};

export function findArticle(slug: string) {
  const id = alias[slug] ?? slug;
  return ARTICLES.find((article) => article.id === id);
}

export const MOST_READ: RankedStory[] = [
  { rank: "01", articleId: "menag-potensi-radikal", title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya", category: "detikNews", views: "1 Menit yang lalu" },
  { rank: "02", articleId: "skck-online", title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan", category: "detikNews", views: "1 Menit yang lalu" },
  { rank: "03", articleId: "pantai-yogyakarta", title: "5 Pantai Asyik di Yogyakarta dan Sekitarnya", category: "detikTravel", views: "10 Menit yang lalu" },
  { rank: "04", articleId: "kania-bintang-pantura", title: "Kania 'Bintang Pantura' Tersiksa saat Intim dengan Suami", category: "detikNews", views: "1 Menit yang lalu" },
  { rank: "05", articleId: "jenazah-blora", title: "Jenazah di Blora Diantar Naik Sepeda, Kades: Itu Wasiat Almarhumah", category: "detikNews", views: "1 Menit yang lalu" },
];

export const MOST_COMMENTED: RankedStory[] = [
  { rank: "2023", articleId: "menag-potensi-radikal", title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya", category: "detikNews", views: "Komentar" },
  { rank: "2023", articleId: "skck-online", title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan", category: "detikNews", views: "Komentar" },
  { rank: "2023", articleId: "pantai-yogyakarta", title: "5 Pantai Asyik di Yogyakarta dan Sekitarnya", category: "detikNews", views: "Komentar" },
];

export const FACT_CHECKS: FactCheckItem[] = [
  { id: "hoax-menag", title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya", meta: "detikNews | 1 Menit yang lalu" },
  { id: "hoax-skck", title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan", meta: "detikNews | 1 Menit yang lalu" },
  { id: "hoax-pantai", title: "5 Pantai Asyik di Yogyakarta dan Sekitarnya", meta: "detikNews | 1 Menit yang lalu" },
];

export const VIDEO_REPORT = {
  image: "/images/video-1.webp",
  title: "Editorial Review: SE Guru Non-ASN, Akhiri Era Guru Honorer?",
  kicker: "LIVE",
  caption: "Bernus: Penipuan Jual-Beli Mobil Skema Segitiga di Jatim",
};
