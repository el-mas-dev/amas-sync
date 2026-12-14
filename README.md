# el-mas.sync

Portofolio web statis milik **Ahmad Syaifulloh** (Junior Full Stack Developer). Dibangun dengan HTML5, CSS modular, dan JavaScript ES Modules tanpa bundler untuk deployment langsung di GitHub Pages.

## Dokumentasi

| Dokumen | Isi |
| :--- | :--- |
| [design.md](./docs/design.md) | Palet warna, gradien, tipografi, dan tata letak antarmuka |
| [struktur.md](./docs/struktur.md) | Pohon direktori `src/` dan pemetaan berkas |
| [komponen.md](./docs/komponen.md) | Daftar komponen UI dan kontrol interaktif |
| [konten.md](./docs/konten.md) | Daftar teks, tautan, dan aset gambar halaman |
| [deploy.md](./docs/deploy.md) | Konfigurasi dan langkah publish ke GitHub Pages |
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
