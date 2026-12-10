import Link from "next/link";
import AdSlot from "./AdSlot";
import TableOfContents from "./TableOfContents";

const paragraph =
  "Gracenotelive melansr data bahwa Ronaldo sudah membukukan 100 kemenangan di Liga Champions. Catatan kemenangan pemain 33 tahun itu di kasta tertinggi kompetisi antarklub Eropa bahkan lebih banyak dibandingkan 136 dari 140 tim yang pernah ambil bagian di Liga Champions.";

function BodyText({ children }: { children: React.ReactNode }) {
  return <p className="font-body text-xs text-black xl:text-body">{children}</p>;
}

export default function ArticleBody() {
  return (
    <div className="flex w-full flex-col gap-4 xl:w-[518px] xl:gap-6">
      <TableOfContents />
      <div className="flex flex-col gap-3 xl:gap-4">
        <BodyText>
          <strong>Jakarta</strong> - Cristiano Ronaldo kembali membukukan catatan oke di Liga Champions. Catatan kemenangan pemain asal Portugal itu kini sudah menembus tiga digit.
        </BodyText>
        <BodyText>
          Ronaldo menjadi starter saat Juventus menjamu Valencia. Dalam pertandingan di Allianz Stadium, Rabu (28/11/2018) dinihari WIB, Bianconeri memetik kemenangan dengan sk0r akhit 1-0.
        </BodyText>
        <BodyText>
          Mario Mandzukic yang menjadi penentu kemenangan Juventus itu. Tim asal kota Turin itu itu memastikan langkah ke babak 16 besar Liga Champions.
        </BodyText>
      </div>
      <aside className="border-l-4 border-blue py-1 pl-5">
        <p className="text-xs font-bold text-black">Baca Juga</p>
        <Link href="/berita/contoh-berita" className="mt-2 block text-sm font-bold text-blue">
          Wali Kota Solo Kumpulkan MKKS Ingatkan Pelajar Tak Ikut Demo
        </Link>
      </aside>
      <BodyText>{paragraph}</BodyText>
      <h2 id="kemenangan-100" className="scroll-mt-6 font-body text-lg font-bold text-black">
        100 kemenangan di Liga Champions
      </h2>
      <BodyText>{paragraph}</BodyText>
      <AdSlot width={300} height={250} className="mx-auto" />
      <BodyText>
        &quot;Kalau Beta dari Afrika Selatan ditemukan pertama, ini lebih mematikan. Beberapa kasus di Jakarta dan Bali, makanya di Bali meninggal ya, di Jakarta orang dirawat 1,5 bulan ICU orang ini kemudian selamat,&quot; ucapnya.
      </BodyText>
      <BodyText>{paragraph}</BodyText>
      <h2 id="catatan-tertinggi" className="scroll-mt-6 font-body text-lg font-bold text-black">
        Catatan Kemenangan Tertinggi
      </h2>
      <BodyText>{paragraph}</BodyText>
      <BodyText>{paragraph}</BodyText>
      <h2 id="babak-16" className="scroll-mt-6 font-body text-lg font-bold text-black">
        Langkah ke Babak 16 Besar Liga Champions
      </h2>
      <BodyText>{paragraph}</BodyText>
      <BodyText>{paragraph}</BodyText>
      <figure className="flex flex-col items-center gap-4">
        <div className="h-px w-full bg-white-dark-2" />
        <figcaption className="w-full font-body text-sm font-bold text-black">
          Lihat juga Video: Jakarta Tetap Level 1, Ini Daftar Lengkap PPKM di Jawa-Bali
        </figcaption>
        <img src="/images/article-video.webp" alt="" className="h-[292px] w-full object-cover" />
      </figure>
      <p className="font-body text-sm text-black">(amw/isa)</p>
    </div>
  );
}
