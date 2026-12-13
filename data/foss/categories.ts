// Kandaga FOSS Guide - Category definitions
// Each category: id/en localized name & description, MDI icon, replaces (commercial software)

export const fossCategories = [
  {
    key: "office",
    icon: "i-mdi-text-box-multiple-outline",
    name: { id: "Aplikasi Perkantoran", en: "Office Suite" },
    replaces: ["Microsoft Office", "WPS Office"],
    description: {
      id: "Pengolah kata, lembar kerja, dan presentasi untuk tugas, skripsi, dan administrasi, tanpa langganan tahunan.",
      en: "Word processing, spreadsheets, and presentations for assignments, thesis, and administration, without annual subscriptions.",
    },
  },
  {
    key: "reference",
    icon: "i-mdi-bookshelf",
    name: { id: "Manajemen Referensi", en: "Reference Management" },
    replaces: ["Mendeley", "EndNote", "Zotero (paid tiers)"],
    description: {
      id: "Mengumpulkan, mengelola, dan mensitasi ribuan referensi secara otomatis untuk penulisan ilmiah.",
      en: "Collect, organize, and cite thousands of references automatically for scholarly writing.",
    },
  },
  {
    key: "stats-quant",
    icon: "i-mdi-chart-bar",
    name: { id: "Statistika Kuantitatif", en: "Quantitative Statistics" },
    replaces: ["SPSS", "SAS", "Stata"],
    description: {
      id: "Analisis statistik deskriptif hingga inferensial: uji-t, ANOVA, regresi, dan SEM, dengan antarmuka visual tanpa coding.",
      en: "Descriptive to inferential statistical analysis: t-tests, ANOVA, regression, and SEM, with visual interfaces and no coding required.",
    },
  },
  {
    key: "qual",
    icon: "i-mdi-chat-processing-outline",
    name: { id: "Analisis Kualitatif", en: "Qualitative Analysis" },
    replaces: ["NVivo", "ATLAS.ti", "MAXQDA"],
    description: {
      id: "Koding dan analisis data kualitatif (transkrip wawancara, FGD, dan dokumen) untuk penelitian kualitatif.",
      en: "Coding and analysis of qualitative data (interview transcripts, focus groups, and documents) for qualitative research.",
    },
  },
  {
    key: "notes",
    icon: "i-mdi-notebook-outline",
    name: { id: "Catatan & Manajemen Proyek", en: "Notes & Project Management" },
    replaces: ["Notion", "Trello", "Evernote"],
    description: {
      id: "Menyusun catatan penelitian, mengelola tugas, dan membangun basis pengetahuan pribadi yang tahan lama.",
      en: "Compose research notes, manage tasks, and build a long-lasting personal knowledge base.",
    },
  },
  {
    key: "bi",
    icon: "i-mdi-chart-areaspline",
    name: { id: "Analisis Data & Visualisasi", en: "Data Analysis & Visualization" },
    replaces: ["Tableau", "Power BI", "OriginPro"],
    description: {
      id: "Visualisasi data, dashboard, dan alur kerja analitik untuk skripsi berbasis data dan laporan penelitian.",
      en: "Data visualization, dashboards, and analytics workflows for data-driven theses and research reports.",
    },
  },
  {
    key: "pdf",
    icon: "i-mdi-file-pdf-box",
    name: { id: "PDF & Dokumen", en: "PDF & Documents" },
    replaces: ["Adobe Acrobat Pro", "PDF Expert", "Smallpdf (paid)"],
    description: {
      id: "Membaca, anotasi, menggabungkan, dan memproses PDF: kebutuhan harian mahasiswa dan peneliti.",
      en: "Read, annotate, merge, and process PDFs: daily needs of students and researchers.",
    },
  },
  {
    key: "graphics",
    icon: "i-mdi-palette-outline",
    name: { id: "Desain Grafis", en: "Graphics & Design" },
    replaces: ["Adobe Photoshop", "Adobe Illustrator", "CorelDRAW"],
    description: {
      id: "Mengedit foto, membuat ilustrasi poster seminar, infografik, dan figur ilmiah untuk publikasi.",
      en: "Photo editing, seminar poster illustration, infographics, and scientific figures for publication.",
    },
  },
  {
    key: "video",
    icon: "i-mdi-movie-open-outline",
    name: { id: "Video & Audio", en: "Video & Audio" },
    replaces: ["Adobe Premiere Pro", "Adobe Audition", "Camtasia"],
    description: {
      id: "Mengedit video presentasi, dokumentasi kegiatan, dan konten edukasi, serta merekam dan merapikan audio.",
      en: "Edit presentation videos, event documentation, and educational content, plus record and clean up audio.",
    },
  },
  {
    key: "writing",
    icon: "i-mdi-pen",
    name: { id: "Penulisan Ilmiah", en: "Academic Writing" },
    replaces: ["Microsoft Word (thesis workflow)", "MathType"],
    description: {
      id: "Penulisan tugas akhir dan artikel ilmiah dengan persamaan, sitasi otomatis, dan format jurnal yang konsisten.",
      en: "Write theses and journal articles with equations, automatic citations, and consistent journal formatting.",
    },
  },
  {
    key: "productivity",
    icon: "i-mdi-timer-outline",
    name: { id: "Produktivitas & Fokus", en: "Productivity & Focus" },
    replaces: ["Anki (mobile terbatas)", "Miro", "Todoist", "Toggl", "Google Docs (kolaborasi)"],
    description: {
      id: "Belajar dengan kartu hafalan, papan sketsa diagram, pengelola tugas, dan kolaborasi dokumen untuk menunjang aktivitas akademik harian.",
      en: "Flashcard study tools, diagram whiteboards, task managers, and document collaboration for daily academic work.",
    },
  },
  {
    key: "writing-assist",
    icon: "i-mdi-spellcheck",
    name: { id: "Asisten Penulisan", en: "Writing Assistants" },
    replaces: ["Grammarly Premium", "QuillBot", "Hemingway Editor (paid)"],
    description: {
      id: "Memeriksa tata bahasa, ejaan, dan kejelasan tulisan secara real-time; termasuk opsi yang berjalan offline tanpa mengirim tulisan Anda ke server.",
      en: "Real-time grammar, spelling, and clarity checking; includes options that run offline without sending your writing to any server.",
    },
  },
  {
    key: "art3d",
    icon: "i-mdi-cube-outline",
    name: { id: "3D, CAD & Motion", en: "3D, CAD & Motion" },
    replaces: ["Autodesk Maya", "Autodesk 3ds Max", "AutoCAD", "SolidWorks", "Adobe After Effects"],
    description: {
      id: "Pemodelan 3D, gambar teknik arsitektur/teknik, dan visual effects — alat standar industri dengan alternatif open source yang setara untuk kebutuhan kuliah dan riset.",
      en: "3D modeling, architecture/engineering drafting, and visual effects — industry-standard tools with open-source equivalents for coursework and research.",
    },
  },
  {
    key: "ai-reading",
    icon: "i-mdi-robot-outline",
    name: { id: "Asisten Bacaan AI", en: "AI-Assisted Reading" },
    replaces: ["NotebookLM", "ChatPDF"],
    description: {
      id: "Meringkas dan menggali isi dokumen riset dengan bantuan AI; lihat opsi free-tier dan self-hosted di halaman Alternatif Gratis.",
      en: "Summarize and mine research documents with AI assistance; see free-tier and self-hosted options on the Beyond FOSS page.",
    },
  },
];

export const getCategory = (key) => fossCategories.find((c) => c.key === key);
