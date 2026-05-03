"use client";
import { Phone, MessageCircle, ChevronDown, Shield, Star, Truck } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-gradient"
      style={{
        paddingTop: "100px",
        paddingBottom: "0",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dekoratif arka plan elemanları */}
      <div style={{
        position: "absolute", top: "10%", right: "-5%", width: "420px", height: "420px",
        borderRadius: "50%", background: "radial-gradient(circle, rgba(131,189,129,0.15) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "15%", left: "-8%", width: "350px", height: "350px",
        borderRadius: "50%", background: "radial-gradient(circle, rgba(64,78,94,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "3rem 1.5rem 0", flex: 1, width: "100%" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "3rem", alignItems: "center",
        }} className="hero-grid">

          {/* Sol içerik */}
          <div className="animate-fade-up" style={{ paddingBottom: "2rem" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(131,189,129,0.15)", border: "1px solid rgba(131,189,129,0.3)",
              borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1.5rem",
            }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#83bd81" }} className="animate-pulse-soft" />
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#5a9958", letterSpacing: "0.06em" }}>
                TÜRKİYE & AVRUPA'YA MONTAJ DAHİL TESLİMAT
              </span>
            </div>

            <h1 style={{
              fontSize: "clamp(2rem, 5vw, 3.4rem)", fontWeight: 900,
              color: "#404e5e", lineHeight: 1.12, marginBottom: "1.2rem",
              letterSpacing: "-0.03em",
            }}>
              <span className="gradient-text">Pimapen Sineklik</span>
              <br />
              <span>Sistemlerinde</span>
              <br />
              <span style={{ color: "#83bd81" }}>Yeni Standart</span>
            </h1>

            <p style={{
              fontSize: "clamp(1rem, 2vw, 1.15rem)", color: "#5a6b7e",
              lineHeight: 1.75, marginBottom: "2rem", maxWidth: "520px",
            }}>
              <a href="/" style={{ color: "#404e5e", fontWeight: 700, textDecoration: "none" }}>Sineklik</a> ve{" "}
              <a href="/" style={{ color: "#5a9958", fontWeight: 700, textDecoration: "none" }}>plise perde</a>{" "}
              sistemlerini ölçüye özel üreten <strong>Fenetre Systems</strong>, her ürünü
              profesyonelce paketleyerek Türkiye'nin 81 iline ve{" "}
              <em>Avrupa'nın tüm ülkelerine</em> 4-10 gün içinde adrese teslim ediyor.
              Montaj ekibimiz kapınıza kadar geliyor; siz yalnızca konforlu havanın tadını çıkarıyorsunuz.
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
              <a href="tel:+905403363873" className="btn-primary" style={{ fontSize: "1rem" }}>
                <Phone size={18} /> Hemen Ara
              </a>
              <a
                href="https://wa.me/905403363873?text=Merhaba,%20sineklik%20sipari%C5%9Fi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank" rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MessageCircle size={18} /> WhatsApp'tan Yazın
              </a>
            </div>

            {/* Güven rozetleri */}
            <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
              {[
                { icon: <Shield size={16} />, text: "10 Yıl Garanti" },
                { icon: <Truck size={16} />, text: "Ücretsiz Montaj" },
                { icon: <Star size={16} />, text: "4.9 / 5 Müşteri Puanı" },
              ].map((b, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "6px",
                  color: "#5a6b7e", fontSize: "0.85rem", fontWeight: 600,
                }}>
                  <span style={{ color: "#83bd81" }}>{b.icon}</span>
                  {b.text}
                </div>
              ))}
            </div>
          </div>

          {/* Sağ görsel panel */}
          <div className="animate-fade-in hero-visual" style={{ position: "relative" }}>
            {/* Ana kart */}
            <div style={{
              background: "linear-gradient(145deg, #ffffff, #f0faf0)",
              borderRadius: "24px",
              padding: "2rem",
              boxShadow: "0 30px 80px rgba(64,78,94,0.14), 0 0 0 1px rgba(131,189,129,0.2)",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Pencere grid görseli */}
              <div style={{
                width: "100%", aspectRatio: "4/3",
                background: "linear-gradient(135deg, #e8f4f8 0%, #f0faf0 100%)",
                borderRadius: "16px",
                display: "grid", gridTemplateColumns: "1fr 1fr",
                gridTemplateRows: "1fr 1fr",
                gap: "8px",
                padding: "1.5rem",
                position: "relative",
              }}>
                {["Plise Sineklik", "Jaluzi Perde", "Honeycomb", "Zip Perde"].map((name, i) => (
                  <div key={i} style={{
                    background: "#fff",
                    borderRadius: "12px",
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    padding: "1rem 0.5rem",
                    boxShadow: "0 4px 12px rgba(64,78,94,0.08)",
                    border: "1px solid rgba(131,189,129,0.25)",
                    position: "relative",
                    overflow: "hidden",
                  }}>
                    <div style={{
                      width: "48px", height: "48px",
                      background: `linear-gradient(135deg, ${i % 2 === 0 ? "#83bd81, #a8d4a6" : "#404e5e, #5a6b7e"})`,
                      borderRadius: "12px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      marginBottom: "0.5rem",
                    }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
                        {i === 0 && <><path d="M3 6h18M3 10h18M3 14h18M3 18h18" /><path d="M7 2v20M17 2v20" /></>}
                        {i === 1 && <><path d="M3 4h18v16H3z" /><path d="M3 8h18M3 12h18M3 16h18" /></>}
                        {i === 2 && <><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5M2 12l10 5 10-5" /></>}
                        {i === 3 && <><path d="M3 3h18v18H3z" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></>}
                      </svg>
                    </div>
                    <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#404e5e", textAlign: "center" }}>
                      {name}
                    </span>
                  </div>
                ))}

                {/* Merkez rozet */}
                <div style={{
                  position: "absolute", top: "50%", left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "56px", height: "56px",
                  background: "linear-gradient(135deg, #83bd81, #5a9958)",
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 0 0 6px rgba(131,189,129,0.2), 0 8px 24px rgba(131,189,129,0.4)",
                  zIndex: 2,
                }} className="animate-float">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" />
                    <path d="M8 12l2.5 2.5L16 9" />
                  </svg>
                </div>
              </div>

              {/* İstatistik rozetleri */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem", marginTop: "1rem" }}>
                {[
                  { val: "7", label: "Ürün Ailesi" },
                  { val: "81", label: "İl Hizmeti" },
                  { val: "36+", label: "Avrupa Ülkesi" },
                ].map((s, i) => (
                  <div key={i} style={{
                    background: "rgba(131,189,129,0.1)",
                    borderRadius: "12px", padding: "0.75rem 0.5rem",
                    textAlign: "center",
                    border: "1px solid rgba(131,189,129,0.2)",
                  }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "#83bd81", lineHeight: 1 }}>{s.val}</div>
                    <div style={{ fontSize: "0.7rem", color: "#5a6b7e", fontWeight: 600, marginTop: "2px" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Yüzen etiket */}
            <div style={{
              position: "absolute", top: "-16px", right: "-12px",
              background: "#404e5e", color: "#fff",
              padding: "0.5rem 1rem", borderRadius: "50px",
              fontSize: "0.75rem", fontWeight: 700,
              boxShadow: "0 8px 24px rgba(64,78,94,0.3)",
              whiteSpace: "nowrap",
            }}>
              📦 Demonte Teslimat + Montaj Dahil
            </div>
          </div>
        </div>
      </div>

      {/* Dalga separator */}
      <div style={{ marginTop: "3rem", lineHeight: 0 }}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ width: "100%", height: "80px", display: "block" }}>
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#ffffff" />
        </svg>
      </div>

      {/* Scroll göstergesi */}
      <a href="#urunler" style={{
        position: "absolute", bottom: "100px", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "6px",
        textDecoration: "none", color: "#83bd81",
      }}>
        <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em" }}>KEŞFEDİN</span>
        <ChevronDown size={20} className="animate-float" />
      </a>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-visual { display: none; }
        }
      `}</style>
    </section>
  );
}
