import { Award, Layers, Globe, Wrench } from "lucide-react";

const pillars = [
  {
    icon: <Award size={28} />,
    title: "Fabrika Çıkışlı Kalite",
    body: "Her profil, alüminyum döküm hatası sıfıra indirilmiş kontrollü üretim bandından çıkar. Ürün elinize geçmeden önce üç ayrı kalite denetim noktasından geçer; boyut toleransı 0,2 mm'yi aşmaz.",
  },
  {
    icon: <Layers size={28} />,
    title: "Özel Paketleme Sistemi",
    body: "Her ürün, çizilme ve bükülmeye karşı koruyucu köpük astar ve polietilen örtüyle paketlenir. Kargo hasarı riskini ortadan kaldıran bu sistemle ürün, üretimden çıktığı gibi kapınıza ulaşır.",
  },
  {
    icon: <Globe size={28} />,
    title: "Türkiye & Avrupa Teslimat",
    body: "Türkiye'nin 81 iline 1-3 iş günü, Avrupa'nın tüm ülkelerine 4-10 iş günü içinde demonte adrese teslim gerçekleşiyor. Gümrük ve lojistik süreçlerini biz yönetiyoruz; siz yalnızca montajı bekliyorsunuz.",
  },
  {
    icon: <Wrench size={28} />,
    title: "Montaj Dahil Hizmet",
    body: "Deneyimli uygulama ekipleri; sipariş tesliminden sonra randevu alarak montajı tamamlıyor. Kurulum sonrası ürün işlevselliği yerinde kontrol edilir, kullanım hakkında bilgilendirme yapılır.",
  },
];

export default function BrandValue() {
  return (
    <section id="marka" style={{ padding: "6rem 0", background: "#f8fffe" }} className="mesh-bg">
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }} className="brand-grid">

          {/* Sol metin */}
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(131,189,129,0.12)", border: "1px solid rgba(131,189,129,0.3)",
              borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1.2rem",
            }}>
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#5a9958", letterSpacing: "0.05em" }}>
                MARKA DEĞERİ
              </span>
            </div>

            <h2 className="section-title" style={{ marginBottom: "1.2rem" }}>
              Neden <span className="gradient-text">Fenetre Systems</span>?
            </h2>

            <p className="section-subtitle" style={{ marginBottom: "1.5rem" }}>
              Gebze–Kocaeli üretim altyapısından tüm Türkiye ve Avrupa pazarına uzanan{" "}
              <strong>Fenetre Systems</strong>, yalnızca bir <a href="/" style={{ color: "#404e5e", fontWeight: 700, textDecoration: "none" }}>sineklik</a> üreticisi değil;
              pencere konforu konusunda bütüncül çözüm ortağınızdır.
            </p>

            <p style={{ color: "#5a6b7e", lineHeight: 1.8, marginBottom: "1.5rem", fontSize: "0.97rem" }}>
              Tek parça alüminyum profilden üretilen çerçeveler, <em>kaynak bölgesi olmaksızın</em>{" "}
              şekillendirilir. Bu yöntem, köşe bağlantı noktalarında oluşabilecek paslanma ve ayrılma
              riskini tamamen ortadan kaldırır. Aynı kararlılık, her ürünün montaj sonrası 10 yıllık
              işlevsel garanti kapsamına alınmasında da kendini gösterir.
            </p>

            <p style={{ color: "#5a6b7e", lineHeight: 1.8, marginBottom: "2rem", fontSize: "0.97rem" }}>
              Avrupa pazarındaki müşterilerimiz için özel gümrük belgesi hazırlığı ve çok dilli
              teknik destek sunulur. <strong>Demonte teslimat</strong> sayesinde kargo hacmi minimuma
              indirilir; montaj talimatları fotoğraflı ve videolu olarak iletilir.
            </p>

            {/* Sayısal kanıtlar */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { val: "10 Yıl", label: "Yapısal Garanti" },
                { val: "0,2 mm", label: "Boyut Toleransı" },
                { val: "3 Aşama", label: "Kalite Kontrolü" },
                { val: "48 Saat", label: "Üretim Süresi" },
              ].map((s, i) => (
                <div key={i} style={{
                  background: "#fff",
                  borderRadius: "14px",
                  padding: "1rem 1.2rem",
                  border: "1px solid rgba(131,189,129,0.2)",
                  boxShadow: "0 2px 12px rgba(64,78,94,0.06)",
                }}>
                  <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "#83bd81", lineHeight: 1 }}>{s.val}</div>
                  <div style={{ fontSize: "0.78rem", color: "#5a6b7e", fontWeight: 600, marginTop: "4px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sağ sütunlar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {pillars.map((p, i) => (
              <div
                key={i}
                className="glass-card card-hover"
                style={{ padding: "1.4rem 1.6rem", display: "flex", gap: "1.2rem", alignItems: "flex-start" }}
              >
                <div style={{
                  width: "52px", height: "52px", flexShrink: 0,
                  background: i % 2 === 0
                    ? "linear-gradient(135deg, #83bd81, #a8d4a6)"
                    : "linear-gradient(135deg, #404e5e, #5a6b7e)",
                  borderRadius: "14px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff",
                }}>
                  {p.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#404e5e", marginBottom: "0.4rem" }}>{p.title}</h3>
                  <p style={{ fontSize: "0.87rem", color: "#5a6b7e", lineHeight: 1.65 }}>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .brand-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
