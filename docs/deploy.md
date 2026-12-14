# Panduan Deploy GitHub Pages (`amas-sync.my.id`)

## 1. File yang Sudah Disiapkan
- `CNAME`: berisi `amas-sync.my.id`
- `.nojekyll`: menonaktifkan Jekyll di GitHub Pages
- `.github/workflows/deploy.yml`: auto-deploy saat push ke branch `main`
- `robots.txt` & `sitemap.xml`: sudah diarahkan ke `https://amas-sync.my.id/`

## 2. Push ke GitHub

Jalankan di terminal pada folder proyek (`d:\el.mas-dev\el.mas.sync`):

```bash
git init
git add .
git commit -m "Initial deploy portfolio amas-sync.my.id"
git branch -M main
git remote add origin https://github.com/el-mas-dev/NAMA-REPO.git
git push -u origin main
```

## 3. Atur DNS di Registrar Domain (`amas-sync.my.id`)

Tambahkan DNS record berikut di panel domain Anda:

**A Records** (untuk `amas-sync.my.id` / `@`):
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

**CNAME Record** (untuk `www`):
- Name: `www`
- Target: `el-mas-dev.github.io`

## 4. Aktifkan GitHub Pages

1. Buka repositori di GitHub -> **Settings -> Pages**.
2. Pada **Build and deployment -> Source**, pilih **GitHub Actions**.
3. Pada **Custom domain**, pastikan terisi `amas-sync.my.id` (otomatis terbaca dari file `CNAME`), lalu tunggu DNS terverifikasi dan centang **Enforce HTTPS**.
4. Cek tab **Actions** hingga status deploy hijau, lalu buka `https://amas-sync.my.id`.
