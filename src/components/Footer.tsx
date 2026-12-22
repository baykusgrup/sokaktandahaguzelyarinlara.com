import { fundingNote, partners } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-logos">
          {partners.map((p) => (
            <img key={p.src} src={p.src} alt={p.name} />
          ))}
        </div>
        <p className="footer-note">{fundingNote}</p>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Sokaktan Daha Güzel Yarınlara Projesi —
          Etimesgut Belediyesi
        </div>
      </div>
    </footer>
  );
}
