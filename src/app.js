const navItems = [
  { label: { en: "Home", id: "Beranda" }, path: "home", url: "/" },
  { label: { en: "About", id: "Tentang" }, path: "about", url: "/about" },
  { label: { en: "Services", id: "Layanan" }, path: "services", url: "/services" },
  { label: { en: "Portfolio", id: "Portofolio" }, path: "portfolio", url: "/portfolio" },
  { label: { en: "Contact", id: "Kontak" }, path: "contact", url: "/contact" },
];

const copy = {
  en: {
    consult: "Discuss Project",
    profile: "Digital systems built for real business workflows",
    home: {
      overline: "Nexora Technology",
      lead: "We help companies turn scattered operations into one clear digital system: website, dashboard, workflow, and product experience built to launch fast and scale with confidence.",
      primary: "See Product Options",
      secondary: "Book Discovery Call",
      social: "Start with a clear roadmap",
      who: "Business-first delivery",
      title: "Technology That Solves the Operational Work",
      intro: "Nexora works like a product partner, not just a vendor. We map the business goal, define the most valuable release, then build clean digital tools your team can actually operate every day.",
      learn: "See How We Work",
      specialization: "What clients get",
      capabilities: "Focused Delivery Areas",
      capabilityLead: "Every engagement is scoped around measurable business outcomes: faster operations, clearer data, better customer experience, and a system that is easier to maintain.",
    },
    about: {
      summary: "Our Summary",
      established: "Established 2024",
      title: "A Product Team for Practical Digital Growth",
      text: "PT Nexora helps businesses define, design, and launch digital products with clear priorities. We focus on the work that moves the business first, then build the technology around it.",
      vision: "Our Vision",
      visionText: "To become a trusted product and technology partner for companies that want practical, scalable, and well-managed digital growth.",
      mission: "Our Mission",
      missionText: "Deliver digital systems through sharp product thinking, reliable engineering, and user experience that supports daily business execution.",
    },
    services: {
      title: "NEXORA APPS ECOSYSTEM",
      lead: "Choose the digital product your business needs now, then grow it into a complete operating system when the team is ready.",
      leadSub: "Designed for founders, teams, and SMEs that need useful tools without overbuilding from day one.",
      primary: "Product Catalog",
      secondary: "Customize Workflow",
      itConsult: "Talk to Product Consultant",
      note: "Start with the right first release. We help you choose the smallest useful scope, then scale the platform based on real usage.",
      sidebarLabel: "Applications",
      screenshotLabel: "App Preview",
      pricingCta: "Discuss This Plan",
    },
    portfolio: {
      badge: "Showcase",
      view: "View All Projects",
      hq: "Headquarters",
      hqPlace: "Bandung, Jawa Barat, Indonesia",
      hqText: "The Creative Tech Hub of Southeast Asia",
    },
    contact: {
      badge: "Get In Touch",
      title: "Tell us what needs to work better.",
      lead: "Bring the business problem. We will help shape it into a clear product scope, timeline, and practical next step.",
      info: "Contact Info",
      formTitle: "Start the discovery brief.",
      messagePlaceholder: "Example: We need a dashboard for sales, inventory, and client follow-up...",
      send: "Send Brief",
      privacy: "By submitting this form, you agree to our",
      trust: "A clear first scope beats a long unclear project.",
      reply: "We usually reply with suggested next steps within 2 business hours.",
      map: "Bandung Technology Park",
    },
    footer: "(c) 2024 Nexora Technology. All rights reserved.",
  },
  id: {
    consult: "Diskusi Project",
    profile: "Sistem digital yang dibangun untuk workflow bisnis nyata",
    home: {
      overline: "Nexora Technology",
      lead: "Kami membantu bisnis mengubah operasional yang tersebar menjadi satu sistem digital yang jelas: website, dashboard, workflow, dan pengalaman produk yang siap dipakai tim.",
      primary: "Lihat Pilihan Produk",
      secondary: "Jadwalkan Diskusi",
      social: "Mulai dari roadmap yang jelas",
      who: "Delivery berbasis bisnis",
      title: "Teknologi yang Menyelesaikan Pekerjaan Operasional",
      intro: "Nexora bekerja seperti product partner, bukan sekadar vendor. Kami memetakan tujuan bisnis, menentukan rilis paling bernilai, lalu membangun tools digital yang benar-benar bisa dipakai setiap hari.",
      learn: "Lihat Cara Kerja",
      specialization: "Yang didapat client",
      capabilities: "Area Delivery Utama",
      capabilityLead: "Setiap project disusun dari outcome bisnis yang terukur: operasional lebih cepat, data lebih jelas, customer experience lebih baik, dan sistem lebih mudah dirawat.",
    },
    about: {
      summary: "Ringkasan Kami",
      established: "Berdiri Sejak 2024",
      title: "Product Team untuk Pertumbuhan Digital yang Praktis",
      text: "PT Nexora membantu bisnis menentukan, merancang, dan meluncurkan produk digital dengan prioritas yang jelas. Kami fokus pada pekerjaan yang paling berdampak untuk bisnis, lalu membangun teknologinya secara rapi.",
      vision: "Visi Kami",
      visionText: "Menjadi product and technology partner terpercaya bagi bisnis yang ingin bertumbuh secara praktis, scalable, dan terkelola.",
      mission: "Misi Kami",
      missionText: "Menghadirkan sistem digital melalui product thinking yang tajam, engineering yang reliable, dan user experience yang mendukung kerja harian.",
    },
    services: {
      title: "NEXORA APPS ECOSYSTEM",
      lead: "Pilih produk digital yang bisnis Anda butuhkan sekarang, lalu kembangkan menjadi operating system lengkap saat tim sudah siap.",
      leadSub: "Dirancang untuk founder, tim, dan UMKM yang butuh tools berguna tanpa overbuilding dari hari pertama.",
      primary: "Katalog Produk",
      secondary: "Kustom Workflow",
      itConsult: "Diskusi dengan Product Consultant",
      note: "Mulai dari rilis pertama yang tepat. Kami bantu pilih scope paling kecil yang tetap berguna, lalu scale berdasarkan penggunaan nyata.",
      sidebarLabel: "Aplikasi",
      screenshotLabel: "Tampilan Aplikasi",
      pricingCta: "Diskusikan Paket Ini",
    },
    portfolio: {
      badge: "Portofolio",
      view: "Lihat Semua Project",
      hq: "Kantor Pusat",
      hqPlace: "Bandung, Jawa Barat, Indonesia",
      hqText: "Pusat Kreatif Teknologi di Asia Tenggara",
    },
    contact: {
      badge: "Hubungi Kami",
      title: "Ceritakan bagian bisnis yang perlu dibuat lebih rapi.",
      lead: "Bawa masalah bisnisnya. Kami bantu ubah menjadi scope produk, timeline, dan next step yang jelas.",
      info: "Info Kontak",
      formTitle: "Mulai brief discovery.",
      messagePlaceholder: "Contoh: Kami butuh dashboard untuk sales, stok, dan follow-up client...",
      send: "Kirim Brief",
      privacy: "Dengan mengirim form ini, Anda menyetujui",
      trust: "Scope pertama yang jelas lebih berharga daripada project panjang yang kabur.",
      reply: "Biasanya kami membalas dengan saran next step dalam 2 jam kerja.",
      map: "Bandung Technology Park",
    },
    footer: "(c) 2024 Nexora Technology. Seluruh hak cipta dilindungi.",
  },
};

const stats = {
  en: [["+25", "Active Clients"], ["+30", "Projects Delivered"], ["99.9%", "Reliability Rate"], ["24/7", "Technical Support"]],
  id: [["+25", "Klien Aktif"], ["+30", "Project Selesai"], ["99.9%", "Reliability Rate"], ["24/7", "Technical Support"]],
};

const capabilities = {
  en: [
    ["Consulting", "Strategic IT roadmaps designed for long-term scalability and efficiency."],
    ["Development", "Custom software solutions built with cutting-edge tech stacks."],
    ["Integration", "Seamlessly connecting legacy systems with modern platforms."],
    ["Transformation", "Full-scale digital modernization for the modern business landscape."],
  ],
  id: [
    ["Konsultasi", "Roadmap IT strategis yang dirancang untuk skalabilitas dan efisiensi jangka panjang."],
    ["Pengembangan", "Solusi software custom dengan stack teknologi modern dan siap berkembang."],
    ["Integrasi", "Menghubungkan sistem lama dengan platform modern secara rapi dan stabil."],
    ["Transformasi", "Modernisasi digital menyeluruh untuk kebutuhan bisnis masa kini."],
  ],
};

const projects = {
  en: [
    ["FinTech Ecosystem", "Enterprise financial management platform modernization."],
    ["Logistics 4.0", "Real-time supply chain tracking with AI integration."],
    ["Cloud Command", "Infrastructure observability dashboard for enterprise operations."],
    ["Workspace Hub", "Digital collaboration platform for distributed teams."],
  ],
  id: [
    ["Ekosistem FinTech", "Modernisasi platform manajemen finansial enterprise."],
    ["Logistics 4.0", "Pelacakan supply chain real-time dengan integrasi AI."],
    ["Cloud Command", "Dashboard observability infrastruktur untuk operasi enterprise."],
    ["Workspace Hub", "Platform kolaborasi digital untuk tim terdistribusi."],
  ],
};

const contactItems = {
  en: [["Phone Number", "+62 22 1234 5678"], ["Email Address", "hello@nexora.tech"], ["Website", "www.nexora.tech"], ["Global Headquarters", "Jl. Asia Afrika No. 12, Bandung, ID"]],
  id: [["Nomor Telepon", "+62 22 1234 5678"], ["Alamat Email", "hello@nexora.tech"], ["Website", "www.nexora.tech"], ["Kantor Pusat", "Jl. Asia Afrika No. 12, Bandung, ID"]],
};

let appBuildLang = "id";

const apps = {
  en: withAppLang("en", () => [
    app("hris", "HRIS", "HRIS", "Human Resource Information System", "Complete human resource management system for modern workforce.", ["Employee database & organizational structure", "Attendance, leave & payroll management", "Performance review & personnel analytics"]),
    app("accounting", "Accounting", "FINANCE", "Financial Management System", "Integrated financial management for your growing business.", ["General ledger & chart of accounts", "Accounts receivable & payable", "Cash flow and tax-ready reports"]),
    app("crm", "CRM", "CRM", "Customer Relationship Management", "Customer relationship management to grow your business.", ["Lead tracking and sales pipeline", "Customer support ticket management", "Sales performance analytics"]),
    app("pm", "Project Management", "PROJECT", "Operations Management", "End-to-end project collaboration and delivery.", ["Task priority and deadline tracking", "Timeline and milestone view", "Workload and progress reporting"]),
    app("pos", "POS", "POS", "Point of Sale", "Point of Sale system designed for retail operations.", ["Fast checkout and receipts", "Inventory and supplier control", "Sales analytics reports"]),
    app("ocr", "Mobile App (OCR)", "TOOLS", "Dynamic scanner and case handling app", "OCR-powered document digitization on the go.", ["Scan documents from mobile camera", "Auto-extract text and data fields", "Export to PDF, Excel, or cloud"]),
    app("kasir", "Aplikasi Kasir", "PAYMENT", "Cashier Management System", "Cashier application for daily operational efficiency.", ["Fast product lookup and checkout", "Cash reconciliation", "Multi-outlet cashier management"]),
  ]),
  id: withAppLang("id", () => [
    app("hris", "HRIS", "HRIS", "Sistem Informasi Sumber Daya Manusia", "Sistem manajemen SDM lengkap untuk tenaga kerja modern.", ["Database karyawan & struktur organisasi", "Manajemen absensi, cuti & penggajian", "Review kinerja & analitik personalia"]),
    app("accounting", "Accounting", "FINANCE", "Sistem Manajemen Keuangan", "Manajemen keuangan terintegrasi untuk bisnis berkembang.", ["Buku besar & chart of accounts", "Manajemen piutang dan hutang", "Laporan arus kas dan pajak"]),
    app("crm", "CRM", "CRM", "Manajemen Hubungan Pelanggan", "Manajemen hubungan pelanggan untuk mengembangkan bisnis.", ["Pelacakan prospek dan pipeline", "Tiket dukungan pelanggan", "Analitik kinerja penjualan"]),
    app("pm", "Project Management", "PROJECT", "Manajemen Operasional", "Kolaborasi project end-to-end dan pengiriman tepat waktu.", ["Prioritas tugas dan deadline", "Timeline dan milestone project", "Laporan beban kerja dan progres"]),
    app("pos", "POS", "POS", "Point of Sale", "Sistem Point of Sale untuk operasional retail.", ["Checkout cepat dan cetak struk", "Kontrol stok dan supplier", "Laporan analitik penjualan"]),
    app("ocr", "Mobile App (OCR)", "TOOLS", "Aplikasi scanner dan penanganan kasus dinamis", "Digitalisasi dokumen berbasis OCR di mana saja.", ["Scan dokumen dari kamera mobile", "Ekstrak teks dan data otomatis", "Ekspor ke PDF, Excel, atau cloud"]),
    app("kasir", "Aplikasi Kasir", "PAYMENT", "Sistem Manajemen Kasir", "Aplikasi kasir untuk efisiensi operasional harian.", ["Pencarian produk dan checkout cepat", "Rekonsiliasi kas harian", "Manajemen kasir multi-outlet"]),
  ]),
};

let lang = localStorage.getItem("nexora_lang") || "id";
let activeApp = 0;
const root = document.getElementById("root");

function withAppLang(locale, factory) {
  const previous = appBuildLang;
  appBuildLang = locale;
  const result = factory();
  appBuildLang = previous;
  return result;
}

function app(id, name, badge, subtitle, description, details) {
  return {
    id, name, badge, subtitle, description, details,
    showcase: [
      { screen: "dash", title: appBuildLang === "id" ? "Dashboard Utama" : "Main Dashboard", desc: appBuildLang === "id" ? "Ringkasan metrik penting dalam satu tampilan yang mudah dibaca." : "Key metrics summarized in one clear, readable view." },
      { screen: "list", title: appBuildLang === "id" ? "Data Operasional" : "Operational Data", desc: appBuildLang === "id" ? "Data kerja harian tersusun rapi agar tim cepat mengambil tindakan." : "Daily work data organized so teams can act faster." },
      { screen: "chart", title: appBuildLang === "id" ? "Analitik Performa" : "Performance Analytics", desc: appBuildLang === "id" ? "Grafik performa untuk membantu keputusan bisnis yang lebih tepat." : "Performance charts to support better business decisions." },
    ],
    pricing: [
      { tier: "Basic", amount: id === "kasir" ? "Rp 2.000.000" : "Rp 800.000", period: id === "kasir" ? (appBuildLang === "id" ? "sekali bayar" : "one-time") : (appBuildLang === "id" ? "/ bulan" : "/ month"), recommended: false, tagline: appBuildLang === "id" ? "Untuk mulai digitalisasi dengan scope ringan." : "For starting digital operations with a light scope.", features: appBuildLang === "id" ? ["Setup awal", "Fitur inti", "Dukungan email"] : ["Initial setup", "Core features", "Email support"] },
      { tier: "Professional", amount: id === "kasir" ? "Rp 3.000.000" : "Rp 1.500.000", period: id === "kasir" ? (appBuildLang === "id" ? "sekali bayar" : "one-time") : (appBuildLang === "id" ? "/ bulan" : "/ month"), recommended: true, tagline: appBuildLang === "id" ? "Untuk tim yang butuh workflow lebih lengkap." : "For teams that need a more complete workflow.", features: appBuildLang === "id" ? ["Semua fitur Basic", "Dashboard lanjutan", "Dukungan prioritas"] : ["Everything in Basic", "Advanced dashboard", "Priority support"] },
      { tier: "Enterprise", amount: "Custom", period: "", recommended: false, tagline: appBuildLang === "id" ? "Untuk integrasi dan kebutuhan skala besar." : "For integrations and larger-scale needs.", features: appBuildLang === "id" ? ["Integrasi kustom", "Multi cabang/tim", "Support dedicated"] : ["Custom integration", "Multi branch/team", "Dedicated support"] },
    ],
  };
}

function icon(type = "spark") {
  const paths = {
    spark: "M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8",
    link: "M10 13a5 5 0 0 0 7.1 0l1.4-1.4a5 5 0 0 0-7.1-7.1L10.5 5M14 11a5 5 0 0 0-7.1 0l-1.4 1.4a5 5 0 0 0 7.1 7.1l.9-.9",
    globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3.6 9h16.8M3.6 15h16.8M12 3c2.2 2.4 3.4 5.4 3.4 9S14.2 18.6 12 21M12 3C9.8 5.4 8.6 8.4 8.6 12S9.8 18.6 12 21",
    message: "M4 5h16v11H8l-4 4V5Z",
    mail: "M4 6h16v12H4V6Zm0 0 8 7 8-7",
    arrow: "M5 12h14M13 5l7 7-7 7",
    pin: "M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    eye: "M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Zm9.5 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    rocket: "M5 19c2-5 5-9 12-12l2-2-2 7c-3 7-7 10-12 12l2-5Zm7-7 4 4M4 14l-2 6 6-2M14 4l6 6",
    code: "m8 9-4 3 4 3m8-6 4 3-4 3",
    network: "M12 5v14M5 12h14M7 7l10 10M17 7 7 17",
    chart: "M4 19h16M7 16v-5M12 16V8M17 16v-9",
    shield: "M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z",
    cloud: "M17.5 18H8a5 5 0 1 1 1-9.9A6 6 0 0 1 20 11.5 3.5 3.5 0 0 1 17.5 18Z",
    phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z",
    check: "M20 6 9 17l-5-5",
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[type] || paths.spark}" /></svg>`;
}

function link(page, label, className = "") {
  const item = navItems.find((nav) => nav.path === page) || navItems[0];
  return `<a class="${className}" href="${item.url}" data-page="${item.path}">${label}</a>`;
}

function currentPage() {
  const route = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (!route || route === "home") return "home";
  return navItems.some((item) => item.path === route) ? route : "home";
}

function header(page) {
  return `
    <header class="site-header">
      <div class="shell nav-shell">
        ${link("home", `<img src="/logonexora-navbar.png" alt="">`, "brand")}
        <button class="menu-button" type="button" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <nav>
          ${navItems.map((item) => `<a class="${page === item.path ? "active" : ""}" href="${item.url}" data-page="${item.path}">${item.label[lang]}</a>`).join("")}
        </nav>
        <div class="nav-actions">
          <div class="language-switch" role="group" aria-label="Language selector">
            <button class="${lang === "id" ? "active" : ""}" type="button" data-lang="id">ID</button>
            <button class="${lang === "en" ? "active" : ""}" type="button" data-lang="en">EN</button>
          </div>
          ${link("contact", copy[lang].consult, "consult-button")}
        </div>
      </div>
    </header>`;
}

function home() {
  const t = copy[lang];
  return `
    <section class="page-section home-section page-enter">
      <div class="shell bento-grid">
        <article class="card hero-card">
          <div>
            <p class="overline">${t.home.overline}</p>
            <h1>Nexora Technology</h1>
            <p>${t.home.lead}</p>
            <div class="button-row">
              ${link("services", `${t.home.primary} ${icon("arrow")}`, "primary-button")}
              ${link("contact", t.home.secondary, "ghost-button")}
            </div>
            <div class="hero-outcomes">
              <span>${icon("check")} ${lang === "id" ? "Scope jelas sebelum development" : "Clear scope before development"}</span>
              <span>${icon("check")} ${lang === "id" ? "UI siap dipakai tim operasional" : "UI ready for daily operations"}</span>
              <span>${icon("check")} ${lang === "id" ? "Rilis pertama fokus ke value bisnis" : "First release focused on business value"}</span>
            </div>
          </div>
          <div class="watermark-n">N</div>
        </article>
        <aside class="card profile-strip"><span></span>${t.profile}<span></span></aside>
        <aside class="card social-card">
          <p class="overline">Stay Connected</p><h3>${t.home.social}</h3>
          <div class="social-row"><button>${icon("link")}</button><button>${icon("globe")}</button><button>${icon("message")}</button><button>${icon("mail")}</button></div>
        </aside>
        <div class="stats-grid">${stats[lang].map(([value, label]) => `<article class="card stat-card"><strong>${value}</strong><span>${label}</span></article>`).join("")}</div>
        <article class="card intro-card"><p class="overline">${t.home.who}</p><h2>${t.home.title}</h2><p>${t.home.intro}</p>${link("about", `${t.home.learn} ${icon("arrow")}`)}</article>
        <article class="card capabilities-card">
          <div class="split-head"><div><p class="overline">${t.home.specialization}</p><h2>${t.home.capabilities}</h2></div><p>${t.home.capabilityLead}</p></div>
          <div class="capability-grid">${capabilities[lang].map(([title, text], i) => `<div class="mini-card"><div class="icon-box">${icon(["network", "code", "globe", "spark"][i])}</div><h3>${title}</h3><p>${text}</p></div>`).join("")}</div>
          <div class="home-cta-band"><div><strong>${lang === "id" ? "Belum yakin mulai dari mana?" : "Not sure where to start?"}</strong><p>${lang === "id" ? "Kami bantu pilih scope pertama yang paling berdampak untuk bisnis Anda." : "We help define the first release that creates the most business value."}</p></div>${link("contact", `${lang === "id" ? "Diskusi 30 Menit" : "30-Minute Discovery"} ${icon("arrow")}`, "primary-button")}</div>
        </article>
      </div>
    </section>`;
}

function about() {
  const t = copy[lang].about;
  return `
    <section class="page-section page-enter"><div class="shell">
      <div class="section-title"><span>${t.summary}</span></div>
      <div class="about-grid">
        <article class="card logo-panel"><img src="/logonexora-navbar.png" alt="Nexora Technology"><h3>Nexora Technology</h3><p>${t.established}</p></article>
        <article class="card summary-panel"><h2>${t.title}</h2><p>${t.text}</p><div class="pill-row"><span>${icon("shield")} Certified Solutions</span><span>${icon("rocket")} Agile Execution</span></div></article>
        <article class="card vision-card"><div class="icon-box blue">${icon("eye")}</div><h3>${t.vision}</h3><p>${t.visionText}</p></article>
        <article class="card vision-card accent"><div class="icon-box bright">${icon("rocket")}</div><h3>${t.mission}</h3><p>${t.missionText}</p></article>
      </div>
    </div></section>`;
}

function services() {
  const t = copy[lang].services;
  const list = apps[lang];
  const active = list[activeApp] || list[0];
  return `
    <section class="au-section page-enter"><div class="shell">
      <div class="au-header"><span class="au-overline">${icon("spark")}Nexora Apps</span><h2 class="au-title">${t.title}</h2><p class="au-subtitle">${t.lead}</p><p class="au-subtitle-2">${t.leadSub}</p></div>
      <div class="au-main-card">
        <aside class="au-sidebar"><p class="au-sidebar-label">${t.sidebarLabel}</p>${list.map((item, i) => `<button class="au-sidebar-item${i === activeApp ? " active" : ""}" type="button" data-app="${i}"><span class="au-sidebar-name">${item.name}</span>${icon("arrow")}</button>`).join("")}</aside>
        <div class="au-detail">
          <div class="au-detail-content"><span class="au-badge">${active.badge}</span><h3 class="au-app-title">${active.name}</h3><p class="au-app-subtitle">${active.subtitle}</p><p class="au-app-desc">${active.description}</p><ul class="au-features">${active.details.map((detail) => `<li>${icon("check")}${detail}</li>`).join("")}</ul></div>
          <div class="au-mockup-wrap"><div class="au-mockup dash-bg-${active.id}"><div class="au-mockup-topbar"></div><div class="au-mockup-body"><div class="au-mockup-nav"><span></span><span></span><span></span><span></span><span></span></div><div class="au-mockup-content"><div class="au-mockup-bar w-60"></div><div class="au-mockup-bar w-80"></div><div class="au-mockup-bar w-40"></div><div class="au-mockup-grid"><div class="au-mockup-cell"></div><div class="au-mockup-cell"></div><div class="au-mockup-cell"></div><div class="au-mockup-cell wide"></div></div></div></div></div></div>
        </div>
      </div>
      ${showcase(active, t)}
      <div class="au-cta-wrap"><div class="au-cta-buttons">${link("contact", `${t.primary} ${icon("arrow")}`, "primary-button")}${link("contact", `${t.secondary} ${icon("spark")}`, "ghost-button")}${link("contact", `${icon("shield")} ${t.itConsult}`, "au-consult-button")}</div><p class="au-note">${t.note}</p></div>
    </div></section>`;
}

function showcase(active, t) {
  return `
    <div class="sc-section">
      <div class="sc-head"><span class="sc-label">${icon("spark")}${t.screenshotLabel}</span></div>
      <div class="sc-grid">${active.showcase.map((item, i) => `<div class="sc-card"><div class="sc-card-screen">${screen(item.screen, active.id)}</div><div class="sc-card-info"><span class="sc-card-num">${String(i + 1).padStart(2, "0")}</span><h4 class="sc-card-title">${item.title}</h4><p class="sc-card-desc">${item.desc}</p></div></div>`).join("")}</div>
      <div class="sc-pricing-head"><span class="sc-label">${icon("chart")}${lang === "id" ? "Pilihan Harga" : "Pricing Plans"}</span></div>
      <div class="sc-pricing-grid">${active.pricing.map((plan) => `<div class="sc-pricing-card${plan.recommended ? " recommended" : ""}">${plan.recommended ? `<span class="sc-pricing-badge">${icon("spark")}${lang === "id" ? "Terpopuler" : "Most Popular"}</span>` : ""}<span class="sc-pricing-tier">${plan.tier}</span><div class="sc-pricing-amount-row"><strong class="sc-pricing-amount">${plan.amount}</strong>${plan.period ? `<span class="sc-pricing-period">${plan.period}</span>` : ""}</div><p class="sc-pricing-tagline">${plan.tagline}</p><ul class="sc-pricing-features">${plan.features.map((f) => `<li>${icon("check")}${f}</li>`).join("")}</ul>${link("contact", `${plan.amount === "Custom" ? (lang === "id" ? "Hubungi Kami" : "Contact Us") : t.pricingCta} ${icon("arrow")}`, `sc-pricing-cta-btn${plan.recommended ? " primary" : " outline"}`)}</div>`).join("")}</div>
    </div>`;
}

function screen(type, id) {
  const dash = `<div class="sc-body"><div class="sc-stat-row"><div class="sc-stat"></div><div class="sc-stat"></div><div class="sc-stat"></div></div><div class="sc-bars-area">${[42,68,55,88,62,92,74].map((h) => `<span class="sc-bar" style="height:${h}%"></span>`).join("")}</div></div>`;
  const list = `<div class="sc-body"><div class="sc-search-bar"></div>${[1,2,3,4].map(() => `<div class="sc-row"><span class="sc-row-dot"></span><span class="sc-row-line long"></span><span class="sc-row-line"></span></div>`).join("")}</div>`;
  const chart = `<div class="sc-body"><div class="sc-area-wrap"><div class="sc-area-fill"></div></div><div class="sc-legend"><span></span><span></span><span></span></div></div>`;
  return `<div class="sc-screen dash-bg-${id}"><div class="sc-topbar"><span class="sc-dots"></span></div>${type === "list" ? list : type === "chart" ? chart : dash}</div>`;
}

function portfolio() {
  const t = copy[lang].portfolio;
  return `
    <section class="page-section page-enter"><div class="shell portfolio-layout">
      <article class="card showcase-card"><div class="card-head"><p class="overline">${t.badge}</p>${link("contact", `${t.view} ${icon("arrow")}`)}</div><div class="project-grid">${projects[lang].map(([title, text], i) => `<article class="project-card"><div class="project-visual visual-${i + 1}"></div><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></article>
      <aside class="card map-card"><h3>${icon("pin")} ${t.hq}</h3><div class="map-visual"><span></span></div><h4>${t.hqPlace}</h4><p>${t.hqText}</p></aside>
    </div></section>`;
}

function contact() {
  const t = copy[lang].contact;
  return `
    <section class="page-section contact-section page-enter"><div class="shell contact-grid">
      <aside class="contact-info"><span class="soft-pill">${t.badge}</span><h2>${t.title}</h2><p>${t.lead}</p><h3>${t.info}</h3><div class="info-list">${contactItems[lang].map(([label, value], i) => `<div class="info-item"><div class="round-icon">${icon(["phone","mail","globe","pin"][i])}</div><div><span>${label}</span><strong>${value}</strong></div></div>`).join("")}</div><div class="contact-map"><div class="pin">${icon("pin")}</div><span>${t.map}</span></div></aside>
      <div class="contact-side"><form class="card contact-form"><h2>${t.formTitle}</h2><div class="form-grid"><label>Full Name<input placeholder="John Doe"></label><label>Company Name<input placeholder="Acme Inc."></label><label>Email Address<input placeholder="john@example.com"></label><label>Phone Number<input placeholder="+62 22..."></label></div><label>Project Type<select><option>Software Development</option><option>Digital Transformation</option><option>Cloud Advisory</option></select></label><label>Message<textarea placeholder="${t.messagePlaceholder}"></textarea></label><button class="primary-button form-button" type="button">${t.send} ${icon("arrow")}</button><p class="privacy">${t.privacy} ${link("home", "Privacy Policy")}.</p></form><div class="card trust-card"><div class="avatar-row"><span></span><span></span><span></span></div><div><h3>${t.trust}</h3><p>${t.reply}</p></div></div></div>
    </div></section>`;
}

function footer() {
  const t = copy[lang];
  return `
    <footer class="site-footer"><div class="shell">
      <div class="footer-top"><div class="footer-brand"><img src="/logonexora-navbar.png" alt="Nexora Technology"><p>${lang === "id" ? "Membangun fondasi digital yang scalable untuk bisnis modern." : "Engineering scalable digital foundations for modern businesses."}</p></div><nav class="footer-nav">${navItems.map((item) => link(item.path, item.label[lang])).join("")}${link("home", "Privacy Policy")}</nav><div class="footer-social"><button>${icon("globe")}</button><button>${icon("mail")}</button><button>${icon("message")}</button></div></div>
      <div class="footer-bottom"><p>${t.footer}</p><span>Bandung, Indonesia</span></div>
    </div></footer>`;
}

function render() {
  const page = currentPage();
  const pages = { home, about, services, portfolio, contact };
  root.innerHTML = `${header(page)}<main>${(pages[page] || home)()}</main>${footer()}`;
  bindEvents();
}

function navigate(page) {
  const item = navItems.find((nav) => nav.path === page) || navItems[0];
  history.pushState({}, "", item.url);
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function bindEvents() {
  document.querySelectorAll("[data-page]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      navigate(el.dataset.page);
    });
  });
  document.querySelectorAll("[data-lang]").forEach((el) => {
    el.addEventListener("click", () => {
      lang = el.dataset.lang;
      localStorage.setItem("nexora_lang", lang);
      render();
    });
  });
  document.querySelectorAll("[data-app]").forEach((el) => {
    el.addEventListener("click", () => {
      activeApp = Number(el.dataset.app);
      render();
    });
  });
  const menu = document.querySelector(".menu-button");
  const nav = document.querySelector(".site-header nav");
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.classList.toggle("active", open);
      menu.setAttribute("aria-expanded", String(open));
    });
  }
}

window.addEventListener("popstate", render);
render();
