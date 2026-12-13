// Kandaga FOSS Guide — Operating system section content
// Legal licensing (DPSITD Unpad) + Linux promotion & distro recommendations.

// ── Legal OS licensing ──────────────────────────────────────────────────────
export const osLegal = {
  dpsitdUrl: "https://support.unpad.ac.id/kebijakan/software",
  checklists: [
    {
      key: "oem",
      icon: "i-mdi-laptop",
      title: { id: "Laptop Baru? Kemungkinan Besar Sudah Legal", en: "New Laptop? It's Probably Already Legal" },
      body: {
        id: "Laptop Windows yang dijual resmi (Asus, Lenovo, Acer, HP, dan lainnya) sudah membawa lisensi Windows asli dari pabrik (lisensi OEM), tercatat di motherboard. Anda tidak perlu aktivator apa pun. Justru menjalankan 'aktivator' KMS dapat merusak atau menghapus lisensi resmi yang sudah Anda bayar itu.",
        en: "Windows laptops sold officially (Asus, Lenovo, Acer, HP, etc.) already carry a genuine factory Windows license (OEM license), recorded on the motherboard. You need no activator at all. Running a 'KMS activator' can actually break or wipe that license you already paid for.",
      },
    },
    {
      key: "activated",
      icon: "i-mdi-certificate-outline",
      title: { id: "Cara Cek Windows Anda Sudah Berlisensi", en: "How to Check if Your Windows Is Licensed" },
      body: {
        id: "Buka Settings → System → Activation (atau ketik 'activation' di menu Start). Bila tertulis 'Windows is activated' atau 'Windows diaktifkan dengan lisensi digital', Anda aman dan legal. Bila tertulis 'Windows is not activated', jangan buru-buru memasang aktivator, ikuti jalur resmi di bawah.",
        en: "Open Settings → System → Activation (or type 'activation' in the Start menu). If it says 'Windows is activated' or 'activated with a digital license', you are safe and legal. If it says 'Windows is not activated', don't rush to install an activator, follow the official route below.",
      },
    },
    {
      key: "macos",
      icon: "i-mdi-apple",
      title: { id: "macOS: Sistemnya Gratis, Aplikasinya yang Sering Bermasalah", en: "macOS: The System Is Free, the Apps Are the Problem" },
      body: {
        id: "macOS sendiri gratis dan resmi via System Preferences → Software Update; tidak ada konsep 'macOS bajakan' sebagaimana Windows. Yang sering bajakan di Mac adalah aplikasinya: Microsoft Office crack, Adobe Zii, dan sejenisnya. Gunakan Mac App Store, lalu ganti aplikasi berbayar dengan alternatif FOSS dari katalog kami (semuanya tersedia untuk macOS).",
        en: "macOS itself is free and official via System Preferences → Software Update; there is no 'pirated macOS' concept like Windows. What often gets pirated on Macs is the apps: cracked Microsoft Office, Adobe Zii, and similar. Use the Mac App Store, then replace paid apps with FOSS alternatives from our catalog (all available for macOS).",
      },
    },
  ],
  activatorRisks: [
    {
      title: { id: "Malware Terbukti", en: "Documented Malware" },
      body: {
        id: "Studi keamanan (misal laporan Microsoft tentang segmentasi 'KMS activator' berisi cryptominer) menunjukkan aktivator populer kerap disisipi malware, miner, dan backdoor yang mencuri kredensial kampus.",
        en: "Security research (e.g. Microsoft reports on 'KMS activator' bundles containing cryptominers) shows popular activators often carry malware, miners, and backdoors that steal campus credentials.",
      },
    },
    {
      title: { id: "Pembaruan Keamanan Terhenti", en: "Security Updates Stop" },
      body: {
        id: "Windows yang dinonaktifkan lisensinya sering diblokir dari pembaruan. Tanpa patch keamanan, celah yang sudah diketahui tetap terbuka, termasuk celah yang dieksploitasi untuk mencuri file skripsi.",
        en: "Windows with tampered licensing is often blocked from updates. Without security patches, known vulnerabilities stay open, including ones actively exploited to steal thesis files.",
      },
    },
    {
      title: { id: "Lisensi Asli Bisa Hilang", en: "You Can Lose Your Real License" },
      body: {
        id: "Aktivator menimpa lisensi digital asli yang tertanam di perangkat. Ketika lisensi resmi (OEM atau dari kampus) sudah tertimpa, mengembalikannya bisa jadi rumit dan memakan waktu.",
        en: "Activators overwrite the genuine digital license embedded in the device. Once an official license (OEM or campus-provided) is overwritten, restoring it can be complicated and time-consuming.",
      },
    },
    {
      title: { id: "Integritas Akademik", en: "Academic Integrity" },
      body: {
        id: "Data riset yang dihasilkan lewat perangkat lunak bajakan menyimpan risiko yang sama seperti aplikasi bajakan lainnya: kepercayaan pada hasil dan prosesnya.",
        en: "Research data produced on pirated software carries the same risks as other pirated apps: trust in both the results and the process.",
      },
    },
  ],
  unpadSteps: [
    {
      title: { id: "Buka Halaman Kebijakan Software Unpad", en: "Open Unpad's Software Policy Page" },
      body: {
        id: "Kunjungi support.unpad.ac.id/kebijakan/software. Halaman ini memuat kebijakan lisensi perangkat lunak yang disediakan Unpad untuk civitas, termasuk sistem operasi.",
        en: "Visit support.unpad.ac.id/kebijakan/software. This page lists Unpad's software licensing policy for its academic community, including operating systems.",
      },
    },
    {
      title: { id: "Masuk dengan Akun Unpad Anda", en: "Sign In with Your Unpad Account" },
      body: {
        id: "Gunakan akun email Unpad (@unpad.ac.id / student.unpad.ac.id) untuk masuk ke layanan DPSITD. Jika lupa kredensial, hubungi helpdesk DPSITD untuk pemulihan.",
        en: "Use your Unpad email account (@unpad.ac.id / student.unpad.ac.id) to sign in to DPSITD services. If you forgot your credentials, contact the DPSITD helpdesk for recovery.",
      },
    },
    {
      title: { id: "Baca dan Ikuti Prosedur Pendaftaran", en: "Read and Follow the Registration Procedure" },
      body: {
        id: "Setiap layanan lisensi punya prosedurnya sendiri (misal pendaftaran perangkat, pengunduhan media resmi, atau aktivasi). Ikuti petunjuk pada halaman tersebut untuk sistem operasi yang Anda pakai.",
        en: "Each licensing service has its own procedure (e.g. device registration, official media downloads, or activation). Follow the instructions on that page for your operating system.",
      },
    },
    {
      title: { id: "Kendala? Hubungi Helpdesk DPSITD", en: "Stuck? Contact the DPSITD Helpdesk" },
      body: {
        id: "Jika aktivasi gagal atau Anda tidak yakin dengan status lisensi perangkat, jangan pakai aktivator. Bantuannya gratis untuk civitas, dan jauh lebih aman daripada memperbaiki lisensi yang dirusak aktivator.",
        en: "If activation fails or you're unsure about your device's license status, don't reach for an activator. The helpdesk is free for the campus community and far safer than repairing a license broken by an activator.",
      },
    },
  ],
};

// ── Linux guide ─────────────────────────────────────────────────────────────
export const linuxIntro = {
  whatIs: {
    id: "Linux adalah sistem operasi seperti Windows dan macOS, tetapi gratis dan terbuka: kodenya bisa dilihat dan dikembangkan siapa saja. 'Linux' yang Anda pasang di laptop berupa 'distro' (distribusi), yaitu paket lengkap berisi sistem + tampilan + toko aplikasi yang dirakit komunitas berbeda. Ada distro untuk pemula, untuk desainer, untuk server, dan lainnya, semua bisa diunduh gratis.",
    en: "Linux is an operating system like Windows and macOS, but free and open: its code can be viewed and developed by anyone. The 'Linux' you install on a laptop comes as a 'distro' (distribution), a complete package of system + desktop + app store assembled by different communities. There are distros for beginners, designers, servers, and more, all downloadable for free.",
  },
  myths: [
    {
      icon: "i-mdi-brain",
      myth: { id: "'Linux itu susah, cuma untuk programmer'", en: "'Linux is hard, only for programmers'" },
      fact: {
        id: "Linux modern seperti Linux Mint atau Zorin OS semudah Windows: ada desktop, jendela, toko aplikasi, dan pengaturan grafis. Memasang aplikasi justru lebih mudah, satu toko untuk semuanya, tanpa mencari installer di internet.",
        en: "Modern Linux like Linux Mint or Zorin OS is as easy as Windows: desktop, windows, an app store, and graphical settings. Installing apps is actually easier, one store for everything, no hunting for installers online.",
      },
    },
    {
      icon: "i-mdi-application-outline",
      myth: { id: "'Aplikasinya tidak lengkap'", en: "'The apps are incomplete'" },
      fact: {
        id: "Browser, media player, dan perkantoran tersedia lengkap. Aplikasi spesifik seperti Photoshop memang tidak ada versi aslinya, tetapi ada alternatif setara (GIMP, Krita) dan seluruh katalog FOSS di situs ini berjalan di Linux.",
        en: "Browsers, media players, and office suites are fully covered. Specific apps like Photoshop have no native version, but equivalents exist (GIMP, Krita) and every FOSS tool in this catalog runs on Linux.",
      },
    },
    {
      icon: "i-mdi-console",
      myth: { id: "'Harus pandai terminal / baris perintah'", en: "'You must master the terminal'" },
      fact: {
        id: "Terminal itu opsional, seperti CMD di Windows: ada untuk yang butuh, tidak wajib untuk penggunaan harian. Semua tugas umum (menulis, browsing, mengedit foto) dilakukan lewat antarmuka grafis.",
        en: "The terminal is optional, like CMD on Windows: there for those who need it, not required for daily use. All common tasks (writing, browsing, photo editing) happen through the graphical interface.",
      },
    },
    {
      icon: "i-mdi-printer",
      myth: { id: "'Printer, WiFi, dan perangkat ribet'", en: "'Printers, WiFi, and hardware are a hassle'" },
      fact: {
        id: "Dulu benar, kini sebagian besar perangkat terdeteksi otomatis begitu dipasang. WiFi, USB, kamera, dan printer standar bekerja tanpa mencari driver seperti dulu.",
        en: "True years ago, now most devices are detected automatically on plug-in. WiFi, USB, cameras, and standard printers work without hunting for drivers.",
      },
    },
  ],
  tryPaths: [
    {
      title: { id: "Coba Langsung dari USB (Tanpa Pasang)", en: "Try Straight from a USB (No Install)" },
      body: {
        id: "Hampir semua distro punya mode 'Live USB': jalankan Linux penuh dari flashdisk tanpa menyentuh Windows Anda. Buat dengan aplikasi balenaEtcher atau Rufus, atur boot dari USB, dan coba-coba dulu. Pulang memakai Windows seperti biasa.",
        en: "Almost every distro has a 'Live USB' mode: run full Linux from a flashdrive without touching your Windows. Create one with balenaEtcher or Rufus, boot from USB, and explore first. Go home to Windows as usual.",
      },
    },
    {
      title: { id: "Dual Boot: Dua OS dalam Satu Laptop", en: "Dual Boot: Two OSes, One Laptop" },
      body: {
        id: "Pasang Linux berdampingan dengan Windows: saat menyala, muncul menu memilih masuk ke Windows atau Linux. Cocok untuk migrasi bertahap; file di partisi Windows tetap bisa dibaca dari Linux.",
        en: "Install Linux alongside Windows: at startup, a menu lets you choose Windows or Linux. Ideal for gradual migration; files on the Windows partition remain readable from Linux.",
      },
    },
    {
      title: { id: "Virtual Machine: Linux di Dalam Windows", en: "Virtual Machine: Linux Inside Windows" },
      body: {
        id: "Jalankan Linux sebagai 'aplikasi' di atas Windows memakai VirtualBox atau VMware: aman untuk eksperimen tanpa mengubah partisi. Cocok untuk belajar sebelum berani dual boot.",
        en: "Run Linux as an 'app' on top of Windows using VirtualBox or VMware: safe to experiment without touching partitions. Good for learning before attempting dual boot.",
      },
    },
  ],
  migrationSteps: [
    {
      title: { id: "Pilih Distro Sesuai Profil Anda", en: "Pick a Distro Matching Your Profile" },
      body: {
        id: "Gunakan rekomendasi di atas. Bila bimbang antara dua distro pemula, pilih yang berbasis Ubuntu: tutorial dan bantuan komunitas paling banyak.",
        en: "Use the recommendations above. When torn between two beginner distros, pick the Ubuntu-based one: the most tutorials and community help.",
      },
    },
    {
      title: { id: "Cadangkan Data Penting", en: "Back Up Your Important Files" },
      body: {
        id: "Salin dokumen, foto, dan data riset ke drive eksternal atau cloud. Instalasi OS apa pun (termasuk upgrade Windows) berisiko bila data tidak dicadangkan.",
        en: "Copy documents, photos, and research data to an external drive or cloud. Any OS installation (including Windows upgrades) is risky without backups.",
      },
    },
    {
      title: { id: "Coba Live USB Seminggu", en: "Try a Live USB for a Week" },
      body: {
        id: "Sebelum memasang, gunakan mode Live USB untuk mengenal desktop, toko aplikasi, dan memastikan WiFi/printer Anda bekerja. Tidak ada yang diubah di laptop Anda.",
        en: "Before installing, use Live USB mode to get familiar with the desktop, app store, and confirm your WiFi/printer work. Nothing on your laptop changes.",
      },
    },
    {
      title: { id: "Pasang dan Migrasi Bertahap", en: "Install and Migrate Gradually" },
      body: {
        id: "Pasang (dual boot bila masih ragu), lalu pindahkan kebiasaan satu per satu: browser, catatan (Obsidian/Joplin), perkantoran (LibreOffice), referensi (Zotero). Semua terinstal dari toko aplikasi distro Anda.",
        en: "Install (dual boot if still unsure), then move habits one by one: browser, notes (Obsidian/Joplin), office (LibreOffice), references (Zotero). All installed from your distro's app store.",
      },
    },
  ],
};

export type Distro = {
  slug: string;
  name: string;
  profileKey: string;
  base: string;
  desktop: string;
  ease: { id: string; en: string };
  tagline: { id: string; en: string };
  bestFor: { id: string; en: string }[];
  downloadUrl: string;
};

// ── Distro recommendations, grouped by user profile ─────────────────────────
export const distroProfiles = [
  {
    key: "beginner",
    icon: "i-mdi-rocket-launch-outline",
    title: { id: "Paling Ramah Pemula (dari Windows)", en: "Most Beginner-Friendly (from Windows)" },
    description: {
      id: "Tampilan dan alur kerja paling dekat dengan Windows. Pilihan aman untuk migrasi pertama.",
      en: "The look and workflow closest to Windows. The safe choice for a first migration.",
    },
  },
  {
    key: "maclike",
    icon: "i-mdi-laptop-mac",
    title: { id: "Terasa Seperti macOS", en: "Feels Like macOS" },
    description: {
      id: "Untuk pengguna Mac yang mencari kesan desain serupa dengan biaya nol.",
      en: "For Mac users seeking a similar design feel at zero cost.",
    },
  },
  {
    key: "general",
    icon: "i-mdi-star-outline",
    title: { id: "Serbaguna & Standar Komunitas", en: "Versatile & Community Standards" },
    description: {
      id: "Distro paling populer dengan dokumentasi dan komunitas terbesar; aman untuk semua kebutuhan.",
      en: "The most popular distros with the largest documentation and communities; safe for any need.",
    },
  },
  {
    key: "creative",
    icon: "i-mdi-palette-outline",
    title: { id: "Kreatif, Gaming & Performa", en: "Creative, Gaming & Performance" },
    description: {
      id: "Dioptimalkan untuk desain, video, dan bermain game (Steam/Proton) dengan driver terbaru.",
      en: "Optimized for design, video, and gaming (Steam/Proton) with recent drivers.",
    },
  },
  {
    key: "research",
    icon: "i-mdi-server-outline",
    title: { id: "Riset, Server & Stabilitas Jangka Panjang", en: "Research, Servers & Long-Term Stability" },
    description: {
      id: "Untuk komputasi riset, server lab, atau yang jarang ingin di-upgrade besar.",
      en: "For research computing, lab servers, or setups that rarely need major upgrades.",
    },
  },
];

export const linuxDistros: Distro[] = [
  {
    slug: "linux-mint",
    name: "Linux Mint (Cinnamon)",
    profileKey: "beginner",
    base: "Ubuntu LTS / Debian",
    desktop: "Cinnamon",
    ease: { id: "Sangat mudah", en: "Very easy" },
    tagline: {
      id: "Rekomendasi nomor satu untuk pemula: tata letak mirip Windows 7/10, semua perkakas lengkap, tanpa iklan.",
      en: "The top beginner recommendation: a Windows 7/10-like layout, complete tooling, no ads.",
    },
    bestFor: [
      { id: "Pengguna Windows yang ingin transisi mulus", en: "Windows users wanting a smooth transition" },
      { id: "Laptop lama yang mulai lambat", en: "Older laptops getting slow" },
      { id: "Yang tidak ingin belajar hal baru terlalu banyak", en: "Anyone avoiding a steep relearning curve" },
    ],
    downloadUrl: "https://linuxmint.com/download.php",
  },
  {
    slug: "zorin-os",
    name: "Zorin OS",
    profileKey: "beginner",
    base: "Ubuntu LTS",
    desktop: "Zorin Desktop (GNOME turunan)",
    ease: { id: "Sangat mudah", en: "Very easy" },
    tagline: {
      id: "Dirancang khusus agar pengguna Windows merasa di rumah; bahkan tata letaknya bisa diubah menyerupai Windows atau macOS.",
      en: "Designed to make Windows users feel at home; the layout can even switch to resemble Windows or macOS.",
    },
    bestFor: [
      { id: "Pengguna yang masih sering bergantian Windows-Linux", en: "Users still switching between Windows and Linux" },
      { id: "Mengganti Windows tanpa mengubah kebiasaan kerja", en: "Replacing Windows without changing work habits" },
      { id: "Institusi yang ingin tampilan seragam", en: "Institutions wanting a uniform look" },
    ],
    downloadUrl: "https://zorin.com/os/download/",
  },
  {
    slug: "ubuntu",
    name: "Ubuntu",
    profileKey: "general",
    base: "Debian",
    desktop: "GNOME",
    ease: { id: "Mudah", en: "Easy" },
    tagline: {
      id: "Distro Linux paling populer di dunia: hampir semua tutorial di internet ditulis untuknya, komunitasnya terbesar.",
      en: "The world's most popular Linux distro: nearly every online tutorial targets it, and its community is the largest.",
    },
    bestFor: [
      { id: "Standar aman untuk semua pengguna baru", en: "The safe default for any new user" },
      { id: "Tutorial riset/ilmiah yang umumnya berbasis Ubuntu", en: "Scientific/research tutorials mostly assume Ubuntu" },
      { id: "Kompatibilitas perangkat paling luas", en: "The broadest hardware compatibility" },
    ],
    downloadUrl: "https://ubuntu.com/download/desktop",
  },
  {
    slug: "fedora",
    name: "Fedora Workstation",
    profileKey: "general",
    base: "Independen (didukung Red Hat)",
    desktop: "GNOME (versi terbaru)",
    ease: { id: "Mudah-menengah", en: "Easy-medium" },
    tagline: {
      id: "Teknologi paling mutakhir dari ekosistem Red Hat; favorit developer dan pengguna yang ingin versi terbaru dari semuanya.",
      en: "Cutting-edge tech from the Red Hat ecosystem; a favorite of developers and users who want the latest of everything.",
    },
    bestFor: [
      { id: "Developer & pengguna aplikasi versi terbaru", en: "Developers & users of latest-version apps" },
      { id: "Laptop modern (silicon baru didukung cepat)", en: "Modern laptops (new silicon supported quickly)" },
      { id: "Pengguna yang ingin GNU/Linux 'murni'", en: "Users wanting a 'pure' GNU/Linux" },
    ],
    downloadUrl: "https://fedoraproject.org/workstation/download",
  },
  {
    slug: "elementary-os",
    name: "elementary OS",
    profileKey: "maclike",
    base: "Ubuntu LTS",
    desktop: "Pantheon",
    ease: { id: "Mudah", en: "Easy" },
    tagline: {
      id: "Estetika paling mirip macOS: bersih, konsisten, dan dipikirkan matang; cocok untuk penulis dan desainer.",
      en: "The most macOS-like aesthetics: clean, consistent, and carefully designed; great for writers and designers.",
    },
    bestFor: [
      { id: "Pengguna Mac yang bermigrasi", en: "Mac users migrating" },
      { id: "Penulis yang ingin lingkungan fokus", en: "Writers wanting a focused environment" },
      { id: "Penggemar desain antarmuka", en: "Fans of interface design" },
    ],
    downloadUrl: "https://elementary.io/download",
  },
  {
    slug: "popos",
    name: "Pop!_OS",
    profileKey: "creative",
    base: "Ubuntu LTS",
    desktop: "COSMIC (GNOME turunan)",
    ease: { id: "Mudah-menengah", en: "Easy-medium" },
    tagline: {
      id: "Dibuat System76 untuk laptop mereka; driver NVIDIA langsung tersedia dan manajemen jendela otomatis, favorit kreatif & gamer.",
      en: "Built by System76 for their laptops; NVIDIA drivers ship out of the box and auto window management makes it a creative & gaming favorite.",
    },
    bestFor: [
      { id: "Pengguna GPU NVIDIA (driver paling mudah)", en: "NVIDIA GPU users (easiest driver setup)" },
      { id: "Gaming via Steam/Proton", en: "Gaming via Steam/Proton" },
      { id: "Desainer dengan banyak jendela kerja", en: "Designers juggling many windows" },
    ],
    downloadUrl: "https://system76.com/pop/download",
  },
  {
    slug: "debian",
    name: "Debian",
    profileKey: "research",
    base: "Independen",
    desktop: "Pilihan saat instal (GNOME, XFCE, lainnya)",
    ease: { id: "Menengah", en: "Medium" },
    tagline: {
      id: "Batu fondasi banyak distro lain (termasuk Ubuntu): sangat stabil, update berkonservatif, ideal untuk server lab dan komputasi jangka panjang.",
      en: "The bedrock of many other distros (including Ubuntu): extremely stable with conservative updates, ideal for lab servers and long-lived compute.",
    },
    bestFor: [
      { id: "Server lab & komputasi riset", en: "Lab servers & research computing" },
      { id: "Sistem yang jarang boleh gagal", en: "Systems that must rarely fail" },
      { id: "Pengguna yang mengutamakan stabilitas di atas fitur terbaru", en: "Users prioritizing stability over the newest features" },
    ],
    downloadUrl: "https://www.debian.org/download",
  },
  {
    slug: "ubuntu-server",
    name: "Ubuntu Server LTS",
    profileKey: "research",
    base: "Ubuntu",
    desktop: "Tanpa antarmuka grafis (server)",
    ease: { id: "Menengah-lanjut", en: "Medium-advanced" },
    tagline: {
      id: "Standar de-facto server riset dan cloud: dukungan jangka panjang 5 tahun, kompatibel dengan HPC, Docker, dan layanan kampus.",
      en: "The de-facto standard for research and cloud servers: 5-year long-term support, compatible with HPC, Docker, and campus services.",
    },
    bestFor: [
      { id: "Server data/kolaborasi fakultas (Metabase, CryptPad)", en: "Faculty data/collaboration servers (Metabase, CryptPad)" },
      { id: "Komputasi klaster/HPC", en: "Cluster/HPC compute" },
      { id: "Self-hosting layanan dari katalog kami", en: "Self-hosting services from our catalog" },
    ],
    downloadUrl: "https://ubuntu.com/download/server",
  },
];

// ── Glossary ────────────────────────────────────────────────────────────────
export const linuxGlossary = [
  {
    term: "Distro (distribusi)",
    icon: "i-mdi-package-variant-closed",
    definition: {
      id: "Paket lengkap sistem operasi Linux yang dirakit komunitas/perusahaan tertentu: berisi kernel, tampilan, aplikasi bawaan, dan toko aplikasi. Linux Mint, Ubuntu, dan Fedora adalah distro berbeda dengan 'rasa' berbeda, seperti merek laptop berbeda dengan Windows yang sama.",
      en: "A complete Linux OS package assembled by a specific community/company: kernel, desktop, default apps, and an app store. Linux Mint, Ubuntu, and Fedora are different distros with different 'flavors', like different laptop brands running the same Windows.",
    },
  },
  {
    term: "Lingkungan Desktop (Desktop Environment)",
    icon: "i-mdi-monitor-outline",
    definition: {
      id: "Bagian yang Anda lihat dan sentuh: panel, menu start, jendela, dan tema. GNOME, Cinnamon, dan Pantheon adalah contohnya. Ganti DE = ganti 'gaya' tampilan tanpa mengganti sistemnya.",
      en: "The part you see and touch: panels, start menus, windows, and themes. GNOME, Cinnamon, and Pantheon are examples. Changing DE = changing the 'look' without changing the system.",
    },
  },
  {
    term: "Terminal",
    icon: "i-mdi-console",
    definition: {
      id: "Aplikasi untuk memberi perintah ke komputer dengan mengetik, seperti CMD/PowerShell di Windows. Di Linux modern terminal tidak wajib, tetapi sangat berguna dan sering muncul di tutorial karena satu baris perintah bisa menggantikan banyak klik.",
      en: "An app for commanding the computer by typing, like CMD/PowerShell on Windows. On modern Linux the terminal is optional, but very useful and appears in tutorials because one command can replace many clicks.",
    },
  },
  {
    term: "Paket & Manajer Paket",
    icon: "i-mdi-application-import",
    definition: {
      id: "'Paket' adalah aplikasi beserta seluruh bagian yang dibutuhkannya. 'Manajer paket' adalah sistem yang memasang, memperbarui, dan mencabut aplikasi secara aman dari satu tempat, seperti toko aplikasi, tetapi lebih kuat. Tidak ada lagi mencari installer di Google dan berdoa tidak kena iklan malware.",
      en: "A 'package' is an app plus everything it needs. The 'package manager' installs, updates, and removes apps safely from one place, like an app store but stronger. No more googling installers and hoping you avoid malware ads.",
    },
  },
  {
    term: "Repositori",
    icon: "i-mdi-database-outline",
    definition: {
      id: "Gudang aplikasi resmi milik distro Anda: ribuan aplikasi yang sudah diuji, diunduh lewat manajer paket. Karena satu sumber terpusat, aplikasi ter-update bersamaan dan risiko installer bajakan hilang.",
      en: "Your distro's official app warehouse: thousands of tested apps downloaded via the package manager. With one centralized source, apps update together and pirated-installer risk disappears.",
    },
  },
  {
    term: "Kernel",
    icon: "i-mdi-chip",
    definition: {
      id: "Mesin inti yang menghubungkan perangkat keras dengan aplikasi. 'Linux' secara teknis adalah kernelnya; distro adalah kernel itu plus seluruh perabot di sekelilingnya.",
      en: "The core engine connecting hardware to apps. 'Linux' technically is the kernel; a distro is that kernel plus the entire furniture around it.",
    },
  },
  {
    term: "ISO & Live USB",
    icon: "i-mdi-usb-flash-drive-outline",
    definition: {
      id: "ISO adalah file installer (seperti file .exe installer Windows, tetapi untuk seluruh OS). Dibakar ke flashdisk dengan aplikasi seperti balenaEtcher, lalu bisa dijalankan langsung (Live USB) tanpa memasang, untuk mencoba dulu.",
      en: "An ISO is the installer file (like a Windows installer .exe, but for the whole OS). Written to a flashdrive with an app like balenaEtcher, it can run directly (Live USB) without installing, for trying it out first.",
    },
  },
  {
    term: "Dual Boot",
    icon: "i-mdi-filesystem",
    definition: {
      id: "Menempatkan dua OS dalam satu laptop (misal Windows + Linux). Saat laptop menyala, muncul menu untuk memilih. Migrasi bertahap: Windows untuk aplikasi wajib, Linux untuk pekerjaan harian.",
      en: "Having two OSes on one laptop (e.g. Windows + Linux). At startup, a menu lets you choose. Gradual migration: Windows for must-have apps, Linux for daily work.",
    },
  },
  {
    term: "Driver",
    icon: "i-mdi-connection",
    definition: {
      id: "Perangkat lunak penghubung perangkat keras (WiFi, printer, GPU). Di Linux, mayoritas driver sudah terpasang bawaan sehingga perangkat umum langsung bekerja. Kasus khusus: driver GPU NVIDIA tersedia lewat beberapa klik di distro seperti Pop!_OS dan Ubuntu.",
      en: "Software that lets hardware work (WiFi, printers, GPUs). On Linux, most drivers ship built-in so common devices just work. Special case: NVIDIA GPU drivers are a few clicks away in distros like Pop!_OS and Ubuntu.",
    },
  },
  {
    term: "sudo & root",
    icon: "i-mdi-shield-key-outline",
    definition: {
      id: "'root' adalah akun administrator; 'sudo' artinya 'jalankan perintah ini sebagai admin', seperti 'Run as administrator' di Windows. Sistem akan meminta password Anda untuk perubahan penting, sehingga aplikasi biasa tidak bisa merusak sistem.",
      en: "'root' is the administrator account; 'sudo' means 'run this command as admin', like 'Run as administrator' on Windows. The system asks for your password for important changes, so ordinary apps can't wreck the system.",
    },
  },
  {
    term: "Flatpak & Snap",
    icon: "i-mdi-cloud-sync-outline",
    definition: {
      id: "Format aplikasi universal yang berjalan di hampir semua distro. Seperti toko aplikasi lintas distro: bila aplikasi tidak ada di repositori distro Anda, biasanya tersedia sebagai Flatpak (Flathub) atau Snap.",
      en: "Universal app formats that run on nearly every distro. Like cross-distro app stores: when an app isn't in your distro's repos, it's usually available as a Flatpak (Flathub) or Snap.",
    },
  },
  {
    term: "WSL (Windows Subsystem for Linux)",
    icon: "i-mdi-microsoft-windows",
    definition: {
      id: "Fitur resmi Windows 10/11 untuk menjalankan Linux di dalam Windows tanpa dual boot. Berguna bila dosen/tutorial meminta lingkungan Linux (misal untuk komputasi) tetapi Anda ingin tetap di Windows.",
      en: "An official Windows 10/11 feature to run Linux inside Windows without dual boot. Useful when lecturers/tutorials require a Linux environment (e.g. for computing) but you prefer staying on Windows.",
    },
  },
  {
    term: "Home folder & Partisi",
    icon: "i-mdi-folder-outline",
    definition: {
      id: "'Home' adalah folder dokumen pribadi Anda di Linux (setara C:\\Users\\nama). 'Partisi' adalah pembagian ruang disk; dual boot membagi disk menjadi area Windows dan area Linux yang saling bisa dibaca.",
      en: "'Home' is your personal documents folder on Linux (like C:\\Users\\name). A 'partition' divides disk space; dual boot splits the disk into a Windows area and a Linux area that can read each other.",
    },
  },
];

// ── App equivalents (Windows/macOS → Linux) ─────────────────────────────────
export const appEquivalents = [
  { from: "Microsoft Office", to: "LibreOffice / OnlyOffice", slug: "libreoffice" },
  { from: "Photoshop", to: "GIMP / Krita", slug: "gimp" },
  { from: "Illustrator / CorelDRAW", to: "Inkscape", slug: "inkscape" },
  { from: "SPSS", to: "Jamovi / JASP / R", slug: "jamovi" },
  { from: "Mendeley", to: "Zotero", slug: "zotero" },
  { from: "NVivo", to: "QualCoder / Taguette", slug: "qualcoder" },
  { from: "Premiere Pro", to: "Kdenlive", slug: "kdenlive" },
  { from: "Adobe Audition", to: "Audacity", slug: "audacity" },
  { from: "Adobe Acrobat", to: "Okular / PDFsam", slug: "okular" },
  { from: "Notion / Evernote", to: "Obsidian / Joplin", slug: "obsidian" },
  { from: "WinRAR / IDM", to: "Manajer arsip bawaan / Persepolis", slug: null },
  { from: "Steam + games", to: "Steam + Proton (berjalan di Linux)", slug: null },
];
