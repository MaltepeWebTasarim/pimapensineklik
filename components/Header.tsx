"use client";
import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Ürünler", href: "#urunler" },
    { label: "Neden Biz", href: "#marka" },
    { label: "Nasıl Çalışır", href: "#surec" },
    { label: "Hizmet Bölgeleri", href: "#bolgeler" },
    { label: "SSS", href: "#sss" },
    { label: "İletişim", href: "#iletisim" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled ? "1px solid rgba(131,189,129,0.25)" : "1px solid transparent",
        boxShadow: scrolled ? "0 2px 20px rgba(64,78,94,0.08)" : "none",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "68px" }}>
          {/* Logo */}
          <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "38px", height: "38px", borderRadius: "10px",
              background: "linear-gradient(135deg, #83bd81, #5a9958)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="3" />
                <path d="M2 8h20M8 2v20M14 2v20M2 14h20" />
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "1.05rem", color: "#404e5e", lineHeight: 1.1 }}>
                Fenetre Systems
              </div>
              <div style={{ fontSize: "0.7rem", color: "#83bd81", fontWeight: 600, letterSpacing: "0.04em" }}>
                PİMAPEN SİNEKLİK
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: "flex", gap: "0.15rem", alignItems: "center" }} className="hidden-mobile">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} style={{
                padding: "0.45rem 0.9rem", borderRadius: "8px",
                color: "#404e5e", fontWeight: 600, fontSize: "0.88rem",
                textDecoration: "none", transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(131,189,129,0.12)";
                (e.currentTarget as HTMLAnchorElement).style.color = "#5a9958";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                (e.currentTarget as HTMLAnchorElement).style.color = "#404e5e";
              }}
              >
                {l.label}
              </a>
            ))}
            <a href="tel:+905403363873" style={{
              marginLeft: "0.5rem", background: "#83bd81", color: "#fff",
              padding: "0.5rem 1.2rem", borderRadius: "50px", fontWeight: 700,
              fontSize: "0.88rem", display: "flex", alignItems: "center", gap: "6px",
              textDecoration: "none", transition: "all 0.25s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#5a9958"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#83bd81"; }}
            >
              <Phone size={14} /> 0540 336 38 73
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "8px", color: "#404e5e", display: "none",
            }}
            className="show-mobile"
            aria-label="Menü"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: "#fff", borderTop: "1px solid rgba(131,189,129,0.2)",
          padding: "1rem 1.5rem 1.5rem",
          boxShadow: "0 10px 30px rgba(64,78,94,0.1)",
        }}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block", padding: "0.7rem 0",
                color: "#404e5e", fontWeight: 600, fontSize: "1rem",
                textDecoration: "none", borderBottom: "1px solid rgba(131,189,129,0.1)",
              }}
            >
              {l.label}
            </a>
          ))}
          <a href="tel:+905403363873" style={{
            display: "flex", alignItems: "center", gap: "8px",
            marginTop: "1rem", background: "#83bd81", color: "#fff",
            padding: "0.75rem 1.5rem", borderRadius: "50px", fontWeight: 700,
            textDecoration: "none", justifyContent: "center",
          }}>
            <Phone size={16} /> 0540 336 38 73
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  );
}
