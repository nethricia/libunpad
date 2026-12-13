// Kandaga FOSS Guide - Tool definitions
// type: "foss" | "freemium" | "self-hosted" | "free-edu"
// All prose is authored content, bilingual id/en.

export const fossTools = [
  // ─── Office ───────────────────────────────────────────────────────────────
  {
    slug: "libreoffice",
    name: "LibreOffice",
    category: "office",
    type: "foss",
    logo: "/images/foss/libreoffice/app.png",
    icon: "i-mdi-text-box-multiple-outline",
    replaces: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"],
    license: "MPL-2.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.libreoffice.org",
    docsUrl: "https://documentation.libreoffice.org/en/documentation/",
    tagline: {
      id: "Paket perkantoran lengkap: pengolah kata, lembar kerja, presentasi, dan banyak lagi.",
      en: "Complete office suite: word processor, spreadsheet, presentations, and more.",
    },
    summary: {
      id: "Alternatif paling matang untuk Microsoft Office, satu paket berisi Writer, Calc, Impress, dan Draw. Kompatibel dengan format .docx, .xlsx, dan .pptx, sehingga tugas yang dibuat di Word tetap bisa dibuka dan dilanjutkan di sini.",
      en: "The most mature Microsoft Office alternative, one package containing Writer, Calc, Impress, and Draw. Compatible with .docx, .xlsx, and .pptx formats, so assignments started in Word can be opened and continued here.",
    },
    whyForResearch: {
      id: "Tugas akhir sering tertahan saat lisensi Office berakhir di tengah pengerjaan. Dengan LibreOffice, file tidak akan pernah 'terkunci' oleh masa lisensi, dan skripsi dapat diteruskan kapan pun di komputer mana pun, termasuk laboratorium kampus berbasis Linux.",
      en: "Final projects often stall when an Office license expires mid-work. With LibreOffice, files are never 'locked' by license periods, and a thesis can continue anytime on any computer, including Linux-based campus labs.",
    },
    features: [
      { id: "Writer: pengolah kata dengan pelacakan perubahan dan komentar untuk bimbingan skripsi", en: "Writer: word processor with change tracking and comments for thesis supervision" },
      { id: "Calc: lembar kerja dengan tabel pivot dan fungsi statistik dasar", en: "Calc: spreadsheet with pivot tables and basic statistical functions" },
      { id: "Impress: presentasi dengan ekspor PDF", en: "Impress: presentations with PDF export" },
      { id: "Ekspor langsung ke PDF/A untuk arsip digital", en: "Direct export to PDF/A for digital archiving" },
      { id: "Dukungan Master Document untuk skripsi per-bab", en: "Master Document support for chapter-per-file theses" },
    ],
    migrationTips: {
      id: "Simpan dulu salinan file .docx Anda. LibreOffice membuka format Microsoft dengan baik, namun untuk dokumen dengan layout rumit (header-footer berbeda tiap bab, caption otomatis), periksa ulang tampilan sebelum mencetak. Gunakan simpan sebagai .odt untuk kerja harian dan ekspor .docx/PDF saat mengumpulkan.",
      en: "First make copies of your .docx files. LibreOffice opens Microsoft formats well, but for documents with complex layouts (different headers per chapter, automatic captions), re-check the layout before printing. Save as .odt for daily work and export .docx/PDF when submitting.",
    },
    costComparison: {
      commercial: "Microsoft 365 Personal ≈ Rp 1.160.000/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://www.libreoffice.org/download/download-libreoffice/",
        steps: [
          "Buka halaman unduhan LibreOffice dan pilih 'Download Version: Fresh' atau 'Still' (Still = lebih stabil, disarankan untuk skripsi).",
          "Klik 'Download' untuk mengunduh installer <code>.msi</code> (±350 MB). Simpan di folder yang mudah ditemukan.",
          "Klik dua kali file <code>.msi</code> yang sudah diunduh. Bila muncul peringatan SmartScreen, klik 'Run anyway' (file resmi dari libreoffice.org aman).",
          "Di wizard instalasi: klik 'Next' hingga 'Typical' terpilih, lalu 'Install'. Biarkan komponen default (Writer, Calc, Impress, Draw, Base, Math) tercentang.",
          "Tunggu proses selesai (3-5 menit), lalu klik 'Finish'.",
        ],
        verify: "Buka Start Menu, ketik 'Writer'. LibreOffice Writer terbuka tanpa dialog lisensi dan siap dipakai.",
        warning: "Jika Microsoft Office masih terpasang, file .docx mungkin terbuka di salah satunya secara bergantian. Setel program bawaan: Settings → Apps → Default apps → pilih LibreOffice Writer untuk .docx bila ingin konsisten.",
      },
      macos: {
        download: "https://www.libreoffice.org/download/download-libreoffice/",
        steps: [
          "Unduh paket <code>.dmg</code> dari halaman resmi. Pilih 'macOS (Apple Silicon)' untuk Mac M1/M2/M3 atau 'macOS (Intel)' untuk Mac lama.",
          "Buka file <code>.dmg</code>, lalu seret ikon LibreOffice ke folder Applications.",
          "Buka LibreOffice pertama kali: klik kanan → 'Open' untuk melewati Gatekeeper (aplikasi ber-tanda tangan resmi, aman).",
        ],
        verify: "LibreOffice Start Center terbuka dengan pilihan Writer/Calc/Impress.",
        warning: "Butuh macOS 10.15 (Catalina) atau lebih baru. Versi lama LibreOffice (7.6.x) tersedia untuk macOS lebih tua.",
      },
      linux: {
        download: "https://www.libreoffice.org/download/download-libreoffice/",
        steps: [
          "Cara termudah via repositori distro: Debian/Ubuntu jalankan <code>sudo apt update &amp;&amp; sudo apt install libreoffice</code>; Fedora <code>sudo dnf install libreoffice</code>; Arch <code>sudo pacman -S libreoffice-fresh</code>.",
          "Alternatif versi terbaru: unduh tarball dari situs resmi, ekstrak, lalu jalankan <code>sudo dpkg -i *.deb</code> di dalam folder DEBS (Debian/Ubuntu).",
          "Untuk integrasi menu desktop, terpasang otomatis via repositori distro.",
        ],
        verify: "Jalankan <code>libreoffice --version</code> di terminal; versi tercetak berarti instalasi sukses.",
        warning: "Paket 'libreoffice-nogui' tidak memiliki antarmuka, pastikan menginstal paket lengkap.",
      },
    },
    relatedSlug: ["onlyoffice", "latex-texstudio"],
  },
  {
    slug: "onlyoffice",
    name: "OnlyOffice",
    category: "office",
    type: "foss",
    logo: "/images/foss/onlyoffice/app.png",
    icon: "i-mdi-text-box-check-outline",
    replaces: ["Microsoft Word", "Microsoft Excel", "Google Docs"],
    license: "AGPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.onlyoffice.com",
    docsUrl: "https://helpcenter.onlyoffice.com",
    tagline: {
      id: "Suite perkantoran dengan tampilan paling mirip Microsoft Office dan kompatibilitas .docx terbaik.",
      en: "Office suite with the closest look-and-feel to Microsoft Office and the best .docx compatibility.",
    },
    summary: {
      id: "Jika Anda terbiasa dengan tampilan pita (ribbon) Microsoft Office, OnlyOffice terasa paling akrab. Kompatibilitas format .docx/.xlsx/.pptx-nya sangat tinggi, dan kerja kolaborasi real-time juga tersedia lewat versi cloud gratis atau server sendiri.",
      en: "If you are used to the Microsoft Office ribbon interface, OnlyOffice feels most familiar. Its .docx/.xlsx/.pptx compatibility is very high; real-time collaboration is also available via the free cloud version or your own server.",
    },
    whyForResearch: {
      id: "Bagi mahasiswa yang sering bertukar file dengan dosen pembimbing yang masih memakai Word, OnlyOffice meminimalkan pergeseran format. Tampilannya yang mirip membuat transisi hampir tanpa kurva belajar.",
      en: "For students who frequently exchange files with supervisors still using Word, OnlyOffice minimizes format shifts. Its familiar interface makes the transition nearly learning-curve free.",
    },
    features: [
      { id: "Antarmuka ribbon mirip Microsoft Office", en: "Ribbon interface similar to Microsoft Office" },
      { id: "Kompatibilitas .docx tertinggi di antara suite FOSS", en: "Highest .docx compatibility among FOSS suites" },
      { id: "Kolaborasi real-time via OnlyOffice Docs (gratis)", en: "Real-time collaboration via OnlyOffice Docs (free)" },
      { id: "Penyedia versi self-hosted untuk laboratorium/fakultas", en: "Self-hosted version available for labs/faculties" },
    ],
    migrationTips: {
      id: "Paling mulus di antara alternatif: buka file .docx Anda langsung, hampir semua format terjaga. Untuk kolaborasi, unduh OnlyOffice Docs (gratis hingga 20 pengguna) atau minta bantuan pustakawan untuk pemasangan server fakultas.",
      en: "The smoothest of the alternatives: open your .docx files directly, nearly all formatting is preserved. For collaboration, download OnlyOffice Docs (free up to 20 users) or ask the librarian for help deploying a faculty server.",
    },
    costComparison: {
      commercial: "Microsoft 365 Personal ≈ Rp 1.160.000/tahun",
      foss: "Gratis (desktop) / gratis hingga 20 pengguna (Docs)",
    },
    install: {
      windows: {
        download: "https://www.onlyoffice.com/download-desktop-apps.aspx",
        steps: [
          "Buka halaman unduhan OnlyOffice dan gulir ke bagian 'Desktop Editors'.",
          "Klik 'Download' untuk Windows; file <code>.exe</code> (±120 MB) terunduh.",
          "Jalankan installer: klik 'Next' → 'Install' → 'Finish'.",
          "Buka OnlyOffice Desktop Editors; pilih 'Create new' → 'Document' untuk mulai menulis.",
        ],
        verify: "Jendela OnlyOffice terbuka dengan tampilan pita mirip Word dan dokumen baru bisa dibuat.",
        warning: "Bila SmartScreen muncul saat instalasi, klik 'More info' → 'Run anyway'; installer resmi dari onlyoffice.com aman.",
      },
      macos: {
        download: "https://www.onlyoffice.com/download-desktop-apps.aspx",
        steps: [
          "Di halaman unduhan, klik 'Download' untuk macOS; file <code>.dmg</code> terunduh (pilih build Apple Silicon untuk Mac M1/M2/M3).",
          "Buka <code>.dmg</code>, lalu seret ikon OnlyOffice ke folder Applications.",
          "Buka pertama kali: klik kanan → 'Open' bila Gatekeeper menampilkan peringatan.",
        ],
        verify: "OnlyOffice Desktop Editors terbuka dari Launchpad dan dokumen baru bisa dibuat.",
      },
      linux: {
        download: "https://www.onlyoffice.com/download-desktop-apps.aspx",
        steps: [
          "Unduh paket <code>.deb</code> dari halaman resmi, lalu instal: <code>sudo apt install ./OnlyOffice*.deb</code> (Debian/Ubuntu).",
          "Alternatif: pasang via Flatpak dengan <code>flatpak install flathub org.onlyoffice.desktopeditors</code>.",
          "Versi AppImage juga tersedia bila ingin menjalankan tanpa instalasi.",
        ],
        verify: "OnlyOffice muncul di menu aplikasi dan <code>flatpak list</code> (bila Flatpak) menampilkannya.",
        warning: "Paket Snap tidak resmi ada di toko pihak ketiga; gunakan .deb, Flatpak, atau AppImage dari sumber resmi.",
      },
    },
    relatedSlug: ["libreoffice"],
  },

  // ─── Reference ────────────────────────────────────────────────────────────
  {
    slug: "zotero",
    name: "Zotero",
    category: "reference",
    type: "foss",
    logo: "/images/foss/zotero/app.png",
    icon: "i-mdi-bookshelf",
    replaces: ["Mendeley", "EndNote", "Citavi"],
    license: "AGPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.zotero.org",
    docsUrl: "https://www.zotero.org/support/",
    tagline: {
      id: "Manajer referensi terbaik untuk penelitian: simpan, kelola, dan sitasi otomatis.",
      en: "The best reference manager for research: save, organize, and cite automatically.",
    },
    summary: {
      id: "Zotero mengumpulkan jurnal, buku, dan halaman web dengan satu klik dari browser, lalu menyisipkan sitasi langsung di Word, LibreOffice, dan Google Docs dengan 10.000+ gaya sitasi (APA, Vancouver, Chicago, dan lainnya). Penyimpanan awal 300 MB gratis; sinkronisasi referensi (tanpa lampiran) tidak terbatas.",
      en: "Zotero collects journals, books, and web pages with one click from your browser, then inserts citations directly in Word, LibreOffice, and Google Docs with 10,000+ citation styles (APA, Vancouver, Chicago, and more). Free 300 MB initial storage; syncing references (without attachments) is unlimited.",
    },
    whyForResearch: {
      id: "Mendeley Desktop sudah dihentikan dan bergantung penuh pada akun Elsevier. Zotero dikembangkan oleh komunitas akademik nirlaba, datanya milik Anda (format terbuka), dan tidak akan 'mati' saat perusahaan berubah strategi. Bibliografi ribuan entri bisa dikelola tanpa biaya apa pun.",
      en: "Mendeley Desktop has been discontinued and depends fully on an Elsevier account. Zotero is developed by the non-profit academic community, your data belongs to you (open format), and it won't 'die' when a company changes strategy. Bibliographies of thousands of entries can be managed at no cost.",
    },
    features: [
      { id: "Konektor browser: simpan artikel dengan satu klik", en: "Browser connector: save articles in one click" },
      { id: "Plugin Word, LibreOffice, Google Docs untuk sitasi otomatis", en: "Word, LibreOffice, and Google Docs plugins for automatic citations" },
      { id: "10.000+ gaya sitasi (APA 7, Vancouver, dan lainnya)", en: "10,000+ citation styles (APA 7, Vancouver, etc.)" },
      { id: "Tag, koleksi, dan pencarian full-text di pustaka Anda", en: "Tags, collections, and full-text search across your library" },
      { id: "Grup untuk berbagi referensi antar anggota tim riset", en: "Groups for sharing references among research team members" },
      { id: "Deteksi metadata PDF otomatis", en: "Automatic PDF metadata detection" },
    ],
    migrationTips: {
      id: "Dari Mendeley: ekspor pustaka Mendeley ke format BibTeX atau RIS, lalu di Zotero pilih File → Import. Sebagian besar metadata, PDF, dan folder terbawa. Panduan lengkap tersedia di halaman Migrasi kami.",
      en: "From Mendeley: export your Mendeley library to BibTeX or RIS, then in Zotero choose File → Import. Most metadata, PDFs, and folders carry over. Full guide available on our Migration page.",
    },
    costComparison: {
      commercial: "EndNote ≈ Rp 2.800.000 (perpetual); Mendeley gratis namun tertutup",
      foss: "Gratis; storage PDF awal 300 MB (opsi upgrade murah bila perlu)",
    },
    install: {
      windows: {
        download: "https://www.zotero.org/download/",
        steps: [
          "Klik 'Zotero for Windows' di halaman unduhan; file <code>.exe</code> (±60 MB) terunduh otomatis.",
          "Jalankan installer: Next → pilih 'Standard' → Install → Finish.",
          "Pada halaman yang sama, klik 'Zotero Connector' untuk memasang ekstensi di browser Anda (Chrome/Edge/Firefox tersedia).",
          "Buka Zotero pertama kali: ikon merah 'Z' muncul di taskbar. Zotero otomatis mendeteksi Word/LibreOffice yang terpasang dan menambahkan tab/plugin-nya.",
        ],
        verify: "Di Word/LibreOffice muncul tab baru bernama 'ZOTERO'. Di Zotero, tekan Ctrl+N: dokumen baru terbuka.",
        warning: "Zotero Connector membutuhkan aplikasi Zotero desktop berjalan agar tombol 'Save to Zotero' di browser berfungsi.",
      },
      macos: {
        download: "https://www.zotero.org/download/",
        steps: [
          "Klik 'Zotero for macOS', unduh <code>.dmg</code>.",
          "Buka <code>.dmg</code>, seret Zotero ke Applications.",
          "Pasang Zotero Connector dari halaman yang sama.",
          "Buka Zotero: bila diminta izin akses folder, pilih 'Allow' agar Zotero bisa mengelola lampiran PDF.",
        ],
        verify: "Tab 'ZOTERO' muncul di Word; menyimpan artikel dari browser masuk ke pustaka dalam 1-2 detik.",
      },
      linux: {
        download: "https://www.zotero.org/download/",
        steps: [
          "Unduh tarball <code>.tar.bz2</code> dari halaman resmi.",
          "Ekstrak: <code>tar -xjf Zotero-*.tar.bz2 -C ~/opt/</code> (buat folder <code>~/opt</code> bila belum ada).",
          "Jalankan installer integrasi: <code>~/opt/Zotero/set_launcher_icon</code> lalu buka <code>~/opt/Zotero/zotero</code>.",
          "Untuk pintasan menu aplikasi permanen, buat file <code>~/.local/share/applications/zotero.desktop</code> menunjuk ke binary tersebut.",
        ],
        verify: "Zotero terbuka dan plugin LibreOffice terpasang otomatis (cek menu Tools → LibreOffice Integration).",
        warning: "Versi Snap/Flatpak dari pihak ketiga ada, namun integrasi Word/LibreOffice bisa bermasalah karena sandbox. Tarball resmi lebih andal.",
      },
    },
    relatedSlug: ["latex-texstudio", "libreoffice"],
  },

  // ─── Quantitative stats ───────────────────────────────────────────────────
  {
    slug: "jamovi",
    name: "Jamovi",
    category: "stats-quant",
    type: "foss",
    logo: "/images/foss/jamovi/app.png",
    icon: "i-mdi-chart-bar",
    replaces: ["SPSS"],
    license: "AGPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.jamovi.org",
    docsUrl: "https://docs.jamovi.org",
    tagline: {
      id: "Statistika sekelas SPSS dengan antarmuka spreadsheet yang lebih bersih, dan gratis.",
      en: "SPSS-grade statistics with a cleaner spreadsheet interface, free of charge.",
    },
    summary: {
      id: "Jamovi dibangun di atas bahasa statistik R namun tampil seperti spreadsheet: Anda cukup menempelkan data, klik analisis dari menu, dan hasilnya muncul dalam tabel APA-style yang siap disalin ke skripsi. Seluruh uji statistik umum tersedia: deskriptif, t-test, ANOVA, korelasi, regresi, chi-square, hingga analisis faktorial.",
      en: "Jamovi is built on the R statistical language but looks like a spreadsheet: paste your data, click an analysis from the menu, and results appear in APA-style tables ready to copy into your thesis. All common statistical tests are available: descriptives, t-tests, ANOVA, correlation, regression, chi-square, and factor analysis.",
    },
    whyForResearch: {
      id: "Lisensi SPSS mahal dan biasanya terbatas di laboratorium, sehingga mahasiswa harus antre di lab untuk mengolah data. Jamovi bisa dipasang di laptop pribadi, sehingga analisis bisa dilakukan di mana saja. Format datanya juga terbuka dan bisa dibagikan bersama rekan satu tim riset tanpa masalah lisensi.",
      en: "SPSS licenses are expensive and usually confined to labs; students queue at campus labs just to process data. Jamovi installs on your own laptop, so analysis happens anywhere. Its data format is open and shareable with research teammates without license issues.",
    },
    features: [
      { id: "Antarmuka spreadsheet, data ditempel langsung dari Excel/Sheets", en: "Spreadsheet interface, paste data directly from Excel/Sheets" },
      { id: "Hasil analisis dalam format tabel APA siap salin", en: "Results in APA-ready table format" },
      { id: "Modul tambahan: GAMLj, jAMM, medmod, Rj (panggil kode R)", en: "Add-on modules: GAMLj, jAMM, medmod, Rj (call R code)" },
      { id: "Buka file .sav SPSS dan .csv secara langsung", en: "Opens SPSS .sav and .csv files directly" },
      { id: "Tampilan scatterplot, histogram, dan QQ-plot terintegrasi", en: "Integrated scatterplots, histograms, and QQ-plots" },
    ],
    migrationTips: {
      id: "File .sav SPSS dapat dibuka langsung di Jamovi (File → Open). Analisis yang sama (uji-t, ANOVA, regresi) tersedia di menu Analyses. Untuk output, tabel hasil Jamovi justru lebih rapi daripada pivot table SPSS.",
      en: "SPSS .sav files open directly in Jamovi (File → Open). The same analyses (t-tests, ANOVA, regression) are available under Analyses. For output, Jamovi's result tables are actually cleaner than SPSS pivot tables.",
    },
    costComparison: {
      commercial: "IBM SPSS Statistics ≈ Rp 30.000.000+/lisensi komersial",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://www.jamovi.org/downloads.html",
        steps: [
          "Buka halaman Downloads jamovi.org dan pilih bagian 'Current' (bukan 'Solid', yang lebih lama namun stabil).",
          "Unduh installer <code>.exe</code> untuk Windows (±250 MB).",
          "Jalankan installer: Next → Install → Finish; tidak perlu menginstal R secara terpisah.",
          "Setelah selesai, buka jamovi dari Start Menu.",
        ],
        verify: "jamovi terbuka dengan tampilan spreadsheet; uji analisis dari menu 'Analyses' berjalan normal.",
        warning: "File .exe versi lama di arsip halaman mungkin tidak lagi ditandatangani; selalu unduh dari tautan 'Current' resmi.",
      },
      macos: {
        download: "https://www.jamovi.org/downloads.html",
        steps: [
          "Di halaman Downloads, pilih unduhan macOS sesuai Mac Anda: 'Apple Silicon (M1/M2/M3)' atau 'Intel'.",
          "Buka file <code>.dmg</code> yang terunduh, lalu seret jamovi ke folder Applications.",
          "Buka jamovi pertama kali: bila Gatekeeper menolak, klik kanan → 'Open'.",
        ],
        verify: "jamovi terbuka dari Launchpad dan analisis contoh dari menu 'Analyses' menghasilkan output.",
        warning: "Salah pasang build Intel di Mac Apple Silicon membuat jamovi berjalan lambat via Rosetta; pastikan memilih build yang tepat.",
      },
      linux: {
        download: "https://www.jamovi.org/downloads.html",
        steps: [
          "Unduh paket <code>.deb</code> dari halaman resmi, lalu instal: <code>sudo apt install ./jamovi*.deb</code> (Debian/Ubuntu).",
          "Alternatif via Flatpak: <code>flatpak install flathub org.jamovi.jamovi</code>.",
          "Buka jamovi dari menu aplikasi setelah instalasi selesai.",
        ],
        verify: "jamovi terbuka dan menu 'Analyses' memuat daftar uji statistik tanpa galat.",
      },
    },
    relatedSlug: ["jasp", "r-rstudio", "pspp"],
  },
  {
    slug: "jasp",
    name: "JASP",
    category: "stats-quant",
    type: "foss",
    logo: "/images/foss/jasp/app.png",
    icon: "i-mdi-chart-box-outline",
    replaces: ["SPSS"],
    license: "AGPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://jasp-stats.org",
    docsUrl: "https://jasp-stats.org/feature-guides/",
    tagline: {
      id: "Statistika ramah-pemula dengan penekanan pada Bayesian dan tampilan laporan yang bersih.",
      en: "Beginner-friendly statistics with a Bayesian emphasis and clean report output.",
    },
    summary: {
      id: "JASP (dari University of Amsterdam) sering menjadi pilihan pertama mahasiswa karena hasil analisisnya ditampilkan sebagai laporan yang rapi dan mudah dibaca. Kekuatan khasnya: analisis Bayesian (t-test, ANOVA, regresi) yang jarang ada di SPSS, serta mode 'Learn Statistics' untuk belajar konsep uji statistik.",
      en: "JASP (from University of Amsterdam) is often students' first choice because results appear as clean, readable reports. Its signature strength: Bayesian analyses (t-tests, ANOVA, regression) rarely found in SPSS, plus a built-in learn-stats audit mode.",
    },
    whyForResearch: {
      id: "Untuk skripsi yang butuh analisis cepat dan laporan yang langsung bisa dimasukkan ke bab IV, JASP menyajikan output final, bukan log mentah. Anda tidak perlu mengubah format tabel hasil sebelum dimasukkan ke Word.",
      en: "For theses needing quick analysis with results that go straight into chapter IV, JASP presents final output, not raw logs. No table reformatting needed before pasting into Word.",
    },
    features: [
      { id: "Analisis klasik + Bayesian dalam satu aplikasi", en: "Both classical and Bayesian analyses in one app" },
      { id: "Output siap-laporan dengan penjelasan inline", en: "Report-ready output with inline explanations" },
      { id: "Mode 'Learn Statistics' untuk belajar konsep uji", en: "'Learn Statistics' mode for learning test concepts" },
      { id: "Buka file .sav SPSS, .csv, dan R data", en: "Opens SPSS .sav, .csv, and R data files" },
      { id: "Meta-analisis via modul MetaAnalysis", en: "Meta-analysis via the MetaAnalysis module" },
    ],
    migrationTips: {
      id: "Alur kerja sama seperti SPSS: buka data → pilih analisis → interpretasikan output. JASP bahkan menyediakan dataset contoh pada tiap analisis untuk dipelajari sebelum memakai data sendiri.",
      en: "Workflow is identical to SPSS: open data → pick analysis → interpret output. JASP even ships example datasets for each analysis to learn from before using your own data.",
    },
    costComparison: {
      commercial: "IBM SPSS Statistics ≈ Rp 30.000.000+/lisensi komersial",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://jasp-stats.org/download/",
        steps: [
          "Buka halaman unduhan JASP dan klik tombol unduh untuk Windows; file <code>.exe</code> (±250 MB) terunduh.",
          "Jalankan installer: Next → Install → Finish (tidak perlu R terpisah).",
          "Buka JASP dari Start Menu setelah instalasi.",
        ],
        verify: "JASP terbuka dengan tampilan 'Welcome'; buka dataset contoh dan jalankan uji-t dari menu.",
        warning: "Installer berukuran besar karena membundel R; jangan bingung bila proses unduhan dan instalasi memakan waktu beberapa menit.",
      },
      macos: {
        download: "https://jasp-stats.org/download/",
        steps: [
          "Di halaman unduhan, klik 'Download' untuk macOS; pilih build Apple Silicon (M1/M2/M3) bila tersedia.",
          "Buka <code>.dmg</code> dan seret JASP ke folder Applications.",
          "Buka JASP pertama kali: klik kanan → 'Open' bila Gatekeeper memblokir.",
        ],
        verify: "JASP terbuka dari Launchpad dan analisis contoh berjalan tanpa galat.",
      },
      linux: {
        download: "https://jasp-stats.org/download/",
        steps: [
          "Unduh paket <code>.deb</code> dari halaman unduhan resmi.",
          "Instal: <code>sudo apt install ./jasp*.deb</code> (Debian/Ubuntu).",
          "Alternatif non-Debian: gunakan Flatpak <code>flatpak install flathub org.jaspstats.JASP</code>.",
        ],
        verify: "JASP muncul di menu aplikasi dan membuka dataset contoh dengan benar.",
      },
    },
    relatedSlug: ["jamovi", "r-rstudio"],
  },
  {
    slug: "r-rstudio",
    name: "R + RStudio (Posit)",
    category: "stats-quant",
    type: "foss",
    logo: "/images/foss/r-rstudio/app.png",
    icon: "i-mdi-language-r",
    replaces: ["SPSS", "SAS", "Stata", "MATLAB (sebagian)"],
    license: "GPL-3.0 / AGPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://posit.co",
    docsUrl: "https://r4ds.hadley.nz",
    tagline: {
      id: "Bahasa statistik standar riset dunia, dari analisis dasar hingga publikasi jurnal ternama.",
      en: "The world's research-standard statistical language, from basic analysis to top-journal publication.",
    },
    summary: {
      id: "R adalah bahasa pemrograman statistik; RStudio (kini Posit) adalah aplikasi yang membuatnya mudah dipakai. Lebih dari 19.000 paket tersedia untuk semua kebutuhan: analisis, visualisasi (ggplot2), machine learning, hingga membuat dokumen reproducible dengan R Markdown. Replikasi riset jadi mudah karena seluruh analisis tercatat sebagai kode.",
      en: "R is a statistical programming language; RStudio (now Posit) is the app that makes it accessible. Over 19,000 packages cover every need: analysis, visualization (ggplot2), machine learning, and reproducible documents with R Markdown. Research replication becomes trivial because every analysis is recorded as code.",
    },
    whyForResearch: {
      id: "Jurnal internasional semakin menuntut reproducibility. Dengan R, dosen dan mahasiswa menghasilkan analisis yang bisa direproduksi persis oleh reviewer, sebuah keunggulan akademik yang tidak bisa diberikan SPSS yang hanya berbasis klik. R juga gratis selamanya, di semua komputer.",
      en: "International journals increasingly demand reproducibility. With R, lecturers and students produce analyses reviewers can reproduce exactly: an academic edge point-and-click SPSS cannot offer. R is also free forever, on every computer.",
    },
    features: [
      { id: "19.000+ paket statistik dan visualisasi", en: "19,000+ statistics and visualization packages" },
      { id: "ggplot2: grafik publikasi-grade", en: "ggplot2: publication-grade graphics" },
      { id: "R Markdown/Quarto: laporan yang menggabungkan kode + hasil + narasi", en: "R Markdown/Quarto: reports combining code + results + narrative" },
      { id: "Reproducibility penuh, kunci untuk publikasi", en: "Full reproducibility, key for publications" },
      { id: "Posit Cloud gratis untuk latihan tanpa instalasi", en: "Free Posit Cloud for practice without installation" },
    ],
    migrationTips: {
      id: "Mulai dari jamovi/JASP jika belum terbiasa menulis kode, karena keduanya bisa mengekspor kode R dari analisis yang Anda lakukan secara visual, sehingga belajar R berjalan bertahap. Kurikulum 'R for Data Science' daring gratis tersedia di r4ds.hadley.nz.",
      en: "Start from jamovi/JASP if coding feels new; both can export R code from analyses you do visually, so learning R happens gradually. The free online 'R for Data Science' curriculum is at r4ds.hadley.nz.",
    },
    costComparison: {
      commercial: "SAS/Stata lisensi tahunan ≈ Rp 10-50 juta",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://cran.r-project.org/",
        steps: [
          "Langkah pertama: instal R dari CRAN. Klik 'Download R for Windows' → 'base' → unduh installer <code>R-x.y.z-win.exe</code>.",
          "Jalankan installer R: klik Next terus hingga selesai (biarkan opsi default).",
          "Langkah kedua: unduh RStudio Desktop (gratis) dari halaman Posit, file <code>RStudio-*.exe</code>.",
          "Jalankan installer RStudio: Next → Install → Finish. RStudio otomatis mendeteksi R yang baru dipasang.",
        ],
        verify: "RStudio terbuka; di panel Console ketik <code>R.version.string</code> dan Enter — versi R tercetak.",
        warning: "Urutan penting: R harus terpasang lebih dulu, baru RStudio. Jika RStudio dibuka tanpa R, ia tidak menemukan engine-nya.",
      },
      macos: {
        download: "https://cran.r-project.org/",
        steps: [
          "Unduh R dari CRAN: klik 'Download R for macOS' lalu pilih pkg untuk Apple Silicon (arm64) atau Intel, sesuai Mac Anda.",
          "Buka file <code>.pkg</code> dan ikuti installer hingga selesai.",
          "Unduh RStudio Desktop dari Posit (<code>.dmg</code>), buka, dan seret RStudio ke Applications.",
          "Buka RStudio; ia otomatis mendeteksi R.",
        ],
        verify: "Di Console RStudio, <code>1 + 1</code> menghasilkan <code>2</code> dan <code>R.version.string</code> menampilkan versi R.",
        warning: "Jangan tertukar: unduhan CRAN untuk macOS punya file terpisah arm64 (M1/M2/M3) dan x86_64 (Intel lama).",
      },
      linux: {
        download: "https://posit.co/download/rstudio-desktop/",
        steps: [
          "Instal R dari repositori distro: <code>sudo apt update &amp;&amp; sudo apt install r-base</code> (Debian/Ubuntu).",
          "Unduh paket <code>.deb</code> RStudio Desktop dari halaman Posit.",
          "Instal: <code>sudo apt install ./rstudio-*.deb</code>.",
          "Buka RStudio dari menu aplikasi; R versi repositori otomatis terdeteksi.",
        ],
        verify: "RStudio terbuka dan <code>R.version.string</code> di Console menampilkan versi R.",
        warning: "R dari repositori Ubuntu kadang versi lama. Untuk R terbaru, tambahkan repositori CRAN resmi (lihat instruksi 'Install R for Ubuntu' di CRAN).",
      },
    },
    relatedSlug: ["jamovi", "jasp", "knime"],
  },
  {
    slug: "pspp",
    name: "PSPP",
    category: "stats-quant",
    type: "foss",
    logo: "/images/foss/pspp/app.png",
    icon: "i-mdi-chart-line",
    replaces: ["SPSS"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.gnu.org/software/pspp/",
    docsUrl: "https://www.gnu.org/software/pspp/manual/",
    tagline: {
      id: "Pengganti SPSS yang meniru tampilan dan sintaksnya secara langsung.",
      en: "An SPSS replacement that mirrors its interface and syntax directly.",
    },
    summary: {
      id: "PSPP (proyek GNU) dirancang sebagai pengganti SPSS yang setara: tampilan Data View & Variable View identik, dan sintaks SPSS (.sps) dapat dijalankan tanpa modifikasi. Untuk analisis dasar hingga menengah (deskriptif, t-test, ANOVA, regresi, reliabilitas), hasilnya setara.",
      en: "PSPP (a GNU project) is designed as a one-to-one SPSS replacement: Data View & Variable View are identical, and SPSS syntax (.sps) runs unmodified. For basic to intermediate analysis (descriptives, t-tests, ANOVA, regression, reliability), results are equivalent.",
    },
    whyForResearch: {
      id: "Bagi pengguna lama SPSS yang tidak ingin belajar antarmuka baru sama sekali, PSPP adalah jalan paling halus. Karena PSPP tidak membatasi jumlah kasus atau variabel seperti uji coba SPSS, analisis data skripsi berukuran besar tetap bisa berjalan.",
      en: "For long-time SPSS users who don't want to learn a new interface at all, PSPP is the gentlest path. And unlike SPSS trials, PSPP has no case/variable limits, so large thesis datasets run fine.",
    },
    features: [
      { id: "Data View & Variable View identik SPSS", en: "Data View & Variable View identical to SPSS" },
      { id: "Menjalankan sintaks .sps SPSS langsung", en: "Runs SPSS .sps syntax directly" },
      { id: "Output ditampilkan berformat SPSS-like", en: "SPSS-like formatted output" },
      { id: "Tanpa batas jumlah kasus/variabel", en: "No case/variable limits" },
    ],
    migrationTips: {
      id: "Buka file .sav langsung; tidak ada konversi. Jika Anda punya skrip .sps lama, jalankan di PSPP tanpa mengubah apa pun. Untuk analisis lanjut (SEM, multilevel), naik ke Jamovi/JASP atau R.",
      en: "Open .sav files directly; no conversion needed. Existing .sps scripts run in PSPP unchanged. For advanced analysis (SEM, multilevel), step up to Jamovi/JASP or R.",
    },
    costComparison: {
      commercial: "IBM SPSS Statistics ≈ Rp 30.000.000+/lisensi",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://www.gnu.org/software/pspp/",
        steps: [
          "Buka situs resmi GNU PSPP dan cari bagian 'Binary distributions' untuk Windows.",
          "Klik tautan installer resmi (hosted di server proyek); file <code>.exe</code> terunduh.",
          "Jalankan installer: Next → Install → Finish.",
          "Buka 'PSPP' dari Start Menu; tampilan Data View & Variable View akan muncul.",
        ],
        verify: "PSPP terbuka; buka file <code>.sav</code> uji via File → Open dan data tampil di Data View.",
        warning: "PSPP tidak menyediakan installer resmi langsung dari gnu.org; ikuti tautan 'binaries' resmi yang menunjuk ke build terverifikasi. Hindari unduhan pihak ketiga yang membundel adware.",
      },
      macos: {
        download: "https://www.gnu.org/software/pspp/",
        steps: [
          "Pasang Homebrew bila belum ada (lihat brew.sh).",
          "Jalankan <code>brew install --cask pspp</code> di Terminal.",
          "Tunggu proses selesai (beberapa menit karena mengunduh dependensi).",
          "Buka PSPP dari Launchpad atau Spotlight.",
        ],
        verify: "PSPP terbuka dan Data View tampil; buka file <code>.sav</code> uji untuk memastikan pembacaan data berjalan.",
        warning: "Bila macOS memblokir aplikasi karena Gatekeeper, klik kanan ikon PSPP → 'Open' sekali untuk mengizinkan.",
      },
      linux: {
        download: "https://www.gnu.org/software/pspp/",
        steps: [
          "Debian/Ubuntu: <code>sudo apt update &amp;&amp; sudo apt install pspp</code>.",
          "Fedora: <code>sudo dnf install pspp</code>; Arch: <code>sudo pacman -S pspp</code>.",
          "Buka 'PSPPIRE' (antarmuka grafis) dari menu aplikasi, atau jalankan <code>psppire</code>.",
        ],
        verify: "Jendela PSPPIRE terbuka dengan Data View kosong siap diisi atau membuka <code>.sav</code>.",
      },
    },
    relatedSlug: ["spss-jamovi", "jamovi"],
  },

  // ─── Qualitative ──────────────────────────────────────────────────────────
  {
    slug: "qualcoder",
    name: "QualCoder",
    category: "qual",
    type: "foss",
    logo: "/images/foss/qualcoder/app.png",
    icon: "i-mdi-chat-processing-outline",
    replaces: ["NVivo", "ATLAS.ti"],
    license: "MIT",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://github.com/ccbogel/QualCoder",
    docsUrl: "https://github.com/ccbogel/QualCoder/wiki",
    tagline: {
      id: "Koding kualitatif penuh: teks, gambar, audio, dan video, tanpa biaya lisensi.",
      en: "Full qualitative coding: text, images, audio, and video, no license fees.",
    },
    summary: {
      id: "QualCoder mendukung alur analisis kualitatif dari awal hingga akhir: impor transkrip, koding (open, axial), memo, kategori & tema, hingga visualisasi (graf, word cloud, frekuensi kode). Bekerja dengan teks, PDF, gambar, audio, dan video; cakupannya cukup untuk skripsi kualitatif dan tesis.",
      en: "QualCoder supports the full qualitative workflow: transcript import, coding (open, axial), memos, categories & themes, through visualizations (graphs, word clouds, code frequencies). Works with text, PDFs, images, audio, and video, which is enough coverage for qualitative theses.",
    },
    whyForResearch: {
      id: "Lisensi NVivo bisa mencapai puluhan juta rupiah, sehingga mahasiswa biasanya menumpang di lab atau komputer dosen, membatasi waktu analisis. QualCoder dipasang di laptop sendiri, data proyek tersimpan sebagai file terbuka, dan bisa dipakai selamanya tanpa masa berlaku.",
      en: "NVivo licenses reach tens of millions of rupiah; students usually borrow lab or lecturer computers, limiting analysis time. QualCoder installs on your own laptop, project data is stored as open files, and can be used indefinitely with no expiry.",
    },
    features: [
      { id: "Koding teks, gambar, audio, dan video", en: "Coding for text, images, audio, and video" },
      { id: "Memo dan jurnal peneliti terintegrasi", en: "Integrated researcher memos and journals" },
      { id: "Visualisasi: graf jaringan kode, word cloud, frekuensi", en: "Visualizations: code network graphs, word clouds, frequencies" },
      { id: "Manajemen kasus dan atribut untuk analisis lintas kasus", en: "Case and attribute management for cross-case analysis" },
      { id: "Ekspor proyek ke format terbuka", en: "Project export to open formats" },
    ],
    migrationTips: {
      id: "Proyek NVivo tidak bisa diimpor langsung; ekspor transkrip dan kode ke format teks/CSV lalu susun ulang di QualCoder. Untuk proyek baru, mulai langsung di QualCoder, karena alur kerjanya setara.",
      en: "NVivo projects cannot be imported directly; export transcripts and codes to text/CSV and restructure in QualCoder. For new projects, start directly in QualCoder; the workflow is equivalent.",
    },
    costComparison: {
      commercial: "NVivo ≈ Rp 15-25 juta/lisensi",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://github.com/ccbogel/QualCoder/releases",
        steps: [
          "Buka halaman Releases QualCoder di GitHub dan cari rilis terbaru.",
          "Unduh file <code>QualCoder_setup_*.exe</code> (installer Windows) dari daftar Assets.",
          "Jalankan installer: Next → Install → Finish.",
          "Buka QualCoder dari Start Menu; buat proyek baru untuk mulai koding.",
        ],
        verify: "QualCoder terbuka dengan dialog proyek; proyek baru bisa dibuat dan transkrip diimpor.",
        warning: "SmartScreen mungkin memperingatkan karena installer tidak ditandatangani (proyek nirlaba). Klik 'More info' → 'Run anyway'; sumber resminya adalah repo GitHub ccbogel/QualCoder.",
      },
      macos: {
        download: "https://github.com/ccbogel/QualCoder/releases",
        steps: [
          "Di halaman Releases, unduh build macOS terbaru dari daftar Assets (file <code>.dmg</code> atau <code>.app</code> terkompresi).",
          "Seret QualCoder ke folder Applications.",
          "Pertama kali dibuka, Gatekeeper akan memblokir (aplikasi tidak ber-tanda tangan Apple). Klik kanan ikon → 'Open' → 'Open' untuk mengizinkan.",
        ],
        verify: "QualCoder terbuka setelah persetujuan Gatekeeper dan dialog proyek baru muncul.",
        warning: "Jika klik kanan → 'Open' tidak muncul (macOS lebih baru), buka System Settings → Privacy & Security → klik 'Open Anyway' untuk QualCoder.",
      },
      linux: {
        download: "https://github.com/ccbogel/QualCoder/releases",
        steps: [
          "Pastikan dependensi terpasang: <code>sudo apt install python3 python3-pip python3-pyqt5</code>.",
          "Unduh source code dari halaman Releases (file <code>tar.gz</code>) lalu ekstrak: <code>tar -xzf QualCoder-*.tar.gz</code>.",
          "Masuk ke folder hasil ekstrak dan jalankan <code>sudo python3 setup.py install</code> (atau <code>pip install .</code>).",
          "Jalankan QualCoder dari terminal dengan perintah <code>qualcoder</code>.",
        ],
        verify: "Perintah <code>qualcoder</code> membuka jendela aplikasi dengan dialog proyek.",
        warning: "QualCoder untuk Linux dijalankan dari Python, bukan binary; pastikan <code>python3-pyqt5</code> terpasang sebelum menjalankannya, bila tidak akan muncul galat import.",
      },
    },
    relatedSlug: ["taguette"],
  },
  {
    slug: "taguette",
    name: "Taguette",
    category: "qual",
    type: "foss",
    logo: "/images/foss/taguette/app.png",
    icon: "i-mdi-tag-multiple-outline",
    replaces: ["NVivo", "Dedoose"],
    license: "BSD-3-Clause",
    platforms: ["Web (self-host / gratis daring)"],
    officialUrl: "https://www.taguette.org",
    docsUrl: "https://www.taguette.org/about.html",
    tagline: {
      id: "Koding kualitatif paling sederhana: cukup tag dan highlight, langsung dari browser.",
      en: "The simplest qualitative coding: just tags and highlights, straight from the browser.",
    },
    summary: {
      id: "Taguette dirancang oleh perpustakaan Washington University untuk peneliti yang butuh koding kualitatif tanpa kerumitan. Unggah dokumen, highlight bagian penting, beri tag, lalu ekspor hasilnya. Kolaborasi tim juga didukung, cocok untuk penelitian kualitatif sederhana atau FGD.",
      en: "Taguette was designed by Washington University libraries for researchers who need qualitative coding without complexity. Upload documents, highlight important parts, assign tags, then export results. Team collaboration is supported too, perfect for simple qualitative research or focus groups.",
    },
    whyForResearch: {
      id: "Banyak skripsi kualitatif tidak butuh fitur berat NVivo, hanya tagging dan pengelompokan. Taguette gratis, dipakai lewat browser (ada server gratis resmi), dan bisa di-host sendiri di server fakultas jika perlu kolaborasi privat.",
      en: "Many qualitative theses don't need NVivo's heavy features, just tagging and grouping. Taguette is free, used via browser (an official free server exists), and can be self-hosted on a faculty server for private collaboration.",
    },
    features: [
      { id: "Highlight & tag dokumen langsung dari browser", en: "Highlight & tag documents directly in the browser" },
      { id: "Kolaborasi multi-peneliti dalam satu proyek", en: "Multi-researcher collaboration in one project" },
      { id: "Ekspor kode + kutipan ke CSV/JSON", en: "Export codes + quotes to CSV/JSON" },
      { id: "Self-hosting mudah untuk proyek fakultas", en: "Easy self-hosting for faculty projects" },
    ],
    migrationTips: {
      id: "Taguette sengaja sederhana: tidak ada impor proyek NVivo. Gunakan untuk proyek baru atau proyek dengan kebutuhan tagging murni; hasil ekspor CSV bisa dianalisis lanjut di spreadsheet atau R.",
      en: "Taguette is intentionally simple: no NVivo import. Use it for new projects or purely tagging-based needs; CSV exports can be analyzed further in spreadsheets or R.",
    },
    costComparison: {
      commercial: "NVivo/Dedoose langganan bulanan ≈ Rp 300.000-1.500.000/bulan",
      foss: "Gratis (server resmi) / gratis (self-host)",
    },
    install: {
      windows: {
        download: "https://app.taguette.org/register",
        steps: [
          "Taguette tidak perlu diinstal di Windows: buka server gratis resmi di app.taguette.org.",
          "Klik 'Register a new account' dan isi email + nama tampilan, lalu verifikasi email Anda.",
          "Login, klik 'New Project', beri nama proyek skripsi Anda.",
          "Klik 'Upload document' untuk menambah transkrip (.docx, .pdf, .txt, .html), lalu mulai highlight dan beri tag.",
        ],
        verify: "Proyek muncul di dashboard dan dokumen terunggah dapat di-highlight dengan tag.",
        warning: "Server gratis resmi bersifat publik dan tidak menjamin uptime untuk arsip jangka panjang; ekspor proyek secara berkala (Export → codes) sebagai cadangan.",
      },
      macos: {
        download: "https://app.taguette.org/register",
        steps: [
          "Tanpa instalasi: buka server gratis resmi di app.taguette.org di browser mana pun.",
          "Klik 'Register a new account', daftar dengan email, lalu verifikasi email Anda.",
          "Buat proyek baru dan unggah dokumen transkrip wawancara/FGD Anda.",
          "Mulai highlight bagian penting dan beri tag; undang rekan tim riset via email untuk kolaborasi.",
        ],
        verify: "Dashboard menampilkan proyek dengan dokumen yang sudah bisa diberi tag.",
      },
      linux: {
        download: "https://www.taguette.org/install.html",
        steps: [
          "Untuk pemakaian biasa, cukup gunakan server gratis resmi di app.taguette.org (langkah sama seperti Windows).",
          "Untuk self-host di server/servis fakultas: pastikan Python 3 dan pip terpasang, lalu jalankan <code>pip install taguette</code>.",
          "Jalankan server dengan <code>taguette</code>; server lokal berjalan di <code>http://localhost:7465</code> (aturan <code>run.py</code> bisa disetel via opsi CLI).",
          "Untuk produksi permanen, jalankan sebagai service systemd di belakang reverse proxy (nginx) dan sesuaikan database PostgreSQL bila perlu.",
        ],
        verify: "Buka <code>http://localhost:7465</code> di browser; halaman login Taguette tampil dan akun baru bisa didaftarkan.",
        warning: "Instal pip di lingkungan virtual (venv) agar tidak bentrok dengan paket sistem: <code>python3 -m venv taguette-env &amp;&amp; source taguette-env/bin/activate</code> sebelum <code>pip install taguette</code>.",
      },
    },
    relatedSlug: ["qualcoder"],
  },

  // ─── Notes & project management ───────────────────────────────────────────
  {
    slug: "obsidian",
    name: "Obsidian",
    category: "notes",
    type: "freemium",
    logo: "/images/foss/obsidian/app.png",
    icon: "i-mdi-notebook-outline",
    replaces: ["Notion", "Evernote", "Roam Research"],
    license: "Proprietary (gratis untuk penggunaan pribadi), data dalam format Markdown terbuka",
    platforms: ["Windows", "macOS", "Linux", "Mobile"],
    officialUrl: "https://obsidian.md",
    docsUrl: "https://help.obsidian.md",
    tagline: {
      id: "Catatan penelitian yang saling terhubung, milik Anda selamanya dalam format Markdown terbuka.",
      en: "Connected research notes, yours forever in open Markdown format.",
    },
    summary: {
      id: "Obsidian menyimpan catatan sebagai file Markdown biasa di komputer Anda (bukan di server pihak ketiga), lalu menghubungkannya dengan tautan dan graf pengetahuan. Fitur inti gratis untuk penggunaan pribadi; sinkronisasi berbayar opsional, atau pakai jalur gratis (Syncthing/iCloud).",
      en: "Obsidian stores notes as plain Markdown files on your own computer (not on third-party servers), then connects them with links and a knowledge graph. Core features are free for personal use; paid sync is optional, or use free routes (Syncthing/iCloud).",
    },
    whyForResearch: {
      id: "Notion menyimpan catatan Anda di cloud miliknya: jika langganan berhenti atau layanan berubah, migrasi merepotkan. Dengan Obsidian, catatan penelitian berumur panjang tetap milik Anda dalam format yang dapat dibaca aplikasi mana pun, selamanya. Graf tautan sangat membantu tinjauan pustaka dan matriks bacaan.",
      en: "Notion keeps your notes in their cloud; if a subscription lapses or the service changes, migration is painful. With Obsidian, long-lived research notes remain yours in a format any app can read, forever. The link graph greatly assists literature reviews and reading matrices.",
    },
    features: [
      { id: "Catatan Markdown biasa, terbuka, portabel, tahan lama", en: "Plain Markdown notes, open, portable, long-lasting" },
      { id: "Graf pengetahuan untuk melihat hubungan antar ide", en: "Knowledge graph to see relationships between ideas" },
      { id: "Komunitas plugin besar: citation, dataview, kalender, dan lainnya", en: "Large community plugins: citation, dataview, calendar, and more" },
      { id: "Plugin Zotero untuk menghubungkan referensi dan catatan baca", en: "Zotero plugin to connect references and reading notes" },
      { id: "Canvas untuk mengatur kerangka skripsi secara visual", en: "Canvas for visually arranging thesis outlines" },
    ],
    migrationTips: {
      id: "Ekspor catatan Notion ke Markdown (Notion: Export → Markdown & CSV), lalu buka foldernya sebagai vault Obsidian. Sebagian besar struktur terbawa. Catatan Evernote juga bisa diimpor langsung.",
      en: "Export Notion notes to Markdown (Notion: Export → Markdown & CSV), then open the folder as an Obsidian vault. Most structure carries over. Evernote notes can also be imported directly.",
    },
    costComparison: {
      commercial: "Notion Personal Pro ≈ Rp 120.000/bulan; Evernote ≈ Rp 150.000/bulan",
      foss: "Gratis untuk penggunaan pribadi",
    },
    install: {
      windows: {
        download: "https://obsidian.md/download",
        steps: [
          "Buka halaman unduhan Obsidian; klik 'Windows' dan file <code>Obsidian-*.exe</code> terunduh.",
          "Jalankan installer (ada versi user installer tanpa hak admin, maupun system installer).",
          "Buka Obsidian dan pilih 'Create new vault' — beri nama, misal 'Skripsi', lalu pilih folder lokasinya.",
        ],
        verify: "Obsidian terbuka dengan vault Anda; buat catatan pertama dan ketik tautan <code>[[contoh]]</code> untuk melihat fitur linking.",
        warning: "SmartScreen mungkin muncul karena installer baru diperbarui; klik 'More info' → 'Run anyway' (sumber resmi obsidian.md aman).",
      },
      macos: {
        download: "https://obsidian.md/download",
        steps: [
          "Di halaman unduhan, pilih 'macOS (Universal)'; file <code>.dmg</code> terunduh.",
          "Buka <code>.dmg</code> dan seret Obsidian ke Applications.",
          "Buka Obsidian, pilih 'Create new vault' dan tentukan folder penyimpanan catatan Anda.",
        ],
        verify: "Vault terbuka dan catatan Markdown baru tersimpan sebagai file <code>.md</code> di folder pilihan Anda.",
      },
      linux: {
        download: "https://obsidian.md/download",
        steps: [
          "Debian/Ubuntu: unduh <code>.deb</code> dari situs resmi lalu instal <code>sudo apt install ./obsidian_*.deb</code>.",
          "Alternatif AppImage: unduh file, beri izin eksekusi <code>chmod +x Obsidian-*.AppImage</code>, lalu jalankan langsung.",
          "Pengguna Flatpak: <code>flatpak install flathub md.obsidian.Obsidian</code>; Snap juga tersedia di toko resmi.",
          "Buka Obsidian dan pilih folder sebagai vault catatan.",
        ],
        verify: "Obsidian terbuka dari menu aplikasi; catatan pertama tersimpan sebagai file Markdown di folder vault.",
        warning: "Versi Snap/Flatpak berjalan di sandbox; jika ada masalah akses folder di luar home, gunakan paket .deb atau AppImage.",
      },
    },
    relatedSlug: ["joplin", "zotero"],
  },
  {
    slug: "joplin",
    name: "Joplin",
    category: "notes",
    type: "foss",
    logo: "/images/foss/joplin/app.png",
    icon: "i-mdi-note-check-outline",
    replaces: ["Evernote", "OneNote", "Notion"],
    license: "AGPL-3.0",
    platforms: ["Windows", "macOS", "Linux", "Mobile"],
    officialUrl: "https://joplinapp.org",
    docsUrl: "https://joplinapp.org/help/",
    tagline: {
      id: "Catatan FOSS penuh dengan sinkronisasi pilihan Anda, termasuk server sendiri.",
      en: "Fully FOSS notes with sync of your choice, including your own server.",
    },
    summary: {
      id: "Joplin sepenuhnya FOSS, bukan hanya gratis. Catatan Markdown tersimpan lokal dan dapat disinkronkan lewat layanan yang sudah Anda miliki (Nextcloud, Dropbox, OneDrive, WebDAV) tanpa biaya. Mendukung notebooks bertingkat, tag, lampiran, dan web clipper.",
      en: "Joplin is fully FOSS, not merely free. Markdown notes are stored locally and sync via services you already have (Nextcloud, Dropbox, OneDrive, WebDAV) at no cost. Supports nested notebooks, tags, attachments, and a web clipper.",
    },
    whyForResearch: {
      id: "Joplin adalah pilihan saat 'FOSS murni' jadi kriteria: kode terbuka penuh, sinkronisasi tidak memaksa langganan, dan data bisa sepenuhnya di server pribadi atau kampus. Cocok untuk dosen yang mengelola catatan riset jangka panjang.",
      en: "Joplin is the choice when 'pure FOSS' is the criterion: fully open code, sync without forced subscriptions, and data can live entirely on personal or campus servers. Fits lecturers managing long-term research notes.",
    },
    features: [
      { id: "100% FOSS (AGPL-3.0)", en: "100% FOSS (AGPL-3.0)" },
      { id: "Sinkronisasi via Nextcloud/Dropbox/OneDrive/WebDAV gratis", en: "Free sync via Nextcloud/Dropbox/OneDrive/WebDAV" },
      { id: "E2EE (enkripsi ujung-ke-ujung) opsional", en: "Optional E2EE (end-to-end encryption)" },
      { id: "Web clipper browser dan impor Evernote", en: "Browser web clipper and Evernote import" },
    ],
    migrationTips: {
      id: "Joplin dapat mengimpor file .enex Evernote langsung (termasuk lampiran dan tag). Dari Notion, ekspor Markdown lalu seret ke Joplin.",
      en: "Joplin imports Evernote .enex files directly (including attachments and tags). From Notion, export Markdown and drag into Joplin.",
    },
    costComparison: {
      commercial: "Evernote Personal ≈ Rp 150.000/bulan",
      foss: "Gratis selamanya (sinkronisasi via layanan milik sendiri)",
    },
    install: {
      windows: {
        download: "https://joplinapp.org/download/",
        steps: [
          "Buka halaman unduhan Joplin dan klik tombol 'Download for Windows'; file <code>.exe</code> (±90 MB) terunduh.",
          "Jalankan installer: Next → Install → Finish.",
          "Buka Joplin; buat notebook pertama (misal 'Riset') lewat menu File → New notebook.",
          "Bila ingin sinkronisasi, buka Tools → Options → Synchronisation dan pilih target (Nextcloud, Dropbox, OneDrive, atau WebDAV).",
        ],
        verify: "Joplin terbuka; catatan baru bisa ditulis dalam Markdown dan tampil di daftar notebook.",
      },
      macos: {
        download: "https://joplinapp.org/download/",
        steps: [
          "Klik 'Download for macOS'; file <code>.dmg</code> terunduh.",
          "Buka <code>.dmg</code> dan seret Joplin ke folder Applications.",
          "Buka Joplin dan buat notebook pertama.",
          "Atur sinkronisasi via Preferences → Synchronisation bila diperlukan.",
        ],
        verify: "Joplin terbuka dari Launchpad; catatan Markdown tersimpan lokal dan tampil di daftar.",
        warning: "Bila Gatekeeper menampilkan peringatan pertama kali, klik kanan ikon Joplin → 'Open'.",
      },
      linux: {
        download: "https://joplinapp.org/download/",
        steps: [
          "Cara resmi termudah: jalankan skrip instalasi <code>wget -O - https://raw.githubusercontent.com/laurent22/joplin/dev/Joplin_install_and_update.sh | bash</code> di terminal.",
          "Skrip mengunduh AppImage terbaru, memasangnya, dan membuat pintasan menu aplikasi otomatis.",
          "Alternatif: paket Flatpak (<code>flatpak install flathub net.cozic.joplin_desktop</code>) atau Snap (<code>sudo snap install joplin-desktop</code>).",
          "Buka Joplin dari menu aplikasi dan buat notebook pertama.",
        ],
        verify: "Joplin terbuka; buat catatan baru dan tulis Markdown yang tampil benar di panel kanan.",
        warning: "AppImage membutuhkan libfuse; bila gagal dijalankan, gunakan Flatpak atau pasang <code>libfuse2</code> terlebih dulu.",
      },
    },
    relatedSlug: ["obsidian"],
  },

  // ─── BI & data analysis ───────────────────────────────────────────────────
  {
    slug: "metabase",
    name: "Metabase",
    category: "bi",
    type: "self-hosted",
    logo: "/images/foss/metabase/app.png",
    icon: "i-mdi-chart-areaspline",
    replaces: ["Tableau", "Power BI"],
    license: "AGPL-3.0 (open source edition)",
    platforms: ["Self-hosted / Docker", "Windows", "macOS", "Linux"],
    officialUrl: "https://www.metabase.com",
    docsUrl: "https://www.metabase.com/learn/",
    tagline: {
      id: "Dashboard dan visualisasi data untuk tim riset, tanpa biaya per-user Tableau.",
      en: "Dashboards and data visualization for research teams, without Tableau's per-user fees.",
    },
    summary: {
      id: "Metabase menghubungkan langsung ke database (PostgreSQL, MySQL, dan lainnya) lalu menyediakan builder pertanyaan visual dan dashboard interaktif. Edisi open source-nya gratis dan bisa dijalankan di server fakultas untuk seluruh tim riset, tanpa biaya per pengguna seperti Tableau.",
      en: "Metabase connects directly to databases (PostgreSQL, MySQL, etc.) and provides a visual question builder and interactive dashboards. Its open-source edition is free and can run on a faculty server for an entire research team, with no per-user fees like Tableau.",
    },
    whyForResearch: {
      id: "Power BI Pro dibayar per pengguna per bulan, sehingga membagi dashboard ke pembimbing dan anggota tim langsung berlipat biaya. Metabase self-hosted tidak menghitung pengguna: satu pemasangan untuk satu proyek riset, semua orang bisa melihat.",
      en: "Power BI Pro is charged per user per month; sharing dashboards with supervisors and teammates multiplies costs. Self-hosted Metabase doesn't count users: one deployment per research project, everyone can view.",
    },
    features: [
      { id: "Builder pertanyaan visual + SQL untuk pengguna ahli", en: "Visual question builder + SQL for advanced users" },
      { id: "Dashboard interaktif yang bisa dibagikan", en: "Shareable interactive dashboards" },
      { id: "Model data semantik dan X-rays (insight otomatis)", en: "Semantic models and X-rays (automatic insights)" },
      { id: "Berjalan di Docker/server kampus dengan mudah", en: "Runs easily on Docker/campus servers" },
    ],
    migrationTips: {
      id: "Ekspor dataset dari Power BI/Tableau ke CSV, muat ke database (bisa PostgreSQL lokal), lalu hubungkan Metabase. Konsultasikan dengan pustakawan untuk pemasangan di server fakultas.",
      en: "Export datasets from Power BI/Tableau to CSV, load into a database (a local PostgreSQL works), then connect Metabase. Ask the librarian for help deploying on a faculty server.",
    },
    costComparison: {
      commercial: "Tableau Creator ≈ Rp 11 juta/tahun/pengguna; Power BI Pro ≈ Rp 180.000/bulan/pengguna",
      foss: "Gratis (self-hosted, tanpa batas pengguna)",
    },
    install: {
      windows: {
        download: "https://www.metabase.com/start/oss/",
        steps: [
          "Cara paling mudah: pasang Docker Desktop untuk Windows, lalu jalankan <code>docker run -d -p 3000:3000 --name metabase metabase/metabase</code>.",
          "Alternatif tanpa Docker: pasang Java, unduh <code>metabase.jar</code> dari halaman unduhan, lalu jalankan <code>java -jar metabase.jar</code>.",
          "Buka <code>http://localhost:3000</code> di browser; wizard setup akan berjalan (buat akun admin pertama).",
          "Hubungkan database Anda (PostgreSQL/MySQL/SQLite) dan buat dashboard pertama.",
        ],
        verify: "Halaman setup Metabase tampil di localhost:3000 dan setelah wizard, dashboard 'Sample Database' bisa dibuka.",
      },
      macos: {
        download: "https://www.metabase.com/start/oss/",
        steps: [
          "Opsi Docker: pasang Docker Desktop for Mac, lalu jalankan <code>docker run -d -p 3000:3000 --name metabase metabase/metabase</code>.",
          "Opsi JAR: unduh <code>metabase.jar</code>, lalu jalankan <code>java -jar metabase.jar</code> (perlu Java 21 terpasang).",
          "Buka <code>http://localhost:3000</code> dan selesaikan wizard setup.",
        ],
        verify: "Wizard setup di localhost:3000 selesai dan dashboard contoh (Sample Database) tampil.",
      },
      linux: {
        download: "https://www.metabase.com/start/oss/",
        steps: [
          "Instal Docker bila belum ada, lalu jalankan <code>docker run -d -p 3000:3000 --name metabase metabase/metabase</code>.",
          "Untuk server produksi permanen, buat service systemd yang menjalankan <code>java -jar metabase.jar</code> (atau container Docker dengan <code>--restart unless-stopped</code>).",
          "Buka <code>http://localhost:3000</code> (atau IP server) dan selesaikan wizard setup admin.",
          "Hubungkan database riset dan buat dashboard untuk tim Anda.",
        ],
        verify: "Metabase dapat diakses dari browser lain di jaringan via <code>http://ip-server:3000</code> dan halaman login tampil.",
        warning: "Bila dijalankan sebagai layanan kampus, sembunyikan container dari akses publik dengan firewall atau reverse proxy, dan pastikan volume Docker dipasang agar data aplikasi bertahan saat container dibuat ulang.",
      },
    },
    relatedSlug: ["knime", "orange"],
  },
  {
    slug: "knime",
    name: "KNIME Analytics Platform",
    category: "bi",
    type: "foss",
    logo: "/images/foss/knime/app.png",
    icon: "i-mdi-vector-curve",
    replaces: ["Tableau", "SAS Enterprise Miner", "Alteryx"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.knime.com",
    docsUrl: "https://www.knime.com/learning",
    tagline: {
      id: "Analitik data visual tanpa koding: susun alur kerja seperti diagram alir.",
      en: "Visual data analytics without coding: build workflows like flowcharts.",
    },
    summary: {
      id: "KNIME menyusun analisis data sebagai 'workflow', node visual yang terhubung membentuk alur: baca data → bersihkan → analisis → visualisasi → laporan. Mendukung machine learning, statistik, text mining, dan integrasi Python/R. Cocok untuk riset data yang butuh dokumentasi alur yang jelas.",
      en: "KNIME structures data analysis as 'workflows', visual nodes connecting into a flow: read data → clean → analyze → visualize → report. It supports machine learning, statistics, text mining, and Python/R integration. Ideal for data research needing clearly documented pipelines.",
    },
    whyForResearch: {
      id: "Alur kerja KNIME adalah dokumentasi metodologi itu sendiri, sehingga bab metodologi skripsi bisa diilustrasikan langsung dari diagram workflow. Gratis dan open source, tanpa batas ukuran data seperti pada versi gratis Alteryx.",
      en: "A KNIME workflow is itself methodology documentation; thesis methodology chapters can be illustrated directly from the workflow diagram. Free and open source, with no data-size limits like Alteryx's free tier.",
    },
    features: [
      { id: "1.000+ node analisis tanpa koding", en: "1,000+ no-code analysis nodes" },
      { id: "Integrasi Python, R, dan SQL", en: "Python, R, and SQL integration" },
      { id: "Eksekusi otomatis & penjadwalan di server KNIME", en: "Automated execution & scheduling on KNIME Server" },
      { id: "Hub komunitas: ribuan workflow contoh siap pakai", en: "Community hub: thousands of ready example workflows" },
    ],
    migrationTips: {
      id: "Tidak ada impor langsung dari Tableau/Power BI. Mulai dengan dataset CSV Anda dan bangun workflow dari template Community Hub yang sesuai, misal 'classification' atau 'clustering'.",
      en: "No direct import from Tableau/Power BI. Start from your CSV dataset and build a workflow from matching Community Hub templates, e.g. 'classification' or 'clustering'.",
    },
    costComparison: {
      commercial: "Alteryx ≈ Rp 75 juta/tahun; Tableau Creator ≈ Rp 11 juta/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://www.knime.com/downloads",
        steps: [
          "Buka halaman unduhan KNIME dan klik 'Windows'; installer <code>.exe</code> (±1 GB) terunduh — sudah membundel JRE sendiri.",
          "Jalankan installer: Next → pilih folder instalasi → Install → Finish.",
          "Buka KNIME Analytics Platform; saat pertama kali dibuka, pilih workspace (biarkan default).",
          "Di dialog welcome, klik 'Install extensions' bila butuh integrasi Python/R atau node tambahan.",
        ],
        verify: "KNIME terbuka dengan halaman 'Welcome to KNIME Analytics Platform' dan workflow blank bisa dibuat.",
        warning: "Installer cukup besar dan proses pertama kali membuka KNIME lambat; tunggu hingga proses inisialisasi workspace selesai.",
      },
      macos: {
        download: "https://www.knime.com/downloads",
        steps: [
          "Klik 'macOS (Apple Silicon)' atau 'macOS (Intel)' sesuai Mac Anda; file <code>.dmg</code> terunduh.",
          "Buka <code>.dmg</code> dan seret KNIME ke folder Applications.",
          "Buka KNIME pertama kali (klik kanan → 'Open' bila Gatekeeper memblokir) dan biarkan workspace default.",
        ],
        verify: "KNIME terbuka dan workflow blank baru bisa dibuat dari File → New.",
        warning: "Build Apple Silicon hanya untuk Mac M1/M2/M3; versi Intel tetap jalan via Rosetta namun lebih lambat.",
      },
      linux: {
        download: "https://www.knime.com/downloads",
        steps: [
          "Unduh installer <code>.deb</code> (Debian/Ubuntu) dari halaman resmi, lalu instal: <code>sudo apt install ./knime_*.deb</code>.",
          "Alternatif universal: unduh arsip <code>tar.gz</code>, ekstrak dengan <code>tar -xzf knime_*.tar.gz -C ~/opt/</code>, lalu jalankan <code>~/opt/knime/knime</code>.",
          "Buka KNIME dari menu aplikasi dan biarkan workspace default saat diminta.",
        ],
        verify: "KNIME Analytics Platform terbuka dan workflow baru bisa dibuat.",
        warning: "KNIME butuh memori lebih; bila RAM terbatas, sesuaikan <code>-Xmx</code> di file <code>knime.ini</code> (misal <code>-Xmx4g</code> untuk laptop 8 GB).",
      },
    },
    relatedSlug: ["metabase", "orange", "r-rstudio"],
  },
  {
    slug: "orange",
    name: "Orange Data Mining",
    category: "bi",
    type: "foss",
    logo: "/images/foss/orange/app.png",
    icon: "i-mdi-chart-scatter-plot",
    replaces: ["Tableau", "RapidMiner", "IBM SPSS Modeler"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://orangedatamining.com",
    docsUrl: "https://orangedatamining.com/docs/",
    tagline: {
      id: "Visual programming untuk data mining & machine learning, dibangun untuk pengajaran.",
      en: "Visual programming for data mining & machine learning, built for teaching.",
    },
    summary: {
      id: "Orange (University of Ljubljana) menyajikan analisis data sebagai kanvas widget: seret widget 'File', 'Scatter Plot', 'k-NN', hubungkan, selesai. Sangat populer untuk pembelajaran data science karena konsep langsung terlihat. Dukungan penuh untuk klasifikasi, clustering, dan visualisasi interaktif.",
      en: "Orange (University of Ljubljana) presents data analysis as a widget canvas: drag the 'File', 'Scatter Plot', 'k-NN' widgets, connect them, done. Very popular for teaching data science because concepts become visible. Full support for classification, clustering, and interactive visualization.",
    },
    whyForResearch: {
      id: "Untuk skripsi yang menyentuh machine learning dasar tanpa latar belakang koding, Orange menghilangkan hambatan sintaks, sehingga mahasiswa fokus pada konsep dan interpretasi, bukan debug.",
      en: "For theses touching basic machine learning without a coding background, Orange removes the syntax barrier; students focus on concepts and interpretation, not debugging.",
    },
    features: [
      { id: "Visual programming: widget drag-and-drop", en: "Visual programming: drag-and-drop widgets" },
      { id: "Machine learning: klasifikasi, regresi, clustering", en: "Machine learning: classification, regression, clustering" },
      { id: "Visualisasi interaktif: scatter plot, dendrogram, box plot", en: "Interactive visualizations: scatter plot, dendrogram, box plot" },
      { id: "Add-ons: text mining, bioinformatika, aturan asosiasi", en: "Add-ons: text mining, bioinformatics, association rules" },
    ],
    migrationTips: {
      id: "Impor CSV langsung. Untuk pengguna SPSS Modeler/RapidMiner, konsep 'stream' Orange setara dengan 'stream' RapidMiner, dan susunan widget mengikuti pola yang sama.",
      en: "CSV imports directly. For SPSS Modeler/RapidMiner users, Orange's 'stream' concept maps to RapidMiner streams; widget layouts follow the same pattern.",
    },
    costComparison: {
      commercial: "RapidMiner Studio ≈ Rp 30 juta+/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://orangedatamining.com/download/",
        steps: [
          "Buka halaman unduhan Orange dan klik 'Windows'; installer <code>.exe</code> terunduh (sudah membundel Python, tidak perlu instal terpisah).",
          "Jalankan installer: Next → Install → Finish.",
          "Buka Orange Data Mining dari Start Menu; kanvas kosong akan tampil.",
          "Seret widget 'File' ke kanvas dan muat dataset contoh untuk mulai mencoba.",
        ],
        verify: "Orange terbuka; widget 'File' terhubung ke 'Data Table' dan data tampil.",
        warning: "Orange bundel installer terkadang ditandai SmartScreen karena belum ditandatangani; klik 'More info' → 'Run anyway' (sumber resmi orangedatamining.com).",
      },
      macos: {
        download: "https://orangedatamining.com/download/",
        steps: [
          "Di halaman unduhan, klik 'macOS'; file <code>.dmg</code> terunduh.",
          "Buka <code>.dmg</code> dan seret Orange ke folder Applications.",
          "Buka Orange pertama kali: klik kanan → 'Open' bila Gatekeeper menolak.",
        ],
        verify: "Orange terbuka dari Launchpad dan kanvas widget siap dipakai.",
      },
      linux: {
        download: "https://orangedatamining.com/download/",
        steps: [
          "Cara pip: pastikan Python 3 terpasang, lalu <code>pip install orange3</code> (lebih aman di virtualenv).",
          "Cara conda: <code>conda install -c conda-forge orange3</code> bila Anda memakai Anaconda/Miniconda.",
          "Jalankan dari terminal dengan <code>orange-canvas</code> atau cari 'Orange Canvas' di menu aplikasi.",
        ],
        verify: "Perintah <code>orange-canvas</code> membuka kanvas Orange dan widget dapat diseret ke kanvas.",
        warning: "Bila <code>orange-canvas</code> tidak ditemukan setelah pip, coba <code>python -m Orange.canvas</code>; paket di beberapa distro butuh <code>python3-pyqt5</code> tambahan.",
      },
    },
    relatedSlug: ["knime", "metabase"],
  },

  // ─── PDF & documents ──────────────────────────────────────────────────────
  {
    slug: "okular",
    name: "Okular",
    category: "pdf",
    type: "foss",
    logo: "/images/foss/okular/app.png",
    icon: "i-mdi-file-pdf-box",
    replaces: ["Adobe Acrobat Reader/Pro (baca & anotasi)"],
    license: "GPL-2.0+",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://okular.kde.org",
    docsUrl: "https://docs.kde.org/stable5/en/okular/okular/",
    tagline: {
      id: "Pembaca & anotator PDF serbaguna dari KDE, ringan dan cepat.",
      en: "KDE's versatile PDF reader & annotator, light and fast.",
    },
    summary: {
      id: "Okular membaca PDF, EPUB, DjVu, dan format lainnya dengan alat anotasi lengkap: highlight, catatan, gambar bebas, stempel. Ekspor anotasi bisa disimpan sebagai PDF tersendiri. Ringan, dan jauh lebih cepat dibuka daripada Adobe Acrobat di komputer spesifikasi rendah.",
      en: "Okular reads PDF, EPUB, DjVu, and more with full annotation tools: highlight, notes, freehand drawing, stamps. Annotations can be exported as a separate PDF. Very light; it opens far faster than Adobe Acrobat on low-spec computers.",
    },
    whyForResearch: {
      id: "Mahasiswa membaca puluhan PDF per minggu. Acrobat Reader selalu memaksa upgrade berbayar untuk anotasi lanjut; Okular memberikan semua alat anotasi gratis, dan performanya stabil di laptop lama, sekaligus menghemat perangkat.",
      en: "Students read dozens of PDFs weekly. Acrobat Reader constantly pushes paid upgrades for advanced annotation; Okular provides all annotation tools free, and runs smoothly on old laptops, saving hardware too.",
    },
    features: [
      { id: "Anotasi lengkap: highlight, note, freehand, stamp", en: "Full annotation: highlight, note, freehand, stamp" },
      { id: "Baca PDF, EPUB, DjVu, CHM, dan gambar", en: "Reads PDF, EPUB, DjVu, CHM, and images" },
      { id: "Mode presentasi bawaan untuk PDF", en: "Built-in presentation mode for PDFs" },
      { id: "Ringan & cepat di perangkat spesifikasi rendah", en: "Light & fast on low-spec devices" },
    ],
    migrationTips: {
      id: "Tidak ada migrasi khusus: Okular membuka semua PDF Anda. Anotasi yang dibuat di Acrobat umumnya tetap terbaca.",
      en: "No migration needed: Okular opens all your PDFs. Annotations made in Acrobat generally remain readable.",
    },
    costComparison: {
      commercial: "Adobe Acrobat Pro ≈ Rp 2.400.000/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://okular.kde.org/download/",
        steps: [
          "Opsi termudah: buka Microsoft Store, cari 'Okular', klik 'Install' (gratis).",
          "Alternatif: unduh installer <code>.exe</code>/<code>.msi</code> dari release KDE (tautan di halaman download okular.kde.org), lalu jalankan: Next → Install → Finish.",
          "Buka Okular dari Start Menu dan buka PDF pertama Anda.",
        ],
        verify: "Okular terbuka; PDF dapat dibuka dan menu Tools → Annotations tersedia.",
      },
      macos: {
        download: "https://okular.kde.org/download/",
        steps: [
          "Pasang Homebrew bila belum ada (brew.sh).",
          "Jalankan <code>brew install okular</code> di Terminal.",
          "Tunggu instalasi dependensi KDE selesai, lalu buka Okular dari Launchpad.",
        ],
        verify: "Okular terbuka dan PDF dapat dianotasi dengan menu highlight.",
        warning: "Build Homebrew menarik banyak dependensi KDE, sehingga instalasi pertama bisa memakan waktu beberapa menit.",
      },
      linux: {
        download: "https://okular.kde.org/download/",
        steps: [
          "Debian/Ubuntu: <code>sudo apt update &amp;&amp; sudo apt install okular</code>.",
          "Fedora: <code>sudo dnf install okular</code>; Arch: <code>sudo pacman -S okular</code>.",
          "Buka Okular dari menu aplikasi dan buka PDF Anda.",
        ],
        verify: "Okular terbuka dari menu aplikasi; anotasi bisa disimpan langsung ke file PDF.",
      },
    },
    relatedSlug: ["pdfsam", "xournalpp"],
  },
  {
    slug: "pdfsam",
    name: "PDFsam Basic",
    category: "pdf",
    type: "foss",
    logo: "/images/foss/pdfsam/app.png",
    icon: "i-mdi-file-pdf-outline",
    replaces: ["Adobe Acrobat Pro (split/merge)", "Smallpdf (paid)"],
    license: "AGPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://pdfsam.org",
    docsUrl: "https://pdfsam.org/faq/",
    tagline: {
      id: "Gabung, pisah, rotasi, dan ekstrak halaman PDF: kebutuhan skripsi paling sering.",
      en: "Merge, split, rotate, and extract PDF pages: the most common thesis needs.",
    },
    summary: {
      id: "PDFsam Basic menangani tugas PDF paling sering: menggabungkan bab-bab skripsi menjadi satu file, memisahkan halaman tertentu, memutar hasil scan yang miring, dan mengekstrak gambar. Offline sepenuhnya, sehingga dokumen tidak diunggah ke server orang lain (berbeda dari layanan web gratis).",
      en: "PDFsam Basic handles the most common PDF tasks: merging thesis chapters into one file, splitting out specific pages, rotating skewed scans, and extracting images. Fully offline; documents are never uploaded to someone else's server (unlike free web services).",
    },
    whyForResearch: {
      id: "Layanan web gratis untuk merge/split PDF biasanya punya batas ukuran, watermark, atau mengunggah dokumen Anda ke server mereka, sehingga berisiko untuk skripsi yang belum dipublikasikan. PDFsam bekerja offline dan tanpa batas.",
      en: "Free web services for PDF merge/split usually have size limits, watermarks, or upload your documents to their servers, which is a risk for unpublished theses. PDFsam works offline with no limits.",
    },
    features: [
      { id: "Gabung, pisah, rotasi, dan ekstrak halaman", en: "Merge, split, rotate, and extract pages" },
      { id: "Bekerja offline, privasi dokumen aman", en: "Works offline, document privacy safe" },
      { id: "Pemilihan halaman secara visual", en: "Visual page selection" },
      { id: "Tanpa watermark dan tanpa batas ukuran", en: "No watermarks and no size limits" },
    ],
    migrationTips: {
      id: "Langsung pakai: tidak ada migrasi. Ganti kebiasaan 'upload ke web merger' dengan buka PDFsam lokal.",
      en: "Use immediately: no migration. Replace the 'upload to web merger' habit with opening local PDFsam.",
    },
    costComparison: {
      commercial: "Adobe Acrobat Pro ≈ Rp 2.400.000/tahun; Smallpdf Pro ≈ Rp 100.000/bulan",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://pdfsam.org/download/",
        steps: [
          "Buka halaman unduhan PDFsam dan pilih versi 'bundled with Java' (tidak perlu instal Java terpisah); file <code>.msi</code> atau <code>.exe</code> terunduh.",
          "Jalankan installer: Next → Install → Finish.",
          "Buka PDFsam Basic dari Start Menu; daftar modul (Merge, Split, Rotate, Extract) tampil.",
          "Coba modul 'Merge' dan gabungkan dua PDF uji untuk mengenal alurnya.",
        ],
        verify: "PDFsam Basic terbuka dan operasi merge uji menghasilkan file PDF gabungan.",
        warning: "Jangan pilih versi 'light' tanpa Java bundel kecuali Java sudah terpasang di komputer Anda — aplikasi tidak akan berjalan.",
      },
      macos: {
        download: "https://pdfsam.org/download/",
        steps: [
          "Di halaman unduhan, klik unduhan macOS; file <code>.dmg</code> terunduh.",
          "Buka <code>.dmg</code> dan seret PDFsam Basic ke folder Applications.",
          "Buka pertama kali: klik kanan → 'Open' bila Gatekeeper memblokir.",
        ],
        verify: "PDFsam Basic terbuka dari Launchpad dan modul Merge/Split dapat dipakai.",
      },
      linux: {
        download: "https://pdfsam.org/download/",
        steps: [
          "Debian/Ubuntu: unduh paket <code>.deb</code> dari situs resmi lalu instal <code>sudo apt install ./pdfsam-*.deb</code>.",
          "Alternatif Snap: <code>sudo snap install pdfsam</code>.",
          "Alternatif Flatpak: <code>flatpak install flathub org.pdfsam.PDFsam_Basic</code>.",
          "Buka 'PDFsam Basic' dari menu aplikasi.",
        ],
        verify: "PDFsam Basic terbuka; merge dua PDF uji menghasilkan file gabungan.",
      },
    },
    relatedSlug: ["okular", "xournalpp"],
  },
  {
    slug: "xournalpp",
    name: "Xournal++",
    category: "pdf",
    type: "foss",
    logo: "/images/foss/xournalpp/app.png",
    icon: "i-mdi-pencil-box-outline",
    replaces: ["Adobe Acrobat (fill & sign)", "OneNote (anotasi PDF)"],
    license: "GPL-2.0+",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://xournalpp.github.io",
    docsUrl: "https://xournalpp.github.io/guide/",
    tagline: {
      id: "Tulis tangan & anotasi PDF, sempurna untuk tablet dan stylus.",
      en: "Handwrite & annotate PDFs, perfect for tablets and styluses.",
    },
    summary: {
      id: "Xournal++ dirancang untuk anotasi tulisan tangan pada PDF: mengisi formulir, menandai draf skripsi dengan tulisan tangan, mengoreksi soal, atau mencatat di slide kuliah. Mendukung stylus, tekanan pena, dan teks biasa. Ekspor kembali ke PDF dengan mudah.",
      en: "Xournal++ is designed for handwritten PDF annotation: filling forms, marking thesis drafts by hand, correcting exam sheets, or taking notes on lecture slides. Supports styluses, pen pressure, and plain text. Exports back to PDF easily.",
    },
    whyForResearch: {
      id: "Saat dosen mengirim draf skripsi untuk dikoreksi, atau mahasiswa ingin menandai buku teks, Xournal++ memberi pengalaman menulis di atas kertas, tanpa Acrobat dan tanpa langganan.",
      en: "When lecturers send thesis drafts for correction, or students want to mark textbooks, Xournal++ delivers pen-on-paper feel, without Acrobat and without subscriptions.",
    },
    features: [
      { id: "Tulisan tangan dengan dukungan tekanan stylus", en: "Handwriting with stylus pressure support" },
      { id: "Isi formulir PDF dan tanda tangan", en: "Fill PDF forms and sign" },
      { id: "Rekam audio tersinkron dengan catatan (untuk kuliah)", en: "Audio recording synced with notes (for lectures)" },
      { id: "Ekspor PDF dengan anotasi terlampir", en: "PDF export with annotations flattened" },
    ],
    migrationTips: {
      id: "Langsung pakai: buka PDF apa pun dan mulai anotasi.",
      en: "Use immediately: open any PDF and start annotating.",
    },
    costComparison: {
      commercial: "Adobe Acrobat Pro ≈ Rp 2.400.000/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://xournalpp.github.io/",
        steps: [
          "Buka situs Xournal++ dan masuk ke halaman Download; klik installer Windows (<code>.exe</code>, tersedia juga versi Microsoft Store).",
          "Jalankan installer: Next → Install → Finish.",
          "Buka Xournal++ dari Start Menu, lalu File → Open Annotate PDF untuk membuka PDF pertama Anda.",
        ],
        verify: "Xournal++ terbuka; PDF terbuka dan alat pena/highlight dapat menggambar di halaman.",
        warning: "SmartScreen dapat muncul karena installer baru; klik 'More info' → 'Run anyway' (sumber resmi xournalpp.github.io).",
      },
      macos: {
        download: "https://xournalpp.github.io/",
        steps: [
          "Di halaman Download, unduh file <code>.dmg</code> untuk macOS.",
          "Buka <code>.dmg</code> dan seret Xournal++ ke folder Applications.",
          "Buka pertama kali: klik kanan → 'Open' untuk melewati Gatekeeper.",
        ],
        verify: "Xournal++ terbuka dan PDF uji dapat dianotasi dengan alat pena.",
      },
      linux: {
        download: "https://xournalpp.github.io/",
        steps: [
          "Debian/Ubuntu: <code>sudo apt update &amp;&amp; sudo apt install xournalpp</code> (versi repositori).",
          "Untuk versi terbaru, gunakan Flatpak: <code>flatpak install flathub com.github.xournalpp.xournalpp</code>, atau Snap: <code>sudo snap install xournalpp</code>.",
          "Buka Xournal++ dari menu aplikasi dan buka PDF via File → Open Annotate PDF.",
        ],
        verify: "Xournal++ terbuka; pena dan highlight berfungsi pada PDF yang dibuka.",
      },
    },
    relatedSlug: ["okular", "pdfsam"],
  },

  // ─── Graphics ─────────────────────────────────────────────────────────────
  {
    slug: "gimp",
    name: "GIMP",
    category: "graphics",
    type: "foss",
    logo: "/images/foss/gimp/app.png",
    icon: "i-mdi-image-edit-outline",
    replaces: ["Adobe Photoshop"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.gimp.org",
    docsUrl: "https://www.gimp.org/docs/",
    tagline: {
      id: "Editor foto & raster legendaris, alternatif Photoshop yang sudah 25+ tahun matang.",
      en: "The legendary raster & photo editor, a Photoshop alternative matured 25+ years.",
    },
    summary: {
      id: "GIMP menangani editing foto, komposisi, retouching, dan pembuatan aset grafis dengan lapisan, mask, filter, dan dukungan plugin luas. Untuk kebutuhan akademik (merapikan foto dokumentasi, mengedit figur ilmiah, menyiapkan gambar poster), GIMP jauh lebih dari cukup.",
      en: "GIMP handles photo editing, composition, retouching, and graphic asset creation with layers, masks, filters, and a wide plugin ecosystem. For academic needs (cleaning up documentation photos, editing scientific figures, preparing poster images), GIMP is more than enough.",
    },
    whyForResearch: {
      id: "Langganan Photoshop ditambah tekanan 'audit' Adobe yang memeriksa penggunaan bajakan, sehingga mahasiswa yang memakai versi bajakan berisiko data dan reputasi. GIMP menghilangkan risiko itu sepenuhnya dengan kemampuan yang menutupi 90% kebutuhan akademik.",
      en: "Photoshop subscriptions plus Adobe's 'audit' pressures that examine usage; students on cracked versions risk data and reputation. GIMP removes that risk entirely with capabilities covering 90% of academic needs.",
    },
    features: [
      { id: "Layers, masks, dan blending modes lengkap", en: "Full layers, masks, and blending modes" },
      { id: "Retouching: clone, heal, dodge & burn", en: "Retouching: clone, heal, dodge & burn" },
      { id: "Skrip otomatis via Script-Fu/Python-Fu", en: "Automation via Script-Fu/Python-Fu" },
      { id: "PSD dapat dibuka (sebagian fitur)", en: "PSD files open (most features)" },
      { id: "Batch processing via plugin BIMP", en: "Batch processing via the BIMP plugin" },
    ],
    migrationTips: {
      id: "File PSD Photoshop umumnya terbuka di GIMP (layer terjaga; fitur smart-object terbaru mungkin tidak). Untuk pekerjaan baru, gunakan format .xcf asli GIMP dan ekspor PNG/JPG/PDF untuk pengumpulan.",
      en: "Photoshop PSD files generally open in GIMP (layers preserved; newest smart-object features may not). For new work, use GIMP's native .xcf format and export PNG/JPG/PDF for submission.",
    },
    costComparison: {
      commercial: "Adobe Photography Plan ≈ Rp 200.000/bulan (langganan)",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://download.gimp.org/gimp/stable/",
        steps: [
          "Buka halaman gimp.org/downloads; bagian 'Direct Downloads' menyediakan tautan mirror resmi <code>download.gimp.org</code>.",
          "Klik tautan 'Download directly' untuk mengunduh installer <code>.exe</code> (±300 MB); tautan torrent juga tersedia bila unduhan lambat.",
          "Jalankan installer: Next → pilih komponen → Install → Finish.",
          "Buka GIMP dari Start Menu dan buka foto pertama untuk menguji.",
        ],
        verify: "GIMP terbuka dengan jendela utama berisi toolbox; file foto bisa dibuka dan diedit.",
        warning: "Situs gimp.org menampilkan unduhan via torrent di bagian atas; gunakan tautan 'Download directly' agar tidak perlu klien torrent.",
      },
      macos: {
        download: "https://download.gimp.org/gimp/stable/",
        steps: [
          "Di halaman downloads, pilih 'macOS' (build Apple Silicon untuk Mac M1/M2/M3, atau Intel).",
          "Buka file <code>.dmg</code> yang terunduh dan seret GIMP ke folder Applications.",
          "Buka GIMP pertama kali: klik kanan → 'Open' bila Gatekeeper memblokir (build resmi gimp.org, aman).",
        ],
        verify: "GIMP terbuka dan gambar uji dapat dibuka serta diedit dengan layers.",
        warning: "Build GIMP untuk macOS dijalankan pertama kali kadang lambat (verifikasi Gatekeeper); tunggu beberapa menit.",
      },
      linux: {
        download: "https://download.gimp.org/gimp/stable/",
        steps: [
          "Cara disarankan untuk versi terbaru: <code>flatpak install flathub org.gimp.GIMP</code>.",
          "Alternatif repositori distro: <code>sudo apt install gimp</code> (Debian/Ubuntu), <code>sudo dnf install gimp</code> (Fedora).",
          "Buka GIMP dari menu aplikasi (Flatpak: <code>flatpak run org.gimp.GIMP</code>).",
        ],
        verify: "GIMP terbuka; buka file foto dan cek menu Filters aktif.",
        warning: "Versi repositori Ubuntu sering lebih lama dari rilis terbaru; untuk fitur GIMP 3.x gunakan Flatpak.",
      },
    },
    relatedSlug: ["krita", "inkscape"],
  },
  {
    slug: "krita",
    name: "Krita",
    category: "graphics",
    type: "foss",
    logo: "/images/foss/krita/app.png",
    icon: "i-mdi-brush-outline",
    replaces: ["Adobe Photoshop (digital painting)", "Clip Studio Paint"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://krita.org",
    docsUrl: "https://docs.krita.org",
    tagline: {
      id: "Digital painting profesional, untuk ilustrasi poster, komik, dan aset kreatif.",
      en: "Professional digital painting, for poster illustrations, comics, and creative assets.",
    },
    summary: {
      id: "Krita fokus pada digital painting dengan brush engine terbaik di kelasnya: 100+ preset brush, stabilizer goresan, dukungan HDR, dan animasi 2D sederhana. Ideal untuk poster seminar, infografik bergaya ilustrasi, dan media pembelajaran visual.",
      en: "Krita focuses on digital painting with best-in-class brush engines: 100+ brush presets, stroke stabilizers, HDR support, and simple 2D animation. Ideal for seminar posters, illustration-style infographics, and visual learning media.",
    },
    whyForResearch: {
      id: "Banyak fakultas desain dan seni memakai perangkat bajakan karena lisensi mahal. Krita dikembangkan oleh komunitas seniman dan memberikan kualitas profesional tanpa biaya, sehingga karya tetap legal saat dikomersialkan atau dipublikasikan.",
      en: "Many design and arts faculties use pirated tools due to expensive licenses. Krita is developed by an artist community and delivers professional quality at no cost, so work stays legal when commercialized or published.",
    },
    features: [
      { id: "100+ brush preset yang bisa dikustomisasi", en: "100+ customizable brush presets" },
      { id: "Stabilizer & smoothing goresan", en: "Stroke stabilizers & smoothing" },
      { id: "Dukungan HDR dan manajemen warna profesional", en: "HDR support and professional color management" },
      { id: "Animasi 2D frame-by-frame", en: "2D frame-by-frame animation" },
    ],
    migrationTips: {
      id: "File PSD dapat dibuka di Krita. Brush Photoshop (.abr) juga dapat diimpor langsung, sehingga koleksi brush Anda tetap terpakai.",
      en: "PSD files open in Krita. Photoshop brushes (.abr) can also be imported directly, so your brush collection keeps working.",
    },
    costComparison: {
      commercial: "Clip Studio Paint Pro ≈ Rp 700.000 (perpetual, satu perangkat)",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://krita.org/download/",
        steps: [
          "Buka halaman unduhan Krita dan klik 'Download Installer for Windows'; file <code>.exe</code> terunduh.",
          "Jalankan installer: Next → Install → Finish.",
          "Buka Krita dari Start Menu; dialog konfigurasi awal muncul sekali, klik 'Continue'.",
          "Coba buat dokumen baru (Ctrl+N) dan uji beberapa brush dari preset default.",
        ],
        verify: "Krita terbuka dan goresan brush muncul di canvas dokumen baru.",
        warning: "Versi dari Microsoft Store atau Steam berbayar (dengan update otomatis) dan membantu pengembangan; versi gratis di krita.org fungsinya sama.",
      },
      macos: {
        download: "https://krita.org/download/",
        steps: [
          "Di halaman unduhan, klik 'Download for macOS'; file <code>.dmg</code> terunduh.",
          "Buka <code>.dmg</code> dan seret Krita ke folder Applications.",
          "Buka pertama kali: klik kanan → 'Open' bila Gatekeeper memblokir.",
        ],
        verify: "Krita terbuka dari Launchpad dan canvas baru dapat digambar dengan brush.",
        warning: "Build macOS Krita butuh Mac dengan Metal (macOS 10.14+ dan GPU modern); di Mac lama performa dapat terganggu.",
      },
      linux: {
        download: "https://krita.org/download/",
        steps: [
          "Opsi AppImage: unduh dari krita.org, lalu <code>chmod +x krita-*.appimage</code> dan jalankan langsung.",
          "Opsi Flatpak: <code>flatpak install flathub org.kde.krita</code> (versi terbaru).",
          "Opsi repositori: <code>sudo apt install krita</code> (Debian/Ubuntu), biasanya versi lebih lama.",
          "Buka Krita dari menu aplikasi atau via <code>flatpak run org.kde.krita</code>.",
        ],
        verify: "Krita terbuka; canvas baru menerima goresan brush dengan tekanan normal.",
      },
    },
    relatedSlug: ["gimp", "inkscape"],
  },
  {
    slug: "inkscape",
    name: "Inkscape",
    category: "graphics",
    type: "foss",
    logo: "/images/foss/inkscape/app.png",
    icon: "i-mdi-vector-bezier",
    replaces: ["Adobe Illustrator", "CorelDRAW"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://inkscape.org",
    docsUrl: "https://inkscape.org/learn/",
    tagline: {
      id: "Editor vektor (SVG) untuk logo, diagram, dan poster, tanpa langganan.",
      en: "Vector (SVG) editor for logos, diagrams, and posters, without subscriptions.",
    },
    summary: {
      id: "Inkscape bekerja dengan grafis vektor: hasil zoom tak terbatas, sempurna untuk logo kegiatan, diagram alir metodologi, poster seminar, dan banner. Mendukung SVG asli, impor AI/EPS/PDF, dan ekspor ke PDF/PNG beresolusi tinggi untuk cetak.",
      en: "Inkscape works with vector graphics: unlimited zoom, perfect for event logos, methodology flowcharts, seminar posters, and banners. Native SVG support, AI/EPS/PDF import, and export to high-resolution PDF/PNG for print.",
    },
    whyForResearch: {
      id: "Figur ilmiah dan diagram metodologi skripsi sebaiknya dibuat vektor agar tajam saat dicetak. Inkscape menyediakan kemampuan itu gratis, dan SVG adalah format terbuka yang diterima jurnal (banyak jurnal meminta format vektor untuk figure).",
      en: "Scientific figures and thesis methodology diagrams should be vector to stay sharp in print. Inkscape provides that free, and SVG is an open format journals accept (many journals request vector figure formats).",
    },
    features: [
      { id: "Editing vektor penuh: path, node, bezier", en: "Full vector editing: paths, nodes, bezier curves" },
      { id: "Impor .ai (sebagian), .eps, .pdf; ekspor PDF/PNG hi-res", en: "Import .ai (partial), .eps, .pdf; export hi-res PDF/PNG" },
      { id: "Ekstensi untuk diagram & tabel otomatis", en: "Extensions for automatic diagrams & tables" },
      { id: "SVG native, format figure yang diterima jurnal", en: "Native SVG, journal-accepted figure format" },
    ],
    migrationTips: {
      id: "File .ai dan .eps Illustrator biasanya dapat diimpor (via PDF-embedding). File CorelDRAW (.cdr) versi lama terbaca; versi baru ekspor dulu ke SVG/PDF. Untuk kerja baru, gunakan SVG.",
      en: "Illustrator .ai and .eps files usually import (via PDF embedding). Older CorelDRAW (.cdr) files are readable; newer ones export to SVG/PDF first. For new work, use SVG.",
    },
    costComparison: {
      commercial: "Adobe Illustrator ≈ Rp 350.000/bulan; CorelDRAW ≈ Rp 8 juta (perpetual)",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://inkscape.org/download/",
        steps: [
          "Buka halaman unduhan Inkscape dan klik 'Download' untuk Windows; pilih paket <code>.msi</code> (installer standar).",
          "Jalankan installer: Next → pilih komponen default → Install → Finish.",
          "Buka Inkscape dari Start Menu dan buat dokumen baru (A4 default).",
        ],
        verify: "Inkscape terbuka; gambar persegi dengan tool Rectangle dan simpan sebagai <code>.svg</code>.",
        warning: "SmartScreen kadang memperingatkan versi baru; klik 'More info' → 'Run anyway' (sumber resmi inkscape.org).",
      },
      macos: {
        download: "https://inkscape.org/download/",
        steps: [
          "Di halaman unduhan, klik 'Download' untuk macOS (pilih Apple Silicon atau Intel).",
          "Buka <code>.dmg</code> dan seret Inkscape ke folder Applications.",
          "Buka pertama kali: klik kanan → 'Open' untuk melewati Gatekeeper.",
        ],
        verify: "Inkscape terbuka dari Launchpad dan objek vektor dapat dibuat/di-edit.",
        warning: "Perintah keyboard macOS punya pemetaan sedikit berbeda (Ctrl ↔ Cmd); cek Preferences bila shortcut terasa asing.",
      },
      linux: {
        download: "https://inkscape.org/download/",
        steps: [
          "Untuk versi terbaru, gunakan Flatpak: <code>flatpak install flathub org.inkscape.Inkscape</code>.",
          "Alternatif PPA (Ubuntu): <code>sudo add-apt-repository ppa:inkscape.dev/stable &amp;&amp; sudo apt update &amp;&amp; sudo apt install inkscape</code>.",
          "Alternatif repositori distro: <code>sudo apt install inkscape</code> (Debian/Ubuntu) atau <code>sudo dnf install inkscape</code> (Fedora); Snap juga tersedia (<code>sudo snap install inkscape</code>).",
          "Buka Inkscape dari menu aplikasi.",
        ],
        verify: "Inkscape terbuka; buat objek dan ekspor ke PDF via File → Export.",
        warning: "Versi repositori distro biasanya tertinggal satu-dua rilis; gunakan PPA atau Flatpak untuk fitur terbaru.",
      },
    },
    relatedSlug: ["gimp", "krita", "scribus"],
  },

  // ─── Desktop publishing (Canva alternative) ───────────────────────────────
  {
    slug: "scribus",
    name: "Scribus",
    category: "graphics",
    type: "foss",
    logo: "/images/foss/scribus/app.png",
    icon: "i-mdi-newspaper",
    replaces: ["Canva (desain cetak)", "Adobe InDesign", "Microsoft Publisher"],
    license: "GPL-2.0+",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.scribus.net",
    docsUrl: "https://docs.scribus.net",
    tagline: {
      id: "Tata letak profesional untuk poster, brosur, dan majalah — tanpa template berbayar.",
      en: "Professional layout for posters, brochures, and magazines — without paid templates.",
    },
    summary: {
      id: "Scribus adalah aplikasi desktop publishing (DTP) untuk desain cetak: poster seminar, brosur, spanduk, buku program acara, hingga jurnal kampus. Mendukung presisi warna CMYK, guiding lines, master pages, dan ekspor PDF standar percetakan — hal yang tidak bisa diberikan Canva untuk kebutuhan cetak serius.",
      en: "Scribus is a desktop publishing (DTP) app for print design: seminar posters, brochures, banners, event programs, up to campus journals. It supports CMYK color precision, guides, master pages, and print-standard PDF export — things Canva can't deliver for serious print work.",
    },
    whyForResearch: {
      id: "Panitia seminar dan UKM kampus sering membayar Canva Pro atau membajak CorelDRAW hanya untuk membuat poster dan sertifikat. Scribus menutup kebutuhan itu gratis: hasil PDF-nya diterima percetakan tanpa komplain, dan file .sla-nya bisa dibagikan ke seluruh anggota tim tanpa masalah lisensi.",
      en: "Seminar committees and student organizations often pay for Canva Pro or pirate CorelDRAW just to make posters and certificates. Scribus covers that for free: its PDFs are accepted by print shops without complaints, and .sla files share across team members without license issues.",
    },
    features: [
      { id: "Presisi warna CMYK & manajemen warna untuk cetak", en: "CMYK color precision & color management for print" },
      { id: "Master pages, grid, dan guiding lines", en: "Master pages, grids, and guiding lines" },
      { id: "Ekspor PDF/X standar percetakan", en: "Print-standard PDF/X export" },
      { id: "Tools teks lanjutan: kerning, hyphenation, styles", en: "Advanced text tools: kerning, hyphenation, styles" },
      { id: "Impor SVG, EPS, dan banyak format gambar", en: "SVG, EPS, and many image format imports" },
    ],
    migrationTips: {
      id: "Desain Canva dapat diekspor sebagai PDF lalu dijadikan referensi untuk dibangun ulang di Scribus (Canva tidak menyediakan format terbuka). Untuk desain baru langsung mulai di Scribus — ada banyak template gratis komunitas di situsnya.",
      en: "Canva designs can be exported as PDF then used as reference to rebuild in Scribus (Canva offers no open format). For new designs start directly in Scribus — plenty of free community templates exist on its site.",
    },
    costComparison: {
      commercial: "Canva Pro ≈ Rp 800.000/tahun; Adobe InDesign ≈ Rp 350.000/bulan",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://www.scribus.net/downloads/",
        steps: [
          "Unduh installer <code>.exe</code> dari halaman downloads (pilih versi stabil 1.6.x).",
          "Jalankan installer: Next → Install → Finish.",
          "Buka Scribus; pilih 'New Document' dengan ukuran A4/F4 sesuai kebutuhan cetak.",
        ],
        verify: "Dokumen baru terbuka dengan grid dan pilihan ukuran halaman; ekspor PDF via File → Export → Save as PDF.",
        warning: "Jangan tertukar dengan versi development (1.7.x) untuk pekerjaan cetak penting; gunakan versi stabil.",
      },
      macos: {
        download: "https://www.scribus.net/downloads/",
        steps: [
          "Unduh <code>.dmg</code> dari situs resmi (pilih Apple Silicon/Intel).",
          "Seret ke Applications; klik kanan → Open bila Gatekeeper menolak.",
          "Pertama kali dijalankan, instal Ghostscript bila diminta (untuk impor EPS/PS).",
        ],
        verify: "Dokumen A4 baru terbuka; PDF ekspor bisa dibuka di Preview tanpa error.",
      },
      linux: {
        download: "https://www.scribus.net/downloads/",
        steps: [
          "Repositori distro: <code>sudo apt install scribus</code> (Debian/Ubuntu) atau via Software Center.",
          "Untuk versi terbaru, gunakan Flatpak: <code>flatpak install net.scribus.Scribus</code>.",
          "Pertama kali dibuka, atur dokumen default sesuai standar cetak (A4, margin 1 cm).",
        ],
        verify: "Scribus terbuka dan ekspor PDF/X menghasilkan file yang diterima percetakan.",
      },
    },
    relatedSlug: ["inkscape", "krita", "gimp"],
  },

  // ─── 3D, CAD & Motion ─────────────────────────────────────────────────────
  {
    slug: "artcraft-suite",
    name: "ArtCraft Suite",
    category: "graphics",
    type: "freemium",
    logo: "/images/foss/artcraft-suite/app.png",
    icon: "i-mdi-apps",
    replaces: [
      "Adobe Photoshop (PhotoCraft)",
      "Adobe Illustrator (VectorCraft)",
      "Adobe Lightroom (LightCraft)",
      "Adobe Acrobat (PdfCraft)",
      "Adobe Premiere (FilmCraft)",
      "Adobe InDesign (DesignCraft)",
      "MS Word/Excel/PowerPoint (WordCraft/GridCraft/DeckCraft)",
    ],
    license: "Open source (inti) + kredit AI berbayar",
    platforms: ["Windows", "macOS", "Linux", "Web (browser)"],
    officialUrl: "https://getartcraft.com",
    docsUrl: "https://github.com/storytold",
    tagline: {
      id: "Selingkung 'Adobe open source': 17 aplikasi kreatif native (Rust) dalam satu keluarga — Photoshop, Illustrator, Premiere, dan kawannya, semuanya ada.",
      en: "The 'open-source Adobe' ecosystem: 17 native (Rust) creative apps in one family — Photoshop, Illustrator, Premiere and their friends, all covered.",
    },
    summary: {
      id: "ArtCraft adalah keluarga aplikasi kreatif open source yang dibangun dari nol dengan Rust: PhotoCraft (edit foto, PSD asli), VectorCraft (vektor), LightCraft (foto RAW), PdfCraft (PDF), FilmCraft (video), DesignCraft (tata letak), DeckCraft/WordCraft/GridCraft (presentasi, dokumen, spreadsheet), hingga CADCraft. Satu Launcher memasang dan memperbarui semuanya; versi browser (WebAssembly) juga tersedia tanpa instalasi.",
      en: "ArtCraft is a family of open-source creative apps built from scratch in Rust: PhotoCraft (photo editing, real PSD), VectorCraft (vector), LightCraft (RAW photos), PdfCraft (PDF), FilmCraft (video), DesignCraft (layout), DeckCraft/WordCraft/GridCraft (presentations, documents, spreadsheets), even CADCraft. One Launcher installs and updates everything; browser versions (WebAssembly) also run without installation.",
    },
    whyForResearch: {
      id: "Dipakai sendiri: satu instalasi menggantikan sebagian besar kebutuhan Adobe/Office dengan aplikasi native yang ringan — tidak ada langganan, file tetap milik Anda, dan format umum (PSD, SVG, PDF, DOCX, XLSX) dibaca langsung. Pengerjaan kelompok/UKM bisa memakai aplikasi yang sama tanpa hitungan kursi. Catatan jujur: proyek ini masih muda — aplikasi inti solid, namun beberapa modul masih tahap awal, jadi selalu ekspor ke format standar untuk dokumen penting.",
      en: "Personal use: one installation replaces most Adobe/Office needs with light native apps — no subscriptions, your files stay yours, and common formats (PSD, SVG, PDF, DOCX, XLSX) open directly. Groups/organizations can all use the same apps without seat counting. Honest note: the project is young — core apps are solid, but some modules are early-stage, so always export to standard formats for important documents.",
    },
    features: [
      { id: "17 aplikasi: foto, vektor, RAW, PDF, video, layout, motion, audio, dokumen, spreadsheet, presentasi, CAD", en: "17 apps: photo, vector, RAW, PDF, video, layout, motion, audio, documents, spreadsheets, presentations, CAD" },
      { id: "PhotoCraft membuka PSD asli — koleksi Photoshop tetap terpakai", en: "PhotoCraft opens real PSD files — your Photoshop collection keeps working" },
      { id: "ArtCraft Launcher: pasang & update semua aplikasi sekali klik", en: "ArtCraft Launcher: install & update all apps in one click" },
      { id: "Versi WebAssembly: bisa jalan di browser tanpa instalasi", en: "WebAssembly versions: run in the browser without installation" },
      { id: "Native Rust: ringan, cepat, tanpa dependensi cloud untuk fitur inti", en: "Native Rust: light, fast, no cloud dependency for core features" },
      { id: "AI image/video generation opsional (berbayar via kredit)", en: "Optional AI image/video generation (paid via credits)" },
    ],
    migrationTips: {
      id: "Karena aplikasinya membaca format standar, migrasinya halus: buka PSD di PhotoCraft, SVG/PDF di VectorCraft, DOCX di WordCraft langsung. Pasang via ArtCraft Launcher agar semua aplikasi ter-update bersamaan. Mulai dari aplikasi yang menggantikan kebutuhan harian Anda, bukan semuanya sekaligus.",
      en: "Because the apps read standard formats, migration is gentle: open PSD in PhotoCraft, SVG/PDF in VectorCraft, DOCX in WordCraft directly. Install via the ArtCraft Launcher so all apps update together. Start with the app replacing your daily need, not everything at once.",
    },
    costComparison: {
      commercial: "Adobe Creative Cloud (seluruh suite) ≈ Rp 1.100.000/bulan; MS 365 ≈ Rp 1.160.000/tahun",
      foss: "Gratis (seluruh aplikasi inti); AI credits opsional mulai $8/bulan",
    },
    install: {
      windows: {
        download: "https://getartcraft.com/apps",
        steps: [
          "Unduh ArtCraft Launcher dari getartcraft.com/apps (satu installer untuk semua aplikasi).",
          "Jalankan Launcher, pilih aplikasi yang dibutuhkan (PhotoCraft, PdfCraft, dst.) — terpasang dan ter-update otomatis.",
          "Alternatif: unduh installer standalone per aplikasi dari halaman masing-masing.",
          "Untuk fitur AI, buat akun dan beli paket kredit (opsional — fitur inti gratis).",
        ],
        verify: "PhotoCraft terbuka dan membuka file PSD uji; PdfCraft menggabungkan dua PDF tanpa error.",
        warning: "Beberapa aplikasi masih berstatus 'in development' — cek label di halaman aplikasi. Untuk pekerjaan penting, gunakan aplikasi yang sudah stabil (PhotoCraft, PdfCraft, DeckCraft) dan selalu simpan hasil akhir ke format standar (PSD/PDF/DOCX).",
      },
      macos: {
        download: "https://getartcraft.com/apps",
        steps: [
          "Unduh ArtCraft Launcher (.dmg) dan pasang.",
          "Pilih aplikasi di dalam Launcher; terpasang dengan ikon terpusat.",
          "Alternatif browser: buka versi WebAssembly di situs resmi tanpa instalasi apa pun.",
        ],
        verify: "Aplikasi terpasang, terbuka native, dan file PSD/SVG/PDF uji terbaca benar.",
      },
      linux: {
        download: "https://getartcraft.com/apps",
        steps: [
          "Paling mudah: unduh Flatpak ArtCraft Launcher dari GitHub releases (storytold/craft-launcher) dan pasang.",
          "Pilih aplikasi di Launcher; atau unduh binary standalone per aplikasi.",
          "Aplikasi Rust berjalan native — tanpa dependensi runtime berat seperti Electron.",
        ],
        verify: "Aplikasi terpasang via Launcher dan ter-update bersama; PSD/PDF uji terbuka normal.",
      },
    },
    relatedSlug: ["gimp", "inkscape", "libreoffice", "kdenlive"],
  },
  {
    slug: "blender",
    name: "Blender",
    category: "art3d",
    type: "foss",
    logo: "/images/foss/blender/app.png",
    icon: "i-mdi-cube-outline",
    replaces: ["Autodesk Maya", "Autodesk 3ds Max", "Cinema 4D"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.blender.org",
    docsUrl: "https://docs.blender.org/manual/en/latest/",
    tagline: {
      id: "Suite 3D lengkap: modeling, animasi, rendering, VFX — standar industri yang sepenuhnya gratis.",
      en: "The complete 3D suite: modeling, animation, rendering, VFX — industry-standard and entirely free.",
    },
    summary: {
      id: "Blender adalah aplikasi 3D paling lengkap di dunia open source: modeling, sculpting, animasi, simulasi, rendering (Cycles & EEVEE), video editing, dan VFX dalam satu paket. Dipakai studio film dan game profesional; komunitas tutorial Indonesia juga besar.",
      en: "Blender is the most complete 3D application in the open-source world: modeling, sculpting, animation, simulation, rendering (Cycles & EEVEE), video editing, and VFX in one package. Used by professional film and game studios; the Indonesian tutorial community is also large.",
    },
    whyForResearch: {
      id: "Lisensi Maya/3ds Max resmi puluhan juta rupiah per tahun; versi bajakan berisiko malware dan audit Autodesk yang aktif memeriksa lisensi. Blender memberi seluruh kemampuan 3D secara gratis dan legal — portofolio 3D mahasiswa tetap sah untuk dikerjakan dan dipublikasikan. Untuk visualisasi riset (arsitektur, teknik, sains), Blender menghasilkan render berkualitas film.",
      en: "Official Maya/3ds Max licenses cost tens of millions of rupiah per year; pirated versions risk malware plus Autodesk's active license audits. Blender delivers the entire 3D pipeline free and legal — student 3D portfolios stay valid to work on and publish. For research visualization (architecture, engineering, science), Blender produces film-quality renders.",
    },
    features: [
      { id: "Modeling, sculpting, UV, texturing lengkap", en: "Full modeling, sculpting, UV, and texturing" },
      { id: "Render engine Cycles (raytracing) & EEVEE (real-time)", en: "Cycles (raytracing) & EEVEE (real-time) render engines" },
      { id: "Animasi, rigging, simulasi fisika (cloth, fluid, partikel)", en: "Animation, rigging, physics simulation (cloth, fluid, particles)" },
      { id: "Video editing & VFX compositing bawaan", en: "Built-in video editing & VFX compositing" },
      { id: "Add-on Python untuk kebutuhan khusus riset", en: "Python add-ons for specialized research needs" },
    ],
    migrationTips: {
      id: "Pengguna Maya/3ds Max: konsep dari Blender berbeda (shortcut dan alur edit) — sempatkan minggu pertama untuk kursus resmi gratis di blender.org. File .ma/.max tidak bisa diimpor langsung; ekspor ke FBX/OBJ dari aplikasi lama sebagai jembatan.",
      en: "Maya/3ds Max users: Blender's concepts differ (shortcuts and edit flows) — spend the first week on the free official courses at blender.org. .ma/.max files don't import directly; export to FBX/OBJ from the old app as a bridge.",
    },
    costComparison: {
      commercial: "Autodesk Maya ≈ Rp 27 juta/tahun; 3ds Max ≈ Rp 25 juta/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://www.blender.org/download/",
        steps: [
          "Unduh installer <code>.msi</code> dari blender.org (pilih versi LTS untuk stabilitas).",
          "Jalankan installer: Next → Install → Finish. Ukuran ±500 MB.",
          "Pertama kali dibuka, quick-setup menyesuaikan shortcut bila Anda terbiasa Maya/Max.",
        ],
        verify: "Splash screen Blender terbuka dengan Scene awal (kubus default) dan viewport bisa dirotasi.",
        warning: "Butuh GPU dengan dukungan OpenGL 4.3+ untuk EEVEE; render Cycles bisa memakai GPU NVIDIA/AMD untuk mempercepat.",
      },
      macos: {
        download: "https://www.blender.org/download/",
        steps: [
          "Unduh <code>.dmg</code> dari blender.org (Apple Silicon didukung penuh).",
          "Seret ke Applications dan buka.",
          "Cek Settings → System untuk memastikan render memakai Metal (GPU Mac).",
        ],
        verify: "Viewport berjalan lancar dan render EEVEE/Cycles memakai GPU (terlihat di info render).",
      },
      linux: {
        download: "https://www.blender.org/download/",
        steps: [
          "Unduh tarball resmi dari blender.org (versi paling baru) atau pakai Flatpak/Steam.",
          "Ekstrak dan jalankan <code>./blender</code> — tanpa instalasi kompleks.",
          "Untuk notebook pakai driver GPU terbaru agar viewport lancar.",
        ],
        verify: "Blender terbuka dan Cycles merender dengan GPU (cek Preferences → System → Cycles Render Devices).",
      },
    },
    relatedSlug: ["natron", "krita", "kdenlive"],
  },
  {
    slug: "freecad",
    name: "FreeCAD",
    category: "art3d",
    type: "foss",
    logo: "/images/foss/freecad/app.png",
    icon: "i-mdi-ruler-square-compass",
    replaces: ["AutoCAD (3D)", "SolidWorks", "SketchUp (parametrik)"],
    license: "LGPL-2.1+",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.freecad.org",
    docsUrl: "https://wiki.freecad.org",
    tagline: {
      id: "CAD parametrik 3D untuk arsitektur & teknik: gambar presisi, ukuran bisa diubah kapan saja.",
      en: "Parametric 3D CAD for architecture & engineering: precise drawings, dimensions editable anytime.",
    },
    summary: {
      id: "FreeCAD adalah CAD parametrik open source untuk rekayasa dan arsitektur: sketch 2D menjadi model 3D yang bisa diubah dimensinya kapan pun, lengkap dengan workbench khusus (Arch untuk BIM sederhana, Part Design untuk mekanik). Ekspor DWG/STEP/IFC untuk interoperabilitas dengan software komersial.",
      en: "FreeCAD is an open-source parametric CAD for engineering and architecture: 2D sketches become 3D models whose dimensions can change anytime, with dedicated workbenches (Arch for simple BIM, Part Design for mechanical). DWG/STEP/IFC export keeps it interoperable with commercial software.",
    },
    whyForResearch: {
      id: "Lisensi AutoCAD/SolidWorks mahal dan versi murid berakhir begitu lulus — file lampau jadi sulit dibuka. FreeCAD menyimpan model dalam format terbuka dan gratis selamanya: skripsi teknik/arsitektur bisa dibuka kembali 10 tahun kemudian tanpa lisensi apa pun.",
      en: "AutoCAD/SolidWorks licenses are expensive and student versions expire at graduation — old files become hard to open. FreeCAD stores models in open formats and is free forever: engineering/architecture theses open again 10 years later with no license required.",
    },
    features: [
      { id: "Sketcher 2D dengan constraint parametrik", en: "2D Sketcher with parametric constraints" },
      { id: "Workbench Arch/BIM untuk elemen bangunan", en: "Arch/BIM workbench for building elements" },
      { id: "Impor/ekspor STEP, IGES, IFC, DWG (via converter)", en: "STEP, IGES, IFC, DWG import/export (via converter)" },
      { id: "Simulasi fisika dasar (FEM) terintegrasi", en: "Integrated basic physics simulation (FEM)" },
      { id: "TechDraw untuk menghasilkan gambar kerja 2D", en: "TechDraw for producing 2D working drawings" },
    ],
    migrationTips: {
      id: "File DWG dibuka via konverter (integrasi LibreDWG/ODA) — untuk presisi penuh, ekspor dari AutoCAD ke STEP/IGES lebih andal. SketchUp .skp tidak didukung langsung; ekspor OBJ/DAE dulu.",
      en: "DWG files open via converters (LibreDWG/ODA integration) — for full fidelity, exporting from AutoCAD to STEP/IGES is more reliable. SketchUp .skp isn't supported directly; export OBJ/DAE first.",
    },
    costComparison: {
      commercial: "AutoCAD ≈ Rp 23 juta/tahun; SolidWorks Standard ≈ Rp 60 juta (perpetual)",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://www.freecad.org/downloads.php",
        steps: [
          "Unduh installer <code>.exe</code> (versi 1.0+ stabil) dari situs resmi.",
          "Jalankan installer: Next → Install → Finish.",
          "Buka FreeCAD; pilih workbench 'Part Design' untuk memulai modeling mekanik atau 'Arch' untuk arsitektur.",
        ],
        verify: "Sketcher terbuka; gambar garis dengan constraint dan ubah dimensi — model 3D ikut berubah (bukti parametrik).",
        warning: "Impor DWG membutuhkan komponen tambahan (LibreDWG atau ODA File Converter) yang diunduh terpisah; ikuti dialog yang muncul saat impor pertama.",
      },
      macos: {
        download: "https://www.freecad.org/downloads.php",
        steps: [
          "Unduh <code>.dmg</code> (Apple Silicon/Intel) dan seret ke Applications.",
          "Buka FreeCAD; pilih workbench sesuai kebutuhan (Part Design/Arch).",
          "Ekspor uji ke STEP untuk memastikan interoperabilitas dengan software lain.",
        ],
        verify: "Model parametrik berubah saat dimensi sketch diedit; ekspor STEP berhasil dibuka kembali.",
      },
      linux: {
        download: "https://www.freecad.org/downloads.php",
        steps: [
          "Repositori distro: <code>sudo apt install freecad</code> (Debian/Ubuntu), atau AppImage resmi untuk versi terbaru.",
          "Untuk fitur BIM lengkap, tambahkan paket ekstensi bila repositori memisahkannya.",
          "Aktifkan TechDraw untuk menghasilkan gambar kerja 2D dari model.",
        ],
        verify: "FreeCAD terbuka; buka contoh model bawaan (File → Open → examples) dan ubah dimensi sketch.",
      },
    },
    relatedSlug: ["librecad", "blender", "inkscape"],
  },
  {
    slug: "librecad",
    name: "LibreCAD",
    category: "art3d",
    type: "foss",
    logo: "/images/foss/librecad/app.png",
    icon: "i-mdi-drawing",
    replaces: ["AutoCAD (2D)", "DraftSight"],
    license: "GPL-2.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://librecad.org",
    docsUrl: "https://librecad.readthedocs.io",
    tagline: {
      id: "CAD 2D ringan untuk gambar teknik: alternatif AutoCAD yang mudah dipelajari.",
      en: "Lightweight 2D CAD for technical drawings: an easy-to-learn AutoCAD alternative.",
    },
    summary: {
      id: "LibreCAD adalah CAD 2D open source untuk gambar teknik: denah, potongan, elektvasi, dan layout. Ringan untuk laptop spesifikasi rendah, antarmukanya sederhana, dan format kerjanya DXF — format pertukaran CAD standar yang dibuka hampir semua software CAD, termasuk AutoCAD.",
      en: "LibreCAD is an open-source 2D CAD for technical drawing: floor plans, sections, elevations, and layouts. Light enough for low-spec laptops, simple interface, and its working format is DXF — the standard CAD exchange format openable by nearly every CAD app, including AutoCAD.",
    },
    whyForResearch: {
      id: "Untuk tugas gambar teknik 2D (denah, elektvasi, layout mesin), LibreCAD menutup kebutuhan tanpa lisensi dan tanpa beban berat — laptop lama pun bisa. Format DXF memastikan dosen yang memakai AutoCAD tetap bisa membuka file mahasiswa.",
      en: "For 2D technical drawing assignments (floor plans, elevations, machine layouts), LibreCAD covers the need without licenses or heavy hardware — even old laptops work. The DXF format ensures lecturers using AutoCAD can still open student files.",
    },
    features: [
      { id: "Alat gambar 2D lengkap: line, arc, polyline, dimension", en: "Complete 2D tools: line, arc, polyline, dimension" },
      { id: "Layer management seperti AutoCAD", en: "AutoCAD-style layer management" },
      { id: "Format DXF/DWG-native (DXF utama)", en: "DXF/DWG support (DXF primary)" },
      { id: "Sangat ringan: jalan di laptop lama", en: "Very light: runs on old laptops" },
      { id: "Antarmuka sederhana, mudah dipelajari", en: "Simple interface, easy to learn" },
    ],
    migrationTips: {
      id: "File DWG AutoCAD dibuka langsung (baca), disimpan sebagai DXF. Shortcut berbeda dari AutoCAD — sediakan waktu adaptasi singkat; alur layer dan command-line mirip.",
      en: "AutoCAD DWG files open directly (read), saved as DXF. Shortcuts differ from AutoCAD — allow a brief adaptation; layer and command-line flows feel similar.",
    },
    costComparison: {
      commercial: "AutoCAD LT ≈ Rp 7 juta/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://librecad.org/downloads.html",
        steps: [
          "Unduh installer <code>.exe</code> dari librecad.org/downloads.",
          "Jalankan installer: Next → Install → Finish (ukuran kecil, ±50 MB).",
          "Buka LibreCAD; set unit (mm/cm) dan template layer sesuai standar kampus.",
        ],
        verify: "Kanvas terbuka; gambar garis dan coba perintah dimension — hasil tersimpan sebagai DXF.",
        warning: "Buka file .dwg versi baru bisa terbatas (fitur tertentu); simpan kerja sebagai DXF R12/R2000 untuk kompatibilitas maksimal.",
      },
      macos: {
        download: "https://librecad.org/downloads.html",
        steps: [
          "Unduh <code>.dmg</code> dari situs resmi dan seret ke Applications.",
          "Buka LibreCAD; izinkan akses folder dokumen bila diminta macOS.",
          "Set unit dan template awal.",
        ],
        verify: "Gambar 2D tersimpan sebagai DXF dan bisa dibuka ulang dengan layer utuh.",
      },
      linux: {
        download: "https://librecad.org/downloads.html",
        steps: [
          "Repositori distro: <code>sudo apt install librecad</code> (Debian/Ubuntu) — versi biasanya cukup stabil.",
          "Alternatif versi terbaru via AppImage dari situs resmi.",
          "Konfigurasikan printer/ploter untuk ekspor PDF via sistem.",
        ],
        verify: "Ekspor PDF dari gambar teknik menghasilkan output tajam dengan ukuran sesuai.",
      },
    },
    relatedSlug: ["freecad", "inkscape"],
  },
  {
    slug: "natron",
    name: "Natron",
    category: "art3d",
    type: "foss",
    logo: "/images/foss/natron/app.png",
    icon: "i-mdi-movie-filter-outline",
    replaces: ["Adobe After Effects", "Foundry Nuke (dasar)"],
    license: "GPL-2.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://natrongithub.github.io",
    docsUrl: "https://natron.readthedocs.io",
    tagline: {
      id: "Compositing & visual effects berbasis node: alternatif After Effects untuk VFX riset dan presentasi.",
      en: "Node-based compositing & visual effects: an After Effects alternative for research VFX and presentations.",
    },
    summary: {
      id: "Natron adalah compositor open source berbasis node (alur kerja mirip Nuke, standar industri VFX): keying, tracking, rotoscoping, color grading, dan integrasi footage. Ringan dan lintas platform — cocok untuk visualisasi riset yang membutuhkan efek visual atau animasi motion graphic.",
      en: "Natron is an open-source node-based compositor (workflow similar to Nuke, the VFX industry standard): keying, tracking, rotoscoping, color grading, and footage integration. Light and cross-platform — fitting for research visualization needing visual effects or motion graphics.",
    },
    whyForResearch: {
      id: "After Effects berlangganan dan berat; versi bajakannya salah satu yang paling banyak disisipi malware. Natron memberi compositing node-based gratis dan legal — visualisasi riset (animasi alur data, simulasi, penjelasan konsep) tetap berkualitas tanpa risiko.",
      en: "After Effects is subscription-based and heavy; its pirated versions are among the most malware-laden. Natron provides node-based compositing free and legal — research visualizations (data-flow animations, simulations, concept explainers) stay high quality without risk.",
    },
    features: [
      { id: "Node-based compositing (alur kerja standar industri)", en: "Node-based compositing (industry-standard workflow)" },
      { id: "Keying, tracking, rotoscoping, warping", en: "Keying, tracking, rotoscoping, warping" },
      { id: "Color grading & color management (OCIO)", en: "Color grading & color management (OCIO)" },
      { id: "Integrasi plugin OpenFX (termasuk premium)", en: "OpenFX plugin integration (including premium ones)" },
      { id: "Ringan: berjalan di laptop spesifikasi menengah", en: "Light: runs on mid-spec laptops" },
    ],
    migrationTips: {
      id: "Proyek After Effects (.aep) tidak bisa diimpor langsung — ekspor footage & elemen, bangun ulang alur node di Natron. Konsep layer AE menjadi node di Natron: kurva belajar singkat bila sudah paham konsep compositing.",
      en: "After Effects projects (.aep) don't import directly — export footage & elements and rebuild the node flow in Natron. AE layers become Natron nodes: a short learning curve if compositing concepts are already familiar.",
    },
    costComparison: {
      commercial: "Adobe After Effects ≈ Rp 350.000/bulan; Foundry Nuke ≈ Rp 60 juta/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://natrongithub.github.io",
        steps: [
          "Unduh installer <code>.exe</code> dari situs resmi (halaman Download).",
          "Jalankan installer: Next → Install → Finish.",
          "Buka Natron; mulai dari proyek kosong atau template node bawaan.",
        ],
        verify: "Node graph terbuka; tambahkan node 'Read' untuk memuat video/gambar dan node 'Viewer' untuk melihat hasil.",
        warning: "Natron membutuhkan RAM cukup untuk footage besar; tutup aplikasi berat lain saat rendering.",
      },
      macos: {
        download: "https://natrongithub.github.io",
        steps: [
          "Unduh <code>.dmg</code> dari situs resmi dan seret ke Applications.",
          "Buka Natron; klik kanan → Open bila Gatekeeper menolak (build resmi, aman).",
          "Atur cache directory ke lokasi dengan ruang cukup di Preferences.",
        ],
        verify: "Node graph berfungsi dan playback viewer berjalan mulus pada footage tes.",
      },
      linux: {
        download: "https://natrongithub.github.io",
        steps: [
          "Unduh tarball/AppImage resmi dari situs atau GitHub releases.",
          "AppImage: <code>chmod +x Natron-*.AppImage</code> lalu jalankan.",
          "Untuk integrasi sistem, instal via paket distro bila tersedia.",
        ],
        verify: "Natron terbuka dan rendering node selesai tanpa error pada proyek tes.",
      },
    },
    relatedSlug: ["blender", "kdenlive", "krita"],
  },
  {
    slug: "doory",
    name: "Doory",
    category: "productivity",
    type: "foss",
    logo: "/images/foss/doory/app.png",
    icon: "i-mdi-brush",
    replaces: ["Canva (editor)", "Adobe Express"],
    license: "Open source (MIT)",
    platforms: ["Web (browser)"],
    officialUrl: "https://doory.art",
    docsUrl: "https://github.com/shaongitbd/doory",
    tagline: {
      id: "Editor desain open source yang tampilannya mirip Canva: poster, undangan, CV, kartu nama, langsung di browser.",
      en: "An open-source design editor that feels like Canva: posters, invitations, CVs, business cards, right in the browser.",
    },
    summary: {
      id: "Doory adalah editor desain berbasis browser dengan tampilan dan alur kerja paling mirip Canva: template untuk poster, unggahan medsos, slide, undangan, CV, dan kartu nama. Open source, tanpa watermark, dan bisa dipakai tanpa daftar akun — paling nyaman bagi yang sudah terbiasa Canva.",
      en: "Doory is a browser-based design editor with the closest look-and-feel to Canva: templates for posters, social posts, slides, invitations, CVs, and business cards. Open source, no watermarks, usable without an account — the most comfortable choice for Canva users.",
    },
    whyForResearch: {
      id: "Banyak panitia acara dan UKM membayar Canva Pro atau mengandalkan fitur gratis yang terbatas. Doory menawarkan jalan tengah yang realistis: tampilannya mirip Canva, lisensinya terbuka, dan fitur pentingnya tidak dipaywall. Hasil desain langsung jadi tanpa langganan.",
      en: "Many event committees and student organizations pay for Canva Pro or lean on limited free features. Doory offers a realistic middle path: Canva's familiar look, an open license, and no paywalled essentials. Designs finish without subscriptions.",
    },
    features: [
      { id: "Template poster, slide, undangan, CV, kartu nama", en: "Templates for posters, slides, invitations, CVs, business cards" },
      { id: "Tanpa watermark dan tanpa paywall fitur inti", en: "No watermarks and no paywalled core features" },
      { id: "Bisa dipakai tanpa daftar akun", en: "Usable without creating an account" },
      { id: "Editor drag-and-drop serupa Canva", en: "Canva-like drag-and-drop editor" },
    ],
    migrationTips: {
      id: "Desain Canva diekspor sebagai PNG/SVG lalu diunggah sebagai aset di Doory. Untuk desain baru, mulai dari template Doory — alur kerjanya hampir identik dengan Canva sehingga adaptasi cepat.",
      en: "Canva designs export as PNG/SVG then upload as assets in Doory. For new designs, start from Doory templates — the workflow is nearly identical to Canva, so adaptation is quick.",
    },
    costComparison: {
      commercial: "Canva Pro ≈ Rp 800.000/tahun",
      foss: "Gratis selamanya, tanpa watermark",
    },
    install: {
      windows: {
        download: "https://doory.art",
        steps: [
          "Tanpa instalasi: buka doory.art di browser dan langsung mulai mendesain.",
          "Pilih template (poster, undangan, CV) atau mulai dari kanvas kosong.",
          "Ekspor desain ke PNG/PDF dari menu ekspor.",
        ],
        verify: "Editor terbuka dan desain dapat diekspor tanpa watermark maupun login.",
        warning: "Sebagai proyek open source yang masih berkembang, fitur bisa berubah; untuk desain penting, ekspor secara berkala.",
      },
      macos: {
        download: "https://doory.art",
        steps: [
          "Buka doory.art di Safari/Chrome — sama seperti platform lain, tanpa instalasi.",
          "Gunakan template dan ekspor ke PNG/PDF.",
          "Kode sumber tersedia di GitHub bila ingin menjalankannya sendiri.",
        ],
        verify: "Desain diekspor dengan resolusi penuh dan tanpa watermark.",
      },
      linux: {
        download: "https://doory.art",
        steps: [
          "Akses via browser di doory.art.",
          "Self-host opsional: kloning repositori GitHub shaongitbd/doory dan jalankan sesuai dokumentasinya.",
          "Ekspor desain seperti biasa.",
        ],
        verify: "Editor berjalan mulus di browser Linux dan ekspor berhasil.",
      },
    },
    relatedSlug: ["penpot", "scribus", "excalidraw"],
  },
  {
    slug: "hycanvas",
    name: "HyCanvas",
    category: "productivity",
    type: "foss",
    logo: "/images/foss/hycanvas/app.png",
    icon: "i-mdi-palette-outline",
    replaces: ["Canva (all-in-one)", "Canva Docs/Whiteboard"],
    license: "AGPL-3.0",
    platforms: ["Web (browser / self-hosted)"],
    officialUrl: "https://hycanvas.com",
    docsUrl: "https://github.com/hyscaler/HyCanvas",
    tagline: {
      id: "Canva all-in-one versi open source: grafis, presentasi, video, whiteboard, docs & sheets dalam satu editor.",
      en: "The open-source all-in-one Canva: graphics, presentations, video, whiteboards, docs & sheets in one editor.",
    },
    summary: {
      id: "HyCanvas menggabungkan beberapa alat dalam satu editor browser: grafis medsos, poster, presentasi, video, whiteboard, docs, dan sheets — semuanya tanpa watermark dan tanpa paywall. Berbasis AGPL-3.0, tersedia langsung di web dan bisa di-self-host oleh institusi yang ingin data desainnya tetap internal.",
      en: "HyCanvas combines several tools into one browser editor: social graphics, posters, presentations, video, whiteboards, docs, and sheets — all without watermarks or paywalls. AGPL-3.0 licensed, available directly on the web and self-hostable for institutions keeping design data internal.",
    },
    whyForResearch: {
      id: "Canva menggabungkan desain + presentasi + video dalam satu langganan Pro; HyCanvas memberi cakupan yang sama secara gratis dengan lisensi terbuka. Format AGPL-3.0 juga membuatnya kandidat kuat bila fakultas/perpustakaan ingin menyediakan editor desain internal di masa depan.",
      en: "Canva bundles design + presentations + video under one Pro subscription; HyCanvas offers the same coverage free with an open license. Its AGPL-3.0 license also makes it a strong candidate should a faculty/library want an internal design editor in the future.",
    },
    features: [
      { id: "Editor all-in-one: grafis, slide, video, whiteboard, docs, sheets", en: "All-in-one editor: graphics, slides, video, whiteboard, docs, sheets" },
      { id: "AI text-to-design untuk memulai dari prompt", en: "AI text-to-design to start from a prompt" },
      { id: "Tanpa watermark, tanpa paywall fitur inti", en: "No watermarks, no paywalled core features" },
      { id: "AGPL-3.0: bisa di-self-host oleh institusi", en: "AGPL-3.0: self-hostable by institutions" },
    ],
    migrationTips: {
      id: "Desain Canva diekspor PNG/SVG lalu diunggah sebagai aset. Untuk slide dan dokumen, HyCanvas menyediakan editor setara sehingga bisa langsung mulai dari template yang ada.",
      en: "Canva designs export as PNG/SVG then upload as assets. For slides and documents, HyCanvas ships equivalent editors so you can start from its existing templates directly.",
    },
    costComparison: {
      commercial: "Canva Pro ≈ Rp 800.000/tahun (fitur video & docs terpisah)",
      foss: "Gratis selamanya, tanpa watermark",
    },
    install: {
      windows: {
        download: "https://hycanvas.com",
        steps: [
          "Buka hycanvas.com di browser dan mulai dari template atau prompt AI.",
          "Pilih jenis kanvas: grafis medsos, presentasi, video, atau dokumen.",
          "Ekspor desain/video dari menu ekspor sesuai kebutuhan.",
        ],
        verify: "Editor terbuka dengan panel alat lengkap; ekspor PNG/MP4 berjalan tanpa watermark.",
      },
      macos: {
        download: "https://hycanvas.com",
        steps: [
          "Akses hycanvas.com via Safari/Chrome — tanpa instalasi.",
          "Coba fitur AI text-to-design untuk mempercepat draf awal.",
          "Ekspor hasil ke format yang dibutuhkan (PNG/MP4/PDF).",
        ],
        verify: "Semua jenis kanvas berfungsi dan hasil ekspor bersih tanpa watermark.",
      },
      linux: {
        download: "https://hycanvas.com",
        steps: [
          "Akses via browser di hycanvas.com.",
          "Self-host opsional untuk institusi: kloning github.com/hyscaler/HyCanvas dan ikuti panduan Docker di repositori.",
          "Sesuaikan konfigurasi dan backup sesuai kebijakan infrastruktur kampus.",
        ],
        verify: "Instance self-hosted menyajikan editor lengkap di domain internal.",
        warning: "Self-host butuh resource server yang cukup; konsultasikan dengan DPSITD bila ingin dijalankan permanen.",
      },
    },
    relatedSlug: ["doory", "penpot", "cryptpad"],
  },
  {
    slug: "drawio",
    name: "draw.io (diagrams.net)",
    category: "productivity",
    type: "foss",
    logo: "/images/foss/drawio/app.png",
    icon: "i-mdi-vector-polygon",
    replaces: ["Microsoft Visio", "Lucidchart", "Creately"],
    license: "Apache-2.0",
    platforms: ["Web (browser)", "Windows", "macOS", "Linux"],
    officialUrl: "https://www.drawio.com",
    docsUrl: "https://www.drawio.com/doc/",
    tagline: {
      id: "Editor diagram paling lengkap: alur kerja, UML, jaringan, BPMN — pengganti Visio tanpa akun.",
      en: "The most complete diagram editor: flowcharts, UML, networks, BPMN — a Visio replacement with no account required.",
    },
    summary: {
      id: "draw.io (diagrams.net) adalah editor diagram open source yang setara Visio: ribuan template dan library bentuk (UML, BPMN, jaringan, AWS/Azure, ERD), impornya bahkan membaca file .vsdx Visio. Dipakai langsung di browser tanpa akun, atau via aplikasi desktop offline. File bisa disimpan di mana saja, komputer sendiri, Google Drive, atau Nextcloud.",
      en: "draw.io (diagrams.net) is an open-source diagram editor on par with Visio: thousands of templates and shape libraries (UML, BPMN, networks, AWS/Azure, ERD), and its import even reads Visio .vsdx files. Used directly in the browser with no account, or via the offline desktop app. Files save anywhere: your own computer, Google Drive, or Nextcloud.",
    },
    whyForResearch: {
      id: "Diagram metodologi dan alur sistem skripsi sering dibuat di Visio, yang lisensinya mahal dan filenya terkunci format. draw.io membuka bahkan file .vsdx Visio lama, menyimpan ke format terbuka, dan bekerja offline penuh lewat aplikasi desktop: diagram berisi data riset tidak pernah meninggalkan komputer Anda.",
      en: "Thesis methodology and system-flow diagrams are often drawn in Visio, which carries expensive licenses and a locked format. draw.io even opens old Visio .vsdx files, saves to open formats, and works fully offline via the desktop app: diagrams containing research data never leave your computer.",
    },
    features: [
      { id: "Ribuan template: UML, BPMN, ERD, jaringan, AWS/Azure", en: "Thousands of templates: UML, BPMN, ERD, networks, AWS/Azure" },
      { id: "Impor file Visio (.vsdx), Lucidchart, Gliffy", en: "Imports Visio (.vsdx), Lucidchart, and Gliffy files" },
      { id: "Simpan lokal / Google Drive / OneDrive / Nextcloud", en: "Save local / Google Drive / OneDrive / Nextcloud" },
      { id: "Aplikasi desktop offline untuk Windows/macOS/Linux", en: "Offline desktop app for Windows/macOS/Linux" },
      { id: "Tanpa akun, tanpa tracking, ekspor PNG/SVG/PDF", en: "No account, no tracking, PNG/SVG/PDF export" },
    ],
    migrationTips: {
      id: "File Visio (.vsdx) dibuka langsung via File → Open. Untuk diagram Miro/Lucidchart, ekspor sebagai gambar atau gunakan fitur impor masing-masing. Diagram Excalidraw dapat diekspor SVG lalu diimpor ke draw.io bila perlu notasi formal (UML/BPMN).",
      en: "Visio (.vsdx) files open directly via File → Open. For Miro/Lucidchart diagrams, export as images or use their import features. Excalidraw diagrams can export SVG then import into draw.io when formal notation (UML/BPMN) is needed.",
    },
    costComparison: {
      commercial: "Microsoft Visio Plan 2 ≈ Rp 250.000/bulan; Lucidchart Pro ≈ Rp 150.000/bulan",
      foss: "Gratis selamanya, tanpa akun",
    },
    install: {
      windows: {
        download: "https://github.com/jgraph/drawio-desktop/releases",
        steps: [
          "Unduh <code>draw.io-x64-windows-installer.exe</code> dari halaman Releases GitHub (atau versi .msi yang tidak butuh hak admin).",
          "Jalankan installer: Next → Install → Finish.",
          "Buka draw.io; pilih 'Create New Diagram' dan mulai dari template yang sesuai.",
        ],
        verify: "Diagram baru terbuka offline (matikan internet) dan tetap bisa diedit serta diekspor ke PNG/PDF.",
        warning: "Unduh hanya dari GitHub Releases resmi jgraph/drawio-desktop. Untuk laptop tanpa hak admin, gunakan versi .msi atau .zip portable.",
      },
      macos: {
        download: "https://github.com/jgraph/drawio-desktop/releases",
        steps: [
          "Unduh <code>.dmg</code> universal dari Releases dan seret ke Applications.",
          "Buka draw.io; butuh macOS 13 (Ventura) atau lebih baru untuk versi terbaru.",
          "Pilih penyimpanan file saat save: lokal, iCloud, atau Drive.",
        ],
        verify: "Editor berjalan offline penuh dan template diagram tersedia tanpa login.",
      },
      linux: {
        download: "https://github.com/jgraph/drawio-desktop/releases",
        steps: [
          "Unduh <code>.deb</code>, <code>.rpm</code>, atau <code>.AppImage</code> dari Releases.",
          "Deb: <code>sudo apt install ./drawio-amd64-*.deb</code>. AppImage: <code>chmod +x</code> lalu jalankan.",
          "Alternatif web: app.diagrams.net langsung di browser (fitur sama, tersimpan di Drive/lokal).",
        ],
        verify: "Diagram offline tersimpan sebagai .drawio (XML terbuka) dan diekspor ke PNG dengan benar.",
      },
    },
    relatedSlug: ["excalidraw", "penpot", "obsidian"],
  },
  {
    slug: "gephi",
    name: "Gephi",
    category: "bi",
    type: "foss",
    logo: "/images/foss/gephi/app.png",
    icon: "i-mdi-graph-outline",
    replaces: ["Gephi Lite (online)", "UCINET", "Pajek", "NodeXL"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://gephi.org",
    docsUrl: "https://gephi.org/users/",
    tagline: {
      id: "Analisis & visualisasi jaringan: 'Photoshop untuk graf' yang dikutip 10.000+ publikasi ilmiah.",
      en: "Network analysis & visualization: 'Photoshop for graphs', cited in 10,000+ scholarly publications.",
    },
    summary: {
      id: "Gephi adalah platform analisis jaringan open source untuk mengeksplorasi data yang saling terhubung: jejaring sosial, bibliometrika (situsasi antar paper), epidemiologi, hingga biologi. Algoritma layout, deteksi komunitas, dan metrik sentralitas bawaan; menangani jaringan hingga satu juta node. Standar de-facto riset jaringan di dunia akademik.",
      en: "Gephi is an open-source network analysis platform for exploring connected data: social networks, bibliometrics (citation networks), epidemiology, and biology. Built-in layout algorithms, community detection, and centrality metrics; handles networks up to one million nodes. The de-facto standard for network research in academia.",
    },
    whyForResearch: {
      id: "Analisis jaringan yang dulu butuh UCINET/Pajek berlisensi kini gratis dengan Gephi — dan ini bukan alternatif kelas dua: makalah Gephi sendiri dikutip lebih dari 10.000 publikasi peer-review. Untuk skripsi bibliometrika, analisis jejaring sosial, atau studi jaringan bidang apa pun, output visualnya siap publikasi (SVG/PDF vektor).",
      en: "Network analysis that once required licensed UCINET/Pajek is now free with Gephi — and it's not a second-class option: the Gephi paper itself has been cited in over 10,000 peer-reviewed publications. For bibliometric theses, social network analysis, or network studies in any field, its visual output is publication-ready (vector SVG/PDF).",
    },
    features: [
      { id: "Visualisasi real-time jaringan hingga 1 juta node (OpenGL)", en: "Real-time visualization of networks up to 1M nodes (OpenGL)" },
      { id: "Metrik SNA: betweenness, closeness, PageRank, modularity", en: "SNA metrics: betweenness, closeness, PageRank, modularity" },
      { id: "Layout algorithms: ForceAtlas2, Fruchterman-Reingold", en: "Layout algorithms: ForceAtlas2, Fruchterman-Reingold" },
      { id: "Impor CSV, spreadsheet, dan database langsung", en: "Direct CSV, spreadsheet, and database import" },
      { id: "Ekspor SVG/PDF/PNG siap-publikasi", en: "Publication-ready SVG/PDF/PNG export" },
    ],
    migrationTips: {
      id: "Data UCINET (.##h/.##d) atau Pajek (.net) dapat diimpor langsung. Untuk data Excel, siapkan dua sheet (nodes dan edges) lalu gunakan Spreadsheet Import Wizard — alur paling mudah untuk pemula.",
      en: "UCINET (.##h/.##d) and Pajek (.net) files import directly. For Excel data, prepare two sheets (nodes and edges) then use the Spreadsheet Import Wizard — the easiest path for beginners.",
    },
    costComparison: {
      commercial: "UCINET ≈ Rp 5 juta (perpetual); socNetV Pro & sejenisnya berbayar",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://gephi.org/users/download/",
        steps: [
          "Unduh installer Windows dari gephi.org (butuh Java 11+ — diunduh otomatis bila belum ada).",
          "Jalankan installer: Next → Install → Finish.",
          "Buka Gephi; mulai dari dataset contoh (File → Open Sample) sebelum memakai data sendiri.",
        ],
        verify: "Sample network terbuka dan layout ForceAtlas2 berjalan saat tombolnya ditekan.",
        warning: "Gephi berjalan di Java — bila terjadi error memori pada jaringan besar, tambahkan opsi -Xmx di file konfigurasi (lihat FAQ).",
      },
      macos: {
        download: "https://gephi.org/users/download/",
        steps: [
          "Unduh <code>.dmg</code> (Apple Silicon & Intel tersedia) dan seret ke Applications.",
          "Butuh Java — bila belum terpasang, macOS menawarkan unduhan saat pertama dibuka.",
          "Muat dataset contoh untuk eksplorasi awal.",
        ],
        verify: "Visualisasi jaringan berjalan mulus dan metrik dihitung di panel Statistics.",
      },
      linux: {
        download: "https://gephi.org/users/download/",
        steps: [
          "Unduh installer Linux dari gephi.org, atau via Snap (<code>snap install gephi</code>) dan Flathub.",
          "Pastikan Java 11+ terpasang: <code>sudo apt install default-jre</code>.",
          "Jalankan Gephi dan muat dataset contoh.",
        ],
        verify: "Gephi terbuka dan merender jaringan contoh dengan OpenGL.",
      },
    },
    relatedSlug: ["knime", "orange", "drawio"],
  },
  {
    slug: "penpot",
    name: "Penpot",
    category: "productivity",
    type: "self-hosted",
    logo: "/images/foss/penpot/app.png",
    icon: "i-mdi-vector-square",
    replaces: ["Canva (kolaborasi)", "Figma", "Adobe XD", "Trello (kanban)"],
    license: "MPL-2.0",
    platforms: ["Web (cloud gratis / self-hosted)"],
    officialUrl: "https://penpot.app",
    docsUrl: "https://help.penpot.app",
    tagline: {
      id: "Desain grafis kolaboratif berbasis web yang FOSS penuh: Canva/Figma tanpa fitur paywall.",
      en: "Fully FOSS web-based collaborative design: Canva/Figma without paywalls.",
    },
    summary: {
      id: "Penpot adalah alternatif Canva/Figma yang open source: mendesain poster, banner, infografik, dan UI secara kolaboratif langsung di browser. Format filenya terbuka (SVG-native), cloud resminya gratis tanpa batas ketat, dan bisa di-self-host di server sendiri bila institusi ingin data desain tetap internal.",
      en: "Penpot is an open-source Canva/Figma alternative: design posters, banners, infographics, and UI collaboratively right in the browser. Its file format is open (SVG-native), the official cloud is free without tight limits, and it can be self-hosted on your own server should an institution want design data kept internal.",
    },
    whyForResearch: {
      id: "Canva mengunci fitur terbaik di balik Pro (brand kit, ekspor transparan, resize) dan menyimpan semua desain di cloud mereka. Penpot memberi kolaborasi real-time yang sama dengan format terbuka: desain milik Anda, bisa diekspor SVG/PDF penuh, dan bila institusi memilih self-hosting, seluruh data desain tetap di server sendiri.",
      en: "Canva locks its best features behind Pro (brand kit, transparent export, resize) and stores all designs in their cloud. Penpot offers the same real-time collaboration with open formats: designs belong to you, export fully to SVG/PDF, and if an institution opts for self-hosting, all design data stays on its own servers.",
    },
    features: [
      { id: "Kolaborasi real-time multi-pengguna di browser", en: "Real-time multi-user collaboration in the browser" },
      { id: "Format SVG-native: file terbuka dan portabel", en: "SVG-native format: open and portable files" },
      { id: "Komponen & design system seperti Figma", en: "Components & design systems like Figma" },
      { id: "Impor file Figma (fitur resmi)", en: "Figma file import (official feature)" },
      { id: "Self-hosted: data desain tetap di server kampus", en: "Self-hosted: design data stays on campus servers" },
    ],
    migrationTips: {
      id: "Desain Canva diekspor sebagai SVG/PNG lalu diunggah ke Penpot sebagai aset. Untuk pengguna Figma, Penpot menyediakan importer resmi — frame dan komponen dasar terbawa. Mulai proyek baru langsung di Penpot agar terbebas dari paywall.",
      en: "Canva designs export as SVG/PNG then upload to Penpot as assets. For Figma users, Penpot provides an official importer — basic frames and components carry over. Start new projects directly in Penpot to stay paywall-free.",
    },
    costComparison: {
      commercial: "Canva Pro ≈ Rp 800.000/tahun; Figma Professional ≈ Rp 250.000/bulan/editor",
      foss: "Gratis (cloud resmi) / gratis (self-hosted, tanpa batas pengguna)",
    },
    install: {
      windows: {
        download: "https://penpot.app",
        steps: [
          "Tanpa instalasi: buka penpot.app dan daftar akun gratis.",
          "Buat file desain pertama dari dashboard (pilih template poster/banner bila perlu).",
          "Undang anggota tim via tautan kolaborasi untuk mengedit bersama secara real-time.",
        ],
        verify: "Kanvas desain terbuka dan elemen bisa diseret; dua browser berbeda menampilkan sinkronisasi langsung.",
        warning: "Cloud resmi butuh koneksi internet. Untuk kebutuhan offline, rujuk panduan self-hosting Docker di help.penpot.app.",
      },
      macos: {
        download: "https://penpot.app",
        steps: [
          "Buka penpot.app di Safari/Chrome dan daftar akun gratis.",
          "Impor file Figma via menu Import bila sebelumnya pengguna Figma.",
          "Ekspor hasil desain ke SVG/PNG/PDF untuk dicetak atau dipublikasikan.",
        ],
        verify: "Desain diekspor sebagai SVG dan terbuka benar di Inkscape (bukti format terbuka).",
      },
      linux: {
        download: "https://penpot.app",
        steps: [
          "Akses via browser di penpot.app, sama seperti platform lain.",
          "Self-host untuk fakultas/perpustakaan: ikuti panduan resmi Docker di help.penpot.app (butuh Docker + ~4 GB RAM).",
          "Konfigurasikan SMTP dan backup volume untuk layanan permanen.",
        ],
        verify: "Instance self-hosted menampilkan dashboard Penpot di domain kampus dan kolaborasi berjalan normal.",
        warning: "Self-host membutuhkan pemeliharaan rutin (backup, update). Konsultasikan pemasangan dengan pustakawan/DPSITD.",
      },
    },
    relatedSlug: ["scribus", "inkscape", "cryptpad"],
  },

  // ─── Video & audio ────────────────────────────────────────────────────────
  {
    slug: "kdenlive",
    name: "Kdenlive",
    category: "video",
    type: "foss",
    logo: "/images/foss/kdenlive/app.png",
    icon: "i-mdi-movie-open-outline",
    replaces: ["Adobe Premiere Pro", "DaVinci Resolve (paid tier)", "Camtasia"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://kdenlive.org",
    docsUrl: "https://docs.kdenlive.org",
    tagline: {
      id: "Editor video non-linear lengkap: dokumentasi kegiatan, video pembelajaran, dan presentasi.",
      en: "Full non-linear video editor: event documentation, learning videos, and presentations.",
    },
    summary: {
      id: "Kdenlive menyediakan timeline multi-track, effects, transisi, subtitle, hingga proxy editing untuk laptop spesifikasi rendah. Cocok untuk video dokumentasi kegiatan kampus, konten edukasi, atau presentasi proyek yang lebih hidup daripada slide.",
      en: "Kdenlive provides multi-track timelines, effects, transitions, subtitles, and proxy editing for low-spec laptops. Fits campus event documentation, educational content, or project presentations livelier than slides.",
    },
    whyForResearch: {
      id: "Premiere Pro berlangganan dan berat; versi bajakan berisiko malware dan audit. Kdenlive gratis, legal, dan punya fitur proxy yang membuat editing lancar di laptop mahasiswa biasa, tanpa kompromi hasil akhir.",
      en: "Premiere Pro is subscription and heavy; cracked versions risk malware and audits. Kdenlive is free, legal, and its proxy feature makes editing smooth on ordinary student laptops, without compromising output.",
    },
    features: [
      { id: "Timeline multi-track dengan editing 4K", en: "Multi-track timeline with 4K editing" },
      { id: "Proxy editing untuk laptop spesifikasi rendah", en: "Proxy editing for low-spec laptops" },
      { id: "Subtitle, titling, dan effects bawaan", en: "Built-in subtitles, titling, and effects" },
      { id: "Otomatisasi subtitle via whisper (plugin)", en: "Automatic subtitling via whisper (plugin)" },
    ],
    migrationTips: {
      id: "Proyek Premiere tidak bisa diimpor langsung. Ekspor video mentah dan mulai proyek baru di Kdenlive; antarmuka timeline-nya mirip sehingga adaptasi cepat.",
      en: "Premiere projects can't be imported directly. Export raw footage and start fresh in Kdenlive; its timeline interface is similar so adaptation is quick.",
    },
    costComparison: {
      commercial: "Adobe Premiere Pro ≈ Rp 350.000/bulan",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://kdenlive.org/download/",
        steps: [
          "Buka halaman unduhan Kdenlive dan pilih 'Windows'; unduh installer <code>.exe</code> versi full (sudah membundel MLT dan ffmpeg).",
          "Jalankan installer: Next → Install → Finish.",
          "Buka Kdenlive dari Start Menu; wizard pengaturan awal meminta lokasi folder proyek — biarkan default.",
          "Buat proyek baru dan seret satu video uji ke timeline untuk mulai.",
        ],
        verify: "Kdenlive terbuka; video uji dapat diimpor dan tampil di monitor preview saat diputar di timeline.",
        warning: "Hindari installer 'minimal' kecuali Anda paham dependensi; versi full membundel semua yang dibutuhkan dan langsung jalan.",
      },
      macos: {
        download: "https://kdenlive.org/download/",
        steps: [
          "Di halaman unduhan, klik 'macOS'; file <code>.dmg</code> terunduh.",
          "Buka <code>.dmg</code> dan seret Kdenlive ke folder Applications.",
          "Buka pertama kali: klik kanan → 'Open' bila Gatekeeper memblokir.",
          "Buat proyek baru dan uji impor video pendek.",
        ],
        verify: "Kdenlive terbuka dan video uji tampil di preview timeline.",
        warning: "Build macOS Kdenlive masih dianggap kurang stabil dibanding Windows/Linux untuk proyek besar; untuk Mac pertimbangkan juga uji coba dahulu.",
      },
      linux: {
        download: "https://kdenlive.org/download/",
        steps: [
          "Opsi AppImage (versi terbaru): unduh dari situs resmi, <code>chmod +x kdenlive-*.appimage</code>, lalu jalankan langsung.",
          "Opsi Flatpak: <code>flatpak install flathub org.kde.kdenlive</code>.",
          "Opsi repositori distro: <code>sudo apt install kdenlive</code> (Debian/Ubuntu) — biasanya versi sedikit lebih lama.",
          "Buka Kdenlive dari menu aplikasi dan buat proyek uji.",
        ],
        verify: "Kdenlive terbuka; impor video dan preview berjalan tanpa galat codec.",
        warning: "Jika AppImage gagal membuka, pasang <code>libfuse2</code> (<code>sudo apt install libfuse2</code>) — AppImage membutuhkannya di Ubuntu 22.04+.",
      },
    },
    relatedSlug: ["audacity"],
  },
  {
    slug: "audacity",
    name: "Audacity",
    category: "video",
    type: "foss",
    logo: "/images/foss/audacity/app.png",
    icon: "i-mdi-microphone",
    replaces: ["Adobe Audition"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://www.audacityteam.org",
    docsUrl: "https://support.audacityteam.org",
    tagline: {
      id: "Editor audio standar dunia: bersihkan rekaman wawancara dan podcast riset.",
      en: "The world-standard audio editor: clean up research interviews and podcasts.",
    },
    summary: {
      id: "Audacity merekam dan mengedit audio multi-track: memotong, merapikan noise, mengatur level, dan mengekspor ke berbagai format. Untuk penelitian kualitatif, wawancara yang direkam bisa dibersihkan dari noise lalu diekspor untuk transkripsi.",
      en: "Audacity records and edits multi-track audio: cutting, noise reduction, leveling, and exporting to many formats. For qualitative research, recorded interviews can be denoised then exported for transcription.",
    },
    whyForResearch: {
      id: "Data wawancara adalah aset penelitian kualitatif, sehingga Audacity membantu menyelamatkan rekaman bising tanpa biaya, dan bisa dipakai bersama mahasiswa bantu tanpa masalah batasan lisensi per pengguna.",
      en: "Interview data is a qualitative research asset; Audacity helps rescue noisy recordings at no cost, and can be used with research assistants without license-seat issues.",
    },
    features: [
      { id: "Multi-track recording & editing", en: "Multi-track recording & editing" },
      { id: "Noise reduction & audio cleanup", en: "Noise reduction & audio cleanup" },
      { id: "Analisis spektrum & plot untuk riset audio", en: "Spectrum analysis & plotting for audio research" },
      { id: "Plugin Nyquist untuk pemrosesan kustom", en: "Nyquist plugins for custom processing" },
    ],
    migrationTips: {
      id: "Langsung pakai: format audio (WAV/MP3/FLAC) terbuka normal.",
      en: "Use immediately: audio formats (WAV/MP3/FLAC) open normally.",
    },
    costComparison: {
      commercial: "Adobe Audition ≈ Rp 350.000/bulan",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://www.audacityteam.org/download/",
        steps: [
          "Buka halaman unduhan Audacity dan klik unduhan untuk Windows; installer <code>.exe</code> terunduh.",
          "Jalankan installer: Next → Install → Finish.",
          "Buka Audacity dan cek device input di toolbar (mikrofon built-in biasanya terdeteksi otomatis).",
          "Untuk ekspor MP3, ikuti langkah pemasangan ffmpeg di bawah (Windows installer Audacity versi baru bisa mengunduhnya otomatis).",
        ],
        verify: "Audacity terbuka; rekam 5 detik suara (tombol Record merah) dan gelombang audio tampil.",
        warning: "Ekspor MP3 memerlukan pustaka ffmpeg. Saat pertama kali File → Export → MP3, Audacity akan menuntun mengunduh dan memasangnya otomatis — ikuti dialognya.",
      },
      macos: {
        download: "https://www.audacityteam.org/download/",
        steps: [
          "Di halaman unduhan, klik 'Download for macOS'; file <code>.dmg</code> terunduh.",
          "Buka <code>.dmg</code> dan seret Audacity ke folder Applications.",
          "Buka pertama kali: klik kanan → 'Open' bila Gatekeeper memblokir.",
          "Izinkan akses mikrofon saat macOS meminta (System Settings → Privacy & Security → Microphone).",
        ],
        verify: "Rekaman uji 5 detik menghasilkan gelombang audio di track.",
      },
      linux: {
        download: "https://www.audacityteam.org/download/",
        steps: [
          "Versi repositori Ubuntu/Debian (<code>sudo apt install audacity</code>) sering lama dan tidak mendukung ffmpeg; untuk versi terbaru gunakan Flatpak: <code>flatpak install flathub org.audacityteam.Audacity</code>.",
          "Alternatif PPA (Ubuntu): <code>sudo add-apt-repository ppa:ubuntuhandbook1/audacity &amp;&amp; sudo apt update &amp;&amp; sudo apt install audacity</code>.",
          "Buka Audacity dari menu aplikasi dan pilih device input mikrofon.",
        ],
        verify: "Rekaman uji menghasilkan gelombang audio dan File → Export menawarkan format MP3/WAV.",
        warning: "ffmpeg dibutuhkan untuk ekspor MP3 di versi repositori; Flatpak sudah membundel dukungan ffmpeg sehingga lebih praktis.",
      },
    },
    relatedSlug: ["kdenlive", "qualcoder"],
  },

  // ─── Productivity & focus ─────────────────────────────────────────────────
  {
    slug: "anki",
    name: "Anki",
    category: "productivity",
    type: "foss",
    logo: "/images/foss/anki/app.png",
    icon: "i-mdi-cards-outline",
    replaces: ["Quizlet Plus", "Brainscape"],
    license: "AGPL-3.0",
    platforms: ["Windows", "macOS", "Linux", "Android", "iOS/Web"],
    officialUrl: "https://apps.ankiweb.net",
    docsUrl: "https://docs.ankiweb.net",
    tagline: {
      id: "Kartu hafalan dengan algoritma pengulangan berjarak: menghafal lebih sedikit, mengingat lebih lama.",
      en: "Spaced-repetition flashcards: memorize less, remember longer.",
    },
    summary: {
      id: "Anki menampilkan kartu tepat sebelum Anda lupa, sehingga hafalan material (kosakata bahasa, anatomi, farmakologi, hukum) jauh lebih efisien daripada membaca ulang. Desktop dan Android sepenuhnya gratis; deck jutaan kartu buatan komunitas tersedia untuk diunduh.",
      en: "Anki shows cards right before you would forget them, making memorization (language vocabulary, anatomy, pharmacology, law) far more efficient than rereading. Desktop and Android are fully free; millions of community-made decks are available for download.",
    },
    whyForResearch: {
      id: "Mahasiswa kedokteran, keperawatan, farmasi, dan bahasa menghabiskan puluhan juta rupiah untuk aplikasi hafalan berlangganan, padahal metode pengulangan berjarak (spaced repetition) yang sama tersedia gratis di Anki. Sinkronisasi antar perangkat gratis melalui AnkiWeb.",
      en: "Medical, nursing, pharmacy, and language students spend tens of millions of rupiah on subscription flashcard apps, yet the same spaced-repetition method is available free in Anki. Syncing across devices is free via AnkiWeb.",
    },
    features: [
      { id: "Algoritma spaced repetition (FSRS) yang terus diperbarui", en: "Continuously updated spaced-repetition algorithm (FSRS)" },
      { id: "Mendukung gambar, audio, dan rumus LaTeX pada kartu", en: "Cards support images, audio, and LaTeX formulas" },
      { id: "Jutaan deck komunitas: anatomi, farmakologi, bahasa, dan lainnya", en: "Millions of community decks: anatomy, pharmacology, languages, and more" },
      { id: "AnkiDroid gratis untuk Android; iOS via AnkiMobile (berbayar, opsional)", en: "Free AnkiDroid for Android; iOS via AnkiMobile (paid, optional)" },
      { id: "Sinkronisasi gratis via AnkiWeb", en: "Free sync via AnkiWeb" },
    ],
    migrationTips: {
      id: "Deck Quizlet dapat diekspor sebagai teks lalu diimpor ke Anki (File → Import). Format kolom depan-belakang Anki sederhana, konversi biasanya langsung jalan.",
      en: "Quizlet decks can be exported as text then imported into Anki (File → Import). Anki's front-back column format is simple, so conversion usually works directly.",
    },
    costComparison: {
      commercial: "Quizlet Plus ≈ Rp 400.000/tahun; Brainscape Pro ≈ Rp 1.200.000/tahun",
      foss: "Gratis selamanya (desktop, Android, sinkronisasi)",
    },
    install: {
      windows: {
        download: "https://apps.ankiweb.net",
        steps: [
          "Unduh installer <code>.exe</code> dari halaman resmi dan jalankan.",
          "Klik Next → Install → Finish; biarkan opsi default.",
          "Buat akun AnkiWeb gratis (untuk sinkronisasi) lalu login di aplikasi.",
        ],
        verify: "Anki terbuka dan menampilkan koleksi kosong 'Default'. Kartu pertama bisa dibuat lewat menu Create Deck.",
        warning: "Di Windows, Anki kadang salah dihapus antivirus karena heuristik; pastikan mengunduh hanya dari apps.ankiweb.net.",
      },
      macos: {
        download: "https://apps.ankiweb.net",
        steps: [
          "Unduh <code>.dmg</code> (pilih Apple Silicon atau Intel) dan seret ke Applications.",
          "Buka Anki; bila Gatekeeper menolak, klik kanan → Open.",
          "Login AnkiWeb untuk sinkronisasi.",
        ],
        verify: "Deck list terbuka dan sinkronisasi AnkiWeb berjalan (ikon bulat di kanan atas).",
      },
      linux: {
        download: "https://apps.ankiweb.net",
        steps: [
          "Repositori distro sering usang; pakai paket resmi: <code>sudo apt install anki</code> (Debian/Ubuntu) atau unduh <code>.tar.gz</code> resmi.",
          "Alternatif: <code>flatpak install anki</code> dari Flathub.",
          "Login AnkiWeb untuk sinkronisasi antar perangkat.",
        ],
        verify: "Jalankan <code>anki --version</code>; versi 23.x atau lebih baru berarti baik.",
        warning: "Versi lama di repositori Ubuntu (2.1.x) tidak mendukung deck modern; gunakan Flatpak atau unduhan resmi bila versi repositori terlalu tua.",
      },
    },
    relatedSlug: ["obsidian", "logseq"],
  },
  {
    slug: "excalidraw",
    name: "Excalidraw",
    category: "productivity",
    type: "foss",
    logo: "/images/foss/excalidraw/app.png",
    icon: "i-mdi-drawing",
    replaces: ["Miro", "Microsoft Whiteboard", "Microsoft Visio", "draw.io Premium"],
    license: "MIT",
    platforms: ["Web (gratis)", "Windows", "macOS", "Linux", "VS Code"],
    officialUrl: "https://excalidraw.com",
    docsUrl: "https://docs.excalidraw.com",
    tagline: {
      id: "Papan sketsa bergaya tangan: diagram alir, skema, dan ilustrasi konsep dalam hitungan menit.",
      en: "Hand-drawn-style whiteboard: flowcharts, schematics, and concept sketches in minutes.",
    },
    summary: {
      id: "Excalidraw adalah whiteboard virtual dengan gaya sketsa tangan yang memudahkan membuat diagram alir metodologi, peta konsep, dan skema arsitektur. Dipakai langsung di browser tanpa akun; file tersimpan lokal atau terintegrasi dengan ekstensi VS Code.",
      en: "Excalidraw is a virtual whiteboard with a hand-drawn style that makes methodology flowcharts, concept maps, and architecture schematics easy. Used directly in the browser without an account; files stay local or link to a VS Code extension.",
    },
    whyForResearch: {
      id: "Diagram metodologi skripsi sering dibuat terburu-buru di Word dan hasilnya kaku. Gaya sketsa Excalidraw justru ramah dibaca dan bisa diekspor PNG/SVG beresolusi tinggi untuk dimasukkan ke laporan. Tanpa akun, tanpa batas papan, tanpa biaya.",
      en: "Thesis methodology diagrams are often rushed in Word and end up rigid. Excalidraw's sketch style is friendlier to read and exports high-resolution PNG/SVG for reports. No account, no board limits, no cost.",
    },
    features: [
      { id: "Gaya sketsa tangan yang ramah dan konsisten", en: "Friendly, consistent hand-drawn style" },
      { id: "Pustaka bentuk komunitas (arsitektur, UX, jaringan)", en: "Community shape libraries (architecture, UX, networks)" },
      { id: "Ekspor PNG, SVG, dan salin-ke-clipboard", en: "PNG, SVG export, and copy-to-clipboard" },
      { id: "Kolaborasi live via tautan (opsional, terenkripsi)", en: "Live collaboration via link (optional, encrypted)" },
      { id: "Mode AI text-to-diagram (opsional)", en: "Optional AI text-to-diagram mode" },
    ],
    migrationTips: {
      id: "File Miro dapat diekspor sebagai gambar; untuk diagram baru langsung mulai di Excalidraw. Diagram draw.io (.drawio) tidak bisa diimpor langsung, tetapi salin-tempel gambar per objek biasanya cukup.",
      en: "Miro files can be exported as images; for new diagrams start directly in Excalidraw. draw.io (.drawio) files cannot be imported directly, but per-object copy-paste usually suffices.",
    },
    costComparison: {
      commercial: "Miro Business ≈ Rp 300.000/bulan/pengguna",
      foss: "Gratis selamanya (browser & VS Code)",
    },
    install: {
      windows: {
        download: "https://excalidraw.com",
        steps: [
          "Tanpa instalasi: buka excalidraw.com di browser dan langsung mulai menggambar.",
          "File .excalidraw tersimpan otomatis di browser; gunakan menu File → Save as image untuk ekspor PNG/SVG.",
          "Untuk integrasi VS Code: pasang ekstensi 'Excalidraw' dari marketplace VS Code.",
        ],
        verify: "Kanvas kosong terbuka dan Anda bisa menggambar kotak tanpa login.",
        warning: "Papan tersimpan di penyimpanan browser; jangan hapus data situs bila belum diekspor. Gunakan Save to file secara berkala.",
      },
      macos: {
        download: "https://excalidraw.com",
        steps: [
          "Buka excalidraw.com di Safari/Chrome: langsung bisa dipakai tanpa akun.",
          "Ekspor diagram via File → Save as image (PNG/SVG).",
          "Pengguna Obsidian dapat memasang plugin komunitas 'Obsidian Excalidraw' untuk integrasi catatan.",
        ],
        verify: "Diagram dapat diekspor sebagai PNG beresolusi penuh.",
      },
      linux: {
        download: "https://excalidraw.com",
        steps: [
          "Paling praktis via browser di excalidraw.com.",
          "Pengguna VS Code: ekstensi Excalidraw menyimpan diagram sebagai file di repo.",
          "Untuk offline penuh: unduh rilis desktop dari GitHub (excalidraw/excalidraw releases) atau pakai Obsidian plugin.",
        ],
        verify: "Kanvas responsif dan ekspor PNG menghasilkan gambar tajam.",
      },
    },
    relatedSlug: ["obsidian", "inkscape", "penpot"],
  },
  {
    slug: "logseq",
    name: "Logseq",
    category: "productivity",
    type: "foss",
    logo: "/images/foss/logseq/app.png",
    icon: "i-mdi-format-list-bulleted",
    replaces: ["Roam Research", "Workflowy", "Notion (outliner)"],
    license: "AGPL-3.0",
    platforms: ["Windows", "macOS", "Linux", "Mobile"],
    officialUrl: "https://logseq.com",
    docsUrl: "https://docs.logseq.com",
    tagline: {
      id: "Outliner pengetahuan berbasis Markdown: catatan, tugas, dan riset dalam satu graf.",
      en: "Markdown knowledge outliner: notes, tasks, and research in one graph.",
    },
    summary: {
      id: "Logseq mengorganisir catatan sebagai outline (blok-blok bertingkat) yang saling terhubung lewat tautan dan tag. Semua data berupa file Markdown/Org biasa di komputer Anda, mendukung penelusuran cepat, kalender jurnal harian, dan kueri.",
      en: "Logseq organizes notes as an outline (nested blocks) connected by links and tags. All data is plain Markdown/Org files on your computer, with fast search, a daily journal, and queries.",
    },
    whyForResearch: {
      id: "Roam Research berlangganan ± Rp 2 juta/tahun untuk fitur yang bisa didapat Logseq gratis. Bagi peneliti yang berpikir dengan outline (review pustaka per tema, daftar bacaan per sumber), Logseq menyediakan struktur yang sama tanpa biaya dan datanya tetap di file lokal.",
      en: "Roam Research costs around Rp 2 million/year for features Logseq gives free. For researchers who think in outlines (literature reviews per theme, reading lists per source), Logseq offers the same structure at no cost with local files.",
    },
    features: [
      { id: "Outliner blok dengan tautan [[bi-directional]]", en: "Block outliner with [[bi-directional]] links" },
      { id: "Jurnal harian untuk log penelitian", en: "Daily journal for research logs" },
      { id: "Query & embedded blocks untuk matriks bacaan", en: "Queries & embedded blocks for reading matrices" },
      { id: "Flashcard bawaan (SRS sederhana)", en: "Built-in flashcards (simple SRS)" },
      { id: "File Markdown/Org lokal, portabel", en: "Local Markdown/Org files, portable" },
    ],
    migrationTips: {
      id: "Catatan Notion/Obsidian Markdown dapat dibuka langsung sebagai graph Logseq. Struktur folder sama: pages/ dan journals/.",
      en: "Notion/Obsidian Markdown notes open directly as a Logseq graph. Folder structure is the same: pages/ and journals/.",
    },
    costComparison: {
      commercial: "Roam Research ≈ Rp 2.000.000/tahun",
      foss: "Gratis selamanya (sinkronisasi via iCloud/OneDrive/Syncthing)",
    },
    install: {
      windows: {
        download: "https://logseq.com/downloads",
        steps: [
          "Unduh installer <code>.exe</code> dari halaman downloads dan jalankan.",
          "Buka Logseq; pilih folder kosong sebagai lokasi graph pertama Anda.",
          "Orientasi singkat: Enter membuat blok baru, [[kata]] membuat tautan, / memanggil perintah.",
        ],
        verify: "Graph terbuka dengan JOURNAL hari ini dan blok pertama bisa diketik.",
        warning: "Simpan graph di folder yang disinkronkan (OneDrive/iCloud) bila ingin akses lintas perangkat tanpa layanan berbayar.",
      },
      macos: {
        download: "https://logseq.com/downloads",
        steps: [
          "Unduh <code>.dmg</code> (Apple Silicon/Intel) dan seret ke Applications.",
          "Buka Logseq, pilih folder graph, mulai menulis.",
          "Sinkronisasi: letakkan graph di folder iCloud Drive untuk akses mobile via Files.",
        ],
        verify: "Jurnal hari ini terbuka; blok bisa ditulis dan ditautkan [[antar halaman]].",
      },
      linux: {
        download: "https://logseq.com/downloads",
        steps: [
          "Unduh <code>.AppImage</code> resmi, beri izin eksekusi: <code>chmod +x Logseq-*.AppImage</code>.",
          "Jalankan langsung, atau integrasikan dengan AppImageLauncher.",
          "Alternatif: <code>flatpak install com.logseq.Logseq</code>.",
        ],
        verify: "Logseq terbuka dan graph baru dapat dibuat di folder pilihan Anda.",
      },
    },
    relatedSlug: ["obsidian", "joplin", "zettlr"],
  },
  {
    slug: "zettlr",
    name: "Zettlr",
    category: "productivity",
    type: "foss",
    logo: "/images/foss/zettlr/app.png",
    icon: "i-mdi-text-long",
    replaces: ["Scrivener", "Ulysses", "Notion (writing)"],
    license: "GPL-3.0",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://zettlr.com",
    docsUrl: "https://docs.zettlr.com",
    tagline: {
      id: "Editor penulisan akademik: Markdown + Pandoc + Zotero, dirancang khusus untuk peneliti.",
      en: "Academic writing editor: Markdown + Pandoc + Zotero, designed for researchers.",
    },
    summary: {
      id: "Zettlr adalah editor Markdown yang memahami kebutuhan akademik: integrasi Zotero untuk sitasi, ekspor Pandoc ke Word/PDF/LaTeX, manajemen proyek per-bab, word target, dan penulisan distraction-free. Satu aplikasi untuk menulis skripsi dari awal hingga format akhir.",
      en: "Zettlr is a Markdown editor that understands academic needs: Zotero integration for citations, Pandoc export to Word/PDF/LaTeX, per-chapter project management, word targets, and distraction-free writing. One app to write a thesis from draft to final format.",
    },
    whyForResearch: {
      id: "Scrivener berbayar dan Word tidak memahami alur riset. Zettlr gratis, open source, dan memotong kebutuhan aplikasi terpisah: tulis di Markdown, kelola referensi via Zotero, ekspor ke format apa pun via Pandoc. Lokal, cepat, tanpa langganan.",
      en: "Scrivener is paid and Word doesn't understand research workflows. Zettlr is free, open source, and removes the need for separate apps: write in Markdown, manage references via Zotero, export to any format via Pandoc. Local, fast, no subscriptions.",
    },
    features: [
      { id: "Integrasi Zotero & CSL untuk sitasi otomatis", en: "Zotero & CSL integration for automatic citations" },
      { id: "Ekspor Pandoc: Word, PDF, LaTeX, HTML, dan lainnya", en: "Pandoc export: Word, PDF, LaTeX, HTML, and more" },
      { id: "Proyek per-bab dengan target kata", en: "Per-chapter projects with word targets" },
      { id: "Zettelkasten: tautan [[catatan]] dan ID otomatis", en: "Zettelkasten: [[note]] links and automatic IDs" },
      { id: "Mode distraction-free dengan statistik tulisan", en: "Distraction-free mode with writing statistics" },
    ],
    migrationTips: {
      id: "File Markdown dari Obsidian bisa dibuka langsung sebagai workspace Zettlr. Untuk menulis ulang dari Word, salin-tempel per bab lalu rapikan; ekspor Pandoc menjaga format heading.",
      en: "Markdown files from Obsidian open directly as a Zettlr workspace. When rewriting from Word, copy-paste per chapter and tidy up; Pandoc export preserves heading formats.",
    },
    costComparison: {
      commercial: "Scrivener ≈ Rp 900.000 (perpetual); Ulysses ≈ Rp 700.000/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://zettlr.com/download",
        steps: [
          "Unduh installer <code>.exe</code> dan jalankan (Next → Install → Finish).",
          "Buka Zettlr, pilih folder kerja (misal Documents/Skripsi) sebagai workspace.",
          "Opsional: instal Pandoc (zettlr menyodorkan tautannya bila belum ada) untuk ekspor Word/PDF.",
          "Hubungkan Zotero: Settings → Citations → aktifkan API Zotero (port 23119).",
        ],
        verify: "Tulis tes '## Bab 1' lalu ekspor ke docx via File → Export; file Word terbentuk.",
        warning: "Ekspor PDF butuh LaTeX (MiKTeX/TeX Live) terpasang bila ingin hasil PDF; tanpa LaTeX gunakan ekspor docx/html.",
      },
      macos: {
        download: "https://zettlr.com/download",
        steps: [
          "Unduh <code>.dmg</code> (Apple Silicon/Intel), seret ke Applications.",
          "Pilih workspace, tulis di Markdown.",
          "Pasang Pandoc via Homebrew (<code>brew install pandoc</code>) untuk ekspor lanjutan.",
          "Sambungkan Zotero di Settings → Citations.",
        ],
        verify: "Ekspor ke docx/pdf menghasilkan file dengan heading terformat.",
      },
      linux: {
        download: "https://zettlr.com/download",
        steps: [
          "Unduh <code>.deb</code> (Debian/Ubuntu) atau <code>.rpm</code> (Fedora/openSUSE) dari situs resmi.",
          "Instal: <code>sudo apt install ./Zettlr-*.deb</code>.",
          "Instal Pandoc via repositori: <code>sudo apt install pandoc</code>.",
          "Hubungkan Zotero (Settings → Citations) bila memakai Zotero 6/7 lokal.",
        ],
        verify: "Ekspor Pandoc bekerja; heading terbentuk di file docx hasil ekspor.",
      },
    },
    relatedSlug: ["latex-texstudio", "zotero", "obsidian"],
  },
  {
    slug: "pomatez",
    name: "Pomatez",
    category: "productivity",
    type: "foss",
    logo: "/images/foss/pomatez/app.png",
    icon: "i-mdi-timer-outline",
    replaces: ["Forest (paid)", "Focus To-Do", "Pomofocus Pro"],
    license: "MIT",
    platforms: ["Windows", "macOS", "Linux"],
    officialUrl: "https://roldanjr.github.io/pomatez/",
    docsUrl: "https://github.com/roldanjr/pomatez/wiki",
    tagline: {
      id: "Timer pomodoro desktop yang ringan: sesi fokus dan istirahat terjadwal otomatis.",
      en: "A light desktop pomodoro timer: automatic focus and break sessions.",
    },
    summary: {
      id: "Pomatez menerapkan teknik pomodoro (25 menit fokus, 5 menit istirahat) dengan timer yang hidup di tray, notifikasi, penghitung sesi, daftar tugas sederhana, dan mode 'always on top'. Ringan dan berjalan offline.",
      en: "Pomatez implements the pomodoro technique (25-minute focus, 5-minute break) with a tray-resident timer, notifications, session counters, a simple task list, and an 'always on top' mode. Light and fully offline.",
    },
    whyForResearch: {
      id: "Aplikasi fokus populer memakai model langganan atau token game (Forest). Pomatez memberi struktur sesi yang sama tanpa biaya dan tanpa distraksi ponsel, cocok untuk sesi menulis skripsi panjang.",
      en: "Popular focus apps use subscriptions or game tokens (Forest). Pomatez provides the same session structure for free, phone-distraction-free, fitting long thesis-writing sessions.",
    },
    features: [
      { id: "Preset pomodoro & custom: durasi bebas", en: "Pomodoro presets & custom durations" },
      { id: "Round counter, task list, dan statistik sederhana", en: "Round counter, task list, and simple stats" },
      { id: "Shortcut keyboard & mode always-on-top", en: "Keyboard shortcuts & always-on-top mode" },
      { id: "Tema gelap & terang", en: "Dark & light themes" },
    ],
    migrationTips: {
      id: "Tidak ada migrasi data; cukup pasang dan jalankan. Tugas dari Todoist bisa disalin sebagai daftar tugas sederhana.",
      en: "No data migration needed; install and run. Todoist tasks can be copied as a simple task list.",
    },
    costComparison: {
      commercial: "Forest Pro ≈ Rp 60.000 (sekali); Focus To-Do Premium ≈ Rp 300.000/tahun",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://github.com/roldanjr/pomatez/releases",
        steps: [
          "Unduh <code>.exe</code> installer terbaru dari halaman Releases GitHub.",
          "Jalankan dan selesaikan wizard instalasi.",
          "Pomatez berjalan di tray; klik ikon untuk membuka panel timer.",
        ],
        verify: "Timer berjalan dan notifikasi muncul tepat pada akhir sesi fokus.",
      },
      macos: {
        download: "https://github.com/roldanjr/pomatez/releases",
        steps: [
          "Unduh <code>.dmg</code> dari Releases (Apple Silicon/Intel).",
          "Seret ke Applications; buka dengan klik kanan → Open bila Gatekeeper menolak.",
          "Izinkan notifikasi bila diminta macOS.",
        ],
        verify: "Timer jalan di menu bar dan notifikasi break muncul.",
      },
      linux: {
        download: "https://github.com/roldanjr/pomatez/releases",
        steps: [
          "Unduh <code>.AppImage</code> atau <code>.deb</code> dari Releases.",
          "AppImage: <code>chmod +x Pomatez-*.AppImage</code> lalu jalankan. Deb: <code>sudo apt install ./pomatez_*.deb</code>.",
          "Opsional: pin ke tray agar timer selalu terlihat.",
        ],
        verify: "Timer berjalan; notifikasi desktop muncul pada pergantian sesi.",
      },
    },
    relatedSlug: ["super-productivity", "obsidian"],
  },
  {
    slug: "super-productivity",
    name: "Super Productivity",
    category: "productivity",
    type: "foss",
    logo: "/images/foss/super-productivity/app.png",
    icon: "i-mdi-check-circle-outline",
    replaces: ["Todoist Pro", "Toggl Track", "Notion (task)"],
    license: "MIT",
    platforms: ["Windows", "macOS", "Linux", "Android", "Web"],
    officialUrl: "https://super-productivity.com",
    docsUrl: "https://github.com/johannesjo/super-productivity/wiki",
    tagline: {
      id: "To-do list + pelacak waktu + timesheet: kelola tugas riset dan lihat ke mana waktu Anda pergi.",
      en: "To-do list + time tracker + timesheet: manage research tasks and see where your time goes.",
    },
    summary: {
      id: "Super Productivity menggabungkan pengelola tugas dengan pelacak waktu: susun tugas harian, mulai timer per tugas, dan lihat ringkasan waktu per proyek. Data tersimpan lokal, sinkronisasi opsional via WebDAV/Dropbox, tersedia versi web gratis.",
      en: "Super Productivity combines task management with time tracking: plan daily tasks, run a timer per task, and see time summaries per project. Data stays local, optional sync via WebDAV/Dropbox, free web version available.",
    },
    whyForResearch: {
      id: "Todoist Pro + Toggl digabung bisa lebih dari Rp 1 juta/tahun. Super Productivity memberi keduanya sekaligus: tugas terjadwal, pelacakan waktu per proyek skripsi, dan ringkasan mingguan, semua gratis dan tanpa akun wajib.",
      en: "Todoist Pro + Toggl together can exceed Rp 1 million/year. Super Productivity delivers both: scheduled tasks, per-project thesis time tracking, and weekly summaries, all free with no mandatory account.",
    },
    features: [
      { id: "Task planner harian dengan estimasi durasi", en: "Daily task planner with duration estimates" },
      { id: "Time tracker per tugas & proyek", en: "Per-task & per-project time tracking" },
      { id: "Ringkasan timesheet & ekspor data", en: "Timesheet summaries & data export" },
      { id: "Sinkronisasi opsional (WebDAV/Dropbox)", en: "Optional sync (WebDAV/Dropbox)" },
      { id: "Integrasi GitLab/GitHub/Jira (opsional)", en: "Optional GitLab/GitHub/Jira integration" },
    ],
    migrationTips: {
      id: "Tugas Todoist dapat diekspor CSV lalu diimpor; atau salin manual sekali saja. Data Toggl tidak terimpor langsung, namun ringkasan waktu cukup dicatat ulang per proyek.",
      en: "Todoist tasks export to CSV for import; or copy manually once. Toggl data doesn't import directly, but time summaries can be re-entered per project.",
    },
    costComparison: {
      commercial: "Todoist Pro ≈ Rp 600.000/tahun; Toggl Track ≈ Rp 1.000.000/tahun",
      foss: "Gratis selamanya (sinkronisasi via layanan milik sendiri)",
    },
    install: {
      windows: {
        download: "https://super-productivity.com/download",
        steps: [
          "Unduh installer <code>.exe</code> dari situs resmi dan jalankan.",
          "Buka aplikasi; mulai dengan menambah tugas pertama di panel Today.",
          "Opsional: aktifkan sinkronisasi WebDAV/Dropbox di Settings untuk akses lintas perangkat.",
        ],
        verify: "Tugas pertama terjadwal dan timer berjalan saat tombol play ditekan.",
      },
      macos: {
        download: "https://super-productivity.com/download",
        steps: [
          "Unduh <code>.dmg</code> dan seret ke Applications.",
          "Tambah tugas dan mulai timer.",
          "Untuk akses mobile: gunakan versi web super-productivity.app di browser ponsel dengan sinkronisasi aktif.",
        ],
        verify: "Timer berjalan per tugas; ringkasan waktu terlihat di tab Focus/Planner.",
      },
      linux: {
        download: "https://super-productivity.com/download",
        steps: [
          "Pilihan paling mudah: <code>flatpak install com.superproductivity.SuperProductivity</code> atau unduh <code>.AppImage</code>.",
          "Jalankan dan tambahkan tugas pertama.",
          "Untuk penggunaan berbasis web tanpa instalasi: buka app.super-productivity.com.",
        ],
        verify: "Aplikasi terbuka dan waktu tercatat saat timer dinyalakan.",
      },
    },
    relatedSlug: ["pomatez", "logseq", "obsidian"],
  },
  {
    slug: "cryptpad",
    name: "CryptPad",
    category: "productivity",
    type: "self-hosted",
    logo: "/images/foss/cryptpad/app.png",
    icon: "i-mdi-file-document-edit-outline",
    replaces: ["Google Docs (kolaborasi)", "Notion (tim)", "Office 365 (kolaborasi)"],
    license: "AGPL-3.0",
    platforms: ["Web (cloud gratis / self-hosted)"],
    officialUrl: "https://cryptpad.fr",
    docsUrl: "https://docs.cryptpad.org",
    tagline: {
      id: "Dokumen kolaboratif terenkripsi ujung-ke-ujung: Google Docs yang menghormati privasi.",
      en: "End-to-end encrypted collaborative documents: Google Docs that respects privacy.",
    },
    summary: {
      id: "CryptPad menyediakan dokumen, spreadsheet, presentasi, kanban, dan form kolaboratif dengan enkripsi ujung-ke-ujung: server tidak bisa membaca isi dokumen. Cloud gratis 1 GB tanpa kartu kredit; bisa di-host sendiri di server fakultas.",
      en: "CryptPad provides collaborative docs, spreadsheets, presentations, kanban, and forms with end-to-end encryption: servers cannot read document contents. Free 1 GB cloud without a credit card; can be self-hosted on faculty servers.",
    },
    whyForResearch: {
      id: "Google Workspace edukasi dipantau iklan dan kebijakan datanya bisa berubah. Untuk draf skripsi yang belum dipublikasikan atau data riset sensitif, CryptPad memberi kolaborasi real-time yang sama dengan enkripsi: hanya kolaborator yang bisa membaca.",
      en: "Google Workspace for Education is ad-monitored and its data policy can change. For unpublished thesis drafts or sensitive research data, CryptPad offers the same real-time collaboration with encryption: only collaborators can read.",
    },
    features: [
      { id: "Rich text, sheet, code, kanban, form, whiteboard", en: "Rich text, sheet, code, kanban, form, whiteboard" },
      { id: "Enkripsi ujung-ke-ujung: server tak bisa membaca", en: "End-to-end encryption: servers can't read content" },
      { id: "Kolaborasi real-time dengan kontrol akses", en: "Real-time collaboration with access control" },
      { id: "1 GB gratis tanpa kartu kredit", en: "1 GB free without a credit card" },
      { id: "Self-hosting untuk kebutuhan fakultas", en: "Self-hosting for faculty needs" },
    ],
    migrationTips: {
      id: "Dokumen Google Docs diekspor ke .docx lalu diunggah ke CryptPad (drive → import). Formulir Google Forms perlu dibuat ulang di CryptPad Form karena enkripsinya berbeda.",
      en: "Google Docs export to .docx then upload to CryptPad (drive → import). Google Forms must be rebuilt in CryptPad Forms due to encryption differences.",
    },
    costComparison: {
      commercial: "Google Workspace Business ≈ Rp 100.000/bulan/pengguna",
      foss: "Gratis 1 GB (cloud resmi) / gratis (self-hosted)",
    },
    install: {
      windows: {
        download: "https://cryptpad.fr",
        steps: [
          "Tanpa instalasi: daftar akun gratis di cryptpad.fr (email opsional, hanya username & password, akun anonim didukung).",
          "Buat dokumen baru dari dashboard: pilih Rich Text untuk draf kolaboratif.",
          "Bagikan via tautan dengan hak akses (view/edit) sesuai kebutuhan tim.",
        ],
        verify: "Dokumen terbuka di dua browser berbeda dengan sinkronisasi real-time berjalan.",
        warning: "Simpan recovery key yang diberikan saat pendaftaran; akun tanpa email tidak bisa reset password tanpa kunci ini.",
      },
      macos: {
        download: "https://cryptpad.fr",
        steps: [
          "Buka cryptpad.fr dan daftar akun gratis.",
          "Gunakan aplikasi Sheet untuk data penelitian yang perlu dibagikan terbatas.",
          "Form CryptPad menggantikan Google Forms untuk survei kecil sederhana.",
        ],
        verify: "File di drive terenkripsi (ikon gembok) dan dapat diakses dari browser lain dengan login yang sama.",
      },
      linux: {
        download: "https://cryptpad.fr",
        steps: [
          "Akses via browser di cryptpad.fr, sama seperti platform lain.",
          "Self-host untuk fakultas: ikuti panduan resmi (Docker) di docs.cryptpad.org.",
          "Butuh domain + nginx + nodejs; konsultasikan pemasangan dengan pustakawan.",
        ],
        verify: "Instance self-hosted menampilkan dashboard CryptPad di domain kampus.",
      },
    },
    relatedSlug: ["onlyoffice", "metabase"],
  },

  // ─── Writing assistants ───────────────────────────────────────────────────
  {
    slug: "harper",
    name: "Harper",
    category: "writing-assist",
    type: "foss",
    logo: "/images/foss/harper/app.png",
    icon: "i-mdi-spellcheck",
    replaces: ["Grammarly Premium", "ProWritingAid"],
    license: "Apache-2.0",
    platforms: ["Windows", "macOS", "Linux", "VS Code", "Firefox/Chrome (ekstensi)"],
    officialUrl: "https://writewithharper.com",
    docsUrl: "https://github.com/Automattic/harper",
    tagline: {
      id: "Pemeriksa tata bahasa open source: Grammarly yang berjalan sepenuhnya lokal.",
      en: "The open-source grammar checker: Grammarly that runs entirely locally.",
    },
    summary: {
      id: "Harper memeriksa tata bahasa dan ejaan bahasa Inggris langsung di perangkat, tanpa mengirim tulisan ke server mana pun. Tersedia sebagai ekstensi browser, integrasi VS Code, dan library untuk developer; respons instan karena berjalan lokal.",
      en: "Harper checks English grammar and spelling entirely on-device, never sending your writing to any server. Available as a browser extension, VS Code integration, and a developer library; instant response because it runs locally.",
    },
    whyForResearch: {
      id: "Grammarly Premium langganan ± Rp 1,8 juta/tahun dan bekerja di cloud, artinya draf skripsi Anda diunggah ke server pihak ketiga. Harper menawarkan koreksi tata bahasa dasar-hingga-menengah secara gratis, offline, dan privasi penuh, cukup untuk tugas dan draf artikel.",
      en: "Grammarly Premium costs around Rp 1.8 million/year and runs in the cloud, meaning your thesis drafts are uploaded to third-party servers. Harper offers basic-to-intermediate grammar correction for free, offline, with full privacy, enough for assignments and article drafts.",
    },
    features: [
      { id: "Koreksi tata bahasa & ejaan sepenuhnya lokal (offline)", en: "Fully local (offline) grammar & spelling correction" },
      { id: "Ekstensi Firefox/Chrome dan integrasi VS Code", en: "Firefox/Chrome extensions and VS Code integration" },
      { id: "Penjelasan aturan tata bahasa pada tiap saran", en: "Grammar-rule explanations on every suggestion" },
      { id: "Library Rust/Node untuk integrasi aplikasi lain", en: "Rust/Node library for other app integrations" },
      { id: "Privasi maksimal: nol telemetri", en: "Maximal privacy: zero telemetry" },
    ],
    migrationTips: {
      id: "Tidak ada migrasi; pasang ekstensi browser dan Harper langsung bekerja di Google Docs, Overleaf, Notion, dan editor web lain. Dokumen yang sudah dipakai Grammarly tidak perlu diubah.",
      en: "No migration; install the browser extension and Harper works on Google Docs, Overleaf, Notion, and other web editors. Documents already using Grammarly need no changes.",
    },
    costComparison: {
      commercial: "Grammarly Premium ≈ Rp 1.800.000/tahun",
      foss: "Gratis selamanya, offline, tanpa telemetri",
    },
    install: {
      windows: {
        download: "https://writewithharper.com",
        steps: [
          "Pasang ekstensi browser: buka halaman Harper dan pilih Chrome atau Firefox, klik 'Add to browser'.",
          "Untuk pengembang: pasang ekstensi VS Code 'Harper' dari marketplace.",
          "Saran koreksi muncul otomatis (garis bawah) saat menulis di situs web mana pun.",
        ],
        verify: "Tulis kalimat salah di Google Docs (misal 'She dont know'); garis bawah saran muncul tanpa internet.",
        warning: "Harper saat ini fokus bahasa Inggris; untuk tulisan bahasa Indonesia gunakan LanguageTool (di halaman yang sama).",
      },
      macos: {
        download: "https://writewithharper.com",
        steps: [
          "Pasang ekstensi browser dari halaman resmi (Safari belum didukung; gunakan Chrome/Firefox).",
          "Alternatif power-user: integrasi VS Code untuk menulis Markdown skripsi.",
          "Semua pemrosesan terjadi lokal; tidak perlu login akun apa pun.",
        ],
        verify: "Saran koreksi muncul di editor web tanpa koneksi internet.",
      },
      linux: {
        download: "https://writewithharper.com",
        steps: [
          "Ekstensi Firefox/Chrome dapat dipasang seperti platform lain.",
          "Integrasi VS Code tersedia via marketplace.",
          "Developer dapat memakai crate/SDK Rust/Node untuk integrasi editor teks lain.",
        ],
        verify: "Koreksi muncul di browser dan VS Code tanpa koneksi internet aktif.",
      },
    },
    relatedSlug: ["languagetool", "zettlr", "latex-texstudio"],
  },
  {
    slug: "languagetool",
    name: "LanguageTool",
    category: "writing-assist",
    type: "foss",
    logo: "/images/foss/languagetool/app.png",
    icon: "i-mdi-alphabet-latin",
    replaces: ["Grammarly", "ProWritingAid", "Trinka AI"],
    license: "LGPL-2.1 (core) + layanan cloud premium",
    platforms: ["Windows", "macOS", "Linux", "Web", "Browser extension", "Word/LO plugin"],
    officialUrl: "https://languagetool.org",
    docsUrl: "https://languagetooler.freshdesk.com/support/home",
    tagline: {
      id: "Pemeriksa tata bahasa multibahasa (termasuk Indonesia) dengan inti open source.",
      en: "Multilingual grammar checker (including Indonesian) with an open-source core.",
    },
    summary: {
      id: "LanguageTool memeriksa tata bahasa dan ejaan dalam 30+ bahasa, termasuk bahasa Indonesia. Inti pemeriksa berbasis open source (bisa berjalan offline/self-hosted), dengan opsi cloud gratis dan langganan premium untuk koreksi gaya lanjutan.",
      en: "LanguageTool checks grammar and spelling in 30+ languages, including Indonesian. Its checking core is open source (runs offline/self-hosted), with free cloud and premium subscription options for advanced style checks.",
    },
    whyForResearch: {
      id: "Grammarly tidak mendukung bahasa Indonesia dan mahal. LanguageTool mendeteksi kesalahan ejaan Indonesia di skripsi/makalah bahasa Indonesia secara gratis, dan versi self-hosted-nya bisa dipakai fakultas tanpa biaya per pengguna.",
      en: "Grammarly doesn't support Indonesian and is expensive. LanguageTool detects Indonesian spelling errors in theses and papers for free, and its self-hosted version can serve an entire faculty without per-user fees.",
    },
    features: [
      { id: "Dukungan 30+ bahasa termasuk Indonesia & Inggris", en: "30+ language support including Indonesian & English" },
      { id: "Ekstensi browser, plugin Word/LibreOffice, dan aplikasi desktop", en: "Browser extension, Word/LibreOffice plugin, and desktop app" },
      { id: "Core open source: bisa self-hosted sepenuhnya", en: "Open-source core: fully self-hostable" },
      { id: "Premium: deteksi gaya, keterbacaan, dan kesalahan tipu", en: "Premium: style, readability, and confusable-error detection" },
      { id: "Kamus pribadi & aturan kustom", en: "Personal dictionary & custom rules" },
    ],
    migrationTips: {
      id: "Pengguna Grammarly cukup memasang ekstensi LanguageTool dan menonaktifkan Grammarly; profil kamus pribadi dapat dibangun ulang otomatis saat menulis.",
      en: "Grammarly users just install the LanguageTool extension and disable Grammarly; personal dictionaries rebuild automatically as you write.",
    },
    costComparison: {
      commercial: "Grammarly Premium ≈ Rp 1.800.000/tahun",
      foss: "Gratis (pemeriksaan dasar & self-hosted); Premium ≈ Rp 700.000/tahun bila butuh gaya lanjutan",
    },
    install: {
      windows: {
        download: "https://languagetool.org",
        steps: [
          "Pasang ekstensi browser (Chrome/Edge/Firefox) dari halaman resmi: tombol 'Add to browser'.",
          "Untuk Word: unduh plugin 'LanguageTool for Desktop' dan ikuti wizard instalasi.",
          "Pilih bahasa Indonesia di pengaturan ekstensi untuk memeriksa tulisan berbahasa Indonesia.",
        ],
        verify: "Tulis kalimat salah berbahasa Indonesia (misal 'dia pergi ke pasar kemarin dan membeli sayur mayur dan juga buah-buahan dan lain sebagainya.'); saran perbaikan muncul.",
        warning: "Mode gratis punya batas pemeriksaan per hari untuk pemeriksaan gaya lanjutan; pemeriksaan ejaan/tata bahasa dasar tidak terbatas.",
      },
      macos: {
        download: "https://languagetool.org",
        steps: [
          "Pasang ekstensi browser dari languagetool.org.",
          "Aplikasi desktop macOS tersedia untuk pemeriksaan di semua aplikasi (unduh dari situs resmi).",
          "Set bahasa ke Indonesia bila menulis skripsi berbahasa Indonesia.",
        ],
        verify: "Koreksi muncul di Safari/Chrome maupun aplikasi desktop.",
      },
      linux: {
        download: "https://languagetool.org",
        steps: [
          "Ekstensi Firefox/Chrome dipasang dari situs resmi.",
          "Self-host penuh (untuk fakultas): unduh rilis LanguageTool dari GitHub, jalankan sebagai server lokal: <code>java -jar languagetool-server.jar --port 8010</code>.",
          "Arahkan ekstensi/aplikasi ke server lokal bila ingin menghindari cloud sepenuhnya.",
        ],
        verify: "Server lokal merespons di port 8010 dan ekstensi dapat memakainya (mode offline penuh).",
        warning: "Self-host butuh Java 17+ dan RAM 2 GB untuk model bahasa besar.",
      },
    },
    relatedSlug: ["harper", "libreoffice", "zettlr"],
  },
  // ─── Academic writing ─────────────────────────────────────────────────────
  {
    slug: "latex-texstudio",
    name: "LaTeX + TeXstudio",
    category: "writing",
    type: "foss",
    logo: "/images/foss/latex-texstudio/app.png",
    icon: "i-mdi-pen",
    replaces: ["Microsoft Word (thesis workflow)", "MathType"],
    license: "LPPL (LaTeX), GPL-2.0 (TeXstudio)",
    platforms: ["Windows", "macOS", "Linux", "Web (Overleaf)"],
    officialUrl: "https://www.latex-project.org",
    docsUrl: "https://www.overleaf.com/learn",
    tagline: {
      id: "Standar penulisan ilmiah dunia: persamaan sempurna, sitasi otomatis, format jurnal instan.",
      en: "The world's scholarly writing standard: perfect equations, automatic citations, instant journal formats.",
    },
    summary: {
      id: "LaTeX menulis dokumen dengan markup: Anda fokus pada konten, sistem yang mengurus tipografi. Hasilnya: persamaan matematis rapi, penomoran otomatis, cross-reference stabil, dan format jurnal ternama (IEEE, Elsevier, Springer) tersedia sebagai template resmi. TeXstudio adalah editor lokalnya; Overleaf adalah versi online gratis.",
      en: "LaTeX writes documents with markup: you focus on content while the system handles typography. The result: clean mathematical equations, automatic numbering, stable cross-references, and official templates for major journals (IEEE, Elsevier, Springer). TeXstudio is the local editor; Overleaf is the free online version.",
    },
    whyForResearch: {
      id: "Skripsi/tesis sains dan teknik yang sarat persamaan sangat menderita di Word: penomoran dan referensi bergeser sendiri setiap revisi. LaTeX menyimpan referensi sebagai label yang tak pernah salah, dan revisi besar menjadi halus. Banyak jurnal hanya menerima LaTeX untuk bidang tertentu.",
      en: "Science and engineering theses full of equations suffer in Word; numbering and references shift on every revision. LaTeX stores references as labels that never break, and large revisions become smooth. Many journals only accept LaTeX for certain fields.",
    },
    features: [
      { id: "Persamaan matematis kelas publikasi", en: "Publication-grade mathematical equations" },
      { id: "Sitasi otomatis via BibTeX/Biblatex, pasangan Zotero", en: "Automatic citations via BibTeX/Biblatex, pairs with Zotero" },
      { id: "Template resmi IEEE, Elsevier, Springer, dan jurnal Unpad", en: "Official IEEE, Elsevier, Springer templates, and more" },
      { id: "MiKTeX/TeX Live gratis di semua platform", en: "MiKTeX/TeX Live free on all platforms" },
      { id: "Overleaf gratis untuk kolaborasi daring", en: "Free Overleaf for online collaboration" },
    ],
    migrationTips: {
      id: "Kurva belajar LaTeX nyata, jadi mulai dari Overleaf (tanpa instalasi) dengan template skripsi yang tersedia. Jika tugas akhir hanya 20 halaman tanpa persamaan, tetap di LibreOffice/Word. Panduan awal tersedia di halaman Migrasi.",
      en: "LaTeX's learning curve is real, so start from Overleaf (no installation) with available thesis templates. If your final project is 20 pages without equations, stay in LibreOffice/Word. A starter guide is on our Migration page.",
    },
    costComparison: {
      commercial: "MathType ≈ Rp 1.000.000; Word + plugin sitasi berbayar",
      foss: "Gratis selamanya",
    },
    install: {
      windows: {
        download: "https://miktex.org/download",
        steps: [
          "Langkah pertama: unduh MiKTeX dari miktex.org (installer <code>.exe</code>, distribusi LaTeX untuk Windows).",
          "Jalankan installer MiKTeX: Next → pilih 'Install missing packages on-the-fly: Yes' → Install → Finish.",
          "Langkah kedua: unduh TeXstudio dari texstudio.org (file <code>.exe</code>) dan instal: Next → Install → Finish.",
          "Buka TeXstudio; ia otomatis mendeteksi MiKTeX sebagai engine LaTeX.",
        ],
        verify: "Buat dokumen hello-world di TeXstudio (ada template bawaan: Wizard → New file dengan <code>documentclass</code>), lalu tekan F5 (Compile & View); PDF terbuka.",
        warning: "Saat kompilasi pertama, MiKTeX mengunduh paket dasar secara on-the-fly; pastikan koneksi internet aktif dan klik 'Install' pada dialog paket yang muncul.",
      },
      macos: {
        download: "https://www.tug.org/mactex/",
        steps: [
          "Unduh MacTeX dari tug.org/mactex (file <code>.pkg</code>, ±5 GB — versi 'BasicTeX' lebih kecil namun butuh instalasi paket manual).",
          "Jalankan installer <code>.pkg</code> MacTeX dan ikuti hingga selesai (membutuhkan waktu karena ukuran besar).",
          "Unduh TeXstudio dari texstudio.org (atau <code>brew install --cask texstudio</code>) dan seret ke Applications.",
          "Buka TeXstudio; MacTeX otomatis terdeteksi sebagai engine.",
        ],
        verify: "Di TeXstudio, compile dokumen hello-world dengan F5; PDF hasil tampil di viewer bawaan.",
        warning: "MacTeX berukuran besar (5 GB+); bila ruang terbatas pilih BasicTeX dan instal paket yang diperlukan via <code>tlmgr</code>.",
      },
      linux: {
        download: "https://www.tug.org/texlive/",
        steps: [
          "Debian/Ubuntu: <code>sudo apt update &amp;&amp; sudo apt install texlive-full texstudio</code> (instalasi lengkap, ±5 GB).",
          "Untuk hemat ruang: <code>sudo apt install texlive-base texlive-latex-recommended texstudio</code>, tambah <code>texlive-fonts-recommended</code> bila butuh font lebih.",
          "Buka TeXstudio dari menu aplikasi; TeX Live otomatis terdeteksi.",
        ],
        verify: "Compile dokumen uji berisi <code>documentclass{article}</code> + <code>Hello World</code> di TeXstudio dengan F5; PDF tampil.",
        warning: "texlive-full sangat besar (5 GB+); versi ringan texlive-base + texlive-latex-recommended cukup untuk dokumen skripsi standar.",
      },
    },
    relatedSlug: ["zotero", "libreoffice"],
  },
];

// Lookup helper
export const getTool = (slug) => fossTools.find((t) => t.slug === slug);
export const getToolsByCategory = (key) => fossTools.filter((t) => t.category === key);
