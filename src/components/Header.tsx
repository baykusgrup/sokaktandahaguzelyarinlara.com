"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { partners } from "@/lib/content";

const links = [
  { href: "/#proje", label: "Hakkında" },
  { href: "/#hedefler", label: "Hedefler" },
  { href: "/#faaliyetler", label: "Faaliyetler" },
  { href: "/haberler", label: "Haberler" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-logos">
            {partners.map((p) => (
              <img key={p.src} src={p.src} alt={p.name} />
            ))}
          </span>
          <span className="brand-text">
            <span className="brand-title">Sokaktan Daha Güzel Yarınlara</span>
            <span className="brand-sub">Etimesgut Belediyesi</span>
          </span>
        </Link>

        <nav className="main-nav">
          <ul>
            <li>
              <a
                href="/"
                className={pathname === "/" ? "active" : ""}
              >
                Ana Sayfa
              </a>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                {l.href.startsWith("/haberler") ? (
                  <Link
                    href={l.href}
                    className={pathname?.startsWith("/haberler") ? "active" : ""}
                  >
                    {l.label}
                  </Link>
                ) : (
                  <a href={l.href}>{l.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="nav-toggle"
          aria-label="Menüyü aç/kapat"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>

      {open && (
        <nav className="mobile-nav">
          <ul>
            <li>
              <a href="/" onClick={() => setOpen(false)}>
                Ana Sayfa
              </a>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                {l.href.startsWith("/haberler") ? (
                  <Link href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </Link>
                ) : (
                  <a href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
