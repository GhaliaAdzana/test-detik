import TwoColumnLayout from "@/components/layout/TwoColumnLayout";

export function generateStaticParams() {
  return [{ slug: "contoh-berita" }];
}

export default async function NewsDetailPage({
  params,
}: PageProps<"/berita/[slug]">) {
  const { slug } = await params;

  return (
    <TwoColumnLayout>
      <article>
        <header>
          <h1>{slug}</h1>
        </header>
      </article>
    </TwoColumnLayout>
  );
}
