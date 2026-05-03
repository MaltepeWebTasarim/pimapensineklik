const regions = [
  {
    title: "İstanbul ve Çevresi",
    desc: "Türkiye'nin en yoğun konut ve ticari yapı stokuna sahip bölgesi. Kadıköy'den Beşiktaş'a, Beylikdüzü'nden Ümraniye'ye tüm ilçelere hizmet veriyoruz. Şehir içi ekibimiz randevuyla kapınıza geliyor.",
    cities: ["İstanbul", "Kocaeli", "Sakarya", "Tekirdağ"],
    delivery: "Aynı Gün – 1 İş Günü",
    color: "#83bd81",
  },
  {
    title: "Ankara ve İç Anadolu",
    desc: "Başkentin hızla dönüşen konut projelerine yönelik plise sineklik ve perde sistemleri. Özellikle yeni yapılaşmada standart dışı pencere ölçüleri için özel üretim yapılıyor.",
    cities: ["Ankara", "Konya", "Eskişehir", "Kayseri"],
    delivery: "1 – 2 İş Günü",
    color: "#404e5e",
  },
  {
    title: "İzmir ve Ege Kıyısı",
    desc: "Yazlık ve ikinci konut yoğunluğunun arttığı Ege bölgesinde plise sineklik talebi mevsimlik pik yaşıyor. Deniz kıyısındaki korozyona dayanıklı alüminyum profil ürünlerimiz bu bölge için tercih ediliyor.",
    cities: ["İzmir", "Manisa", "Aydın", "Muğla"],
    delivery: "1 – 2 İş Günü",
    color: "#83bd81",
  },
  {
    title: "Güney ve Akdeniz",
    desc: "Sıcak ve nem yoğun iklimde böcek koruması kritik düzeyde önem taşıyor. UV dayanımı yüksek kumaş seçeneklerimiz Akdeniz iline özel öneriliyor.",
    cities: ["Antalya", "Adana", "Mersin", "Gaziantep"],
    delivery: "1 – 3 İş Günü",
    color: "#404e5e",
  },
  {
    title: "Karadeniz Bölgesi",
    desc: "Yüksek nem ortamına dayanıklı profil kaplamaları ve nem geçirmez conta sistemleriyle Karadeniz'in zorlu iklimine uygun çözümler sunulur.",
    cities: ["Trabzon", "Samsun", "Zonguldak", "Rize"],
    delivery: "2 – 3 İş Günü",
    color: "#83bd81",
  },
  {
    title: "Avrupa – Door to Door",
    desc: "Almanya, Fransa, Hollanda, Avusturya başta olmak üzere 36 Avrupa ülkesine uluslararası kargo partnerlerimiz aracılığıyla gümrük süreçleri dahil teslim yapılıyor. İngilizce ve Almanca teknik destek mevcut.",
    cities: ["Almanya", "Fransa", "Hollanda", "Avusturya"],
    delivery: "4 – 10 İş Günü",
    color: "#404e5e",
  },
];

export default function ServiceRegions() {
  return (
    <section id="bolgeler" style={{ padding: "6rem 0", background: "#f8fffe" }} className="mesh-bg">
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>

        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(64,78,94,0.07)", border: "1px solid rgba(64,78,94,0.15)",
            borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1rem",
          }}>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#404e5e", letterSpacing: "0.05em" }}>
              HİZMET BÖLGELERİ
            </span>
          </div>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>
            Türkiye&apos;nin 81 İli +{" "}
            <span className="gradient-text">36 Avrupa Ülkesi</span>
          </h2>
          <p className="section-subtitle" style={{ maxWidth: "600px", margin: "0 auto" }}>
            Gebze&apos;den üretilen her ürün, Türkiye'nin en uzak köşesine ve Avrupa'nın merkezine
            aynı özenle ulaştırılıyor. Hizmet alanımız sınır tanımıyor.
          </p>
        </div>

        {/* Bölge kartları */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.5rem",
          marginBottom: "3rem",
        }} className="regions-grid">
          {regions.map((r, i) => (
            <div key={i} className="card-hover" style={{
              background: "#fff",
              borderRadius: "20px",
              border: `1px solid rgba(${r.color === "#83bd81" ? "131,189,129" : "64,78,94"},0.15)`,
              overflow: "hidden",
              boxShadow: "0 4px 16px rgba(64,78,94,0.06)",
            }}>
              {/* Üst bant */}
              <div style={{
                background: r.color,
                padding: "0.6rem 1.3rem",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#fff", letterSpacing: "0.05em" }}>
                  🚚 {r.delivery}
                </span>
              </div>

              <div style={{ padding: "1.4rem" }}>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#404e5e", marginBottom: "0.6rem" }}>
                  {r.title}
                </h3>
                <p style={{ fontSize: "0.86rem", color: "#5a6b7e", lineHeight: 1.65, marginBottom: "1rem" }}>
                  {r.desc}
                </p>
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  {r.cities.map((c, ci) => (
                    <span key={ci} style={{
                      background: r.color === "#83bd81" ? "rgba(131,189,129,0.12)" : "rgba(64,78,94,0.08)",
                      color: r.color,
                      fontSize: "0.75rem", fontWeight: 700,
                      padding: "0.2rem 0.65rem", borderRadius: "50px",
                    }}>
                      {c}
                    </span>
                  ))}
                  <span style={{
                    background: "rgba(64,78,94,0.05)",
                    color: "#5a6b7e",
                    fontSize: "0.75rem", fontWeight: 600,
                    padding: "0.2rem 0.65rem", borderRadius: "50px",
                  }}>
                    + tüm il/ilçeler
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pazar payı tablosu */}
        <div style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "2rem",
          border: "1px solid rgba(131,189,129,0.2)",
          boxShadow: "0 4px 20px rgba(64,78,94,0.07)",
        }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#404e5e", marginBottom: "1.5rem" }}>
            Bölgesel Talep Dağılımı
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid rgba(131,189,129,0.3)" }}>
                  <th style={{ padding: "0.7rem 1rem", textAlign: "left", color: "#404e5e", fontWeight: 700 }}>Bölge</th>
                  <th style={{ padding: "0.7rem 1rem", textAlign: "center", color: "#404e5e", fontWeight: 700 }}>Sipariş Payı</th>
                  <th style={{ padding: "0.7rem 1rem", textAlign: "left", color: "#404e5e", fontWeight: 700 }}>En Çok Tercih Edilen Ürün</th>
                  <th style={{ padding: "0.7rem 1rem", textAlign: "center", color: "#404e5e", fontWeight: 700 }}>Teslimat</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["İstanbul / Marmara", "%34", "Plise Sineklik", "Aynı gün – 1 gün"],
                  ["İç Anadolu", "%18", "Sabit Sineklik", "1 – 2 gün"],
                  ["Ege", "%16", "Plise Perde", "1 – 2 gün"],
                  ["Akdeniz", "%13", "Honeycomb Perde", "1 – 3 gün"],
                  ["Karadeniz", "%9", "Zip Perde", "2 – 3 gün"],
                  ["Avrupa", "%10", "Plise Sineklik & Perde", "4 – 10 gün"],
                ].map(([bolge, pay, urun, sure], ri) => (
                  <tr key={ri} style={{ borderBottom: "1px solid rgba(131,189,129,0.1)", background: ri % 2 === 0 ? "#fff" : "#f8fffe" }}>
                    <td style={{ padding: "0.8rem 1rem", fontWeight: 600, color: "#404e5e" }}>{bolge}</td>
                    <td style={{ padding: "0.8rem 1rem", textAlign: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                        <div style={{
                          width: "60px", height: "8px", background: "#f0f0f0", borderRadius: "4px", overflow: "hidden",
                        }}>
                          <div style={{
                            height: "100%", borderRadius: "4px",
                            background: "linear-gradient(90deg, #83bd81, #5a9958)",
                            width: pay,
                          }} />
                        </div>
                        <strong style={{ color: "#83bd81" }}>{pay}</strong>
                      </div>
                    </td>
                    <td style={{ padding: "0.8rem 1rem", color: "#5a6b7e" }}>{urun}</td>
                    <td style={{ padding: "0.8rem 1rem", textAlign: "center", color: "#5a6b7e" }}>{sure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .regions-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .regions-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
