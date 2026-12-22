import Link from "next/link";
import type { Metadata } from "next";
import { news, press } from "@/lib/content";

export const metadata: Metadata = {
  title: "Haberler",
  description:
    "Sokaktan Daha Güzel Yarınlara projesinden haberler ve basın yansımaları.",
};

export default function HaberlerPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Ana Sayfa</Link> › <span>Haberler</span>
          </div>
          <h1>Haberler</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="news-grid">
            {news.map((n) => (
              <Link className="news-card" href={`/haberler/${n.slug}`} key={n.slug}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.cover} alt={n.title} loading="lazy" />
                <div className="news-card-body">
                  <h3>{n.title}</h3>
                  <p>{n.excerpt}</p>
                  <span className="news-card-link">Devamını oku →</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="section-head" style={{ marginTop: 64 }}>
            <span className="kicker">Basında Biz</span>
            <h2>Haberlerimiz Basında</h2>
          </div>
          <div className="press-grid">
            {press.map((p) => (
              <a
                className="press-card"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                key={p.url}
              >
                <span className="press-source">{p.source}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="ext">Haberi oku ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
