import Link from "next/link";
import Slider from "@/components/Slider";
import {
  activities,
  galleryImages,
  goals,
  heroImages,
  news,
  press,
  projectDefinition,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-eyebrow">
              Ankara Kalkınma Ajansı Destekli Sosyal Kalkınma Projesi
            </span>
            <h1>
              Sokaktan <em>Daha Güzel</em> Yarınlar
            </h1>
            <p>
              Sokakta çalışan çocukları okulla, gençleri mesleki eğitimle,
              kadınları istihdamla buluşturuyoruz. Eğitim, kültür ve bilim
              tırımızla 12 mahalleye ulaşıyor; eğitimle daha güzel yarınlar
              inşa ediyoruz.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#proje">
                Projeyi Tanıyın
              </a>
              <Link className="btn btn-ghost" href="/haberler">
                Haberler
              </Link>
            </div>
          </div>
          <div className="hero-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImages[0]}
              alt="Sokaktan Daha Güzel Yarınlara projesinden bir kare"
            />
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>50</strong>
                <span>Çocuk</span>
              </div>
              <div className="hero-stat">
                <strong>30</strong>
                <span>Genç</span>
              </div>
              <div className="hero-stat">
                <strong>30</strong>
                <span>Kadın</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slider */}
      <section className="section" id="kareler">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">Galeri</span>
            <h2>Projemizden Kareler</h2>
          </div>
          <Slider images={galleryImages} />
        </div>
      </section>

      {/* Project definition */}
      <section className="section section-alt" id="proje">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">Proje Tanımı</span>
            <h2>Amacımız</h2>
          </div>
          <p className="definition-text">{projectDefinition}</p>
        </div>
      </section>

      {/* Goals */}
      <section className="section" id="hedefler">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">Özel Amaçlar</span>
            <h2>Kimler İçin Çalışıyoruz?</h2>
          </div>
          <div className="goal-grid">
            {goals.map((g) => (
              <div className="goal-card" key={g.who}>
                <div className="goal-count">{g.count}</div>
                <span className="goal-who">{g.who}</span>
                <p>{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="section section-alt" id="faaliyetler">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">Faaliyetlerimiz</span>
            <h2>Projede Neler Yaptık?</h2>
          </div>
          <ul className="activity-grid">
            {activities.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* News preview */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Haberler</span>
            <h2>Projeden Gelişmeler</h2>
          </div>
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
        </div>
      </section>

      {/* Press */}
      <section className="section section-alt" id="basinda">
        <div className="container">
          <div className="section-head center">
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
