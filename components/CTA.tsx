import { Phone, MessageCircle, Mail } from "lucide-react";

export default function CTA() {
  return (
    <section id="iletisim" style={{ padding: "5rem 0", background: "#f8fffe" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>

        <div style={{
          background: "linear-gradient(135deg, #404e5e 0%, #2c3844 60%, #1e2830 100%)",
          borderRadius: "32px",
          padding: "4rem 3rem",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}>
          {/* Dekoratif daireler */}
          <div style={{
            position: "absolute", top: "-60px", right: "-60px",
            width: "280px", height: "280px", borderRadius: "50%",
            background: "rgba(131,189,129,0.1)", pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", bottom: "-40px", left: "-40px",
            width: "200px", height: "200px", borderRadius: "50%",
            background: "rgba(131,189,129,0.07)", pointerEvents: "none",
          }} />

          {/* İçerik */}
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(131,189,129,0.2)", border: "1px solid rgba(131,189,129,0.35)",
              borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1.5rem",
            }}>
              <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#83bd81" }} className="animate-pulse-soft" />
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#83bd81", letterSpacing: "0.06em" }}>
                7/24 DANIŞMANLIK HATTI AÇIK
              </span>
            </div>

            <h2 style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900,
              color: "#fff", lineHeight: 1.15, marginBottom: "1.2rem",
              letterSpacing: "-0.02em",
            }}>
              Ölçünüzü Gönderin,{" "}
              <span style={{ color: "#83bd81" }}>48 Saatte Kapınızda</span>
            </h2>

            <p style={{
              color: "rgba(255,255,255,0.72)", fontSize: "1.05rem",
              lineHeight: 1.7, maxWidth: "600px", margin: "0 auto 2.5rem",
            }}>
              <a href="/" style={{ color: "#a8d4a6", fontWeight: 700, textDecoration: "none" }}>Plise sineklik</a>,{" "}
              <a href="/" style={{ color: "#a8d4a6", fontWeight: 700, textDecoration: "none" }}>honeycomb perde</a> veya{" "}
              <a href="/" style={{ color: "#a8d4a6", fontWeight: 700, textDecoration: "none" }}>zip perde</a>{" "}
              için ölçü aldıktan sonra WhatsApp'a gönderin; fiyat teklifini 15 dakika içinde alın.
              Montaj dahil, ek maliyet yok.
            </p>

            {/* CTA Butonları */}
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}>
              <a
                href="https://wa.me/905403363873?text=Merhaba,%20fiyat%20teklifi%20almak%20istiyorum."
                target="_blank" rel="noopener noreferrer"
                style={{
                  background: "#25D366", color: "#fff",
                  padding: "1rem 2rem", borderRadius: "50px",
                  fontWeight: 800, fontSize: "1rem",
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  textDecoration: "none", transition: "all 0.25s",
                  boxShadow: "0 8px 24px rgba(37,211,102,0.3)",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp ile Teklif Al
              </a>
              <a href="tel:+905403363873" style={{
                background: "rgba(255,255,255,0.12)", color: "#fff",
                padding: "1rem 2rem", borderRadius: "50px",
                fontWeight: 800, fontSize: "1rem",
                display: "inline-flex", alignItems: "center", gap: "8px",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.2)",
                transition: "all 0.25s",
              }}>
                <Phone size={18} /> 0540 336 38 73
              </a>
            </div>

            {/* İletişim bilgileri */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
            }} className="contact-grid">
              {[
                {
                  icon: <Phone size={20} />,
                  label: "Telefon",
                  value: "+90 540 336 38 73",
                  href: "tel:+905403363873",
                },
                {
                  icon: <MessageCircle size={20} />,
                  label: "WhatsApp",
                  value: "+90 540 336 38 73",
                  href: "https://wa.me/905403363873",
                },
                {
                  icon: <Mail size={20} />,
                  label: "E-Posta",
                  value: "info@fenetresystems.com",
                  href: "mailto:info@fenetresystems.com",
                },
              ].map((c, i) => (
                <a key={i} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    borderRadius: "16px",
                    padding: "1.2rem",
                    textAlign: "center",
                    textDecoration: "none",
                    border: "1px solid rgba(255,255,255,0.1)",
                    transition: "all 0.25s",
                    display: "block",
                  }}>
                  <div style={{ color: "#83bd81", display: "flex", justifyContent: "center", marginBottom: "0.5rem" }}>
                    {c.icon}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.5)", fontWeight: 600, letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
                    {c.label}
                  </div>
                  <div style={{ color: "#fff", fontSize: "0.88rem", fontWeight: 700 }}>{c.value}</div>
                </a>
              ))}
            </div>

            {/* Adres */}
            <div style={{ marginTop: "1.5rem" }}>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.82rem" }}>
                📍 Cumhuriyet Mah. 2233 Sok. No:4/A Gebze / Kocaeli
              </p>
            </div>

            {/* Bayilik */}
            <div style={{
              marginTop: "2rem",
              padding: "1rem 1.5rem",
              background: "rgba(131,189,129,0.12)",
              borderRadius: "12px",
              border: "1px solid rgba(131,189,129,0.25)",
              display: "inline-block",
            }}>
              <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.88rem" }}>
                🤝 Bayilik için{" "}
                <a
                  href="https://wa.me/905403363873?text=Merhaba,%20bayilik%20ba%C5%9Fvurusu%20yapmak%20istiyorum."
                  target="_blank" rel="noopener noreferrer"
                  style={{ color: "#83bd81", fontWeight: 700, textDecoration: "none" }}
                >
                  WhatsApp&apos;tan başvurun
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
