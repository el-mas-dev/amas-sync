# Sistem Desain (`design.md`)

Spesifikasi visual untuk portofolio **Ahmad Syaifulloh (`el-mas.sync`)**.

## 1. Latar & Bentuk

- **Latar Blueprint**: Putih dengan garis grid biru tipis (`rgba(0, 140, 255, 0.11)`) dan radial glow lembut warna cyan serta kuning limau.
- **Radius Sudut**: Kapsul (`9999px`) untuk tombol dan link aktif, `16px`–`28px` untuk kartu dan panel kontainer.

## 2. Palet Warna

| Token | Nilai Hex | Pemakaian |
| :--- | :--- | :--- |
| `--color-brand-blue` | `#008CFF` | Judul nama, badge brand, tombol primer, ikon kursor |
| `--color-brand-blue-dark` | `#0070D1` | Hover tombol biru |
| `--color-brand-cyan` | `#38BDF8` | Titik awal gradien kontainer showcase |
| `--color-brand-lime` | `#EAFF00` | Pill link aktif navbar, highlight kata `Developer`, tombol `View Account`, latar mockup HP |
| `--color-brand-lime-hover` | `#D8EC00` | Hover tombol kuning |
| `--color-bg` | `#FFFFFF` | Latar halaman mode terang |
| `--color-text` | `#1E293B` | Teks utama dan judul bagian |
| `--color-text-muted` | `#475569` | Teks deskripsi dan label sekunder |

### Gradien Showcase
- **Feed Showcase**: `linear-gradient(180deg, #00A6FF 0%, #6CE3FF 48%, #EAFF00 100%)`
- **Instastory Showcase**: `linear-gradient(125deg, #38BDF8 0%, #7DD3FC 42%, #EAFF00 100%)`

## 3. Tipografi

- **Font**: `'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif`
- **Hero Title**: `clamp(2.1rem, 4.4vw, 3.35rem)`, `font-weight: 800`
- **Section Heading**: `clamp(1.35rem, 2.4vw, 1.85rem)`, `font-weight: 800`
- **Body**: `1rem`, `line-height: 1.65`

## 4. Breakpoint Responsif

- **Desktop (`>= 961px`)**: Hero 2 kolom, Featured Projects 3 kolom, Social Media 4 kolom, Instastory 3 kolom.
- **Tablet (`701px`–`960px`)**: Social Media turun ke 2 kolom; navbar berpindah ke drawer di bawah `900px`.
- **Mobile (`<= 700px`)**: Hero menumpuk 1 kolom; Featured Projects dan Instastory menjadi 1 kolom, Social Media tetap 2 kolom.
