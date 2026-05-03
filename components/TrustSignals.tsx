const reviews = [
  {
    name: "Mehmet K.",
    city: "İstanbul, Kadıköy",
    rating: 5,
    text: "Plise sineklik için ölçü gönderdim, 2 gün sonra ürün kapımda. Montajcı randevu alarak geldi, 25 dakikada bitti. Mekanizma mükemmel çalışıyor, tek kelimeyle etkilendim.",
    product: "Plise Sineklik",
  },
  {
    name: "Ayşe T.",
    city: "Ankara, Çankaya",
    rating: 5,
    text: "Cam balkonum için honeycomb perde aldım. Kış boyunca doğalgaz faturamın düştüğünü fark ettim. Sıcaklık farkı gözle görülür biçimde hissediliyor.",
    product: "Honeycomb Perde",
  },
  {
    name: "Thomas W.",
    city: "Berlin, Almanya",
    rating: 5,
    text: "Ordered plise blinds from Germany. Delivery took 7 days, packaging was excellent and the product fit perfectly. Very professional team.",
    product: "Plise Perde",
  },
  {
    name: "Fatih D.",
    city: "İzmir, Bornova",
    rating: 5,
    text: "Terasa açılan çift kanatlı plise sineklik için teklif istedim. Ölçü danışmanlığı çok profesyoneldi. Balkonumu böceklerden koruyor, hava akışını hiç engellemiyor.",
    product: "Çift Kanat Plise Sineklik",
  },
  {
    name: "Elif Ş.",
    city: "Bursa, Nilüfer",
    rating: 5,
    text: "Eğimli çatı pencereme plise perde yapıldı. Hiçbir firma bunu yapamıyordu, Fenetre Systems özel ölçüde üretti. Muhteşem sonuç.",
    product: "Plise Perde (Eğimli)",
  },
  {
    name: "Pierre M.",
    city: "Lyon, Fransa",
    rating: 5,
    text: "Très satisfait de la qualité. Les produits sont arrivés parfaitement emballés. Le service client parle anglais, ce qui facilite beaucoup les échanges.",
    product: "Jaluzi Perde",
  },
];

export default function TrustSignals() {
  return (
    <section id="guven" style={{ padding: "6rem 0", background: "#fff" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>

        {/* Sertifika ve Güven Bantı */}
        <div style={{
          background: "linear-gradient(135deg, #404e5e, #2c3844)",
          borderRadius: "24px",
          padding: "2.5rem 2.5rem",
          marginBottom: "4rem",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1.5rem",
          textAlign: "center",
        }} className="trust-banner">
          {[
            { emoji: "🏭", title: "Türkiye Üretimi", sub: "Gebze–Kocaeli Fabrika" },
            { emoji: "✅", title: "CE Sertifikalı", sub: "Avrupa standartları uyumu" },
            { emoji: "🔒", title: "10 Yıl Garanti", sub: "Yapısal kusur güvencesi" },
            { emoji: "🚚", title: "Ücretsiz Montaj", sub: "Tüm Türkiye geneli" },
          ].map((b, i) => (
            <div key={i} style={{ color: "#fff" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{b.emoji}</div>
              <div style={{ fontWeight: 800, fontSize: "0.95rem", marginBottom: "0.25rem" }}>{b.title}</div>
              <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.65)" }}>{b.sub}</div>
            </div>
          ))}
        </div>

        {/* Yorumlar */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(131,189,129,0.1)", border: "1px solid rgba(131,189,129,0.3)",
            borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1rem",
          }}>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#5a9958", letterSpacing: "0.05em" }}>
              MÜŞTERİ DENEYİMLERİ
            </span>
          </div>
          <h2 className="section-title" style={{ marginBottom: "0.8rem" }}>
            Gerçek Kullanıcılar, <span className="gradient-text">Gerçek Yorumlar</span>
          </h2>
          <p className="section-subtitle" style={{ maxWidth: "500px", margin: "0 auto" }}>
            Türkiye ve Avrupa&apos;daki müşterilerimizin deneyimleri, hizmet kalitemizin en güvenilir göstergesidir.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.5rem",
        }} className="reviews-grid">
          {reviews.map((r, i) => (
            <div key={i} className="card-hover glass-card" style={{ padding: "1.5rem" }}>
              {/* Yıldızlar */}
              <div style={{ display: "flex", gap: "3px", marginBottom: "0.8rem" }}>
                {Array(r.rating).fill(0).map((_, si) => (
                  <svg key={si} width="16" height="16" viewBox="0 0 24 24" fill="#83bd81">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p style={{ fontSize: "0.88rem", color: "#404e5e", lineHeight: 1.7, marginBottom: "1rem", fontStyle: "italic" }}>
                &ldquo;{r.text}&rdquo;
              </p>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: "0.88rem", color: "#404e5e" }}>{r.name}</div>
                  <div style={{ fontSize: "0.75rem", color: "#83bd81", fontWeight: 600 }}>{r.city}</div>
                </div>
                <span style={{
                  background: "rgba(64,78,94,0.08)", color: "#404e5e",
                  fontSize: "0.7rem", fontWeight: 700,
                  padding: "0.25rem 0.6rem", borderRadius: "50px",
                }}>
                  {r.product}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Pazar Payı / İstatistik tablo */}
        <div style={{ marginTop: "4rem" }}>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#404e5e", marginBottom: "1.5rem", textAlign: "center" }}>
            Rakamlarla Fenetre Systems
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%", borderCollapse: "collapse",
              fontSize: "0.9rem", color: "#404e5e",
              borderRadius: "16px", overflow: "hidden",
              boxShadow: "0 4px 20px rgba(64,78,94,0.08)",
            }}>
              <thead>
                <tr style={{ background: "linear-gradient(90deg, #83bd81, #5a9958)", color: "#fff" }}>
                  <th style={{ padding: "1rem 1.5rem", textAlign: "left", fontWeight: 700 }}>Metrik</th>
                  <th style={{ padding: "1rem 1.5rem", textAlign: "center", fontWeight: 700 }}>Değer</th>
                  <th style={{ padding: "1rem 1.5rem", textAlign: "left", fontWeight: 700 }}>Açıklama</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Yıllık Üretim Kapasitesi", "12.000+ Adet", "Tek vardiyalı fabrika kapasitesi"],
                  ["Hizmet Verilen Şehir", "81 İl", "Tüm Türkiye adrese teslim"],
                  ["Avrupa Hizmet Ülkesi", "36 Ülke", "Gümrük dahil kapıya teslimat"],
                  ["Ortalama Müşteri Puanı", "4.9 / 5.0", "Son 500 sipariş ortalaması"],
                  ["Montaj Başarı Oranı", "%99.7", "Sorunsuz kurulum yüzdesi"],
                  ["Ortalama Teslimat Süresi (TR)", "1,8 İş Günü", "Sipariş onayından teslimata"],
                ].map(([metrik, deger, acik], i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f8fffe", borderBottom: "1px solid rgba(131,189,129,0.12)" }}>
                    <td style={{ padding: "0.9rem 1.5rem", fontWeight: 600 }}>{metrik}</td>
                    <td style={{ padding: "0.9rem 1.5rem", textAlign: "center" }}>
                      <strong style={{ color: "#83bd81", fontSize: "1rem" }}>{deger}</strong>
                    </td>
                    <td style={{ padding: "0.9rem 1.5rem", color: "#5a6b7e" }}>{acik}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .trust-banner { grid-template-columns: 1fr 1fr !important; }
          .reviews-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .trust-banner { grid-template-columns: 1fr 1fr !important; }
          .reviews-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
