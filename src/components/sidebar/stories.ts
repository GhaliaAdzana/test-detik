export const sidebarThumbs = [
  {
    image: "/images/sidebar-thumb-1.webp",
    title: "Menag: Potensi Radikal di RI Kecil Banget tapi Kadang Itu yang Bahaya",
    meta: "detikNews | 1 Menit yang lalu",
  },
  {
    image: "/images/sidebar-thumb-2b.webp",
    title: "SKCK Online: Cara, Syarat dan Biaya Pembuatan",
    meta: "detikNews | 1 Menit yang lalu",
  },
  {
    image: "/images/sidebar-thumb-3b.webp",
    title: "5 Pantai Asyik di Yogyakarta dan Sekitarnya",
    meta: "detikNews | 1 Menit yang lalu",
  },
];

export const sidebarComments = sidebarThumbs.map((item) => ({
  count: "2023",
  title: item.title,
}));
