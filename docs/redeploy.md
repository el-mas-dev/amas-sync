# Panduan Push & Redeploy (GitHub Pages)

Situs `amas-sync.my.id` di-deploy otomatis oleh workflow `.github/workflows/deploy.yml` setiap ada push ke branch `main`. Panduan ini menjelaskan cara mengirim perubahan dan memastikan deploy berjalan.

## 1. Sebelum push

Jalankan dari folder proyek (`d:\el.mas-dev\el.mas.sync`):

```bash
git status                # lihat file yang berubah
git diff                  # periksa isi perubahan
git branch --show-current # harus menampilkan: main
```

Pastikan:
- Branch yang aktif adalah `main`. Cabang prototipe (misalnya `proto/...`) tidak di-deploy.
- Tidak ada file rahasia (`.env`, kunci API) ikut ter-stage.
- Halaman yang diubah sudah dicek minimal di browser lokal.

## 2. Commit dan push

```bash
git add <file-yang-diubah>     # atau: git add -A jika semua perubahan memang ingin dikirim
git commit -m "Pesan singkat yang menjelaskan perubahan"
git pull --ff-only origin main # pastikan sinkron dengan remote
git push origin main
```

Konvensi pesan commit:
- Gunakan kalimat imperatif dan singkat, misalnya `Add Arunika preview image`.
- Jangan tambahkan baris `Co-Authored-By` kecuali memang diminta.

Peringatan `LF will be replaced by CRLF` dari git adalah pengaturan line ending di Windows dan **tidak berbahaya**.

Sebelum push, jalankan juga pemeriksaan lokal:

```bash
node scripts/check.mjs
```

Pemeriksaan ini juga dijalankan otomatis di workflow sebelum deploy. Ia memeriksa terjemahan `data-i18n` di kedua bahasa, JSON-LD, referensi file, import JS, manifest, dan sitemap.

## 3. Pantau deploy

Setelah push, workflow berjalan otomatis (biasanya 1–2 menit).

- Buka tab **Actions** di repositori: https://github.com/el-mas-dev/amas-sync/actions
- Cari run **Deploy to GitHub Pages** dengan commit terbaru.
- Tunggu sampai status **success** (centang hijau).

Jika statusnya **failed**, buka run tersebut dan periksa langkah yang gagal.

## 4. Redeploy manual (tanpa perubahan kode)

Dipakai jika perlu menjalankan ulang deploy, misalnya setelah mengubah pengaturan Pages:

1. Buka **Actions** → **Deploy to GitHub Pages**.
2. Klik **Run workflow**, pilih branch `main`, lalu **Run workflow**.

## 5. Verifikasi situs live

Buka halaman yang baru diubah di:
- https://amas-sync.my.id/
- https://amas-sync.my.id/src/pages/project.html

Jika perubahan belum terlihat:
- Tunggu 1–2 menit, lalu muat ulang dengan **Ctrl+F5** (bersihkan cache).
- Pastikan run deploy sudah **success**.
- Buka mode incognito untuk memastikan bukan cache browser.

## 6. Membatalkan perubahan (rollback)

Jangan menghapus riwayat commit. Gunakan `revert`:

```bash
git revert <hash-commit-yang-salah>
git push origin main
```

Push ini juga memicu deploy ulang dengan isi yang sudah dikembalikan.

## 7. Masalah umum

| Gejala | Penyebab dan solusi |
| --- | --- |
| Push ditolak (`rejected, non-fast-forward`) | Remote berubah. Jalankan `git pull --ff-only origin main`, lalu push lagi. |
| Deploy tidak jalan setelah push | Pastikan push ke `main`, bukan cabang lain. Cek tab Actions. |
| Situs tidak berubah | Cache browser. Gunakan Ctrl+F5 atau incognito. |
| Domain tidak terbuka | Cek **Settings → Pages**: domain kustom terverifikasi dan **Enforce HTTPS** aktif. |
| Deploy gagal di langkah **Pemeriksaan sebelum deploy** | Jalankan `node scripts/check.mjs` di folder proyek untuk melihat daftar masalahnya, perbaiki, lalu push lagi. |
| Gambar tidak tampil | Cek nama file di HTML sama persis (huruf besar/kecil) dengan file di `src/assets`. |

## 8. Catatan

- Deploy mengunggah seluruh folder `.` ke GitHub Pages. Hindari menaruh file besar yang tidak dipakai di situs.
- Gambar sebaiknya dikompres (WebP) sebelum di-commit agar deploy tetap cepat.
