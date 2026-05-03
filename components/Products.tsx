"use client";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: "sineklik",
    name: "Sineklik",
    anchor: "sineklik",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <path d="M2 7h20M2 12h20M2 17h20M7 2v20M12 2v20M17 2v20" />
      </svg>
    ),
    shortDesc: "PVC pencere sistemlerine kusursuz uyum sağlayan alüminyum çerçeveli sineklik.",
    features: ["Alüminyum profil gövde", "Fiberglas & çelik ağ seçeneği", "Her pencereye özel ölçü", "Kolay söküp takma"],
    tag: "En Çok Tercih Edilen",
    tagColor: "#83bd81",
    description: `Alüminyum profilden imal edilen sabit sineklik, PVC pencere sistemlerine milimetrik hassasiyetle uyum sağlar. 
    Fiberglas ya da çelik ağ seçenekleriyle üretilen bu ürün, hem <strong>dayanıklılık</strong> hem de uzun ömür açısından 
    rakipsiz bir çözüm sunar. Çerçeve boyutları, siparişte belirtilen ölçülere göre özel kesilir; standart dışı pencere 
    açıklıklarına da eksiksiz uygulanır. Montaj süresi 15-20 dakikayı geçmez.`,
  },
  {
    id: "plise-sineklik",
    name: "Plise Sineklik",
    anchor: "plise-sineklik",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M3 3h18v18H3z" />
        <path d="M7 3v18M11 3v18M15 3v18M19 3v18" />
      </svg>
    ),
    shortDesc: "Dışa açılan kapılar ve geniş cam cephelere uygun akordeon katlanan plise sineklik sistemi.",
    features: ["Akordeon katlama mekanizması", "Tek & çift kanat seçeneği", "180° açılım kapasitesi", "UV'e dayanıklı kumaş"],
    tag: "Öne Çıkan",
    tagColor: "#404e5e",
    description: `Balkon kapıları ve Fransız kapılar için tasarlanan plise sineklik, petek katlama sistemiyle kapı açıldığında 
    tamamen yana çekilerek <em>görüş alanını engellemiyor</em>. Alüminyum üst ve alt ray ile kılavuzlanan kumaş, 
    rüzgarda bile yerinden oynamıyor. Tek veya çift kanat seçenekleriyle 3 metreye kadar genişliklere uygulanabiliyor.`,
  },
  {
    id: "plise-perde",
    name: "Plise Perde",
    anchor: "plise-perde",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M4 2h16v20H4z" />
        <path d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
    shortDesc: "Işığı filtreleyen, mahremiyeti koruyan, zarif katlanan iç mekan plise perde sistemi.",
    features: ["Yarı saydam & blackout kumaş", "30+ renk seçeneği", "Üst & alt'tan ayarlama", "Eğimli cama uygun"],
    tag: "Dekoratif Seçim",
    tagColor: "#83bd81",
    description: `Plise perde, ışığı fraksiyonel olarak filtreleyip içeriyi dış meraktan koruyan modern bir pencere çözümüdür. 
    Yarı saydam kumaşlardan <strong>tam blackout</strong> seçeneklere uzanan geniş portföyüyle her oda için uygun varyant 
    mevcut. Eğimli, üçgen ya da trapez pencere şekillerine de uyarlanabilen bu sistem, standart perdelerle kaplanaması 
    mümkün olmayan cephelere de estetik cevap veriyor.`,
  },
  {
    id: "jaluzi-perde",
    name: "Jaluzi Perde",
    anchor: "jaluzi-perde",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M3 5h18M3 9h18M3 13h18M3 17h18M3 21h18" />
        <path d="M8 2v3M16 2v3" />
      </svg>
    ),
    shortDesc: "Işık açısını milimetre hassasiyetinde kontrol eden alüminyum lamel jaluzi perde.",
    features: ["25 & 50 mm lamel genişliği", "Motorlu sistem opsiyonu", "Korozyon dayanımlı profil", "Ofis & konut uyumlu"],
    tag: "Işık Kontrolü",
    tagColor: "#404e5e",
    description: `Alüminyum lamellerin her biri bağımsız olarak döndürülebiliyor; bu sayede sabahın ilk ışığından akşam 
    karanlığına kadar odanın aydınlatma dengesi tek hareketle ayarlanıyor. 25 mm ve 50 mm lamel genişliği seçenekleri, 
    mekânın ihtiyacına göre belirleniyor. <em>Motorlu versiyon</em>, akıllı ev sistemleriyle de entegre çalışıyor.`,
  },
  {
    id: "duet-perde",
    name: "Düet Perde",
    anchor: "duet-perde",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M4 2h7v20H4zM13 2h7v20h-7z" />
        <path d="M4 7h7M4 12h7M4 17h7M13 7h7M13 12h7M13 17h7" />
      </svg>
    ),
    shortDesc: "Aynı kasada birleşen iki kumaş katmanıyla gündüz-gece tam kontrol sunan düet perde.",
    features: ["Çift kumaş katmanı", "Geçirgen + opak bant", "Aynı kasada iki işlev", "Temiz & modern görünüm"],
    tag: "Premium",
    tagColor: "#83bd81",
    description: `Bir kasaya yerleştirilmiş iki farklı kumaş katmanı, perde yüksekliği konumlandırılarak hem şeffaf hem de 
    opak bantları aynı anda veya ayrı ayrı kullanılabiliyor. <strong>Gündüz</strong> şeffaf bant ışığı süzerken, 
    <strong>gece</strong> opak bant tam mahremiyet sağlıyor. Minimalist tasarımı, modern iç mekânların vazgeçilmez 
    tamamlayıcısı haline getiriyor.`,
  },
  {
    id: "honeycomb-perde",
    name: "Honeycomb Perde",
    anchor: "honeycomb-perde",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M12 2l5 3v6l-5 3-5-3V5l5-3zM2 8l5 3v6l-5-3V8zM17 8l5 3v6l-5-3V8z" />
        <path d="M7 17l5 3 5-3" />
      </svg>
    ),
    shortDesc: "Petek hücre yapısıyla ısı ve ses yalıtımı sağlayan, enerji tasarruflu honeycomb perde.",
    features: ["Çift cidarlı petek hücre", "Isı yalıtımı (%30 tasarruf)", "Ses emilimi özelliği", "Blackout & filtre varyant"],
    tag: "Enerji Tasarrufu",
    tagColor: "#404e5e",
    description: `Hücresel petek yapısı sayesinde cam ile kumaş arasında <em>hareketsiz hava katmanı</em> oluşturan honeycomb 
    perde, kışın ısıyı içeride hapsederken yazın dışarıdan gelen radyant enerjiyi kesiyor. Enerji giderlerinde ciddi 
    azalma sağlamasının yanı sıra ses emilimi de kayda değer düzeyde. Özellikle cam balkon ve büyük cephe uygulamalarında 
    tercih ediliyor.`,
  },
  {
    id: "zip-perde",
    name: "Zip Perde",
    anchor: "zip-perde",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <rect x="3" y="2" width="18" height="20" rx="2" />
        <path d="M7 2v20M17 2v20M3 7h4M17 7h4M3 12h4M17 12h4M3 17h4M17 17h4" />
      </svg>
    ),
    shortDesc: "Yan kılavuz ray sistemiyle rüzgarda sabit kalan dış mekan güneş ve yağmur kontrol perdesi.",
    features: ["Yan fermuarlı kılavuz ray", "Rüzgar 80 km/h dayanım", "UV dayanımlı teknik kumaş", "Motorlu sistem"],
    tag: "Dış Mekan",
    tagColor: "#83bd81",
    description: `Zip perde, kenar kanalına gömülü fermuarıyla kumaşın her koşulda ray içinde kalmasını garantiliyor. 
    80 km/saat rüzgara kadar dayanım sağlayan teknik kumaş, <strong>UV radyasyon</strong> ve yağmura karşı da 
    üstün koruma sunuyor. Balkon, teras ve büyük cam cepheleri dış mekan etkilerinden yalıtarak enerji verimliliğini 
    artırıyor. Motorlu versiyonlar uzaktan kumanda veya akıllı ev sistemiyle entegre.`,
  },
];

export default function Products() {
  return (
    <section id="urunler" style={{ padding: "6rem 0", background: "#fff" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>

        {/* Başlık */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(131,189,129,0.1)", border: "1px solid rgba(131,189,129,0.3)",
            borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1rem",
          }}>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#5a9958", letterSpacing: "0.05em" }}>
              ÜRÜN AİLESİ
            </span>
          </div>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>
            7 Farklı Sistem, <span className="gradient-text">Tek Adres</span>
          </h2>
          <p className="section-subtitle" style={{ maxWidth: "620px", margin: "0 auto" }}>
            <a href="/" style={{ color: "#404e5e", fontWeight: 700, textDecoration: "none" }}>Sineklik firmaları</a> arasında
            en geniş ürün portföyüyle hizmet veren Fenetre Systems, her pencere tipine ve mimariye özel çözüm sunuyor.
          </p>
        </div>

        {/* Ürün kartları */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: "1.5rem",
        }}>
          {products.map((p) => (
            <article
              key={p.id}
              id={p.anchor}
              className="card-hover"
              style={{
                background: "#fff",
                borderRadius: "20px",
                border: "1px solid rgba(64,78,94,0.1)",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(64,78,94,0.06)",
              }}
            >
              {/* Kart üstü */}
              <div style={{
                background: "linear-gradient(135deg, #f0faf0, #e8f4f8)",
                padding: "1.5rem",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <div style={{
                  width: "60px", height: "60px",
                  background: "#fff",
                  borderRadius: "14px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#83bd81",
                  boxShadow: "0 4px 16px rgba(131,189,129,0.2)",
                }}>
                  {p.icon}
                </div>
                <span style={{
                  background: p.tagColor,
                  color: "#fff",
                  fontSize: "0.7rem", fontWeight: 700,
                  padding: "0.3rem 0.8rem",
                  borderRadius: "50px",
                  letterSpacing: "0.04em",
                }}>
                  {p.tag}
                </span>
              </div>

              {/* Kart içerik */}
              <div style={{ padding: "1.5rem" }}>
                <h3 style={{
                  fontSize: "1.25rem", fontWeight: 800,
                  color: "#404e5e", marginBottom: "0.5rem",
                }}>
                  <a href={`#${p.anchor}`} style={{ textDecoration: "none", color: "inherit" }}>
                    {p.name}
                  </a>
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#5a6b7e", lineHeight: 1.6, marginBottom: "1rem" }}>
                  {p.shortDesc}
                </p>

                {/* Özellikler listesi */}
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1rem", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                  {p.features.map((f, i) => (
                    <li key={i} style={{
                      display: "flex", alignItems: "center", gap: "8px",
                      fontSize: "0.83rem", color: "#404e5e", fontWeight: 500,
                    }}>
                      <span style={{
                        width: "18px", height: "18px", borderRadius: "50%",
                        background: "rgba(131,189,129,0.2)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0,
                      }}>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="#83bd81" strokeWidth="2.5" strokeLinecap="round">
                          <path d="M2 6l2.5 2.5L10 3.5" />
                        </svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a href="https://wa.me/905403363873?text=Merhaba,%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener noreferrer" style={{
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  color: "#83bd81", fontWeight: 700, fontSize: "0.88rem",
                  textDecoration: "none", transition: "gap 0.2s",
                }}>
                  Teklif Al <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
