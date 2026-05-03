"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Pimapen sineklik ile standart sineklik arasındaki fark nedir?",
    a: `Pimapen pencere sistemleri, kendi alüminyum profillerine göre özel toleranslarla üretilmiş yiv ve kanallar içerir. 
    Standart sineklik bu kanallarla tam oturmazken, <strong>Pimapen uyumlu sineklik</strong> aynı profil standardında üretilir. 
    Sonuç olarak çerçeve ile pencere arasında hava ve böcek sızdırmayan milimetrik bir temas elde edilir. 
    Fenetre Systems, pimapen profiline uygun ölçü alım rehberi sunarak bu hassasiyeti garanti altına alıyor.`,
  },
  {
    q: "Ölçüleri nasıl alacağım, teknik bilgim olmasa da yapabilir miyim?",
    a: `Kesinlikle yapabilirsiniz. WhatsApp hattımıza yazdığınızda fotoğraflı ölçü alma kılavuzu anında iletilir. 
    Pencere iç açıklığının genişlik ve yüksekliğini, varsa profil çerçeve genişliğini ölçmeniz yeterli. 
    Yanlış ölçü endişesi taşıyanlar için <em>video görüntülü teknik danışmanlık</em> da ücretsiz sağlanır. 
    Alınan ölçüler sistemde onaylandıktan sonra üretim başlar; ölçü hatası durumunda yeniden üretim bedava yapılır.`,
  },
  {
    q: "Avrupa'da yaşıyorum, nasıl sipariş verebilirim?",
    a: `Avrupa'daki müşterilerimiz WhatsApp, e-posta ya da web formu üzerinden sipariş oluşturabiliyor. 
    Ödeme IBAN havalesi veya uluslararası kart ile alınıyor. Ürünler Gebze'den paketle çıkıyor, 
    gümrük beyannamesi ve çeki listesi biz tarafından düzenleniyor. Teslimat 4-10 iş günü içinde 
    kapınıza gerçekleşiyor. <strong>İngilizce ve Almanca</strong> teknik destek 09:00–18:00 saatleri arasında mevcut.`,
  },
  {
    q: "Plise sineklik ile plise perde arasında ne fark var?",
    a: `<strong>Plise sineklik</strong>, fiberglas veya çelik ağ kullanılan ve böcek girişini engelleyen sistemdir; 
    hava geçişini engellemiyor. <em>Plise perde</em> ise polyester kumaş kullanır; amacı ışığı filtrelemek 
    ve mahremiyeti korumaktır, böcek koruması sunmaz. İkisinin kombine kullanımı mümkündür; aynı anda 
    hem sineklik hem de perde uygulanabilen çift profil sistemimiz mevcuttur.`,
  },
  {
    q: "Honeycomb perde gerçekten enerji tasarrufu sağlar mı?",
    a: `Evet, ölçülebilir biçimde sağlar. Petek hücresel yapısı, cam ile kumaş arasında <strong>hareketsiz hava 
    yastığı</strong> oluşturur. Bu tabaka, kış aylarında ısı kaybını %20-30 oranında azaltır; yazın ise 
    dışarıdan gelen radyant ısıyı keser. Enerji Bakanlığı'nın yayımladığı bina enerji verimliliği 
    verilerine göre düzgün uygulanan hücresel perdeler, yıllık iklim giderini anlamlı biçimde düşürüyor.`,
  },
  {
    q: "Zip perde ne kadar rüzgara dayanır?",
    a: `Standart zip perde modellerimiz 80 km/saat rüzgar yüküne dayanacak şekilde test edilmiştir. 
    Fermuarlı yan ray sistemi, kumaşın kanaldan çıkmasını önler; bu nedenle rüzgarda dalgalanma ya da 
    sarkma olmaz. Sahil ve dağ gibi rüzgar yoğunluğu yüksek konumlarda <em>motorlu ve ağır sınıf kumaş</em> 
    seçeneği önerilmektedir.`,
  },
  {
    q: "Montaj için ayrıca ödeme yapmam gerekiyor mu?",
    a: `Türkiye genelindeki tüm siparişlerde <u>montaj ücretsiz</u> dahil edilmiştir. 
    Ekibimiz ürün tesliminin ardından randevu alarak gelir; montaj tamamlandıktan sonra 
    işlevsellik testi ve kullanım bilgilendirmesi yapılır. Garanti belgesi yerinde teslim edilir.`,
  },
  {
    q: "Ürün renklerini ve kumaş örneklerini görebilir miyim?",
    a: `75 renk ve kumaş seçeneğinin tamamı dijital katalog olarak WhatsApp hattımızdan talep üzerine iletilir. 
    İstanbul, Ankara ve İzmir'deki ürün noktalarımızda fiziksel numune incelemesi de mümkündür. 
    Özellikle <strong>honeycomb ve plise perde</strong> için dokunsal ve ışık geçirgenlik testini yerinde 
    yapmanızı öneririz; numune gönderimi de ücretsiz sağlanmaktadır.`,
  },
  {
    q: "Standart dışı pencere şekillerine (üçgen, trapez) uygulanabiliyor mu?",
    a: `Evet. Plise perde sistemimiz özel üretim sayesinde üçgen, trapez, paralelkenar ve çatı eğimine 
    sahip çerçevelere uygulanabiliyor. Bu ölçüler için standart ölçü formu değil, bizzat teknik 
    çizim onayı alınmaktadır. Ekibimiz <em>vidyo görüşmesiyle</em> ölçü almak için gereken noktaları gösteriyor.`,
  },
  {
    q: "Ürünlerin temizliği ve bakımı nasıl yapılır?",
    a: `Alüminyum profiller ıslak bez ya da hafif deterjanla silinebilir. Fiberglas ağlar ılık suyla 
    yıkanır; kimyasal solvent kullanılmaz. Kumaş perdeler için ise üreticinin onayladığı kumaş 
    temizleyici ya da düşük devirde yıkama programı önerilir. Yılda bir kez profil raylarına silikon 
    bazlı yağlayıcı sürülmesi, <strong>mekanizma ömrünü ciddi biçimde uzatır</strong>.`,
  },
  {
    q: "Bozulma veya hasar durumunda garanti kapsamı nasıl işler?",
    a: `Üretimden kaynaklanan profil çarpıklığı, mekanizma arızası veya kumaş kaynaklı kusurlar 
    10 yıllık garanti kapsamındadır. Hasar fotoğrafını WhatsApp ya da e-posta ile iletmeniz yeterli; 
    hasar değerlendirmesi 24 saat içinde yanıtlanır. Onaylanan hasarlar için <u>ücretsiz parça veya 
    ürün yenileme</u> yapılır.`,
  },
  {
    q: "Toplu sipariş veya bayilik almak istiyorum, nasıl başvurabilirim?",
    a: `Yüklenici, tadilat firması veya satış noktası olarak bayilik başvuruları WhatsApp hattımıza 
    "Bayilik Başvurusu" yazarak iletilir. Toplu siparişlerde özel fiyatlandırma, etiketleme ve 
    teslim programı hazırlanır. Avrupa'da distribütör olmak isteyen firmalar için <strong>İngilizce 
    bayilik paketi</strong> mevcuttur.`,
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="sss" style={{ padding: "6rem 0", background: "#fff" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 1.5rem" }}>

        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(131,189,129,0.1)", border: "1px solid rgba(131,189,129,0.3)",
            borderRadius: "50px", padding: "0.4rem 1rem", marginBottom: "1rem",
          }}>
            <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#5a9958", letterSpacing: "0.05em" }}>
              SIKÇA SORULAN SORULAR
            </span>
          </div>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>
            Merak Edilen Her Şey{" "}
            <span className="gradient-text">Tek Sayfada</span>
          </h2>
          <p className="section-subtitle">
            <a href="/" style={{ color: "#5a9958", fontWeight: 700, textDecoration: "none" }}>Sineklik firmaları</a> ve{" "}
            <a href="/" style={{ color: "#404e5e", fontWeight: 700, textDecoration: "none" }}>pimapen sineklik</a> hakkında
            en sık sorulan soruları açık ve doyurucu yanıtlarla derledik.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              border: `1px solid ${open === i ? "rgba(131,189,129,0.4)" : "rgba(64,78,94,0.1)"}`,
              borderRadius: "16px",
              overflow: "hidden",
              transition: "border-color 0.3s",
              boxShadow: open === i ? "0 4px 20px rgba(131,189,129,0.12)" : "none",
            }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "1.2rem 1.5rem", background: open === i ? "rgba(131,189,129,0.06)" : "#fff",
                  border: "none", cursor: "pointer", textAlign: "left", gap: "1rem",
                  transition: "background 0.2s",
                }}
              >
                <span style={{ fontSize: "0.97rem", fontWeight: 700, color: "#404e5e", lineHeight: 1.4 }}>
                  {faq.q}
                </span>
                <span style={{
                  flexShrink: 0,
                  width: "28px", height: "28px",
                  background: open === i ? "#83bd81" : "rgba(64,78,94,0.08)",
                  borderRadius: "8px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: open === i ? "#fff" : "#404e5e",
                  transition: "all 0.25s",
                }}>
                  {open === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>

              {open === i && (
                <div style={{ padding: "0 1.5rem 1.3rem", borderTop: "1px solid rgba(131,189,129,0.15)" }}>
                  <p
                    style={{ fontSize: "0.9rem", color: "#5a6b7e", lineHeight: 1.75, marginTop: "1rem" }}
                    dangerouslySetInnerHTML={{ __html: faq.a }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Schema.org FAQPage yapılandırılmış verisi */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map((f) => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": f.a.replace(/<[^>]+>/g, ""),
                },
              })),
            }),
          }}
        />
      </div>
    </section>
  );
}
