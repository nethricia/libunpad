// Kandaga FOSS Guide - Migration walkthroughs
// Step-by-step "switch in one afternoon" guides.

export const fossMigrations = [
  {
    slug: "mendeley-ke-zotero",
    title: { id: "Mendeley → Zotero", en: "Mendeley → Zotero" },
    icon: "i-mdi-bookshelf",
    duration: { id: "± 30 menit", en: "± 30 minutes" },
    difficulty: { id: "Mudah", en: "Easy" },
    intro: {
      id: "Mendeley Desktop sudah tidak dikembangkan dan bergantung penuh pada akun Elsevier. Berikut cara memindahkan seluruh pustaka (termasuk PDF dan folder) ke Zotero dalam satu sore.",
      en: "Mendeley Desktop is no longer developed and depends entirely on an Elsevier account. Here is how to move your entire library (including PDFs and folders) to Zotero in one afternoon.",
    },
    steps: [
      {
        id: "Pastikan Mendeley Desktop masih terpasang. Jika hanya punya Mendeley Reference Manager (versi baru), lanjut ke langkah alternatif di bawah.",
        en: "Make sure Mendeley Desktop is still installed. If you only have Mendeley Reference Manager (the newer version), continue to the alternative step below.",
      },
      {
        id: "Di Mendeley Desktop: Tools → Options → bila perlu, centang 'Export PDFs'. Lalu File → Export → pilih format 'BibTeX (*.bib)' dan beri nama mendeley-export.bib. Centang opsi 'Export PDF files' bila tersedia.",
        en: "In Mendeley Desktop: Tools → Options → if needed, check 'Export PDFs'. Then File → Export → choose 'BibTeX (*.bib)' and name it mendeley-export.bib. Check 'Export PDF files' if available.",
      },
      {
        id: "Instal Zotero dari zotero.org/download beserta Zotero Connector di browser Anda.",
        en: "Install Zotero from zotero.org/download along with the Zotero Connector in your browser.",
      },
      {
        id: "Di Zotero: File → Import → pilih file mendeley-export.bib. Zotero akan mengimpor entri dan melampirkan PDF yang berada di folder yang sama dengan file .bib.",
        en: "In Zotero: File → Import → choose mendeley-export.bib. Zotero will import entries and attach PDFs located in the same folder.",
      },
      {
        id: "Alternatif (tanpa Desktop): instal aplikasi 'Zotero Importer for Mendeley' atau gunakan Zotero 7 yang memiliki importer Mendeley bawaan: masuk dengan akun Elsevier Anda dan pustaka ditarik langsung.",
        en: "Alternative (without Desktop): install the 'Zotero Importer for Mendeley' app or use Zotero 7 which has a built-in Mendeley importer: sign in with your Elsevier account and the library is pulled directly.",
      },
      {
        id: "Rapikan: cek beberapa entri acak (penulis, tahun, jurnal). Koleksi/folder Mendeley menjadi 'collection' Zotero; tag juga terbawa.",
        en: "Tidy up: spot-check a few entries (authors, year, journal). Mendeley folders become Zotero 'collections'; tags carry over too.",
      },
      {
        id: "Pasang plugin Zotero di Word/LibreOffice (terpasang otomatis bila keduanya diinstal dulu). Dokumen berisi sitasi lama Mendeley sebaiknya diselesaikan di Mendeley sampai akhir, atau konversi sitasi via Zotero pada dokumen baru.",
        en: "Install the Zotero plugin in Word/LibreOffice (automatic when both are installed first). Documents with old Mendeley citations are best finished in Mendeley, or converted via Zotero for new documents.",
      },
    ],
    tips: {
      id: "Lakukan di akhir semester, bukan di tengah penulisan bab yang sedang memakai sitasi Mendeley. Simpan backup .bib Anda di tempat terpisah.",
      en: "Do this between semesters, not mid-chapter while using Mendeley citations. Keep a .bib backup in a separate place.",
    },
  },
  {
    slug: "office-ke-libreoffice",
    title: { id: "Microsoft Office → LibreOffice", en: "Microsoft Office → LibreOffice" },
    icon: "i-mdi-text-box-multiple-outline",
    duration: { id: "± 1 jam", en: "± 1 hour" },
    difficulty: { id: "Mudah", en: "Easy" },
    intro: {
      id: "Transisi dari Office ke LibreOffice hampir tanpa kurva belajar: nama menu sedikit berbeda, konsepnya sama. Panduan ini memastikan file lama Anda terbuka dengan baik dan kebiasaan kerja berpindah mulus.",
      en: "The switch from Office to LibreOffice is nearly learning-curve free: menu names differ slightly, concepts are identical. This guide ensures your old files open well and your habits transfer smoothly.",
    },
    steps: [
      {
        id: "Instal LibreOffice dari libreoffice.org/download. Biarkan Microsoft Office tetap terpasang selama masa transisi, karena keduanya bisa hidup berdampingan.",
        en: "Install LibreOffice from libreoffice.org/download. Keep Microsoft Office installed during the transition; both can coexist.",
      },
      {
        id: "Buka file .docx/.xlsx/.pptx terpenting Anda satu per satu. Sebagian besar terbuka sempurna. Catat dokumen yang layout-nya bergeser (biasanya yang memakai smart-art, tabel rumit, atau equation editor lama).",
        en: "Open your most important .docx/.xlsx/.pptx files one by one. Most open perfectly. Note documents whose layout shifts (usually those with smart-art, complex tables, or the old equation editor).",
      },
      {
        id: "Untuk dokumen bergeser: buka di Office asli, ekspor ke PDF untuk arsip tampilan akhir, lalu lanjutkan editing di LibreOffice dan ekspor ulang PDF saat selesai.",
        en: "For shifted documents: open in original Office, export to PDF as a final-layout archive, then continue editing in LibreOffice and re-export the PDF when done.",
      },
      {
        id: "Ubah kebiasaan simpan: File → Save As → pilih format ODF (.odt/.ods/.odp). Format terbuka ini menjaga dokumen Anda tidak terkunci vendor. Saat mengumpulkan tugas yang meminta .docx, simpan sebagai .docx; LibreOffice mengatasinya dengan baik.",
        en: "Change saving habits: File → Save As → choose ODF format (.odt/.ods/.odp). This open format keeps your documents vendor-lock free. When submitting assignments requesting .docx, save as .docx; LibreOffice handles it well.",
      },
      {
        id: "Setel 'Always save as' default: Tools → Options → Load/Save → General → pilih ODF Text Document agar tidak perlu memilih format setiap kali.",
        en: "Set the 'Always save as' default: Tools → Options → Load/Save → General → pick ODF Text Document so you never choose formats each time.",
      },
      {
        id: "Pelajari padanan menu yang sering dipakai: Mail Merge ada di Tools → Mail Merge Wizard; Track Changes di Edit → Track Changes; Equation di Insert → Object → Formula.",
        en: "Learn frequently used menu equivalents: Mail Merge is at Tools → Mail Merge Wizard; Track Changes at Edit → Track Changes; Equation at Insert → Object → Formula.",
      },
      {
        id: "Setelah 2-4 minggu tanpa masalah, Microsoft Office boleh dihapus, atau pertahankan hanya untuk membuka file sangat lama.",
        en: "After 2-4 weeks without issues, Microsoft Office can be uninstalled, or kept only for opening very old files.",
      },
    ],
    tips: {
      id: "Untuk skripsi dengan format kampus yang ketat (margin, spasi, nomor halaman berbeda tiap bab), pelajari fitur Styles & Master Document; sekali mahir, format kampus menjadi otomatis.",
      en: "For theses with strict campus formats (margins, spacing, per-chapter page numbers), learn Styles & Master Documents; once mastered, campus formatting becomes automatic.",
    },
  },
  {
    slug: "spss-ke-jamovi",
    title: { id: "SPSS → Jamovi", en: "SPSS → Jamovi" },
    icon: "i-mdi-chart-bar",
    duration: { id: "± 1 jam", en: "± 1 hour" },
    difficulty: { id: "Mudah-Menengah", en: "Easy-Medium" },
    intro: {
      id: "Jamovi dibangun agar pengguna SPSS langsung merasa nyaman: data ditampilkan serupa, uji-uji umum ada di tempat yang intuitif, dan file .sav terbuka langsung. Panduan ini memetakan alur kerja SPSS Anda ke Jamovi.",
      en: "Jamovi was built to make SPSS users feel at home: data displays similarly, common tests live in intuitive places, and .sav files open directly. This guide maps your SPSS workflow onto Jamovi.",
    },
    steps: [
      {
        id: "Instal Jamovi dari jamovi.org (versi Current).",
        en: "Install Jamovi from jamovi.org (the Current version).",
      },
      {
        id: "Buka file .sav Anda: File → Open. Data View dan definisi variabel terbawa; variable labels dan value labels juga terbaca.",
        en: "Open your .sav file: File → Open. Data View and variable definitions carry over; variable labels and value labels are read too.",
      },
      {
        id: "Padanan menu SPSS → Jamovi: Analyze → Descriptive Statistics ≈ Analyses → Exploration → Descriptives; Analyze → Compare Means ≈ Analyses → T-Tests / ANOVA; Analyze → Correlate ≈ Analyses → Regression → Correlation Matrix; Analyze → Regression ≈ Analyses → Regression.",
        en: "SPSS → Jamovi menu mapping: Analyze → Descriptive Statistics ≈ Analyses → Exploration → Descriptives; Analyze → Compare Means ≈ Analyses → T-Tests / ANOVA; Analyze → Correlate ≈ Analyses → Regression → Correlation Matrix; Analyze → Regression ≈ Analyses → Regression.",
      },
      {
        id: "Output Jamovi langsung berupa tabel APA-style, bisa disalin ke Word dengan klik kanan → Copy, atau diekspor seluruh hasil ke PDF/HTML (Results → Export).",
        en: "Jamovi output comes out as APA-style tables: copy to Word with right-click → Copy, or export all results to PDF/HTML (Results → Export).",
      },
      {
        id: "Bila skripsi memakai uji non-parametrik: tersedia di Analyses → T-Tests (non-parametrik) dan Analyses → Frequencies (chi-square). Untuk reliabilitas: Analyses → Factor → Reliability Analysis.",
        en: "If your thesis uses non-parametric tests: available under Analyses → T-Tests (non-parametric) and Analyses → Frequencies (chi-square). For reliability: Analyses → Factor → Reliability Analysis.",
      },
      {
        id: "Tambahkan modul bila perlu: klik tanda '+' di kanan atas tab Analyses → jamovi library. Populer: GAMLj (model campur/ANOVA lanjut), medmod (mediasi-moderasi), jAMM (model path).",
        en: "Add modules if needed: click '+' at the top right of the Analyses tab → jamovi library. Popular: GAMLj (mixed/advanced ANOVA), medmod (mediation-moderation), jAMM (path models).",
      },
      {
        id: "Verifikasi: jalankan satu analisis yang sama di SPSS dan Jamovi, bandingkan hasil. Untuk uji umum hasilnya identik, yang menenangkan pembimbing yang masih memakai SPSS.",
        en: "Verify: run the same analysis in both SPSS and Jamovi and compare. For common tests results are identical, which is reassuring for supervisors still on SPSS.",
      },
    ],
    tips: {
      id: "Bila dosen pembimbing meminta 'output SPSS', tunjukkan output Jamovi, yang tabelnya lebih rapi dan memuat statistik yang sama. Sertakan interpretasi, bukan hanya tabel.",
      en: "If a supervisor asks for 'SPSS output', show the Jamovi output; its tables are cleaner and contain the same statistics. Include interpretation, not just tables.",
    },
  },
  {
    slug: "notion-ke-obsidian",    title: { id: "Notion → Obsidian", en: "Notion → Obsidian" },
    icon: "i-mdi-notebook-outline",
    duration: { id: "± 1-2 jam", en: "± 1-2 hours" },
    difficulty: { id: "Menengah", en: "Medium" },
    intro: {
      id: "Notion menyimpan catatan di cloud mereka; Obsidian menyimpannya sebagai file Markdown di komputer Anda. Berikut cara memindahkan isi workspace tanpa kehilangan struktur.",
      en: "Notion stores notes in their cloud; Obsidian stores them as Markdown files on your computer. Here is how to move your workspace content without losing structure.",
    },
    steps: [
      {
        id: "Di Notion: Settings → Export → pilih 'Export all workspace content', format 'Markdown & CSV', centang 'Include subpages' dan 'Create folders for subpages'.",
        en: "In Notion: Settings → Export → choose 'Export all workspace content', format 'Markdown & CSV', check 'Include subpages' and 'Create folders for subpages'.",
      },
      {
        id: "Ekspor datang sebagai .zip; ekstrak ke folder yang akan menjadi vault Anda, misal Documents/MyVault.",
        en: "The export arrives as a .zip: extract it to the folder that will become your vault, e.g. Documents/MyVault.",
      },
      {
        id: "Instal Obsidian dari obsidian.md, lalu pilih 'Open folder as vault' dan arahkan ke folder hasil ekspor.",
        en: "Install Obsidian from obsidian.md, then choose 'Open folder as vault' and point it at the exported folder.",
      },
      {
        id: "Halaman Notion menjadi file .md; tautan antar halaman biasanya tetap berfungsi. Database/tabel Notion menjadi .csv: untuk tabel sederhana, konversi manual ke Markdown table; untuk yang kompleks, biarkan sebagai CSV dan buka dengan plugin 'Dataview' atau 'File Tree Alternative'.",
        en: "Notion pages become .md files; inter-page links usually keep working. Notion databases/tables become .csv: for simple tables, convert manually to Markdown tables; for complex ones, keep as CSV and open with the 'Dataview' or 'File Tree Alternative' plugins.",
      },
      {
        id: "Gambar dan lampiran terbawa di folder ekspor; periksa beberapa catatan bergambar untuk memastikan tautan internalnya benar.",
        en: "Images and attachments come along in the export folder; spot-check a few illustrated notes to confirm internal links are correct.",
      },
      {
        id: "Bangun kebiasaan Obsidian baru: buat folder 'Templates' untuk catatan berulang (template bacaan jurnal), aktifkan plugin 'Daily notes' untuk log penelitian harian, dan pelajari tag vs link dari dokumentasi resmi.",
        en: "Build new Obsidian habits: create a 'Templates' folder for recurring notes (journal-reading templates), enable the 'Daily notes' plugin for a research log, and learn tags vs links from the official docs.",
      },
      {
        id: "Sinkronisasi antar perangkat: pilih gratis via Syncthing/iCloud/OneDrive (letakkan vault di folder yang disinkronkan), atau langganan Obsidian Sync bila ingin fitur versi.",
        en: "Multi-device sync: choose free via Syncthing/iCloud/OneDrive (place the vault in a synced folder), or subscribe to Obsidian Sync if versioning is wanted.",
      },
    ],
    tips: {
      id: "Biarkan Notion tetap terakses read-only selama sebulan sebagai referensi, lalu tutup. Jangan hapus ekspor .zip asli; itu arsip Anda.",
      en: "Keep Notion accessible read-only for a month as reference, then close it. Don't delete the original .zip export; that's your archive.",
    },
  },
  {
    slug: "canva-ke-penpot-scribus",
    title: { id: "Canva → Penpot, Doory & Scribus", en: "Canva → Penpot, Doory & Scribus" },
    icon: "i-mdi-brush",
    duration: { id: "± 1 jam", en: "± 1 hour" },
    difficulty: { id: "Mudah", en: "Easy" },
    intro: {
      id: "Canva Pro dibayar tahunan dan fitur terbaiknya (brand kit, ekspor transparan, resize) dikunci di balik paywall. Kabar baiknya: katalog kami punya tiga pengganti sesuai kebutuhan — Doory untuk desain harian, Penpot untuk kolaborasi, Scribus untuk cetak. Berikut cara berpindah tanpa kehilangan aset.",
      en: "Canva Pro is billed yearly and its best features (brand kit, transparent export, resize) are locked behind a paywall. The good news: our catalog has three replacements by need — Doory for daily design, Penpot for collaboration, Scribus for print. Here is how to switch without losing assets.",
    },
    steps: [
      {
        id: "Ekspor semua aset dari Canva: di setiap desain, Share → Download → pilih PNG (untuk gambar) atau SVG bila tersedia; kumpulkan juga logo dan elemen brand yang sering dipakai dari halaman Brand Kit.",
        en: "Export all assets from Canva: in each design, Share → Download → choose PNG (for images) or SVG when available; also collect frequently used logos and brand elements from the Brand Kit page.",
      },
      {
        id: "Simpan eksporan dalam folder terstruktur (assets/logos, assets/hasil-lama, dan lainnya) — folder ini menjadi perpustakaan aset Anda di aplikasi baru.",
        en: "Keep exports in a structured folder (assets/logos, assets/old-designs, etc.) — this folder becomes your asset library in the new apps.",
      },
      {
        id: "Pilih aplikasi sesuai kebutuhan: Doory bila Anda hanya butuh desain cepat bergaya Canva; Penpot bila perlu kolaborasi tim dan presisi; Scribus bila hasil akhirnya dicetak (poster, brosur, sertifikat).",
        en: "Pick the app by need: Doory when you only need quick Canva-style designs; Penpot for team collaboration and precision; Scribus when the output is printed (posters, brochures, certificates).",
      },
      {
        id: "Di Doory: unggah aset sebagai elemen dan bangun ulang desain yang sering dipakai sebagai template baru. Alurnya hampir identik dengan Canva, jadi adaptasinya cepat.",
        en: "In Doory: upload assets as elements and rebuild frequently used designs as new templates. Its flow is nearly identical to Canva, so adaptation is quick.",
      },
      {
        id: "Di Penpot: gunakan fitur Components untuk menyimpan logo dan elemen brand sebagai komponen yang bisa dipakai ulang — setara Brand Kit Canva, tetapi gratis dan formatnya terbuka.",
        en: "In Penpot: use Components to store logos and brand elements as reusable components — Canva's Brand Kit equivalent, but free with open formats.",
      },
      {
        id: "Di Scribus: buat dokumen dengan ukuran cetak presisi (A4/F4), atur margin, lalu tempatkan aset. Ekspor akhir sebagai PDF standar percetakan — tidak ada lagi watermark Canva pada desain berbayar.",
        en: "In Scribus: create a document with precise print dimensions (A4/F4), set margins, then place assets. Export as a print-standard PDF — no more Canva watermarks on paid-feature designs.",
      },
      {
        id: "Rapikan langganan: pastikan semua desain penting sudah diekspor dan dibangun ulang, lalu batalkan langganan Canva sebelum periode penagihan berikutnya.",
        en: "Tidy up the subscription: confirm all important designs are exported and rebuilt, then cancel the Canva subscription before the next billing period.",
      },
    ],
    tips: {
      id: "Simpan ekspor Canva asli (.zip) minimal sampai Anda yakin semua kebutuhan tergantikan — itu arsip Anda. Untuk desain yang hanya ada di Canva (banyak kolaborator), ekspor versi final saja; tidak perlu membangun ulang semuanya.",
      en: "Keep the original Canva exports (.zip) at least until you're sure everything is replaced — that's your archive. For designs that live only in Canva (many collaborators), export the final versions only; no need to rebuild everything.",
    },
  },
];

export const getMigration = (slug) => fossMigrations.find((m) => m.slug === slug);
