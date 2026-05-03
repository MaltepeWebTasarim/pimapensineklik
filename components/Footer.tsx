"use client";
export default function Footer() {
  const year = new Date().getFullYear();

  const productLinks = [
    { name: "Sineklik", href: "#sineklik" },
    { name: "Plise Sineklik", href: "#plise-sineklik" },
    { name: "Plise Perde", href: "#plise-perde" },
    { name: "Jaluzi Perde", href: "#jaluzi-perde" },
    { name: "Düet Perde", href: "#duet-perde" },
    { name: "Honeycomb Perde", href: "#honeycomb-perde" },
    { name: "Zip Perde", href: "#zip-perde" },
  ];

  const infoLinks = [
    { name: "Neden Biz", href: "#marka" },
    { name: "Nasıl Çalışır", href: "#surec" },
    { name: "Uygulama Örnekleri", href: "#uygulamalar" },
    { name: "Güven Kanıtları", href: "#guven" },
    { name: "Hizmet Bölgeleri", href: "#bolgeler" },
    { name: "Malzeme Kalitesi", href: "#malzeme" },
    { name: "SSS", href: "#sss" },
  ];

  const socialLinks = [
    { name: "Facebook", href: "https://www.facebook.com/FenetreSystems/", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    )},
    { name: "Instagram", href: "https://www.instagram.com/fenetresystems/", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    )},
    { name: "Twitter/X", href: "https://x.com/FenetreSystems", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )},
    { name: "LinkedIn", href: "https://www.linkedin.com/company/fenetresystems/", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
      </svg>
    )},
    { name: "Pinterest", href: "https://tr.pinterest.com/fenetresystems/", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    )},
    { name: "YouTube", href: "https://www.youtube.com/@FenetreSystems", icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    )},
  ];

  return (
    <footer style={{ background: "#1e2830", color: "#fff" }}>
      {/* Ana footer */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "4rem 1.5rem 2rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "2.5rem",
        }} className="footer-grid">

          {/* Logo ve açıklama */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.2rem" }}>
              <div style={{
                width: "40px", height: "40px", borderRadius: "10px",
                background: "linear-gradient(135deg, #83bd81, #5a9958)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
                  <rect x="2" y="2" width="20" height="20" rx="3" />
                  <path d="M2 8h20M8 2v20M14 2v20M2 14h20" />
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: "1rem", color: "#fff", lineHeight: 1.1 }}>Fenetre Systems</div>
                <div style={{ fontSize: "0.68rem", color: "#83bd81", fontWeight: 600, letterSpacing: "0.04em" }}>PİMAPEN SİNEKLİK</div>
              </div>
            </div>

            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.87rem", lineHeight: 1.75, marginBottom: "1.2rem" }}>
              Gebze–Kocaeli merkezli üretim tesisimizden Türkiye'nin 81 iline ve Avrupa'nın 36 ülkesine
              montaj dahil{" "}
              <a href="/" style={{ color: "#83bd81", fontWeight: 700, textDecoration: "none" }}>sineklik</a>,{" "}
              <a href="#plise-perde" style={{ color: "#83bd81", fontWeight: 700, textDecoration: "none" }}>plise perde</a> ve
              güneş kontrol sistemleri tedarik ediyoruz.
            </p>

            {/* Sosyal medya */}
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              {socialLinks.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.name}
                  style={{
                    width: "36px", height: "36px",
                    background: "rgba(255,255,255,0.08)",
                    borderRadius: "8px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#83bd81";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.7)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Ürünler */}
          <div>
            <h4 style={{ fontSize: "0.85rem", fontWeight: 800, color: "#83bd81", letterSpacing: "0.06em", marginBottom: "1rem" }}>
              ÜRÜNLERİMİZ
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {productLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} style={{
                    color: "rgba(255,255,255,0.65)", fontSize: "0.87rem", textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#83bd81"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.65)"; }}
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Bilgi */}
          <div>
            <h4 style={{ fontSize: "0.85rem", fontWeight: 800, color: "#83bd81", letterSpacing: "0.06em", marginBottom: "1rem" }}>
              BİLGİ
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {infoLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} style={{
                    color: "rgba(255,255,255,0.65)", fontSize: "0.87rem", textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#83bd81"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.65)"; }}
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4 style={{ fontSize: "0.85rem", fontWeight: 800, color: "#83bd81", letterSpacing: "0.06em", marginBottom: "1rem" }}>
              İLETİŞİM
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a href="tel:+905403363873" style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.87rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
                +90 540 336 38 73
              </a>
              <a href="https://wa.me/905403363873" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.87rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                WhatsApp
              </a>
              <a href="mailto:info@fenetresystems.com" style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.87rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                info@fenetresystems.com
              </a>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", lineHeight: 1.5, marginTop: "0.25rem" }}>
                📍 Cumhuriyet Mah. 2233 Sok.<br />No:4/A Gebze / Kocaeli
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Alt bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{
          maxWidth: "1280px", margin: "0 auto", padding: "1.2rem 1.5rem",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: "0.75rem",
        }}>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.8rem" }}>
            © {year} pimapensineklik.com.tr — Tüm hakları saklıdır.
          </p>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.8rem" }}>
            Bir{" "}
            <a
              href="https://www.fenetresystems.com"
              target="_blank"
              rel="dofollow noopener"
              style={{ color: "#83bd81", textDecoration: "none", fontWeight: 700 }}
            >
              Fenetre Systems
            </a>{" "}
            markasıdır.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
