# Struktur Proyek & Arsitektur Kode (`struktur.md`)

Dokumen ini menjelaskan struktur direktori, tanggung jawab setiap file, serta konvensi teknis proyek agar siap dikelola dan di-deploy di **GitHub Pages**.

---

## 1. Pohon Direktori Lengkap

```text
el.mas.sync/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Pipeline CI/CD otomatis ke GitHub Pages
├── .editorconfig                   # Konsistensi indentasi, charset, dan line ending
├── .gitignore                      # Filter file sistem, editor, dan node_modules
├── .nojekyll                       # Menonaktifkan Jekyll di GitHub Pages
├── index.html                      # Halaman utama (Home)
├── manifest.webmanifest            # Konfigurasi Web App Manifest
├── robots.txt                      # Aturan crawler mesin pencari
├── sitemap.xml                     # Peta situs XML dasar
├── README.md                       # Halaman utama dokumentasi & indeks file .md
├── docs/
│   ├── design.md                   # Sistem desain & spesifikasi visual UI
│   ├── struktur.md                 # Dokumen arsitektur & struktur direktori
│   ├── komponen.md                 # Katalog komponen UI & perilaku interaktif
│   ├── konten.md                   # Inventaris teks, tautan, & slot media untuk review
│   ├── deploy.md                   # Panduan lengkap deployment GitHub Pages
│   └── checklist.md                # Daftar periksa review desain, QA, dan rilis
└── src/
    ├── pages/
    │   ├── aboutme.html            # Halaman About Me
    │   ├── stack.html              # Halaman Tech Stack
    │   ├── project.html            # Halaman Daftar Proyek
    │   └── contact.html            # Halaman Kontak & Formulir
    ├── assets/
    │   ├── fonts/
    │   │   └── .gitkeep            # Tempat font self-hosted (.woff2) jika diperlukan
    │   ├── icons/
    │   │   └── favicon.svg         # Ikon vektor brand & favicon
    │   └── images/
    │       ├── hero-illustration.svg
    │       ├── phone-mockup.svg    # Mockup layar profil Instagram di Hero
    │       ├── feed-1.svg          # Placeholder kartu Feed 1
    │       ├── feed-2.svg          # Placeholder kartu Feed 2
    │       ├── feed-3.svg          # Placeholder kartu Feed 3
    │       ├── social-1.svg        # Placeholder poster Social Media 1
    │       ├── social-2.svg        # Placeholder poster Social Media 2
    │       ├── social-3.svg        # Placeholder poster Social Media 3
    │       ├── social-4.svg        # Placeholder poster Social Media 4
    │       ├── story-1.svg         # Placeholder Instastory 1
    │       ├── story-2.svg         # Placeholder Instastory 2
    │       └── story-3.svg         # Placeholder Instastory 3
    ├── css/
    │   ├── main.css                # Entry point CSS (mengimpor semua modul)
    │   ├── base/
    │   │   ├── reset.css           # Modern CSS reset & utilitas aksesibilitas
    │   │   ├── variables.css       # Design tokens (warna, gradien, tipografi, spasi)
    │   │   └── typography.css      # Tipografi dasar & pola heading
    │   ├── layout/
    │   │   ├── grid.css            # Container, blueprint background, sistem grid
    │   │   ├── header.css          # Navbar pill brand, nav menu, profile button
    │   │   └── footer.css          # Footer ringkas & link navigasi
    │   ├── components/
    │   │   ├── buttons.css         # Tombol pill biru, pill kuning + panah, icon btn
    │   │   ├── cards.css           # Kartu portofolio, efek hover, badge highlight
    │   │   ├── forms.css           # Gaya input formulir
    │   │   └── modal.css           # Lightbox preview karya & toast notifikasi
    │   └── pages/
    │       └── home.css            # Tata letak Hero, Showcase Feed, Social, Instastory
    └── js/
        ├── main.js                 # Entry point ES Module
        ├── config/
        │   └── constants.js        # Konstanta & konfigurasi aplikasi
        ├── utils/
        │   ├── dom.js              # Helper query DOM (`qs`, `qsa`)
        │   └── storage.js          # Wrapper aman `localStorage`
        ├── services/
        │   └── api.js              # Wrapper Fetch API untuk ekspansi backend
        └── components/
            ├── navbar.js           # Menu mobile responsif, state aktif, scroll shadow
            ├── theme.js            # Manajemen tema Light/Dark opsional
            ├── modal.js            # Modal pratinjau karya / info akun + toast
            └── formHandler.js      # Validasi formulir sisi klien
```

---

## 2. Prinsip Arsitektur

1. **Zero-Build & GitHub Pages Ready**
   - Tidak memerlukan Webpack, Vite, atau bundler lain untuk berjalan.
   - Seluruh aset di HTML dan manifest memakai **path relatif** (`./src/...`), sehingga aman dijalankan di domain root maupun subpath repositori GitHub Pages (`/nama-repo/`).
2. **Pemisahan Tanggung Jawab (Separation of Concerns)**
   - **HTML**: Struktur semantik murni (`header`, `main`, `section`, `article`, `footer`).
   - **CSS**: Dibagi berlapis (`base` -> `layout` -> `components` -> `pages`) melalui `@import` di `src/css/main.css`.
   - **JS**: Menggunakan native **ES Modules** (`type="module"`) dengan inisialisasi aman (tidak melempar error jika elemen tertentu tidak ada di halaman sekunder).
3. **Kemudahan Penggantian Konten**
   - Seluruh aset mockup sementara berformat SVG ringan di `src/assets/images/` agar tampil rapi seketika dan mudah diganti dengan gambar `.webp`/`.png` asli saat proses review konten.
