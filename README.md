# el-mas.sync — Ahmad Syaifulloh

Portofolio web statis milik **Ahmad Syaifulloh** (Web Developer & Ongoing Mobile Development) yang aktif di **[amas-sync.my.id](https://amas-sync.my.id/)**. Dibangun dengan HTML5 semantik, CSS modular, dan JavaScript ES Modules tanpa bundler untuk deployment langsung di GitHub Pages.

## Fitur Utama

- **Navigasi Sidebar (`el-masOS`)**: Floating left sidebar yang dapat dibuka/tutup di desktop maupun mobile, dilengkapi status `Online` dan jam real-time.
- **7 Halaman Terpisah**: `Home`, `About Me`, `Stack`, `Project`, `Publikasi`, `Prestasi`, dan `Contact`.
- **Multi-Bahasa (`ID` / `EN`) & Tema (`Light` / `Dark`)**: Tersimpan di `localStorage` tanpa kedipan saat berpindah halaman.
- **Interaktif**: Command Palette (`Ctrl+K`), filter kategori proyek, pratinjau proyek/sertifikasi, animasi teks masuk-keluar, scroll reveal, progress bar, dan salin email 1-klik.
- **Tech Stack & Creative Tools**:
  - Programming, Frontend, Mobile, Backend & Database, DevOps (`skillicons.dev`)
  - Design & Video Editing: **CapCut**, **Canva**, **OBS Studio**

## Dokumentasi

| Dokumen | Isi |
| :--- | :--- |
| [design.md](./docs/design.md) | Palet warna, gradien, tipografi, dan tata letak antarmuka |
| [struktur.md](./docs/struktur.md) | Pohon direktori `src/` dan pemetaan berkas |
| [komponen.md](./docs/komponen.md) | Daftar komponen UI dan kontrol interaktif |
| [konten.md](./docs/konten.md) | Daftar teks, tautan, dan aset gambar halaman |
| [deploy.md](./docs/deploy.md) | Konfigurasi dan langkah publish ke GitHub Pages (`amas-sync.my.id`) |
| [checklist.md](./docs/checklist.md) | Pengecekan fungsi dan tampilan sebelum rilis |

## Menjalankan di Lokal

Proyek memakai `<script type="module">`, jadi buka melalui server lokal:

```bash
python -m http.server 5500
```

Atau dengan Node.js:

```bash
npx serve .
```
