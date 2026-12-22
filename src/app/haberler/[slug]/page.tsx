import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { news } from "@/lib/content";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) return { title: "Haber bulunamadı" };
  return {
    title: item.title,
    description: item.excerpt,
    openGraph: {
      title: item.title,
      description: item.excerpt,
      images: [item.cover],
    },
  };
}

export default async function HaberDetayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) notFound();

  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Ana Sayfa</Link> ›{" "}
            <Link href="/haberler">Haberler</Link> ›{" "}
            <span>{item.title}</span>
          </div>
          <h1>{item.title}</h1>
        </div>
      </div>

      <article className="news-article">
        <div className="container">
          <div className="news-body">
            {item.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <Gallery images={item.images} title={item.title} />

          <Link className="back-link" href="/haberler">
            ← Tüm Haberler
          </Link>
        </div>
      </article>
    </>
  );
}
