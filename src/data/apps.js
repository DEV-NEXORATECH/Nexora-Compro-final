const featuredApps = {
  en: [
    {
      id: "hris",
      name: "HRIS",
      badge: "HRIS",
      subtitle: "Human Resource Information System",
      description: "Complete human resource management system for modern workforce.",
      details: [
        "Employee database & organizational structure",
        "Attendance, leave & payroll management",
        "Performance review & personnel analytics",
        "Recruitment tracking & onboarding flow",
        "Employee self-service portal",
      ],
      showcase: [
        { screen: "dash", title: "Main Dashboard", desc: "Real-time overview of all HR metrics — headcount, attendance, and payroll summary at a glance." },
        { screen: "list", title: "Employee Directory", desc: "Centralized employee profiles with role, department, contract type, and full activity history." },
        { screen: "chart", title: "Performance Analytics", desc: "Visual KPI tracking and appraisal reports to support faster, data-driven HR decisions." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 1.500.000", period: "/ month", recommended: false,
          tagline: "For small teams starting with digital HR.",
          features: ["Up to 50 employees", "Attendance & leave tracking", "Basic payroll reports", "Email support"],
        },
        {
          tier: "Professional", amount: "Rp 2.500.000", period: "/ month", recommended: true,
          tagline: "Full-featured HR for growing businesses.",
          features: ["Up to 200 employees", "Everything in Basic", "Automated payroll + tax", "KPI & performance module", "Priority support"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Built for large organizations at scale.",
          features: ["Unlimited employees", "Everything in Professional", "Multi-company support", "Custom integrations", "Dedicated account manager"],
        },
      ],
    },
    {
      id: "accounting",
      name: "Accounting",
      badge: "FINANCE",
      subtitle: "Financial Management System",
      description: "Integrated financial management for your growing business.",
      details: [
        "Complete general ledger & chart of accounts",
        "Accounts receivable & payable management",
        "Bank reconciliation & cash flow tracking",
        "Financial statements (profit & loss, balance sheet)",
        "Tax calculation & reporting preparation",
      ],
      showcase: [
        { screen: "dash", title: "Financial Dashboard", desc: "Snapshot of cash position, outstanding invoices, and monthly P&L trends on one screen." },
        { screen: "list", title: "Invoice Management", desc: "Create, send, and track invoices with automatic payment status and aging reports." },
        { screen: "chart", title: "Cash Flow Analytics", desc: "Visualize income vs expenses over time, enabling proactive financial planning." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 800.000", period: "/ month", recommended: false,
          tagline: "Core financials for early-stage businesses.",
          features: ["General ledger & COA", "Up to 3 users", "Standard reports", "Email support"],
        },
        {
          tier: "Professional", amount: "Rp 1.500.000", period: "/ month", recommended: true,
          tagline: "Complete accounting for scaling teams.",
          features: ["Everything in Basic", "Invoicing & A/R, A/P", "Bank reconciliation", "Tax calculation module", "Priority support"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Multi-entity finance at enterprise scale.",
          features: ["Everything in Professional", "Multi-entity / multi-branch", "Full API access", "Consolidated reporting", "Dedicated support"],
        },
      ],
    },
    {
      id: "crm",
      name: "CRM",
      badge: "CRM",
      subtitle: "Customer Relationship Management",
      description: "Customer relationship management to grow your business.",
      details: [
        "Contact & account management with segmentation",
        "Lead tracking & sales pipeline visualization",
        "Automated follow-up reminders & email integration",
        "Customer support ticket management",
        "Sales performance analytics & forecasting",
      ],
      showcase: [
        { screen: "dash", title: "Sales Dashboard", desc: "Live pipeline overview with deal stages, conversion rates, and team quota tracking." },
        { screen: "list", title: "Lead & Contact List", desc: "Organized leads segmented by source, stage, and assigned rep with full interaction history." },
        { screen: "chart", title: "Revenue Forecast", desc: "Predictive sales charts and win-rate analysis to guide your go-to-market strategy." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 900.000", period: "/ month", recommended: false,
          tagline: "Essential CRM for small sales teams.",
          features: ["Up to 500 contacts", "Standard pipeline", "Basic activity log", "Email support"],
        },
        {
          tier: "Professional", amount: "Rp 1.800.000", period: "/ month", recommended: true,
          tagline: "Advanced CRM to close more deals faster.",
          features: ["Unlimited contacts", "Everything in Basic", "Email automation", "Advanced analytics", "Priority support"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Custom CRM for enterprise sales operations.",
          features: ["Everything in Professional", "Custom integrations", "Multi-team management", "Dedicated success manager"],
        },
      ],
    },
    {
      id: "pm",
      name: "Project Management",
      badge: "PROJECT",
      subtitle: "Operations Management",
      description: "End-to-end project collaboration and delivery.",
      details: [
        "Task management with priority & deadline tracking",
        "Gantt chart & project timeline visualization",
        "Team collaboration with file sharing & comments",
        "Resource allocation & workload management",
        "Progress reporting & milestone tracking",
      ],
      showcase: [
        { screen: "dash", title: "Project Overview", desc: "All active projects with status, deadlines, and team assignments visible in one command center." },
        { screen: "list", title: "Kanban Board", desc: "Drag-and-drop task board with custom columns for agile teams and sprint management." },
        { screen: "chart", title: "Gantt & Timeline", desc: "Visual project timelines with dependency mapping and milestone progress indicators." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 600.000", period: "/ month", recommended: false,
          tagline: "Simple project tracking for small teams.",
          features: ["Up to 5 projects", "10 team members", "Kanban board", "Email support"],
        },
        {
          tier: "Professional", amount: "Rp 1.200.000", period: "/ month", recommended: true,
          tagline: "Full project suite for delivery teams.",
          features: ["Unlimited projects", "Everything in Basic", "Gantt chart & timeline", "Budget tracking", "Priority support"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Portfolio management at enterprise scale.",
          features: ["Everything in Professional", "Resource management", "API access", "White-label option", "SLA support"],
        },
      ],
    },
    {
      id: "pos",
      name: "POS",
      badge: "POS",
      subtitle: "Point of Sale",
      description: "Point of Sale system designed for retail operations.",
      details: [
        "Fast sales transaction with receipt printing",
        "Multi-warehouse inventory & stock management",
        "Integrated payment methods (cash, card, QRIS)",
        "Purchase order & supplier management",
        "Sales analytics & daily reconciliation reports",
      ],
      showcase: [
        { screen: "dash", title: "POS Terminal", desc: "Fast checkout interface with product search, quantity control, and one-tap payment processing." },
        { screen: "list", title: "Inventory Control", desc: "Real-time stock levels across multiple warehouses with automated low-stock alerts." },
        { screen: "chart", title: "Sales Reports", desc: "Daily, weekly, and monthly sales analytics with best-seller rankings and revenue breakdown." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 800.000", period: "/ month", recommended: false,
          tagline: "Ideal for single-outlet retail businesses.",
          features: ["1 outlet", "Basic inventory", "Daily sales report", "Email support"],
        },
        {
          tier: "Professional", amount: "Rp 1.500.000", period: "/ month", recommended: true,
          tagline: "Multi-outlet POS with full inventory control.",
          features: ["Up to 3 outlets", "Everything in Basic", "Multi-warehouse stock", "QRIS integration", "Priority support"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Chain-scale POS with ERP integration.",
          features: ["Unlimited outlets", "Everything in Professional", "ERP integration", "Custom reporting", "Dedicated support"],
        },
      ],
    },
    {
      id: "ocr",
      name: "Mobile App (OCR)",
      badge: "TOOLS",
      subtitle: "Dynamic scanner and case handling app",
      description: "OCR-powered document digitization on the go.",
      details: [
        "Scan documents with mobile camera",
        "Auto-extract text & data fields",
        "Export to PDF, Excel, or cloud storage",
        "Document audit trail & version history",
      ],
      showcase: [
        { screen: "dash", title: "Scan Interface", desc: "Point your camera at any document — the app auto-detects borders, corrects perspective, and captures in HD." },
        { screen: "list", title: "Document Library", desc: "All scanned documents organized by date, type, and project with full-text search capability." },
        { screen: "chart", title: "OCR Data Extraction", desc: "Extracted data fields displayed in structured format, ready to export to Excel or push to your system." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 500.000", period: "/ month", recommended: false,
          tagline: "Entry-level OCR for light document work.",
          features: ["500 pages / month", "3 users", "PDF export", "Email support"],
        },
        {
          tier: "Professional", amount: "Rp 800.000", period: "/ month", recommended: true,
          tagline: "High-volume OCR for busy field teams.",
          features: ["2,000 pages / month", "10 users", "Everything in Basic", "Excel & cloud export", "Priority support"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Unlimited OCR with API & on-premise option.",
          features: ["Unlimited pages", "Unlimited users", "API integration", "On-premise deployment", "Dedicated support"],
        },
      ],
    },
    {
      id: "kasir",
      name: "Aplikasi Kasir",
      badge: "PAYMENT",
      subtitle: "Cashier Management System",
      description: "Cashier application for daily operational efficiency.",
      details: [
        "Fast product lookup & checkout",
        "Cash management & daily reconciliation",
        "Sales reports & transaction history",
        "Multi-outlet cashier management",
      ],
      showcase: [
        { screen: "dash", title: "Cashier Screen", desc: "Clean checkout interface with barcode scanning, cart management, and instant payment calculation." },
        { screen: "list", title: "Transaction History", desc: "Complete log of all transactions with cashier ID, payment method, and void/refund tracking." },
        { screen: "chart", title: "Daily Reconciliation", desc: "End-of-day cash drawer summary with discrepancy alerts and shift handover reports." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 2.000.000", period: "one-time", recommended: false,
          tagline: "Single-cashier license for small shops.",
          features: ["1 cashier terminal", "Unlimited products", "Daily sales report", "1-year free updates"],
        },
        {
          tier: "Professional", amount: "Rp 3.000.000", period: "one-time", recommended: true,
          tagline: "Multi-cashier for growing retail outlets.",
          features: ["Up to 5 cashier terminals", "Everything in Basic", "Multi-outlet support", "Advanced reports", "1-year free updates"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Unlimited cashiers with HRIS/Accounting sync.",
          features: ["Unlimited terminals", "Everything in Professional", "HRIS & Accounting integration", "Dedicated support"],
        },
      ],
      price: "Rp 3.000.000",
    },
  ],
  id: [
    {
      id: "hris",
      name: "HRIS",
      badge: "HRIS",
      subtitle: "Sistem Informasi Sumber Daya Manusia",
      description: "Sistem manajemen SDM lengkap untuk tenaga kerja modern.",
      details: [
        "Database karyawan & struktur organisasi",
        "Manajemen absensi, cuti & penggajian",
        "Review kinerja & analitik personalia",
        "Pelacakan rekrutmen & alur onboarding",
        "Portal self-service karyawan",
      ],
      showcase: [
        { screen: "dash", title: "Dashboard Utama", desc: "Ringkasan real-time seluruh metrik SDM — headcount, absensi, dan payroll tersaji dalam satu tampilan." },
        { screen: "list", title: "Direktori Karyawan", desc: "Profil karyawan terpusat lengkap dengan jabatan, departemen, jenis kontrak, dan riwayat aktivitas." },
        { screen: "chart", title: "Analitik Kinerja", desc: "Pelacakan KPI visual dan laporan penilaian untuk keputusan SDM yang lebih cepat dan akurat." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 1.500.000", period: "/ bulan", recommended: false,
          tagline: "Untuk tim kecil yang mulai digitalisasi HR.",
          features: ["Hingga 50 karyawan", "Absensi & pelacakan cuti", "Laporan payroll dasar", "Dukungan email"],
        },
        {
          tier: "Professional", amount: "Rp 2.500.000", period: "/ bulan", recommended: true,
          tagline: "HR lengkap untuk bisnis yang berkembang.",
          features: ["Hingga 200 karyawan", "Semua fitur Basic", "Payroll + pajak otomatis", "Modul KPI & kinerja", "Dukungan prioritas"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Untuk organisasi besar dengan skala penuh.",
          features: ["Karyawan tak terbatas", "Semua fitur Professional", "Multi-perusahaan", "Integrasi kustom", "Account manager dedicated"],
        },
      ],
    },
    {
      id: "accounting",
      name: "Accounting",
      badge: "FINANCE",
      subtitle: "Sistem Manajemen Keuangan",
      description: "Manajemen keuangan terintegrasi untuk bisnis berkembang.",
      details: [
        "Buku besar lengkap & chart of accounts",
        "Manajemen piutang & hutang usaha",
        "Rekonsiliasi bank & pelacakan arus kas",
        "Laporan keuangan (laba rugi, neraca)",
        "Kalkulasi pajak & persiapan pelaporan",
      ],
      showcase: [
        { screen: "dash", title: "Dashboard Keuangan", desc: "Snapshot posisi kas, invoice outstanding, dan tren P&L bulanan dalam satu layar terintegrasi." },
        { screen: "list", title: "Manajemen Invoice", desc: "Buat, kirim, dan lacak invoice dengan status pembayaran otomatis dan laporan aging piutang." },
        { screen: "chart", title: "Analitik Arus Kas", desc: "Visualisasi pemasukan vs pengeluaran dari waktu ke waktu untuk perencanaan keuangan yang proaktif." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 800.000", period: "/ bulan", recommended: false,
          tagline: "Keuangan inti untuk bisnis tahap awal.",
          features: ["Buku besar & COA", "Hingga 3 pengguna", "Laporan standar", "Dukungan email"],
        },
        {
          tier: "Professional", amount: "Rp 1.500.000", period: "/ bulan", recommended: true,
          tagline: "Akuntansi lengkap untuk tim yang berkembang.",
          features: ["Semua fitur Basic", "Invoicing, A/R & A/P", "Rekonsiliasi bank", "Modul kalkulasi pajak", "Dukungan prioritas"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Keuangan multi-entitas skala enterprise.",
          features: ["Semua fitur Professional", "Multi-entitas / multi-cabang", "Akses API penuh", "Laporan konsolidasi", "Support dedicated"],
        },
      ],
    },
    {
      id: "crm",
      name: "CRM",
      badge: "CRM",
      subtitle: "Manajemen Hubungan Pelanggan",
      description: "Manajemen hubungan pelanggan untuk mengembangkan bisnis.",
      details: [
        "Manajemen kontak & akun dengan segmentasi",
        "Pelacakan prospek & visualisasi pipeline penjualan",
        "Pengingat follow-up otomatis & integrasi email",
        "Manajemen tiket dukungan pelanggan",
        "Analitik kinerja penjualan & peramalan",
      ],
      showcase: [
        { screen: "dash", title: "Dashboard Penjualan", desc: "Overview pipeline live dengan tahapan deal, tingkat konversi, dan pelacakan kuota tim secara real-time." },
        { screen: "list", title: "Daftar Lead & Kontak", desc: "Lead terorganisir berdasarkan sumber, tahap, dan sales rep dengan riwayat interaksi lengkap." },
        { screen: "chart", title: "Forecast Pendapatan", desc: "Grafik penjualan prediktif dan analisis win-rate untuk memandu strategi pemasaran Anda." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 900.000", period: "/ bulan", recommended: false,
          tagline: "CRM esensial untuk tim penjualan kecil.",
          features: ["Hingga 500 kontak", "Pipeline standar", "Log aktivitas dasar", "Dukungan email"],
        },
        {
          tier: "Professional", amount: "Rp 1.800.000", period: "/ bulan", recommended: true,
          tagline: "CRM lanjutan untuk tim yang lebih produktif.",
          features: ["Kontak tak terbatas", "Semua fitur Basic", "Otomasi email", "Analitik lanjutan", "Dukungan prioritas"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "CRM kustom untuk operasi penjualan besar.",
          features: ["Semua fitur Professional", "Integrasi kustom", "Manajemen multi-tim", "Success manager dedicated"],
        },
      ],
    },
    {
      id: "pm",
      name: "Project Management",
      badge: "PROJECT",
      subtitle: "Manajemen Operasional",
      description: "Kolaborasi project end-to-end dan pengiriman tepat waktu.",
      details: [
        "Manajemen tugas dengan prioritas & tenggat waktu",
        "Gantt chart & visualisasi timeline project",
        "Kolaborasi tim dengan berbagi file & komentar",
        "Alokasi sumber daya & manajemen beban kerja",
        "Laporan progres & pelacakan milestone",
      ],
      showcase: [
        { screen: "dash", title: "Overview Project", desc: "Semua project aktif dengan status, deadline, dan penugasan tim tersaji dalam satu pusat komando." },
        { screen: "list", title: "Papan Kanban", desc: "Board tugas drag-and-drop dengan kolom custom untuk tim agile dan manajemen sprint." },
        { screen: "chart", title: "Gantt & Timeline", desc: "Timeline project visual dengan pemetaan dependensi dan indikator progres milestone." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 600.000", period: "/ bulan", recommended: false,
          tagline: "Pelacakan project sederhana untuk tim kecil.",
          features: ["Hingga 5 project", "10 anggota tim", "Papan Kanban", "Dukungan email"],
        },
        {
          tier: "Professional", amount: "Rp 1.200.000", period: "/ bulan", recommended: true,
          tagline: "Suite project lengkap untuk tim delivery.",
          features: ["Project tak terbatas", "Semua fitur Basic", "Gantt chart & timeline", "Pelacakan anggaran", "Dukungan prioritas"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Manajemen portofolio skala enterprise.",
          features: ["Semua fitur Professional", "Resource management", "Akses API", "Opsi white-label", "SLA support"],
        },
      ],
    },
    {
      id: "pos",
      name: "POS",
      badge: "POS",
      subtitle: "Point of Sale",
      description: "Sistem Point of Sale untuk operasional retail.",
      details: [
        "Transaksi penjualan cepat dengan cetak struk",
        "Inventaris multi-gudang & manajemen stok",
        "Metode pembayaran terintegrasi (tunai, kartu, QRIS)",
        "Purchase order & manajemen supplier",
        "Analitik penjualan & laporan rekonsiliasi harian",
      ],
      showcase: [
        { screen: "dash", title: "Terminal Kasir", desc: "Antarmuka checkout cepat dengan pencarian produk, kontrol jumlah, dan proses pembayaran satu ketuk." },
        { screen: "list", title: "Kontrol Inventaris", desc: "Level stok real-time di berbagai gudang dengan notifikasi stok menipis otomatis." },
        { screen: "chart", title: "Laporan Penjualan", desc: "Analitik penjualan harian, mingguan, dan bulanan dengan ranking produk terlaris." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 800.000", period: "/ bulan", recommended: false,
          tagline: "Ideal untuk retail single-outlet.",
          features: ["1 outlet", "Inventaris dasar", "Laporan penjualan harian", "Dukungan email"],
        },
        {
          tier: "Professional", amount: "Rp 1.500.000", period: "/ bulan", recommended: true,
          tagline: "POS multi-outlet dengan kontrol stok penuh.",
          features: ["Hingga 3 outlet", "Semua fitur Basic", "Multi-gudang", "Integrasi QRIS", "Dukungan prioritas"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "POS jaringan cabang dengan integrasi ERP.",
          features: ["Outlet tak terbatas", "Semua fitur Professional", "Integrasi ERP", "Laporan kustom", "Support dedicated"],
        },
      ],
    },
    {
      id: "ocr",
      name: "Mobile App (OCR)",
      badge: "TOOLS",
      subtitle: "Aplikasi scanner dan penanganan kasus dinamis",
      description: "Digitalisasi dokumen berbasis OCR di mana saja.",
      details: [
        "Scan dokumen dengan kamera mobile",
        "Ekstrak teks & data otomatis",
        "Ekspor ke PDF, Excel, atau cloud",
        "Jejak audit dokumen & riwayat versi",
      ],
      showcase: [
        { screen: "dash", title: "Antarmuka Scan", desc: "Arahkan kamera ke dokumen — app mendeteksi tepi otomatis, koreksi perspektif, dan tangkap dalam HD." },
        { screen: "list", title: "Perpustakaan Dokumen", desc: "Semua dokumen terorganisir berdasarkan tanggal, jenis, dan project dengan pencarian teks lengkap." },
        { screen: "chart", title: "Ekstraksi Data OCR", desc: "Field data diekstraksi dalam format terstruktur, siap diekspor ke Excel atau dikirim ke sistem Anda." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 500.000", period: "/ bulan", recommended: false,
          tagline: "OCR ringan untuk pekerjaan dokumen sederhana.",
          features: ["500 halaman / bulan", "3 pengguna", "Ekspor PDF", "Dukungan email"],
        },
        {
          tier: "Professional", amount: "Rp 800.000", period: "/ bulan", recommended: true,
          tagline: "OCR volume tinggi untuk tim lapangan.",
          features: ["2.000 halaman / bulan", "10 pengguna", "Semua fitur Basic", "Ekspor Excel & cloud", "Dukungan prioritas"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "OCR tak terbatas dengan API & on-premise.",
          features: ["Halaman tak terbatas", "Pengguna tak terbatas", "Integrasi API", "Deployment on-premise", "Support dedicated"],
        },
      ],
    },
    {
      id: "kasir",
      name: "Aplikasi Kasir",
      badge: "PAYMENT",
      subtitle: "Sistem Manajemen Kasir",
      description: "Aplikasi kasir untuk efisiensi operasional harian.",
      details: [
        "Pencarian produk cepat & checkout",
        "Manajemen kas & rekonsiliasi harian",
        "Laporan penjualan & riwayat transaksi",
        "Manajemen kasir multi-outlet",
      ],
      showcase: [
        { screen: "dash", title: "Layar Kasir", desc: "Antarmuka checkout bersih dengan scan barcode, manajemen keranjang, dan kalkulasi pembayaran instan." },
        { screen: "list", title: "Riwayat Transaksi", desc: "Log lengkap semua transaksi dengan ID kasir, metode pembayaran, dan pelacakan void/refund." },
        { screen: "chart", title: "Rekonsiliasi Harian", desc: "Ringkasan laci kas akhir hari dengan notifikasi selisih dan laporan serah terima shift." },
      ],
      pricing: [
        {
          tier: "Basic", amount: "Rp 2.000.000", period: "sekali bayar", recommended: false,
          tagline: "Lisensi single-kasir untuk toko kecil.",
          features: ["1 terminal kasir", "Produk tak terbatas", "Laporan penjualan harian", "Update gratis 1 tahun"],
        },
        {
          tier: "Professional", amount: "Rp 3.000.000", period: "sekali bayar", recommended: true,
          tagline: "Multi-kasir untuk outlet retail berkembang.",
          features: ["Hingga 5 terminal kasir", "Semua fitur Basic", "Dukungan multi-outlet", "Laporan lanjutan", "Update gratis 1 tahun"],
        },
        {
          tier: "Enterprise", amount: "Custom", period: "", recommended: false,
          tagline: "Kasir tak terbatas dengan sinkronisasi HRIS & Akuntansi.",
          features: ["Terminal tak terbatas", "Semua fitur Professional", "Integrasi HRIS & Accounting", "Support dedicated"],
        },
      ],
      price: "Rp 3.000.000",
    },
  ],
};

export default featuredApps;
