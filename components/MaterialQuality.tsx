const materials = [
  {
    name: "Alüminyum Profil",
    grade: "6063-T5 Alaşımı",
    features: ["Bükülme direnci yüksek", "Korozyon yok", "Geri dönüştürülebilir", "Renk kaplama stabil"],
    desc: "Profiller, alüminyum ekstrüzyon yöntemiyle tek parça halinde şekillendirilir. Köşe bağlantıları mekanik vidalı köşebent sistemle güçlendirilir; kaynak izi kalmaz.",
    color: "#404e5e",
  },
  {
    name: "Fiberglas Ağ",
    grade: "18x16 mesh / inç²",
    features: ["Kopmaya dayanıklı", "Görüş açısı geniş", "Çift kaplama PVC", "Yıkamaya dayanır"],
    desc: "18x16 mesh yoğunluğu, en küçük haşerenin bile geçişini engelliyor. İki katmanlı PVC kaplama, sürtünme ve UV ışınına karşı ağın ömrünü uzatıyor.",
    color: "#83bd81",
  },
  {
    name: "Plise Kumaş",
    grade: "110 g/m² Polyester",
    features: ["Yüzey apresi anti-toz", "75 farklı renk", "Yangına geciktirici", "Yıkamaya uygun"],
    desc: "Fiberglas takviyeli polyester kumaş, katlama eksenlerinde yırtılmadan yüzlerce açılıp kapanma döngüsüne dayanır. Yüzey apresi toz birikmesini minimize eder.",
    color: "#404e5e",
  },
  {
    name: "Teknik Zip Kumaş",
    grade: "PVC Kaplı Polyester",
    features: ["80 km/h rüzgar direnci", "UV faktörü %95+", "Su geçirmez", "Fermuarlı ray sistemi"],
    desc: "Yüksek yoğunluklu dokuma üzerine uygulanan PVC kaplama, olumsuz hava koşullarına karşı tam koruma sağlıyor. Kenar fermuar sistemi kumaşın rüzgarda sabit kalmasını garanti ediyor.",
    color: "#83bd81",
  },
];

export default function MaterialQuality() {
  return (
    <section id="malzeme" style={{ padding: "6rem 0", background: "#fff" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>

        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(131,189,129,0.1)", border: "1px solid rgba(131,189,129,0.3)",
            borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1rem",
          }}>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#5a9958", letterSpacing: "0.05em" }}>
              MALZEME VE KALİTE
            </span>
          </div>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>
            Hammaddeden Montaja{" "}
            <span className="gradient-text">Kusursuz Kalite</span>
          </h2>
          <p className="section-subtitle" style={{ maxWidth: "600px", margin: "0 auto" }}>
            Her bileşen; mekanik dayanım, korozyon direnci ve estetik kriterleri karşılıyor. Kullanılan
            malzemenin teknik özellikleri, ürün ömrünü doğrudan belirliyor.
          </p>
        </div>

        {/* Malzeme kartları */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "1.5rem",
          marginBottom: "3rem",
        }} className="material-grid">
          {materials.map((m, i) => (
            <div key={i} className="card-hover" style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "2rem",
              border: "1px solid rgba(64,78,94,0.09)",
              boxShadow: "0 4px 20px rgba(64,78,94,0.06)",
              display: "flex", gap: "1.5rem",
            }}>
              {/* Sol renk şeridi */}
              <div style={{
                width: "4px", flexShrink: 0,
                borderRadius: "4px",
                background: m.color,
              }} />

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.5rem", flexWrap: "wrap", gap: "0.5rem" }}>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#404e5e" }}>{m.name}</h3>
                  <span style={{
                    background: m.color === "#83bd81" ? "rgba(131,189,129,0.12)" : "rgba(64,78,94,0.08)",
                    color: m.color,
                    fontSize: "0.73rem", fontWeight: 700,
                    padding: "0.25rem 0.75rem", borderRadius: "50px",
                    whiteSpace: "nowrap",
                  }}>
                    {m.grade}
                  </span>
                </div>

                <p style={{ fontSize: "0.88rem", color: "#5a6b7e", lineHeight: 1.65, marginBottom: "1rem" }}>
                  {m.desc}
                </p>

                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.3rem" }}>
                  {m.features.map((f, fi) => (
                    <li key={fi} style={{
                      display: "flex", alignItems: "center", gap: "6px",
                      fontSize: "0.82rem", color: "#404e5e", fontWeight: 500,
                    }}>
                      <span style={{ color: m.color, fontWeight: 800, fontSize: "1rem", lineHeight: 0 }}>·</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Karşılaştırma tablosu */}
        <div style={{ overflowX: "auto" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#404e5e", marginBottom: "1.2rem" }}>
            Ağ Tipi Karşılaştırması
          </h3>
          <table style={{
            width: "100%", borderCollapse: "collapse",
            fontSize: "0.88rem", color: "#404e5e",
            borderRadius: "16px", overflow: "hidden",
            boxShadow: "0 4px 16px rgba(64,78,94,0.07)",
          }}>
            <thead>
              <tr style={{ background: "#404e5e", color: "#fff" }}>
                <th style={{ padding: "1rem 1.2rem", textAlign: "left", fontWeight: 700 }}>Özellik</th>
                <th style={{ padding: "1rem 1.2rem", textAlign: "center", fontWeight: 700 }}>Fiberglas Ağ</th>
                <th style={{ padding: "1rem 1.2rem", textAlign: "center", fontWeight: 700 }}>Galvanizli Çelik</th>
                <th style={{ padding: "1rem 1.2rem", textAlign: "center", fontWeight: 700 }}>Kedi Ağı</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Korozyon Direnci", "✅ Mükemmel", "⚠️ Orta", "✅ Yüksek"],
                ["Görüş Açıklığı", "✅ %82 geçirgen", "⚠️ %70 geçirgen", "✅ %80 geçirgen"],
                ["Ağırlık", "✅ Hafif (65 g/m²)", "❌ Ağır (350 g/m²)", "⚠️ Orta"],
                ["Dokunsal Yumuşaklık", "✅ Esnek", "❌ Sert", "✅ Esnek"],
                ["Kedi Tırmalamasına Dayanım", "❌ Düşük", "✅ Yüksek", "✅ Mükemmel"],
                ["Tavsiye Edilen Kullanım", "Standart pencere", "Yüksek riskli alan", "Evcil hayvan sahipleri"],
              ].map(([oz, fg, gal, kedi], ri) => (
                <tr key={ri} style={{ background: ri % 2 === 0 ? "#fff" : "#f8fffe", borderBottom: "1px solid rgba(131,189,129,0.12)" }}>
                  <td style={{ padding: "0.8rem 1.2rem", fontWeight: 600 }}>{oz}</td>
                  <td style={{ padding: "0.8rem 1.2rem", textAlign: "center", color: "#5a9958" }}>{fg}</td>
                  <td style={{ padding: "0.8rem 1.2rem", textAlign: "center", color: "#5a6b7e" }}>{gal}</td>
                  <td style={{ padding: "0.8rem 1.2rem", textAlign: "center", color: "#5a6b7e" }}>{kedi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Marka notu */}
        <div style={{
          marginTop: "2rem",
          background: "linear-gradient(135deg, rgba(131,189,129,0.08), rgba(64,78,94,0.05))",
          borderRadius: "16px",
          padding: "1.5rem 2rem",
          border: "1px solid rgba(131,189,129,0.2)",
          display: "flex", alignItems: "flex-start", gap: "1rem",
        }}>
          <div style={{
            width: "40px", height: "40px", flexShrink: 0,
            background: "#83bd81", borderRadius: "10px",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
          </div>
          <div>
            <strong style={{ color: "#404e5e", fontSize: "0.95rem" }}>Özel Talep için:</strong>
            <p style={{ color: "#5a6b7e", fontSize: "0.88rem", lineHeight: 1.6, marginTop: "0.3rem" }}>
              Standart ağ ve kumaş seçenekleri dışında güneş faktörü yüksek özel kumaş, polarize cam uyumlu filtre
              veya yanmaya geciktirici (B1 sınıfı) kumaş gibi teknik talepleriniz için WhatsApp hattımızdan bilgi alabilirsiniz.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .material-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
