const steps = [
  {
    num: "01",
    title: "Ölçü ve Danışmanlık",
    desc: `WhatsApp veya telefon aracılığıyla pencere türünüz ve tercih ettiğiniz sistem hakkında bilgi aktarıyorsunuz. 
    Uzman ekibimiz hangi ürünün mimarinize en uygun olduğunu, renk ve kumaş seçeneklerini net biçimde açıklıyor. 
    Ölçüleri nasıl alacağınız konusunda fotoğraflı kılavuz anında paylaşılıyor.`,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Ölçü Onayı ve Sipariş",
    desc: `İlettiğiniz boyutlar sisteme girilir; teknik ekip çizimle doğrular. Sipariş formu onaylandıktan sonra 
    üretim başlar. Ödeme seçenekleri arasında banka havalesi, kredi kartı ve kapıda ödeme yer alıyor; Avrupa 
    siparişlerinde IBAN havalesi ya da uluslararası kart ile ödeme kabul ediliyor.`,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M9 12l2 2 4-4" />
        <path d="M20 6H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Fabrika Üretimi",
    desc: `Alüminyum profil kesiminden kumaş germe işlemine kadar tüm üretim aşamaları Gebze tesisimizde 
    gerçekleşir. Her birimi üç ayrı kontrol noktasında boyut, yüzey kalitesi ve mekanizma işlevselliği 
    açısından ölçülüyor. Hatalı tespit edilen ürün sevk edilmeden yeniden üretiliyor.`,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M2 20h20M4 20V10l8-6 8 6v10" />
        <rect x="9" y="15" width="6" height="5" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Profesyonel Paketleme",
    desc: `Tamamlanan ürünler köpük astar ve polietilen örtüyle sarılır; yüzey çizilmelerine karşı koruma 
    altına alınır. Paket içine montaj vidaları, kauçuk contalar ve fotoğraflı montaj talimatı konuluyor. 
    Avrupa gönderilerinde üçlü katlama karton kutu ve kırılmaz kenar bandı ekleniyor.`,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Kargo ve Takip",
    desc: `Türkiye içi siparişler anlaşmalı kargo firmasıyla 1-3 iş gününde teslim edilir. Avrupa 
    ülkelerine yönelik gönderiler uluslararası lojistik partnerleriyle 4-10 iş gününde kapınıza ulaşır. 
    Takip numarası ve tahmini teslimat saati SMS ile bildirilir.`,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "Montaj ve Teslim",
    desc: `Ürün elinize geçtikten sonra montaj ekibimiz randevu alarak gelir. Kurulum tamamlandığında 
    mekanizma, ağ gerginliği ve profil oturumu yerinde test edilir. Müşteriye kullanım, temizlik ve 
    bakım konusunda yüz yüze bilgilendirme yapılır; 10 yıllık garanti belgesi teslim edilir.`,
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <section id="surec" style={{ padding: "6rem 0", background: "#fff" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>

        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(64,78,94,0.07)", border: "1px solid rgba(64,78,94,0.15)",
            borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1rem",
          }}>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#404e5e", letterSpacing: "0.05em" }}>
              SİPARİŞTEN TESLİMATA
            </span>
          </div>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>
            6 Adımda <span className="gradient-text">Pürüzsüz Süreç</span>
          </h2>
          <p className="section-subtitle" style={{ maxWidth: "560px", margin: "0 auto" }}>
            İlk aramadan montaj tamamlanana kadar her adım planlanmış, her sorumluluk netleştirilmiştir.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.5rem" }} className="process-grid">
          {steps.map((s, i) => (
            <div key={i} style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "1.8rem",
              border: "1px solid rgba(64,78,94,0.09)",
              boxShadow: "0 4px 20px rgba(64,78,94,0.06)",
              position: "relative",
              overflow: "hidden",
            }} className="card-hover">
              {/* Büyük sayı arka planda */}
              <div style={{
                position: "absolute", top: "-10px", right: "-5px",
                fontSize: "5rem", fontWeight: 900, color: "rgba(131,189,129,0.08)",
                lineHeight: 1, userSelect: "none", pointerEvents: "none",
              }}>
                {s.num}
              </div>

              {/* İkon */}
              <div style={{
                width: "54px", height: "54px",
                background: i % 2 === 0
                  ? "linear-gradient(135deg, #83bd81, #a8d4a6)"
                  : "linear-gradient(135deg, #404e5e, #5a6b7e)",
                borderRadius: "14px",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", marginBottom: "1rem",
              }}>
                {s.icon}
              </div>

              <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#404e5e", marginBottom: "0.6rem" }}>
                {s.title}
              </h3>
              <p style={{ fontSize: "0.87rem", color: "#5a6b7e", lineHeight: 1.7 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Alt CTA */}
        <div style={{
          textAlign: "center", marginTop: "3rem",
          padding: "2.5rem",
          background: "linear-gradient(135deg, rgba(131,189,129,0.1), rgba(64,78,94,0.06))",
          borderRadius: "24px",
          border: "1px solid rgba(131,189,129,0.2)",
        }}>
          <p style={{ color: "#404e5e", fontSize: "1.1rem", fontWeight: 700, marginBottom: "1.2rem" }}>
            Süreci adım adım merak edenler için 7/24 danışmanlık hattımız açık.
          </p>
          <a
            href="https://wa.me/905403363873?text=Merhaba,%20sipari%C5%9F%20s%C3%BCreci%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank" rel="noopener noreferrer"
            className="btn-primary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            WhatsApp ile Süreci Başlatın
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .process-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
