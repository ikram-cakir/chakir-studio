(function () {
  // 1. Matrix Digital Rain
  const canvas = document.getElementById("matrixCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノCHAKIR01STUDIO";
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    function initMatrix() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array(columns).fill(1);
    }

    initMatrix();
    window.addEventListener("resize", initMatrix);

    setInterval(function () {
      ctx.fillStyle = "rgba(3, 7, 4, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00ff41";
      ctx.font = fontSize + "px JetBrains Mono, monospace";

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 45);
  }

  // 2. Çift Dil Sözlüğü (config.js ile entegre)
  const uiDictionary = {
    en: {
      lang_btn: "[ LANG: EN → TR ]",
      nav_projects: "Deployments",
      nav_focus: "Architecture",
      nav_legal: "Privacy & Terms",
      hero_badge: SITE_CONFIG.promo.en.badge,
      hero_title_1: SITE_CONFIG.promo.en.heroTitle1,
      hero_title_2: SITE_CONFIG.promo.en.heroTitle2,
      hero_subtitle: SITE_CONFIG.promo.en.heroSubtitle,
      hero_cta_primary: "> ACCESS_DEPLOYMENTS",
      hero_cta_secondary: "> PRIVACY_PROTOCOLS",
      cli_default: "[SYSTEM READY] Type 'help', 'domain', 'status' or 'stack'.",
      cli_placeholder: "Type 'help', 'domain', 'status', 'stack' or 'clear'...",
      projects_tag: "// 01. ACTIVE_NODES",
      projects_title: "Deployments & Releases",
      projects_subtitle: "Applications and interactive builds managed via config.js.",
      focus_tag: "// 02. CORE_ARCHITECTURE",
      focus_title: "System Capabilities",
      focus_subtitle: "Engineering principles powering every software product and game we release.",
      pillar1_title: "Apps & Utility Systems",
      pillar1_desc: "Fast, purposeful Android software and workflow tools engineered to solve real-world tasks with minimal overhead.",
      pillar2_title: "Interactive Game Engines",
      pillar2_desc: "Deterministic mechanics, crisp telemetry HUDs, and locked frame rates crafted for deep replayability.",
      pillar3_title: "Zero-Bloat & Security",
      pillar3_desc: "Lightweight binaries, strict data minimization, and full compliance with Google Play security protocols.",
      legal_tag: "// 03. COMPLIANCE_PROTOCOLS",
      legal_title: "Privacy & Terms of Service",
      legal_subtitle: "Official data governance and usage policies for Chakir Studio products.",
      privacy_title: "> PRIVACY_POLICY.md",
      privacy_desc:
        "Chakir Studio respects user privacy. Our applications and games do not harvest personally identifiable information directly. Third-party services such as Google Play Services and Google AdMob may process anonymous device identifiers for analytics, cloud saves, or ad delivery under Google's Privacy Policy.",
      privacy_update:
        "Users may reset or opt out of personalized advertising at any time via Android system privacy settings.",
      terms_title: "> TERMS_OF_SERVICE.md",
      terms_desc:
        "All software, games, visual assets, source code, and trademarks distributed under Chakir Studio remain the intellectual property of Chakir Studio. Products are provided 'as is' for personal, non-commercial use.",
      terms_contact:
        "For technical support, bug reports, or inquiries, connect via our official developer page or support channel.",
      open_full_legal: "OPEN_STANDALONE_PRIVACY_PAGE ↗",
      footer_rights: "INDEPENDENT SOFTWARE & MOBILE LAB"
    },
    tr: {
      lang_btn: "[ DİL: TR → EN ]",
      nav_projects: "Yayınlar",
      nav_focus: "Mimari",
      nav_legal: "Gizlilik & Koşullar",
      hero_badge: SITE_CONFIG.promo.tr.badge,
      hero_title_1: SITE_CONFIG.promo.tr.heroTitle1,
      hero_title_2: SITE_CONFIG.promo.tr.heroTitle2,
      hero_subtitle: SITE_CONFIG.promo.tr.heroSubtitle,
      hero_cta_primary: "> YAYINLARA_ERİŞ",
      hero_cta_secondary: "> GİZLİLİK_PROTOKOLÜ",
      cli_default: "[SİSTEM HAZIR] 'help', 'domain', 'status' veya 'stack' yazın.",
      cli_placeholder: "'help', 'domain', 'status', 'stack' veya 'clear' yazın...",
      projects_tag: "// 01. AKTİF_DÜĞÜMLER",
      projects_title: "Yayınlar & Dağıtımlar",
      projects_subtitle: "config.js üzerinden merkezi olarak yönetilen uygulama ve oyun modülleri.",
      focus_tag: "// 02. ÇEKİRDEK_MİMARİ",
      focus_title: "Sistem Yetkinlikleri",
      focus_subtitle: "Yayınladığımız her yazılım ürününe ve oyuna güç veren mühendislik ilkeleri.",
      pillar1_title: "Uygulamalar & Araç Sistemleri",
      pillar1_desc: "Gerçek dünya problemlerini minimum kaynak tüketimiyle çözmek için tasarlanmış hızlı ve amaca yönelik Android yazılımları.",
      pillar2_title: "Etkileşimli Oyun Motorları",
      pillar2_desc: "Yüksek tekrar oynanabilirlik için kurgulanmış akıcı mekanikler, net arayüzler ve kararlı kare hızları.",
      pillar3_title: "Sıfır Gereksiz Yük & Güvenlik",
      pillar3_desc: "Hafif paket boyutları, sıkı veri gizliliği ve Google Play güvenlik protokolleriyle tam uyumluluk.",
      legal_tag: "// 03. UYUMLULUK_PROTOKOLLERİ",
      legal_title: "Gizlilik & Kullanım Koşulları",
      legal_subtitle: "Chakir Studio ürünleri için resmi veri yönetimi ve kullanım politikaları.",
      privacy_title: "> GİZLİLİK_POLİTİKASI.md",
      privacy_desc:
        "Chakir Studio kullanıcı gizliliğine saygı duyar. Uygulamalarımız ve oyunlarımız doğrudan kişisel olarak tanımlanabilir verileri toplamaz. Google Play Hizmetleri ve Google AdMob gibi üçüncü taraf servisler; analiz, bulut kayıt veya reklam sunumu amacıyla Google Gizlilik Politikası uyarınca anonim cihaz tanımlayıcılarını işleyebilir.",
      privacy_update:
        "Kullanıcılar diledikleri zaman Android sistem gizlilik ayarlarından kişiselleştirilmiş reklamları sıfırlayabilir veya devre dışı bırakabilir.",
      terms_title: "> KULLANIM_KOŞULLARI.md",
      terms_desc:
        "Chakir Studio altında dağıtılan tüm yazılımlar, oyunlar, görsel varlıklar, kaynak kodlar ve ticari markalar Chakir Studio'nun fikri mülkiyetindedir. Ürünler kişisel ve ticari olmayan kullanım için 'olduğu gibi' sunulmaktadır.",
      terms_contact:
        "Teknik destek, hata bildirimi veya iş birliği talepleri için resmi geliştirici sayfamızdan bize ulaşabilirsiniz.",
      open_full_legal: "BAĞIMSIZ_GİZLİLİK_SAYFASINI_AÇ ↗",
      footer_rights: "BAĞIMSIZ YAZILIM & MOBİL LABORATUVARI"
    }
  };

  let currentLang = localStorage.getItem("chakir_lang") || SITE_CONFIG.defaultLang || "en";

  // 3. Dinamik Proje Kartlarını Render Etme
  function renderProjects(lang) {
    const container = document.getElementById("projectsGrid");
    if (!container || !SITE_CONFIG.projects) return;

    container.innerHTML = SITE_CONFIG.projects.map(function (proj) {
      const isLive = proj.status === "live";
      const badgeText = isLive
        ? (lang === "en" ? "[ LIVE // GOOGLE PLAY ]" : "[ YAYINDA // GOOGLE PLAY ]")
        : (lang === "en" ? "[ COMPILING // DEV ]" : "[ DERLENİYOR // GELİŞTİRME ]");

      const footerAction = isLive && proj.storeUrl
        ? `<a href="${proj.storeUrl}" target="_blank" rel="noopener noreferrer" class="node-link">${proj.ctaLabel[lang]} ↗</a>`
        : `<span style="color: var(--amber);">${proj.ctaLabel[lang]}</span>`;

      return `
        <div class="m-card ${isLive ? "" : "m-card-dashed"}">
          <div>
            <div class="card-top">
              <div class="node-icon" style="${isLive ? "" : "border-color: var(--amber); color: var(--amber); background: rgba(255,176,0,0.08);"}">
                <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  ${
                    isLive
                      ? '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>'
                      : '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'
                  }
                </svg>
              </div>
              <span class="${isLive ? "status-badge-live" : "status-badge-dev"}">${badgeText}</span>
            </div>
            <h3>${proj.title[lang]}</h3>
            <p>${proj.description[lang]}</p>
          </div>
          <div class="card-footer">
            <span>TARGET: ${proj.platform}</span>
            ${footerAction}
          </div>
        </div>
      `;
    }).join("");
  }

  // 4. Dil Uygulama Fonksiyonu
  function applyLanguage(lang) {
    const dict = uiDictionary[lang];
    if (!dict) return;

    localStorage.setItem("chakir_lang", lang);
    document.documentElement.lang = lang;

    const langToggle = document.getElementById("langToggle");
    if (langToggle) langToggle.textContent = dict.lang_btn;

    const cliInput = document.getElementById("cliInput");
    if (cliInput) cliInput.placeholder = dict.cli_placeholder;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    renderProjects(lang);
  }

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      currentLang = currentLang === "en" ? "tr" : "en";
      applyLanguage(currentLang);
    });
  }

  // 5. Etkileşimli Komut Satırı
  const cliInput = document.getElementById("cliInput");
  const cliOutput = document.getElementById("cliOutput");

  if (cliInput && cliOutput) {
    cliInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        const cmd = cliInput.value.trim().toLowerCase();
        cliInput.value = "";

        if (cmd === "help") {
          cliOutput.style.color = "#00ff41";
          cliOutput.textContent =
            currentLang === "en"
              ? "Commands: [domain] Active host & domain | [status] Studio state | [stack] Tech stack | [clear] Reset"
              : "Komutlar: [domain] Aktif alan adı | [status] Stüdyo durumu | [stack] Teknolojiler | [clear] Temizle";
        } else if (cmd === "domain") {
          cliOutput.style.color = "#00ff41";
          cliOutput.textContent =
            currentLang === "en"
              ? `HOST // Origin: ${window.location.origin} | Configured Domain: ${SITE_CONFIG.domain}`
              : `SUNUCU // Mevcut Adres: ${window.location.origin} | Tanımlı Alan Adı: ${SITE_CONFIG.domain}`;
        } else if (cmd === "status") {
          cliOutput.style.color = "#00ff41";
          cliOutput.textContent =
            currentLang === "en"
              ? "CHAKIR_STUDIO // Node: Google Play Console | State: ACTIVE | Focus: Apps & Games"
              : "CHAKIR_STUDIO // Düğüm: Google Play Console | Durum: AKTİF | Odak: Uygulamalar & Oyunlar";
        } else if (cmd === "stack") {
          cliOutput.style.color = "#00ff41";
          cliOutput.textContent =
            currentLang === "en"
              ? "STACK // Modular HTML5/CSS3/JS, Android SDK, Godot Engine, C#, Zero-Bloat Architecture"
              : "TEKNOLOJİ // Modüler HTML5/CSS3/JS, Android SDK, Godot Engine, C#, Hafif Mimari";
        } else if (cmd === "clear") {
          cliOutput.style.color = "var(--text-muted)";
          cliOutput.textContent = uiDictionary[currentLang].cli_default;
        } else if (cmd !== "") {
          cliOutput.style.color = "#ffb000";
          cliOutput.textContent =
            currentLang === "en"
              ? `Unknown command: '${cmd}'. Type 'help' for available commands.`
              : `Bilinmeyen komut: '${cmd}'. Komut listesi için 'help' yazın.`;
        }
      }
    });
  }

  // Başlangıçta dili uygula
  applyLanguage(currentLang);
})();
