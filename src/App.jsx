import React, { useEffect, useState } from "react";
import PageLoader from "./PageLoader.jsx";
import { KvkkModal } from "./KvkkModal.jsx";
import { LOGO_SRC } from "./brand.js";
import { FaqAccordion } from "./FaqAccordion.jsx";
import { GlassStatValue, GlassStatStatic, QuickStatValue, QuickStatPercent } from "./StatValue.jsx";
import {
  IconStock,
  IconCart,
  IconLedger,
  IconUsers,
  IconChart,
  IconShield,
  IconBolt,
  IconGlobe,
  IconTrend,
  IconCheck,
  IconArrowRight,
  IconFaqRocket,
  IconFaqMobile,
  IconFaqCard,
  IconFaqSync,
  IconContactPhone,
  IconContactMail,
  IconContactMap,
  IconStar,
  IconCrown,
} from "./Icons.jsx";

/** Cam kartlar — güven ve ölçek (sayılar 0’dan yükselir) */
const stats = [
  {
    Icon: IconUsers,
    grad: 1,
    countType: "intPlus",
    countEnd: 875,
    suffix: "+",
    title: "Kayıtlı şirket",
    sub: "Perakendeden üretime farklı ekipler",
    chip: "+14% son yıl",
  },
  {
    Icon: IconTrend,
    grad: 2,
    countType: "intPlus",
    countEnd: 42000,
    suffix: "+",
    title: "Aylık kayıt satırı",
    sub: "Operasyon hacmi (giriş/çıkış)",
    chip: "Son çeyrek",
  },
  {
    Icon: IconBolt,
    grad: 3,
    countType: "percent",
    countEnd: 99.9,
    decimals: 1,
    title: "Hizmet sürekliliği",
    sub: "Planlı bakım pencereleri hariç",
    chip: "SLA hedefi",
  },
  {
    Icon: IconShield,
    grad: 4,
    countType: "suffixBit",
    countEnd: 256,
    suffix: "-bit",
    title: "Şifreleme katmanı",
    sub: "AES + TLS ile uçtan uca",
    chip: "PCI uyumlu altyapı",
  },
  {
    Icon: IconGlobe,
    grad: 5,
    countType: "static",
    staticValue: "24/7",
    title: "Canlı erişim",
    sub: "Panel ve API her zaman açık",
    chip: "Çoklu bölge yedekli",
  },
  {
    Icon: IconChart,
    grad: 6,
    countType: "rating",
    countEnd: 4.7,
    decimals: 1,
    suffix: "/5",
    title: "Memnuniyet skoru",
    sub: "Gerçek kullanıcı oyları",
    chip: "Anket + destek puanı",
  },
];

const faqItems = [
  {
    id: "q1",
    Icon: IconFaqRocket,
    q: "StokBurada’ya nasıl hızlıca başlarım?",
    a: "Kayıt formunu doldurup e-postanızı doğruladıktan sonra panel açılır; ilk ürün ve depo kayıtlarını sihirbazla dakikalar içinde tamamlayabilirsiniz.",
  },
  {
    id: "q2",
    Icon: IconFaqMobile,
    q: "Telefon ve tabletten sorunsuz kullanır mıyım?",
    a: "Evet. Arayüz responsive’tir; sahada barkod okuma ve hızlı satış için mobil tarayıcıdan tam işlev kullanılabilir.",
  },
  {
    id: "q3",
    Icon: IconFaqCard,
    q: "Ödeme ve faturalama nasıl işler?",
    a: "Abonelik kartla veya havale ile yenilenir; fatura PDF’leri panelden indirilebilir. Kurumsal paketlerde özel vade ve teklif süreci vardır.",
  },
  {
    id: "q4",
    Icon: IconFaqSync,
    q: "Plan veya kullanıcı sayısını sonra değiştirebilir miyim?",
    a: "İstediğiniz zaman paket yükseltip düşürebilir, kullanıcı lisanslarını anında güncelleyebilirsiniz; verileriniz aynı hesapta kalır.",
  },
  {
    id: "q5",
    Icon: IconFaqRocket,
    q: "Verilerim nerede ve nasıl korunuyor?",
    a: "Veriler bulut bölgesinde şifreli depolanır; yedekleme ve erişim günlükleri kurumsal politikalara uygundur.",
  },
  {
    id: "q6",
    Icon: IconFaqMobile,
    q: "Excel veya başka sistemden aktarım var mı?",
    a: "Ürün ve cari listeleri şablonla içe aktarabilir; raporları Excel’e aktararak mevcut süreçlerinizle uyumlu çalışırsınız.",
  },
  {
    id: "q7",
    Icon: IconFaqCard,
    q: "Deneme bittiğinde ne olur, kredi kartı zorunlu mu?",
    a: "Deneme süresi sonunda ücretli plana geçebilir veya hesabı kapatabilirsiniz; deneme için kart bilgisi istenmez.",
  },
];

const rotatingTexts = [
  "Stoklarınızı Kolayca Yönetin",
  "Satışlarınızı Anlık Takip Edin",
  "Tüm İş Sürecinizi Tek Yerden Kontrol Edin",
];

/** Hemen Başla altı — stokburada tarzı kısa güven mesajları; ikonlar tek renk (CSS) */
const heroPills = [
  {
    Icon: IconBolt,
    label: "Hızlı Kurulum",
    tip: "Ekibiniz dakikalar içinde kullanmaya başlasın.",
  },
  {
    Icon: IconShield,
    label: "Güvenli",
    tip: "Kurumsal güvenlik standartları ve şifreli erişim.",
  },
  {
    Icon: IconGlobe,
    label: "Bulut Tabanlı",
    tip: "Her yerden erişim; bakım ve altyapı yükü sizde değil.",
  },
];

const featureGrid = [
  {
    iconGrad: 1,
    badge: "Popüler",
    badgeVariant: "blue",
    title: "Envanter netliği",
    desc: "Stok seviyelerini anlık görün; kritik ürünler için uyarı alın.",
    tip: "Depo bazlı görünüm ve minimum stok eşikleri.",
    Icon: IconStock,
    items: ["Canlı stok durumu", "Çoklu depo", "Uyarı kuralları"],
  },
  {
    iconGrad: 2,
    badge: "Yeni",
    badgeVariant: "green",
    title: "Satış hattı",
    desc: "Tek ekrandan satış çıkışı; hız kesmeden işlem tamamlayın.",
    tip: "Fiş ve cari hareketleri aynı akışta.",
    Icon: IconCart,
    items: ["Hızlı çıkış", "Fatura / irsaliye", "Cari bağlantısı"],
  },
  {
    iconGrad: 3,
    badge: "Pro",
    badgeVariant: "slate",
    title: "Özet & rapor",
    desc: "Özet tablolar ve dışa aktarılabilir raporlarla yönünüzü görün.",
    tip: "Excel ve PDF ile paylaşıma hazır.",
    Icon: IconLedger,
    items: ["Özet paneller", "Dönem karşılaştırma", "Dışa aktarım"],
  },
  {
    iconGrad: 4,
    badge: "",
    badgeVariant: "",
    title: "Cari merkezi",
    desc: "Müşteri ve tedarikçi carileri; bakiye ve hareket tek listede.",
    tip: "Özel fiyat listeleri ve vade takibi.",
    Icon: IconUsers,
    items: ["Cari kartlar", "Hareket geçmişi", "Bakiye özeti"],
  },
  {
    iconGrad: 5,
    badge: "",
    badgeVariant: "",
    title: "Performans",
    desc: "Satış ve stok trendlerini grafiklerle takip edin.",
    tip: "Takım içi rapor paylaşımı.",
    Icon: IconChart,
    items: ["Trend grafikleri", "Ürün bazlı analiz", "Kayıtlı görünümler"],
  },
  {
    iconGrad: 6,
    badge: "Kurumsal",
    badgeVariant: "slate",
    title: "Erişim kontrolü",
    desc: "Kim hangi ekranı görür; yetkiler rol bazlı yönetilsin.",
    tip: "Denetim izi ve güvenli oturum.",
    Icon: IconShield,
    items: ["Rol tanımları", "İzin şablonları", "Oturum güvenliği"],
  },
];

const steps = [
  { step: "01", title: "Başlayın", desc: "Hesabınızı oluşturun; dakikalar içinde kurulumu tamamlayın." },
  { step: "02", title: "Yapılandırın", desc: "İşletmenize uygun şablon ve ayarları seçin." },
  { step: "03", title: "Ölçekleyin", desc: "Ekibinizi büyütün; raporlarla performansı takip edin." },
];

function App() {
  const [textIndex, setTextIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [kvkkOpen, setKvkkOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    if (!navOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [navOpen]);
  const goToApp = () => {
  window.location.href = "https://app.stokburada.com.tr";
};

  useEffect(() => {
    const currentText = rotatingTexts[textIndex];
    const finishedTyping = typedText === currentText;
    const finishedDeleting = typedText === "";

    const delay = isDeleting ? 42 : 72;
    const pause = finishedTyping ? 1600 : finishedDeleting && isDeleting ? 400 : delay;

    const timer = setTimeout(() => {
      if (!isDeleting && !finishedTyping) {
        setTypedText(currentText.slice(0, typedText.length + 1));
        return;
      }
      if (!isDeleting && finishedTyping) {
        setIsDeleting(true);
        return;
      }
      if (isDeleting && !finishedDeleting) {
        setTypedText(currentText.slice(0, typedText.length - 1));
        return;
      }
      if (isDeleting && finishedDeleting) {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % rotatingTexts.length);
      }
    }, pause);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, textIndex]);

  return (
    <div className="page">
      <KvkkModal open={kvkkOpen} onClose={() => setKvkkOpen(false)} />
      <PageLoader />
      <div className="noise" aria-hidden />
      <header className="topbar">
        <div className="container navWide">
          <a href="#" className="brand" onClick={() => setNavOpen(false)}>
            <img src={LOGO_SRC} alt="" className="logo" width={32} height={32} />
            StokBurada
          </a>
          <div className="headerActions">
            <a href="#fiyatlandirma" className="btn btnGhost btnSm headerCtaFree" onClick={goToApp}>
              Ücretsiz başla
            </a>
            <button type="button" className="btn btnPrimary btnSm" onClick={goToApp}>
              Giriş yap
            </button>
          </div>
          <button
            type="button"
            className={`navToggle ${navOpen ? "navToggle--open" : ""}`}
            aria-expanded={navOpen}
            aria-controls="main-nav"
            aria-label={navOpen ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setNavOpen((o) => !o)}
          >
            <span className="navToggleInner">
              <span className="navToggleBar" />
              <span className="navToggleBar" />
              <span className="navToggleBar" />
            </span>
          </button>
        </div>
      </header>
      {navOpen ? (
        <button
          type="button"
          className="navBackdrop"
          aria-label="Menüyü kapat"
          onClick={() => setNavOpen(false)}
        />
      ) : null}
      <nav
        id="main-nav"
        className={`navLinks ${navOpen ? "navLinks--open" : ""}`}
        aria-label="Ana menü"
      >
        <button type="button" className="navDrawerClose" onClick={() => setNavOpen(false)} aria-label="Menüyü kapat">
          ×
        </button>
        <a href="#ozellikler" onClick={() => setNavOpen(false)}>
          Özellikler
        </a>
        <a href="#nasil" onClick={() => setNavOpen(false)}>
          Nasıl çalışır
        </a>
        <a href="#fiyatlandirma" className="navLink--pricing" onClick={() => setNavOpen(false)}>
          Fiyatlandırma
        </a>
        <a href="#sss" onClick={() => setNavOpen(false)}>
          SSS
        </a>
        <a href="#iletisim" onClick={() => setNavOpen(false)}>
          İletişim
        </a>
        <div className="navMobileActions">
          <a href="#fiyatlandirma" className="btn btnGhost btnBlock btnSm navMobileCta" onClick={goToApp}>
            Ücretsiz başla
          </a>
          <button type="button" className="btn btnPrimary btnBlock btnSm" onClick={goToApp}>
            Giriş yap
          </button>
        </div>
      </nav>

      <main>
        <div className="container">
          <section className="hero heroTone motionHero">
            <div className="heroTitleBlock">
              <h1 className="heroTitle">
                <span className="heroTitleText">StokBurada</span>
              </h1>
            </div>
            <p className="typingLine">
              {typedText}
              <span className="cursor">|</span>
            </p>
            <p className="heroSub">
              Stok, satış ve operasyonu tek platformda yönetin. Hızlı kurulum, güvenli altyapı ve modern
              kullanıcı deneyimi.
            </p>
            <div className="heroButtons">
              <a href="#fiyatlandirma" className="btn btnPrimary btnModern heroCta">
                <span>Hemen Başla</span>
                <IconArrowRight />
              </a>
              <a href="#iletisim-form" className="btn btnGhost btnModern heroCta">
                <span>İletişime geç</span>
              </a>
            </div>
            <div className="heroPillsRow">
              {heroPills.map((p) => {
                const Pi = p.Icon;
                return (
                  <div key={p.label} className="pillWide" tabIndex={0}>
                    <div className="pillWideIcon" aria-hidden>
                      <Pi />
                    </div>
                    <span className="pillWideLabel">{p.label}</span>
                    <div className="pillWideTooltip" role="tooltip">
                      {p.tip}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="quickStatsWrap motionFade">
              <p className="quickStatsLabel">Öne çıkan metrikler</p>
              <div className="quickStats quickStats--modern">
                <article className="quickStatCard">
                  <div className="quickStatIcon quickStatIcon--users" aria-hidden>
                    <IconUsers />
                  </div>
                  <div className="quickStatText">
                    <QuickStatValue end={1000} suffix="+" />
                    <small>Aktif hesap</small>
                  </div>
                </article>
                <article className="quickStatCard">
                  <div className="quickStatIcon quickStatIcon--trend" aria-hidden>
                    <IconTrend />
                  </div>
                  <div className="quickStatText">
                    <QuickStatValue end={50000} suffix="+" />
                    <small>Günlük işlem satırı</small>
                  </div>
                </article>
                <article className="quickStatCard">
                  <div className="quickStatIcon quickStatIcon--bolt" aria-hidden>
                    <IconBolt />
                  </div>
                  <div className="quickStatText">
                    <QuickStatPercent end={99.9} />
                    <small>Erişilebilirlik</small>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </div>

        <section id="performans" className="statsSectionFull" aria-labelledby="stats-heading">
          <div className="container statsInner">
            <h2 id="stats-heading">Altyapı gücünü hissedin</h2>
            <p className="subHead">Ölçeklenebilir mimari; yoğun işlemde bile tutarlı performans.</p>
            <div className="grid">
              {stats.map((item) => {
                const Ic = item.Icon;
                return (
                  <article key={item.title} className="glassCard glassCardStat">
                    <div className={`iconBox statIcon statIcon--${item.grad}`}>
                      <Ic />
                    </div>
                    {item.countType === "static" ? (
                      <GlassStatStatic>{item.staticValue}</GlassStatStatic>
                    ) : (
                      <GlassStatValue
                        type={item.countType}
                        end={item.countEnd}
                        suffix={item.suffix ?? ""}
                        decimals={item.decimals ?? 0}
                      />
                    )}
                    <div className="titleRow">
                      <span className="title">{item.title}</span>
                      <span className="titleArrow" aria-hidden>
                        ↗
                      </span>
                    </div>
                    <div className="sub">{item.sub}</div>
                    <div className="chip">{item.chip}</div>
                    <div className="line" />
                  </article>
                );
              })}
            </div>
            <p className="statsDisclaimer">* Tüm istatistikler gerçek zamanlı olarak güncellenmektedir</p>
          </div>
        </section>

        <div className="featuresBand" id="ozellikler">
          <div className="container">
            <section className="sectionBlock featuresSection motionStagger">
              <div className="sectionHead sectionHeadPurple">
                <h2>Özellikler</h2>
                <p className="muted lead">
                  İşletmenizin ihtiyaç duyduğu tüm araçlar tek bir platformda.
                </p>
              </div>
              <div className="featuresGrid6">
                {featureGrid.map((f) => {
                  const Ic = f.Icon;
                  return (
                    <article key={f.title} className="featureCardPro">
                      <div className="featureCardTop">
                        <div className={`featureIconGrad featureIconGrad--${f.iconGrad}`}>
                          <Ic />
                        </div>
                        {f.badge ? (
                          <span className={`miniBadge miniBadge-${f.badgeVariant || "blue"}`}>{f.badge}</span>
                        ) : (
                          <span className="miniBadge miniBadge-empty" aria-hidden />
                        )}
                      </div>
                      <h3>{f.title}</h3>
                      <p className="featureDesc">{f.desc}</p>
                      <ul className="checkList">
                        {f.items.map((li) => (
                          <li key={li}>
                            <IconCheck />
                            <span>{li}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="cardHoverTip" role="tooltip">
                        {f.tip}
                      </div>
                      <button type="button" className="cardCta">
                        <span>Daha fazla bilgi</span>
                        <IconArrowRight />
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        </div>

        <div className="container">
          <section id="nasil" className="sectionBlock motionStagger">
            <div className="sectionHead">
              <span className="pillLabel">Nasıl çalışır</span>
              <h2>Üç adımda başlayın</h2>
              <p className="muted">Karmaşık kurulum yok; ekibiniz hızlıca adapte olur.</p>
            </div>
            <div className="stepsRow">
              {steps.map((s) => (
                <div key={s.step} className="stepCard">
                  <span className="stepNum">{s.step}</span>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section id="fiyatlandirma" className="pricingSection motionStagger">
          <div className="container">
            <div className="sectionHead">
              <span className="pillLabel">Fiyatlandırma</span>
              <h2>Size uygun paket</h2>
              <p className="muted">İhtiyacınıza göre başlayın; paketleri istediğiniz zaman yükseltebilirsiniz.</p>
            </div>
            <div className="pricingGrid pricingGrid--tier">
              <article className="priceCard priceTier priceTier--starter">
                <div className="priceTierStack">
                  <div className="priceTierIcon priceTierIcon--soft" aria-hidden>
                    <IconBolt />
                  </div>
                  <h3>Başlangıç</h3>
                  <p className="priceTierPitch">Temel işlevlerle hızlı başlangıç.</p>
                </div>
                <div className="priceTierPriceBlock">
                  <p className="priceTierAmount">
                    ₺0<span className="priceTierPeriod">/ay</span>
                  </p>
                </div>
                <ul className="priceFeatureList priceFeatureList--plain">
                  <li>
                    <IconCheck /> Stok ve ürün yönetimi
                  </li>
                  <li>
                    <IconCheck /> Satış kayıtları
                  </li>
                  <li>
                    <IconCheck /> Özet raporlar
                  </li>
                  <li>
                    <IconCheck /> E-posta desteği
                  </li>
                </ul>
                <button type="button" className="btn btnGhost btnBlock btnPrice btnPrice--tierMinimal">
                  Ücretsiz başla <IconArrowRight />
                </button>
              </article>
              <article className="priceCard priceTier priceTier--featured">
                <span className="priceTierBadge">Öne çıkan</span>
                <div className="priceTierStack">
                  <div className="priceTierIcon priceTierIcon--soft priceTierIcon--accent" aria-hidden>
                    <IconStar />
                  </div>
                  <h3>Profesyonel</h3>
                  <p className="priceTierPitch">Rapor, entegrasyon ve API ile bir üst seviye.</p>
                </div>
                <div className="priceTierPriceBlock">
                  <p className="priceTierAmount priceTierAmount--sale">
                    <span className="priceTierWas">₺399</span>
                    <span className="priceTierNow">
                      ₺299<span className="priceTierPeriod">/ay</span>
                    </span>
                  </p>
                </div>
                <ul className="priceFeatureList priceFeatureList--plain">
                  <li>
                    <IconCheck /> Gelişmiş raporlar
                  </li>
                  <li>
                    <IconCheck /> Muhasebe entegrasyonu
                  </li>
                  <li>
                    <IconCheck /> API erişimi
                  </li>
                  <li>
                    <IconCheck /> Öncelikli destek
                  </li>
                </ul>
                <button type="button" className="btn btnPrimary btnBlock btnPrice btnPrice--tierMinimal">
                  Bu planla devam et <IconArrowRight />
                </button>
              </article>
              <article className="priceCard priceTier priceTier--enterprise">
                <div className="priceTierStack">
                  <div className="priceTierIcon priceTierIcon--soft" aria-hidden>
                    <IconCrown />
                  </div>
                  <h3>Kurumsal</h3>
                  <p className="priceTierPitch">SLA, güvenlik ve özel entegrasyon ihtiyaçları için.</p>
                </div>
                <div className="priceTierPriceBlock">
                  <p className="priceTierAmount priceTierAmount--custom">Teklif</p>
                  <p className="priceTierCustomHint">Kapsam birlikte belirlenir.</p>
                </div>
                <ul className="priceFeatureList priceFeatureList--plain">
                  <li>
                    <IconCheck /> Yazılı SLA
                  </li>
                  <li>
                    <IconCheck /> Kurumsal entegrasyon
                  </li>
                  <li>
                    <IconCheck /> Özel raporlama
                  </li>
                  <li>
                    <IconCheck /> 7/24 destek
                  </li>
                </ul>
                <button type="button" className="btn btnGhost btnBlock btnPrice btnPrice--tierMinimal">
                  İletişime geç <IconArrowRight />
                </button>
              </article>
            </div>
            <p className="pricingFootnote">
              Tüm planlar 14 gün ücretsiz deneme içerir · Kredi kartı gerekmez
            </p>
          </div>
        </section>

        <div className="container">
          <section id="sss" className="sectionBlock faqSection">
            <div className="sectionHead">
              <span className="pillLabel">SSS</span>
              <h2>Merak edilenler</h2>
              <p className="muted">StokBurada web uygulaması hakkında sık sorulanlar.</p>
            </div>
            <FaqAccordion items={faqItems} />
          </section>

          <section className="ctaBanner preContactCtaModern" aria-label="Ücretsiz deneme ve iletişim">
            <div className="ctaInner preContactCtaInner">
              <div className="preContactCtaCopy">
                <h3 className="preContactCtaTitle">14 gün ücretsiz deneyin</h3>
                <p className="preContactCtaSub">
                  Kart gerekmez. Sorularınız için formu doldurun; kısa sürede size dönelim.
                </p>
              </div>
              <div className="preContactCtaActions">
                <a href="#iletisim-form" className="btn btnPrimary btnModern preContactCtaBtn">
                  Ücretsiz dene
                  <IconArrowRight />
                </a>
                <a
                  href="#iletisim-form"
                  className="btn btnModern preContactCtaBtn btnGhostLight"
                >
                  İletişime geç
                </a>
              </div>
            </div>
          </section>

          <section className="contactSection" id="iletisim">
            <div className="container contactInner contactInner--modern">
              <div className="contactText">
                <span className="contactKicker">İletişim</span>
                <h2>Bizimle iletişime geçin</h2>
                <p className="muted contactLead">
                  Satış öncesi sorular, teknik destek veya iş birliği için yazın; ekibimiz mesai saatlerinde
                  genelde aynı gün içinde döner.
                </p>
                <ul className="contactChannels">
                  <li>
                    <span className="contactChannelIcon" aria-hidden>
                      <IconContactPhone />
                    </span>
                    <div>
                      <span className="contactChannelLabel">Cep telefonu</span>
                      <a href="tel:+908501234567">0553 175 2886</a>
                    </div>
                  </li>
                  <li>
                    <span className="contactChannelIcon" aria-hidden>
                      <IconContactMail />
                    </span>
                    <div>
                      <span className="contactChannelLabel">E-posta</span>
                      <a href="mailto:adilyilmaztekinn@gmail.com">adilyilmaztekinn@gmail.com</a>
                    </div>
                  </li>
                  <li>
                    <span className="contactChannelIcon" aria-hidden>
                      <IconContactMap />
                    </span>
                    <div>
                      <span className="contactChannelLabel">Konum</span>
                      <span className="contactChannelValue">İstanbul, Türkiye · Uzaktan &amp; hibrit ekip</span>
                    </div>
                  </li>
                </ul>
              </div>
              <form
                id="iletisim-form"
                className="contactForm contactForm--card"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="contactFormGlow" aria-hidden />
                <label className="srOnly" htmlFor="contact-name">
                  Ad Soyad
                </label>
                <input id="contact-name" type="text" placeholder="Ad Soyad" className="contactInput" />
                <label className="srOnly" htmlFor="contact-email">
                  E-posta
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="E-posta adresiniz"
                  className="contactInput"
                  required
                />
                <label className="srOnly" htmlFor="contact-msg">
                  Mesaj
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  placeholder="Kısaca ihtiyacınızı yazın…"
                  className="contactInput contactTextarea"
                />
                <button type="submit" className="btn btnPrimary btnBlock contactSubmit">
                  Mesajı gönder
                </button>
              </form>
            </div>
          </section>
        </div>
      </main>

      <footer className="siteFooter">
        <div className="container footerGrid">
          <div>
            <div className="brand footerBrand">
              <img src={LOGO_SRC} alt="" className="logo logo--footer" width={28} height={28} />
              StokBurada
            </div>
            <p className="muted">İş süreçlerinizi hızlandıran modern stok yönetim sistemi</p>
            <p className="footerContact">adilyilmaztekinn@gmail.com</p>
          </div>
          <div>
            <h4>Ürün</h4>
            <a href="#ozellikler">Özellikler</a>
            <a href="#fiyatlandirma">Fiyatlandırma</a>
            <a href="#performans">Performans</a>
          </div>
          <div>
            <h4>Şirket</h4>
            <a href="#">Hakkımızda</a>
            <a href="#iletisim">İletişim</a>
          </div>
          <div>
            <h4>Gizlilik</h4>
            <button type="button" className="footerLinkBtn" onClick={() => setKvkkOpen(true)}>
              KVKK aydınlatma metni
            </button>
            <a href="#iletisim">Veri talebi (iletişim)</a>
          </div>
        </div>
        <div className="container footerBottom">
          <span>© {new Date().getFullYear()} StokBurada. Tüm hakları saklıdır.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
