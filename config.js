/**
 * CHAKIR STUDIO — MERKEZİ SİTE YAPILANDIRMA DOSYASI (config.js)
 * İleride özel alan adı (domain) aldığınızda, yeni uygulama/oyun eklediğinizde
 * veya iletişim/mağaza bilgilerinizi değiştirdiğinizde SADECE bu dosyayı düzenlemeniz yeterlidir.
 */

const SITE_CONFIG = {
  // 1. Marka & Alan Adı Bilgileri
  brandName: "CHAKIR STUDIO",
  domain: "https://chakirstudio.com", // İleride özel alan adınızı aldığınızda buraya yazın
  developerConsoleUrl: "https://play.google.com/store/apps", // Google Play Geliştirici Sayfası URL'niz
  supportEmail: "contact@chakirstudio.com", // Destek e-posta adresiniz (İsterseniz boş bırakabilirsiniz)

  // 2. Varsayılan Dil ('en' veya 'tr')
  defaultLang: "en",

  // 3. Promosyon ve Marka Metinleri
  promo: {
    en: {
      badge: "INDEPENDENT SOFTWARE & GAME DEVELOPMENT LAB",
      heroTitle1: "Code with precision.",
      heroTitle2: "Build beyond the grid.",
      heroSubtitle:
        "Chakir Studio is an independent software and mobile development lab focused on clean architecture, speed, and purposeful design. Stripping away unnecessary visual clutter, we build intuitive Android utilities, productive digital tools, and sharp, replayable games engineered for seamless performance across all devices.",
      shortTagline:
        "Independent software & game studio crafting minimalist, high-performance mobile apps, utility tools, and engaging games."
    },
    tr: {
      badge: "BAĞIMSIZ YAZILIM & OYUN GELİŞTİRME LABORATUVARI",
      heroTitle1: "Hassasiyetle kodla.",
      heroTitle2: "Sınırların ötesinde inşa et.",
      heroSubtitle:
        "Chakir Studio; temiz mimari, hız ve amaca yönelik tasarım ilkeleriyle hareket eden bağımsız bir yazılım ve mobil geliştirme laboratuvarıdır. Gereksiz görsel karmaşadan arındırılmış; akıcı, yüksek performanslı Android uygulamaları, pratik yardımcı araçlar ve tekrar oynanabilirliği yüksek mobil oyunlar geliştiriyoruz.",
      shortTagline:
        "Minimalist arayüzler ve yüksek performans odaklı mobil uygulamalar, pratik araçlar ve sürükleyici oyunlar geliştiren bağımsız stüdyo."
    }
  },

  // 4. Yayınlar & Projeler Listesi (Yeni uygulama/oyun eklemek için bir blok kopyalayın)
  projects: [
    {
      id: "node-01",
      status: "live", // 'live' (Yayında) veya 'dev' (Geliştiriliyor)
      category: "GAME / APP",
      platform: "ANDROID_OS",
      storeUrl: "https://play.google.com/store/apps", // Uygulamanızın gerçek Google Play linki
      title: {
        en: "Production Release // Slot 01",
        tr: "Yayındaki Uygulama / Oyun // Slot 01"
      },
      description: {
        en: "Edit config.js to set your live Google Play application title, description, category, and direct store URL.",
        tr: "config.js dosyasını düzenleyerek yayındaki uygulamanızın adını, açıklamasını, kategorisini ve mağaza bağlantısını tanımlayabilirsiniz."
      },
      ctaLabel: {
        en: "LAUNCH_STORE",
        tr: "MAĞAZAYI_AÇ"
      }
    },
    {
      id: "node-02",
      status: "dev",
      category: "UTILITY / SYSTEM",
      platform: "SANDBOX_v0.9",
      storeUrl: "",
      title: {
        en: "Next-Gen Build // Slot 02",
        tr: "Yeni Nesil Yapı // Slot 02"
      },
      description: {
        en: "Upcoming mobile utilities, productivity tools, and game systems currently in sandbox testing at Chakir Studio.",
        tr: "Chakir Studio laboratuvarında test süreci devam eden yeni mobil araçlar, verimlilik yazılımları ve oyun sistemleri."
      },
      ctaLabel: {
        en: "IN_PROGRESS",
        tr: "GELİŞTİRİLİYOR"
      }
    }
  ]
};
