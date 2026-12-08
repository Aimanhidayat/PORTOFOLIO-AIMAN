# Website Portofolio — Mohd. Aiman Hidayat

Situs statis bilingual (ID/EN) dibangun dengan Astro, sesuai `PRD Website Portofolio — Mohd. Aiman Hidayat.md`.

## Menjalankan

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil di dist/
npm run preview   # pratinjau hasil build
```

Butuh Node.js ≥ 22.12. Proyek memakai Astro 6 karena Astro 7 butuh Node ≥ 22.23.4.
Setelah Node diperbarui, naikkan ke Astro 7 (`npm install astro@latest`) untuk menutup
peringatan keamanan dari `npm audit`.

## Struktur

| Lokasi | Isi |
| --- | --- |
| `src/data/site.ts` | Nama, email, LinkedIn, GitHub, Scholar, path CV, timeline pendidikan |
| `src/data/research.ts` | Isi halaman Riset (judul, status tesis, abstrak, metode) |
| `src/content/projects/<id\|en>/<slug>.md` | Studi kasus; slug yang sama di dua folder = pasangan terjemahan |
| `src/i18n/ui.ts` | Teks antarmuka dan rute per bahasa |
| `src/styles/global.css` | Token desain (warna, skala huruf, spasi) |
| `src/views/` | Tata letak tiap halaman, dipakai bersama oleh /id/ dan /en/ |
| `public/cv/` | File CV PDF (ID dan EN) |
| `cv-source/` | Sumber CV (HTML). Ubah isinya, lalu cetak ulang ke PDF: buka file di Edge/Chrome → Print → Save as PDF, ukuran A4, margin None, centang Background graphics |
| `public/images/` | Ilustrasi SVG: `hero-system.svg`, sampul studi kasus (`cover-*.svg`, dipasang lewat field `cover` di frontmatter), `pattern-grid.svg`, `kerinci-ridge.svg` (siluet Kerinci di tepi atas footer) |
| `src/assets/gunung-kerinci.jpg` | Foto latar hero dan kepala halaman. Astro membuat versi WebP 640–1920 px otomatis (`src/components/PhotoBackdrop.astro`). Isi kredit foto di `site.photoCredit` |
| `src/assets/aiman-face.jpg` | Foto profil (bulat di hero Beranda, kartu profil Tentang, dan CV). Ganti file ini untuk memperbarui foto |
| `src/components/Icon.astro` | Ikon SVG garis (dipakai di tombol, keahlian, kontak, footer) |

### Menambah studi kasus (NF-10)

1. Salin salah satu file di `src/content/projects/id/` atau `en/`, beri slug baru.
2. Isi frontmatter (judul, peran, tag, satu baris hasil, `order`).
3. Tulis 5 bagian wajib: Konteks dan masalah, Peran, Metode, Hasil, Refleksi.
4. Buat versi ringkas (≤ 300 kata) dengan slug yang sama di folder bahasa lainnya, `kind: summary`.

Tidak perlu menyunting kode; kartu, daftar proyek, filter tag, dan sitemap diperbarui otomatis.

## Deploy ke GitHub Pages

1. Buat repositori GitHub dan unggah folder ini (tanpa `node_modules/` dan `dist/`).
2. Settings › Pages › Source: **GitHub Actions**.
3. Settings › Secrets and variables › Actions › **Variables**:
   - `SITE_URL`: mis. `https://aimanhidayat.com` atau `https://<username>.github.io`
   - `BASE_PATH`: isi `/<nama-repo>` hanya jika situs di `https://<username>.github.io/<nama-repo>/`
   - `CF_ANALYTICS_TOKEN` (opsional): token Cloudflare Web Analytics
4. Setiap push ke `main` menjalankan `.github/workflows/deploy.yml`.

## Daftar periksa sebelum rilis (gate)

**Konten**
- [ ] `src/data/site.ts`: URL LinkedIn dan GitHub asli (saat ini placeholder; email sudah diisi)
- [x] `public/cv/`: dua PDF CV (dibuat dari `cv-source/`); tinjau isinya sebelum rilis
- [ ] Foto Gunung Kerinci: pastikan izin/lisensi dan isi `photoCredit` di `src/data/site.ts`
- [ ] `src/data/research.ts`: status tesis sesuai tahap nyata
- [ ] Setiap studi kasus: baca komentar `# TODO` di frontmatter, verifikasi isi, lalu hapus `draft: true`
- [ ] Studi kasus microservices: tambahkan diagram sebelum/sesudah
- [ ] Studi kasus taksonomi: tambahkan angka nyata (basis data, jumlah studi) sebagai `metrics`
- [ ] Halaman Tentang (`src/views/AboutPage.astro`): tinjau biografi; tambahkan S1 di `education`
- [ ] Tidak ada data Diskominfo/temuan tesis tanpa izin tertulis dan persetujuan pembimbing

**NF-07 Data pribadi**: tidak ada NIM, NIK, alamat rumah, atau nomor telepon pribadi.

**QA (NF-01–NF-06)**
- [ ] Lighthouse seluler ≥ 90 di keempat kategori
- [ ] axe DevTools: 0 pelanggaran; uji keyboard manual (Tab, skip link, menu seluler, Esc)
- [ ] Hero terbaca tanpa scroll di 360×640
- [ ] Rich Results Test untuk schema.org/Person; Search Console untuk sitemap dan hreflang
- [ ] Uji di Chrome, Firefox, Safari, Edge; lebar 360–1440 px
