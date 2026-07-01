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
    profile: "Digital systems for real business workflows",
    home: {
      overline: "Nexora Technology",
      lead: "Nexora helps businesses turn scattered workflows into clear, connected digital systems. From consulting and software development to dashboards, integrations, and support, every solution is built around how your team actually works.",
      primary: "Start a Consultation",
      secondary: "Explore Solutions",
      social: "Start from a clear digital foundation",
      who: "Built for business clarity",
      title: "Technology partner for teams that need systems, not just screens",
      intro: "We help companies understand their operational gaps, define the right first scope, and build digital tools that are practical to run every day. The goal is simple: cleaner workflows, clearer data, and a system your team can trust.",
      learn: "See how Nexora works",
      specialization: "What we deliver",
      capabilities: "Focused Digital Solutions",
      capabilityLead: "Our work covers IT consulting, custom software, ERP-style workflows, dashboards, websites, mobile apps, integrations, and managed support.",
    },
    about: {
      summary: "About Us",
      established: "Technology Team",
      title: "A practical technology team for growing businesses",
      text: "Nexora Technology helps businesses plan, build, and improve digital systems based on real operational needs. Our team combines product thinking, software engineering, UI/UX, business analysis, QA, and support so every project has a clear purpose from the first discussion.",
      teamTitle: "Nexora Team",
      teamText: "A focused team that translates business needs into clear product scope, readable interfaces, stable code, and support after launch.",
      peopleTitle: "10+ People Team",
      peopleText: "Supported by core members and trusted collaborators across development, design, analysis, testing, consulting, and support.",
      expertiseTitle: "Our Expertise",
      expertiseText: "Custom software, ERP-style systems, dashboards, workflow automation, websites, mobile apps, system integration, IT consulting, and managed support.",
      vision: "Our Vision",
      visionText: "To be a trusted technology partner for businesses that want integrated, scalable, secure, and easy-to-use systems.",
      mission: "Our Mission",
      missionText: "To guide clients from analysis and planning to design, development, testing, launch, and support with a process that stays clear.",
    },
    services: {
      title: "Nexora Apps Ecosystem",
      lead: "Choose the system your team needs now, then expand it when the workflow is ready.",
      leadSub: "Designed for founders, teams, and SMEs that need useful tools without overbuilding from day one.",
      primary: "Discuss Product Scope",
      secondary: "Customize Workflow",
      itConsult: "Talk to Product Consultant",
      note: "Start with the smallest useful release. We help you choose the right scope first, then scale based on real usage.",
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
      title: "Tell us which workflow needs to work better.",
      lead: "Share the business problem. We will help shape it into a clear scope, realistic timeline, and practical next step.",
      info: "Contact Info",
      formTitle: "Start a short discovery brief",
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
      lead: "Nexora membantu bisnis mengubah workflow yang tersebar menjadi sistem digital yang jelas dan saling terhubung. Mulai dari konsultasi, software, dashboard, integrasi, sampai support, semuanya dibangun mengikuti cara kerja tim Anda.",
      primary: "Mulai Konsultasi",
      secondary: "Lihat Solusi",
      social: "Bangun sistem digital dari fondasi yang jelas",
      who: "Dibangun untuk bisnis",
      title: "Partner teknologi untuk tim yang butuh sistem, bukan sekadar tampilan",
      intro: "Kami membantu perusahaan membaca kebutuhan operasional, menentukan scope awal yang tepat, lalu membangun tools digital yang mudah dipakai setiap hari. Fokusnya sederhana: workflow lebih rapi, data lebih jelas, dan sistem lebih bisa diandalkan.",
      learn: "Lihat cara kerja Nexora",
      specialization: "Yang kami kerjakan",
      capabilities: "Solusi Digital Terarah",
      capabilityLead: "Nexora mengerjakan IT consulting, custom software, workflow ERP, dashboard, website, mobile app, integrasi sistem, dan managed support.",
    },
    about: {
      summary: "Tentang Kami",
      established: "Technology Team",
      title: "Tim teknologi praktis untuk bisnis yang ingin tumbuh lebih rapi",
      text: "Nexora Technology membantu bisnis merencanakan, membangun, dan mengembangkan sistem digital berdasarkan kebutuhan operasional yang nyata. Tim kami menggabungkan product thinking, software engineering, UI/UX, business analysis, QA, dan support agar setiap project punya arah yang jelas sejak diskusi pertama.",
      teamTitle: "Tim Nexora",
      teamText: "Tim yang menerjemahkan kebutuhan bisnis menjadi scope produk yang jelas, interface yang mudah dibaca, code yang stabil, dan support setelah sistem berjalan.",
      peopleTitle: "10+ People Team",
      peopleText: "Didukung tim inti dan kolaborator terpercaya di bidang development, design, analysis, testing, consulting, dan support.",
      expertiseTitle: "Expertise Kami",
      expertiseText: "Custom software, sistem ERP, dashboard, workflow automation, website, mobile app, integrasi sistem, IT consulting, dan managed support.",
      vision: "Visi Kami",
      visionText: "Menjadi partner teknologi terpercaya untuk bisnis yang membutuhkan sistem digital yang terintegrasi, scalable, aman, dan mudah digunakan.",
      mission: "Misi Kami",
      missionText: "Mendampingi client dari analisis, perencanaan, desain, development, testing, launch, hingga support dengan proses yang tetap jelas.",
    },
    services: {
      title: "Nexora Apps Ecosystem",
      lead: "Pilih sistem yang tim Anda butuhkan sekarang, lalu kembangkan saat workflow sudah siap.",
      leadSub: "Dirancang untuk founder, tim, dan UMKM yang butuh tools berguna tanpa overbuilding dari hari pertama.",
      primary: "Diskusikan Scope Produk",
      secondary: "Kustom Workflow",
      itConsult: "Diskusi dengan Product Consultant",
      note: "Mulai dari rilis pertama yang paling berguna. Kami bantu menentukan scope awal, lalu scale berdasarkan penggunaan nyata.",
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
      title: "Ceritakan workflow yang perlu dibuat lebih rapi.",
      lead: "Bawa masalah bisnisnya. Kami bantu ubah menjadi scope produk, timeline realistis, dan next step yang jelas.",
      info: "Info Kontak",
      formTitle: "Mulai brief singkat",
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
  en: [["IT Consulting", "Strategic Advisory"], ["Custom Software", "Business Application"], ["System Integration", "Connected Workflow"], ["Managed Support", "Operational Assistance"]],
  id: [["IT Consulting", "Strategic Advisory"], ["Custom Software", "Business Application"], ["System Integration", "Connected Workflow"], ["Managed Support", "Operational Assistance"]],
};

const capabilities = {
  en: [
    ["Business-first scope", "Every build starts from the workflow, not from a feature list."],
    ["Clean product design", "Interfaces are structured so teams can read, decide, and act faster."],
    ["Reliable engineering", "Systems are planned for maintainability, integration, and daily use."],
    ["Support after launch", "We keep improving the system based on real team usage."],
  ],
  id: [
    ["Scope berbasis bisnis", "Setiap sistem dimulai dari workflow, bukan dari daftar fitur yang terlalu panjang."],
    ["Desain produk yang jelas", "Interface dibuat agar tim lebih mudah membaca data, mengambil keputusan, dan bekerja."],
    ["Engineering yang stabil", "Sistem dirancang agar mudah dirawat, mudah diintegrasikan, dan siap dipakai harian."],
    ["Support setelah launch", "Kami bantu evaluasi dan pengembangan berdasarkan penggunaan nyata di lapangan."],
  ],
};

const projects = {
  en: [
    { title: "Finance Operations Dashboard", tag: "Dashboard", problem: "Monthly reports were spread across files and manual recaps.", solution: "We designed a dashboard that connects key finance data into one review flow.", result: "Management can read cash movement, receivables, and summary reports faster." },
    { title: "Logistics Workflow System", tag: "Operations", problem: "Shipment updates were difficult to track across teams.", solution: "We built a workflow view for delivery status, notes, and handover history.", result: "The operations team gets clearer visibility from dispatch to completion." },
    { title: "Cloud Monitoring Portal", tag: "Infrastructure", problem: "Technical issues were noticed late because logs were hard to monitor.", solution: "We created an internal portal for status, alerts, and service health summaries.", result: "Teams can respond earlier and explain incidents with clearer data." },
    { title: "Team Collaboration Hub", tag: "Internal System", problem: "Project updates were scattered between chats, sheets, and documents.", solution: "We structured tasks, milestones, and team notes into one workspace.", result: "Leads can monitor progress without chasing updates across multiple tools." },
  ],
  id: [
    { title: "Dashboard Operasional Finance", tag: "Dashboard", problem: "Laporan bulanan tersebar di banyak file dan masih banyak rekap manual.", solution: "Kami merancang dashboard yang menyatukan data finance penting ke dalam satu alur review.", result: "Manajemen lebih cepat membaca cash movement, piutang, dan ringkasan laporan." },
    { title: "Sistem Workflow Logistik", tag: "Operations", problem: "Update pengiriman sulit dipantau karena informasi tersebar di beberapa tim.", solution: "Kami membangun tampilan workflow untuk status delivery, catatan, dan riwayat handover.", result: "Tim operasional mendapat visibilitas lebih jelas dari dispatch sampai selesai." },
    { title: "Portal Monitoring Cloud", tag: "Infrastructure", problem: "Issue teknis sering terlambat diketahui karena log dan status sulit dipantau.", solution: "Kami membuat portal internal untuk status, alert, dan ringkasan health service.", result: "Tim bisa merespons lebih awal dan menjelaskan incident dengan data yang lebih rapi." },
    { title: "Team Collaboration Hub", tag: "Internal System", problem: "Update project tersebar di chat, sheet, dan dokumen terpisah.", solution: "Kami menyusun task, milestone, dan catatan tim ke dalam satu workspace.", result: "Lead bisa memantau progres tanpa mengejar update dari banyak tempat." },
  ],
};

const contactItems = {
  en: [["Phone Number", "+62 22 1234 5678"], ["Email Address", "hello@nexora.tech"], ["Website", "www.nexora.tech"], ["Global Headquarters", "Jl. Asia Afrika No. 12, Bandung, ID"]],
  id: [["Nomor Telepon", "+62 22 1234 5678"], ["Alamat Email", "hello@nexora.tech"], ["Website", "www.nexora.tech"], ["Kantor Pusat", "Jl. Asia Afrika No. 12, Bandung, ID"]],
};

const aboutReasons = {
  en: [["Clear scope first", "We define what must be built, why it matters, and which workflow should be improved first."], ["Readable user experience", "Screens are arranged for real users, so information is easy to scan and actions are easy to find."], ["Built for daily operations", "The system is prepared for the people who will use it every day, not only for launch day."]],
  id: [["Scope jelas sejak awal", "Kami menentukan apa yang perlu dibangun, kenapa penting, dan workflow mana yang harus diperbaiki lebih dulu."], ["User experience mudah dibaca", "Tampilan disusun untuk pengguna nyata, sehingga informasi mudah discan dan action mudah ditemukan."], ["Siap untuk operasional harian", "Sistem disiapkan untuk tim yang akan memakainya setiap hari, bukan hanya untuk hari launching."]],
};

const processSteps = {
  en: [["01", "Discover", "Understand the business problem, current workflow, and expected outcome."], ["02", "Map", "Turn the problem into product scope, priority, and practical roadmap."], ["03", "Build", "Design, develop, test, and prepare the system for daily operations."], ["04", "Support", "Review usage, improve the system, and support the team after launch."]],
  id: [["01", "Discover", "Memahami masalah bisnis, workflow saat ini, dan hasil yang ingin dicapai."], ["02", "Map", "Mengubah masalah menjadi scope produk, prioritas, dan roadmap yang praktis."], ["03", "Build", "Mendesain, mengembangkan, menguji, dan menyiapkan sistem untuk operasional."], ["04", "Support", "Mengevaluasi penggunaan, menyempurnakan sistem, dan mendampingi setelah launch."]],
};

const quickBriefs = {
  en: ["Need a website", "Need a dashboard", "Need an internal system", "Need app integration"],
  id: ["Butuh Website", "Butuh Dashboard", "Butuh Sistem Internal", "Butuh Integrasi Aplikasi"],
};

const coreTeam = {
  en: [
    { name: "Fanni", role: "CEO", text: "Leads business direction, client trust, and company priorities." },
    { name: "Raul", role: "CTO", text: "Leads technology strategy, system architecture, and implementation quality." },
    { name: "Rei", role: "COO", text: "Keeps delivery, operations, and team execution running clearly." },
    { name: "Ghifar", role: "Head Sales", text: "Leads sales direction, client acquisition, and commercial communication." },
  ],
  id: [
    { name: "Fanni", role: "CEO", text: "Memimpin arah bisnis, kepercayaan client, dan prioritas perusahaan." },
    { name: "Raul", role: "CTO", text: "Memimpin strategi teknologi, arsitektur sistem, dan kualitas implementasi." },
    { name: "Rei", role: "COO", text: "Menjaga delivery, operasional, dan eksekusi tim tetap jelas." },
    { name: "Ghifar", role: "Head Sales", text: "Memimpin arah sales, akuisisi client, dan komunikasi komersial." },
  ],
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

function pageHero({ badge, title, lead, chips = [], align = "center" }) {
  return `
    <div class="page-hero ${align === "left" ? "page-hero-left" : ""}">
      <span class="page-badge">${icon("spark")}${badge}</span>
      <h1>${title}</h1>
      ${lead ? `<p>${lead}</p>` : ""}
      ${chips.length ? `<div class="page-chips">${chips.map((chip) => `<span>${chip}</span>`).join("")}</div>` : ""}
    </div>`;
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
  const heroTitle = lang === "id" ? "Bangun sistem digital yang rapi, terintegrasi, dan siap dipakai tim." : "Build clean, scalable digital systems your team can actually use.";
  const heroLead = lang === "id" ? "Nexora membantu bisnis merapikan workflow, menyambungkan data, dan membangun aplikasi operasional dari strategi sampai support." : "Nexora helps businesses clean up workflows, connect data, and build operational applications from strategy through support.";
  const dashboardLabels = lang === "id"
    ? ["Workflow", "Integrasi", "Support", "Planning", "Development", "Go Live"]
    : ["Workflow", "Integration", "Support", "Planning", "Development", "Go Live"];
  return `
    <section class="page-section home-section page-enter">
      <div class="shell bento-grid">
        <article class="card hero-card">
          <div class="hero-copy">
            <p class="overline">${t.home.overline}</p>
            <h1>${heroTitle}</h1>
            <p>${heroLead}</p>
            <div class="button-row">
              ${link("services", `${t.home.primary} ${icon("arrow")}`, "primary-button")}
              ${link("contact", t.home.secondary, "ghost-button")}
            </div>
            <div class="hero-outcomes">
              <span>${icon("check")} ${lang === "id" ? "Strategi digital yang jelas" : "Clear digital strategy"}</span>
              <span>${icon("check")} ${lang === "id" ? "Sistem sesuai workflow bisnis" : "Systems built around business workflows"}</span>
              <span>${icon("check")} ${lang === "id" ? "Support dari planning sampai operasional" : "Support from planning to operations"}</span>
            </div>
          </div>
          <div class="hero-dashboard" aria-hidden="true">
            <div class="dashboard-top">
              <span>Nexora OS</span>
              <strong>Live Workflow</strong>
            </div>
            <div class="dashboard-metrics">
              <span><strong>12+</strong>${lang === "id" ? "Sistem" : "Systems"}</span>
              <span><strong>99%</strong>Uptime</span>
            </div>
            <div class="dashboard-flow">
              ${dashboardLabels.map((label, i) => `<span class="flow-node node-${i + 1}">${label}</span>`).join("")}
            </div>
            <div class="dashboard-bars"><span></span><span></span><span></span><span></span></div>
          </div>
        </article>
        <aside class="card profile-strip"><span></span><strong>${t.profile}</strong><small>${lang === "id" ? "Strategi, aplikasi, integrasi, dan support dalam satu arah kerja." : "Strategy, apps, integration, and support in one working direction."}</small></aside>
        <aside class="card social-card">
          <p class="overline">Stay Connected</p><h3>${t.home.social}</h3>
          <div class="social-row"><button>${icon("link")}</button><button>${icon("globe")}</button><button>${icon("message")}</button><button>${icon("mail")}</button></div>
        </aside>
        <div class="stats-grid">${stats[lang].map(([value, label]) => `<article class="card stat-card"><strong>${value}</strong><span>${label}</span></article>`).join("")}</div>
        <article class="card intro-card"><p class="overline">${t.home.who}</p><h2>${t.home.title}</h2><p>${t.home.intro}</p>${link("about", `${t.home.learn} ${icon("arrow")}`)}</article>
        <article class="card capabilities-card">
          <div class="split-head"><div><p class="overline">${t.home.specialization}</p><h2>${t.home.capabilities}</h2></div><p>${t.home.capabilityLead}</p></div>
          <div class="capability-grid">${capabilities[lang].map(([title, text], i) => `<div class="mini-card"><div class="icon-box">${icon(["network", "code", "globe", "spark"][i])}</div><h3>${title}</h3><p>${text}</p></div>`).join("")}</div>
          <div class="home-cta-band"><div><strong>${lang === "id" ? "Siap membangun sistem digital yang lebih rapi?" : "Ready to build a cleaner digital system?"}</strong><p>${lang === "id" ? "Nexora membantu bisnis Anda merancang, membangun, dan mengembangkan solusi teknologi sesuai kebutuhan operasional." : "Nexora helps your business design, build, and scale technology solutions based on real operational needs."}</p></div>${link("contact", `${lang === "id" ? "Diskusikan Kebutuhan Bisnis" : "Discuss Business Needs"} ${icon("arrow")}`, "primary-button")}</div>
        </article>
      </div>
    </section>`;
}

function about() {
  const t = copy[lang].about;
  return `
    <section class="page-section page-enter"><div class="shell">
      ${pageHero({
        badge: t.summary,
        title: lang === "id" ? "Tentang Nexora" : "About Nexora",
        lead: lang === "id" ? "Tim teknologi yang membantu bisnis merapikan workflow, membangun sistem, dan menjaga project tetap jelas dari awal sampai support." : "A technology team that helps businesses clean up workflows, build systems, and keep projects clear from discovery to support.",
        chips: lang === "id" ? ["5 Developer", "8 Sales", "4 Core Leader"] : ["5 Developers", "8 Sales", "4 Core Leaders"],
      })}
      <div class="about-grid">
        <article class="card logo-panel"><img src="/logonexora-navbar.png" alt="Nexora Technology"><h3>Nexora Technology</h3><p>${t.established}</p></article>
        <article class="card summary-panel"><h2>${t.title}</h2><p>${t.text}</p><div class="pill-row"><span>${icon("shield")} Technology Partner</span><span>${icon("rocket")} From Planning to Support</span></div></article>
        <article class="card proof-card"><strong>5</strong><span>${lang === "id" ? "Developer untuk membangun dan menjaga kualitas sistem" : "Developers building and maintaining system quality"}</span></article>
        <article class="card proof-card"><strong>8</strong><span>${lang === "id" ? "Sales untuk komunikasi dan kebutuhan client" : "Sales team for client needs and communication"}</span></article>
        <article class="card proof-card"><strong>4</strong><span>${lang === "id" ? "Leader inti dengan tanggung jawab yang jelas" : "Core leaders with clear responsibilities"}</span></article>
        <article class="card reasons-card"><p class="overline">${lang === "id" ? "Kenapa Nexora" : "Why Nexora"}</p><div class="reason-grid">${aboutReasons[lang].map(([title, text], i) => `<div class="reason-item"><div class="icon-box ${i === 1 ? "bright" : "blue"}">${icon(["network", "eye", "shield"][i])}</div><h3>${title}</h3><p>${text}</p></div>`).join("")}</div></article>
        <article class="card process-card"><div class="split-head"><div><p class="overline">${lang === "id" ? "Cara Kerja" : "How We Work"}</p><h2>${lang === "id" ? "Dari masalah bisnis menjadi sistem yang siap digunakan" : "From business problem to a system ready for use"}</h2></div><p>${lang === "id" ? "Alur kerja dibuat sederhana agar client selalu tahu apa yang sedang dikerjakan, kenapa dikerjakan, dan hasil apa yang akan diterima." : "The workflow is kept simple so clients always know what is being done, why it matters, and what result to expect."}</p></div><div class="timeline-grid">${processSteps[lang].map(([num, title, text]) => `<div class="timeline-item"><span>${num}</span><h3>${title}</h3><p>${text}</p></div>`).join("")}</div></article>
        <article class="card team-card"><div class="split-head"><div><p class="overline">${lang === "id" ? "Tim Inti" : "Core Team"}</p><h2>${lang === "id" ? "Orang-orang yang menjaga arah project tetap jelas" : "The people who keep each project clear"}</h2></div><p>${lang === "id" ? "Client tidak hanya bekerja dengan brand, tapi dengan tim yang punya peran jelas dalam leadership, teknologi, operasional, dan sales." : "Clients work with a team that has clear roles across leadership, technology, operations, and sales."}</p></div><div class="team-grid">${coreTeam[lang].map((person) => `<button class="team-member" type="button" data-team="${person.name}" data-role="${person.role}" data-bio="${person.text}"><div class="team-photo"><span>${person.name.slice(0, 1)}</span></div><h3>${person.name}</h3><span>${person.role}</span><p>${person.text}</p></button>`).join("")}</div></article>
        <article class="card vision-card"><div class="icon-box blue">${icon("eye")}</div><h3>${t.vision}</h3><p>${t.visionText}</p></article>
        <article class="card vision-card accent"><div class="icon-box bright">${icon("rocket")}</div><h3>${t.mission}</h3><p>${t.missionText}</p></article>
      </div>
    </div></section>`;
}

function services() {
  const t = copy[lang].services;
  const list = apps[lang];
  const active = list[activeApp] || list[0];
  const serviceFit = lang === "id"
    ? ["Founder yang ingin mulai digitalisasi tanpa scope terlalu besar.", "Tim operasional yang butuh workflow lebih rapi.", "Bisnis yang ingin menyatukan data, proses, dan laporan."]
    : ["Founders who want to start digitalization without oversized scope.", "Operations teams that need cleaner workflows.", "Businesses that want to connect data, process, and reporting."];
  return `
    <section class="au-section page-enter"><div class="shell">
      ${pageHero({
        badge: "Nexora Apps",
        title: t.title,
        lead: `${t.lead} ${t.leadSub}`,
        chips: ["Operations", "Finance", "Sales", "Tools"],
      })}
      <div class="au-main-card">
        <aside class="au-sidebar"><p class="au-sidebar-label">${t.sidebarLabel}</p>${list.map((item, i) => `<button class="au-sidebar-item${i === activeApp ? " active" : ""}" type="button" data-app="${i}"><span class="au-sidebar-name">${item.name}</span>${icon("arrow")}</button>`).join("")}</aside>
        <div class="au-detail">
          <div class="au-detail-content"><span class="au-badge">${active.badge}</span><h3 class="au-app-title">${active.name}</h3><p class="au-app-subtitle">${active.subtitle}</p><p class="au-app-desc">${active.description}</p><div class="service-fit"><strong>${lang === "id" ? "Cocok untuk" : "Best for"}</strong>${serviceFit.map((item) => `<span>${icon("check")}${item}</span>`).join("")}</div><ul class="au-features">${active.details.map((detail) => `<li>${icon("check")}${detail}</li>`).join("")}</ul></div>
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
    <section class="page-section page-enter"><div class="shell">
      ${pageHero({
        badge: t.badge,
        title: lang === "id" ? "Project yang dibangun dari masalah bisnis nyata" : "Projects built from real business problems",
        lead: lang === "id" ? "Setiap showcase disusun dari masalah, solusi, dan hasil agar client mudah melihat konteks pekerjaan Nexora." : "Each showcase is structured by problem, solution, and result so clients can understand the work clearly.",
        chips: lang === "id" ? ["Dashboard", "Operations", "Infrastructure", "Internal System"] : ["Dashboard", "Operations", "Infrastructure", "Internal System"],
      })}
      <div class="portfolio-layout">
      <article class="card showcase-card"><div class="card-head"><div><p class="overline">${t.badge}</p><h2>${lang === "id" ? "Contoh solusi yang dibangun dari masalah bisnis nyata" : "Examples of solutions built from real business problems"}</h2></div>${link("contact", `${lang === "id" ? "Diskusikan Project Serupa" : "Discuss Similar Project"} ${icon("arrow")}`)}</div><div class="project-grid">${projects[lang].map((project, i) => `<article class="project-card"><div class="project-visual visual-${i + 1}"><span>${project.tag}</span></div><h3>${project.title}</h3><div class="case-flow"><p><strong>${lang === "id" ? "Masalah" : "Problem"}</strong>${project.problem}</p><p><strong>${lang === "id" ? "Solusi" : "Solution"}</strong>${project.solution}</p><p><strong>${lang === "id" ? "Hasil" : "Result"}</strong>${project.result}</p></div></article>`).join("")}</div></article>
      <aside class="card map-card"><h3>${icon("pin")} ${t.hq}</h3><div class="map-visual"><span></span></div><h4>${t.hqPlace}</h4><p>${t.hqText}</p><div class="portfolio-cta"><strong>${lang === "id" ? "Punya masalah serupa?" : "Have a similar problem?"}</strong><p>${lang === "id" ? "Ceritakan workflow Anda, kami bantu susun scope awal yang masuk akal." : "Tell us your workflow and we will help define a practical first scope."}</p>${link("contact", `${copy[lang].consult} ${icon("arrow")}`, "primary-button")}</div></aside>
      </div>
    </div></section>`;
}

function contact() {
  const t = copy[lang].contact;
  const labels = lang === "id"
    ? { name: "Nama Lengkap", company: "Nama Perusahaan", email: "Email", phone: "Nomor WhatsApp", type: "Jenis Kebutuhan", budget: "Budget / Timeline", message: "Ceritakan Kebutuhan", budgetPlaceholder: "MVP 4 minggu / fleksibel" }
    : { name: "Full Name", company: "Company Name", email: "Email", phone: "WhatsApp Number", type: "Project Type", budget: "Budget / Timeline", message: "Tell Us the Need", budgetPlaceholder: "MVP in 4 weeks / flexible" };
  return `
    <section class="page-section contact-section page-enter"><div class="shell">
      ${pageHero({
        badge: t.badge,
        title: t.title,
        lead: t.lead,
        chips: quickBriefs[lang],
      })}
      <div class="contact-grid">
      <aside class="contact-info"><div class="quick-brief"><strong>${lang === "id" ? "Mulai dari kebutuhan yang paling dekat" : "Start from the closest need"}</strong><div>${quickBriefs[lang].map((item) => `<span>${item}</span>`).join("")}</div></div><h3>${t.info}</h3><div class="info-list">${contactItems[lang].map(([label, value], i) => `<div class="info-item"><div class="round-icon">${icon(["phone","mail","globe","pin"][i])}</div><div><span>${label}</span><strong>${value}</strong></div></div>`).join("")}</div><div class="contact-map"><div class="pin">${icon("pin")}</div><span>${t.map}</span></div></aside>
      <div class="contact-side"><form class="card contact-form"><h2>${t.formTitle}</h2><p class="form-lead">${lang === "id" ? "Tidak perlu brief panjang. Tulis masalahnya dulu, nanti kami bantu rapikan menjadi scope." : "No long brief needed. Share the problem first, then we help turn it into a clear scope."}</p><div class="form-grid"><label>${labels.name}<input placeholder="John Doe"></label><label>${labels.company}<input placeholder="Acme Inc."></label><label>${labels.email}<input placeholder="john@example.com"></label><label>${labels.phone}<input placeholder="+62 812..."></label></div><div class="form-grid"><label>${labels.type}<select><option>Software Development</option><option>Dashboard / Reporting</option><option>Website / Company Profile</option><option>System Integration</option></select></label><label>${labels.budget}<input placeholder="${labels.budgetPlaceholder}"></label></div><label>${labels.message}<textarea placeholder="${t.messagePlaceholder}"></textarea></label><button class="primary-button form-button" type="button">${t.send} ${icon("arrow")}</button><p class="privacy">${t.privacy} ${link("home", "Privacy Policy")}.</p></form><div class="card trust-card"><div class="avatar-row"><span></span><span></span><span></span></div><div><h3>${t.trust}</h3><p>${t.reply}</p></div>${link("contact", `WhatsApp ${icon("arrow")}`, "whatsapp-button")}</div></div>
      </div>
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
  document.querySelectorAll("[data-team]").forEach((el) => {
    el.addEventListener("click", () => {
      const overlay = document.createElement("div");
      overlay.className = "team-overlay";
      overlay.innerHTML = `<button class="team-overlay-close" type="button" aria-label="Close">×</button><div class="team-overlay-card"><div class="team-overlay-photo"><span>${el.dataset.team.slice(0, 1)}</span></div><div><p class="overline">${lang === "id" ? "Tim Inti Nexora" : "Nexora Core Team"}</p><h2>${el.dataset.team}</h2><strong>${el.dataset.role}</strong><p>${el.dataset.bio}</p></div></div>`;
      document.body.appendChild(overlay);
      const close = () => overlay.remove();
      overlay.addEventListener("click", (event) => {
        if (event.target === overlay || event.target.closest(".team-overlay-close")) close();
      });
    });
  });
}

window.addEventListener("popstate", render);
render();
