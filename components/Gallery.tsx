const applications = [
  {
    title: "Konut Balkon Kapıları",
    desc: "Fransız balkon ve terasa açılan büyük kapılara plise sineklik uygulaması. Tek yönlü kanat sistemiyle tam açılım sağlanır.",
    detail: "Plise Sineklik",
    bg: "linear-gradient(135deg, #e8f4e8, #d4ecd4)",
    accent: "#83bd81",
  },
  {
    title: "Ofis Cam Cepheleri",
    desc: "Kat yüksekliğinde sürekli cam cephelere uygulanmış zip perde sistemi. Güneş ısısını %60 oranında azaltır.",
    detail: "Zip Perde",
    bg: "linear-gradient(135deg, #e8ecf4, #d4dae8)",
    accent: "#404e5e",
  },
  {
    title: "Eğimli Çatı Pencereleri",
    desc: "Standart perdelerle kapılanamayan çatı katı eğimli pencerelerine özel ölçü plise perde. Üçgen ve trapez formlara uyarlanır.",
    detail: "Plise Perde",
    bg: "linear-gradient(135deg, #f4f0e8, #e8e0d4)",
    accent: "#83bd81",
  },
  {
    title: "Villa Teras Alanları",
    desc: "Geniş teras kapısı açıklıklarında çift kanatlı plise sineklik. 3 metreye kadar genişlikte sorunsuz çalışır.",
    detail: "Çift Kanat Plise",
    bg: "linear-gradient(135deg, #f0e8f4, #e4d4e8)",
    accent: "#404e5e",
  },
  {
    title: "Cam Balkon Sistemleri",
    desc: "Cam balkon arkasına honeycomb perde entegrasyonu. Kış ısı kaybını azaltırken yaz serinliğini korur.",
    detail: "Honeycomb Perde",
    bg: "linear-gradient(135deg, #e8f4f4, #d4e8e8)",
    accent: "#83bd81",
  },
  {
    title: "Alüminyum Doğrama PVC Pencere",
    desc: "Standart dikdörtgen PVC ve alüminyum doğrama pencerelere sabit ve menteşeli sineklik uygulaması.",
    detail: "Sabit Sineklik",
    bg: "linear-gradient(135deg, #f4f4e8, #e8e8d4)",
    accent: "#404e5e",
  },
];

export default function Gallery() {
  return (
    <section id="uygulamalar" style={{ padding: "6rem 0", background: "#f8fffe" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>

        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(131,189,129,0.1)", border: "1px solid rgba(131,189,129,0.3)",
            borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1rem",
          }}>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#5a9958", letterSpacing: "0.05em" }}>
              UYGULAMA ÖRNEKLERİ
            </span>
          </div>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>
            Her Mimari İçin <span className="gradient-text">Özel Çözüm</span>
          </h2>
          <p className="section-subtitle" style={{ maxWidth: "580px", margin: "0 auto" }}>
            Konut balkonundan büyük ofis cephesine,{" "}
            <a href="/" style={{ color: "#404e5e", fontWeight: 700, textDecoration: "none" }}>plise perde</a>{" "}
            ve <a href="/" style={{ color: "#5a9958", fontWeight: 700, textDecoration: "none" }}>sineklik</a>{" "}
            sistemlerimiz her pencere tipine uyarlanır.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.5rem",
        }} className="gallery-grid">
          {applications.map((a, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid rgba(64,78,94,0.08)",
                boxShadow: "0 4px 16px rgba(64,78,94,0.06)",
                background: "#fff",
              }}
            >
              {/* Görsel alanı */}
              <div style={{
                height: "180px",
                background: a.bg,
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}>
                {/* Dekoratif pencere illüstrasyonu */}
                <div style={{
                  width: "110px", height: "130px",
                  border: `3px solid ${a.accent}`,
                  borderRadius: "8px",
                  position: "relative",
                  background: "rgba(255,255,255,0.6)",
                }}>
                  {/* Çapraz profil çizgileri */}
                  <div style={{
                    position: "absolute", top: "50%", left: 0, right: 0,
                    height: "2px", background: a.accent, opacity: 0.5,
                  }} />
                  <div style={{
                    position: "absolute", top: 0, bottom: 0, left: "50%",
                    width: "2px", background: a.accent, opacity: 0.5,
                  }} />
                  {/* Grid lines */}
                  {[25, 50, 75].map((pct) => (
                    <div key={pct} style={{
                      position: "absolute", left: 0, right: 0,
                      top: `${pct}%`, height: "1px",
                      background: a.accent, opacity: 0.25,
                    }} />
                  ))}
                </div>

                {/* Etiket */}
                <div style={{
                  position: "absolute", bottom: "12px", right: "12px",
                  background: a.accent, color: "#fff",
                  fontSize: "0.7rem", fontWeight: 700,
                  padding: "0.25rem 0.75rem", borderRadius: "50px",
                }}>
                  {a.detail}
                </div>
              </div>

              <div style={{ padding: "1.3rem" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#404e5e", marginBottom: "0.5rem" }}>
                  {a.title}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "#5a6b7e", lineHeight: 1.65 }}>
                  {a.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Alt tablo */}
        <div style={{ marginTop: "3rem", overflowX: "auto" }}>
          <table style={{
            width: "100%", borderCollapse: "collapse",
            fontSize: "0.88rem", color: "#404e5e",
            borderRadius: "16px", overflow: "hidden",
            boxShadow: "0 4px 20px rgba(64,78,94,0.08)",
          }}>
            <thead>
              <tr style={{ background: "#404e5e", color: "#fff" }}>
                <th style={{ padding: "1rem 1.2rem", textAlign: "left", fontWeight: 700 }}>Uygulama Alanı</th>
                <th style={{ padding: "1rem 1.2rem", textAlign: "left", fontWeight: 700 }}>Önerilen Sistem</th>
                <th style={{ padding: "1rem 1.2rem", textAlign: "left", fontWeight: 700 }}>Max. Genişlik</th>
                <th style={{ padding: "1rem 1.2rem", textAlign: "left", fontWeight: 700 }}>Kurulum Süresi</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["PVC / Alüminyum Pencere", "Sabit Sineklik", "2.400 mm", "15 dk"],
                ["Balkon / Teras Kapısı", "Plise Sineklik", "3.000 mm", "30 dk"],
                ["Cam Balkon", "Honeycomb Perde", "Sınırsız (modüler)", "60 dk"],
                ["Büyük Cam Cephe", "Zip Perde", "6.000 mm (motorlu)", "90 dk"],
                ["Eğimli Çatı Penceresi", "Plise Perde", "1.800 mm", "20 dk"],
                ["Ofis / Ticari Alan", "Jaluzi / Düet Perde", "4.000 mm", "45 dk"],
              ].map(([alan, sistem, max, sure], i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f8fffe", borderBottom: "1px solid rgba(131,189,129,0.15)" }}>
                  <td style={{ padding: "0.85rem 1.2rem", fontWeight: 600 }}>{alan}</td>
                  <td style={{ padding: "0.85rem 1.2rem" }}>
                    <span style={{
                      background: "rgba(131,189,129,0.12)", color: "#5a9958",
                      padding: "0.2rem 0.6rem", borderRadius: "50px",
                      fontSize: "0.8rem", fontWeight: 700,
                    }}>{sistem}</span>
                  </td>
                  <td style={{ padding: "0.85rem 1.2rem", color: "#5a6b7e" }}>{max}</td>
                  <td style={{ padding: "0.85rem 1.2rem", color: "#5a6b7e" }}>{sure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .gallery-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .gallery-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
