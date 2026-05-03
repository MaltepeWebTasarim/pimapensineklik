const expertiseItems = [
  {
    title: "Mimari Uyum Analizi",
    desc: `Her sipariş öncesinde pencere tipi, açılış yönü ve çerçeve geometrisi inceleniyor. 
    Bu analiz; yanlış ürün seçimini baştan engelliyor ve montaj süresini kısaltıyor. 
    Alüminyum, PVC veya ahşap doğrama fark etmez — sisteminize en uygun çözüm belirleniyor.`,
    num: "01",
    highlight: "Sıfır Uyumsuzluk",
  },
  {
    title: "Hassas Fabrikasyon",
    desc: `CNC kontrollü kesim makineleri, profil boyutlarını ±0.2 mm toleransla üretiyor. 
    Elle kesim kaynaklı çapraz hataları ortadan kaldıran bu sistem; köşe bağlantıların tam 90° 
    oturmasını garanti ediyor. Mekanizma testleri montaj öncesinde bant üzerinde yapılıyor.`,
    num: "02",
    highlight: "±0.2 mm Tolerans",
  },
  {
    title: "Kumaş Teknik Seçimi",
    desc: `Plise, honeycomb ve zip perdeler için kullanılan kumaşlar; UV dayanımı, ışık geçirgenlik 
    faktörü ve yangına geciktiricilik sınıfına göre sınıflandırılıyor. Her mekan için doğru 
    kumaş önerisi teknik danışmanlık sırasında yapılıyor.`,
    num: "03",
    highlight: "75+ Kumaş Seçeneği",
  },
  {
    title: "Avrupa İhracat Deneyimi",
    desc: `AB gümrük mevzuatı, HS kodu doğruluğu ve paket bazlı kargo sigortası Fenetre Systems 
    tarafından yönetiliyor. Avrupa alıcıları için CE uyumlu teknik dosya ve kurulum rehberi 
    İngilizce olarak hazırlanıyor.`,
    num: "04",
    highlight: "36 Avrupa Ülkesi",
  },
];

export default function ExpertiseSection() {
  return (
    <section id="uzmanlik" style={{ padding: "6rem 0", background: "#fff" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>

        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: "4rem", alignItems: "center",
        }} className="expert-grid">

          {/* Sol: Görsel / sayısal panel */}
          <div style={{ position: "relative" }}>
            {/* Ana panel */}
            <div style={{
              background: "linear-gradient(145deg, #404e5e, #2c3844)",
              borderRadius: "28px",
              padding: "2.5rem",
              color: "#fff",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Dekoratif arka plan */}
              <div style={{
                position: "absolute", top: "-30px", right: "-30px",
                width: "200px", height: "200px", borderRadius: "50%",
                background: "rgba(131,189,129,0.1)", pointerEvents: "none",
              }} />

              <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "0.5rem", lineHeight: 1.25 }}>
                Deneyim ve Uzmanlık
              </h3>
              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "2rem" }}>
                Pencere konforu, yalnızca malzeme kalitesiyle değil —{" "}
                <em>doğru sistem seçimi ve kusursuz kurulum</em> bütünüyle sağlanır.
              </p>

              {/* Yetkinlik listesi */}
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  "Ölçüye özel üretim (standart dışı formlar dahil)",
                  "CE uyumlu Avrupa ihracatı ve gümrük yönetimi",
                  "Montaj + sonrası 10 yıllık yapısal garanti",
                  "Fiberglas, çelik ve özel ağ seçenekleri",
                  "Türkiye 81 il + 36 Avrupa ülkesi teslimat ağı",
                ].map((item, i) => (
                  <li key={i} style={{
                    display: "flex", alignItems: "flex-start", gap: "10px",
                    fontSize: "0.88rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.5,
                  }}>
                    <span style={{
                      width: "20px", height: "20px", flexShrink: 0, marginTop: "1px",
                      background: "#83bd81", borderRadius: "6px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M2 6l2.5 2.5L10 3.5" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Küçük istatistik band */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {[
                  { val: "15+", label: "Yıllık Sektör Deneyimi" },
                  { val: "500+", label: "Avrupa Müşterisi" },
                ].map((s, i) => (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: "12px",
                    padding: "1rem",
                    textAlign: "center",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}>
                    <div style={{ fontSize: "1.8rem", fontWeight: 900, color: "#83bd81" }}>{s.val}</div>
                    <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Yüzen rozet */}
            <div style={{
              position: "absolute", bottom: "-16px", left: "2rem",
              background: "#83bd81", color: "#fff",
              padding: "0.6rem 1.2rem", borderRadius: "50px",
              fontSize: "0.78rem", fontWeight: 700,
              boxShadow: "0 8px 24px rgba(131,189,129,0.35)",
              whiteSpace: "nowrap",
            }}>
              🏭 Türkiye Üretimi — Dünya Kalitesi
            </div>
          </div>

          {/* Sağ: Uzmanlık öğeleri */}
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(131,189,129,0.1)", border: "1px solid rgba(131,189,129,0.3)",
              borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1.2rem",
            }}>
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#5a9958", letterSpacing: "0.05em" }}>
                UZMANLIKLARI
              </span>
            </div>

            <h2 className="section-title" style={{ marginBottom: "1.5rem" }}>
              Farkımızı Yaratan{" "}
              <span className="gradient-text">4 Temel Yetkinlik</span>
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              {expertiseItems.map((item, i) => (
                <div key={i} style={{
                  display: "flex", gap: "1.2rem", alignItems: "flex-start",
                  padding: "1.2rem 1.5rem",
                  background: "#f8fffe",
                  borderRadius: "16px",
                  border: "1px solid rgba(131,189,129,0.15)",
                  transition: "all 0.3s",
                }} className="card-hover">
                  {/* Numara */}
                  <div style={{
                    fontSize: "1.8rem", fontWeight: 900,
                    color: "rgba(131,189,129,0.3)",
                    lineHeight: 1, flexShrink: 0, width: "44px",
                  }}>
                    {item.num}
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.4rem", flexWrap: "wrap" }}>
                      <h3 style={{ fontSize: "0.97rem", fontWeight: 800, color: "#404e5e", margin: 0 }}>{item.title}</h3>
                      <span style={{
                        background: "rgba(131,189,129,0.15)", color: "#5a9958",
                        fontSize: "0.7rem", fontWeight: 700,
                        padding: "0.15rem 0.6rem", borderRadius: "50px",
                      }}>{item.highlight}</span>
                    </div>
                    <p style={{ fontSize: "0.86rem", color: "#5a6b7e", lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .expert-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
