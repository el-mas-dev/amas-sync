# Katalog Komponen (`komponen.md`)

Daftar komponen UI pada proyek dan lokasi gaya/skripnya.

- **Brand Pill (`.brand-pill`)**: Badge biru di kiri navbar berisi ikon SVG dan nama `el-mas.sync`. Gaya di `src/css/layout/header.css`.
- **Nav Link & Active Pill (`.nav-link`)**: Tautan navigasi halaman (`Home`, `About Me`, `Stack`, `Project`, `Contact`). Halaman aktif ditandai `aria-current="page"` dengan latar `--color-brand-lime`.
- **Mobile Nav Toggle (`.nav-toggle`)**: Mengontrol menu drawer di bawah `900px` melalui `src/js/components/navbar.js`.
- **Profile Corner Button (`.profile-corner`, `.profile-btn`)**: Tombol bulat di kanan header. Di halaman utama membuka modal info; di subhalaman mengarah ke `contact.html` atau `aboutme.html`.
- **Hero Highlight & Cursor (`.hero-highlight`, `.hero-cursor`)**: Highlight kuning di belakang kata `Developer` dengan ikon panah kursor SVG di sebelahnya.
- **CTA Pill Buttons (`.btn--brand-blue`, `.btn--brand-lime`, `.btn--feed`)**: Tombol kapsul dengan variasi ikon panah bulat di sisi kanan (`src/css/components/buttons.css`).
- **Phone Mockup (`.phone-backdrop`, `.phone-frame`)**: Mockup perangkat miring di atas blok kuning limau pada kolom kanan Hero.
- **Portfolio Card (`.portfolio-card`, `.portfolio-card--story`)**: Kartu gambar rasio `4:5` dan `9:16` yang memicu modal pratinjau lewat atribut `data-modal-open` (`src/js/components/modal.js`).
- **Contact Form (`.form-card`, `[data-contact-form]`)**: Formulir di `src/pages/contact.html` dengan validasi nama, email, dan panjang pesan via `src/js/components/formHandler.js`.
- **Theme Toggle (`[data-theme-toggle]`)**: Tombol di footer untuk beralih mode terang/gelap dengan ikon SVG dan penyimpanan `localStorage` (`src/js/components/theme.js`).
