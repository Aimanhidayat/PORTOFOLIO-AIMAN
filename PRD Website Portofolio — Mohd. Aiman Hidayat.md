# PRD Website Portofolio — Mohd. Aiman Hidayat

Dec 8, 2026 · @Aiman

## Ringkasan

Website portofolio statis dan bilingual (ID–EN) yang memosisikan Mohd. Aiman Hidayat sebagai *Information Systems & Digital Government Analyst*. Website ini ditujukan untuk tiga pembaca: rekruter swasta, instansi pemerintah/GovTech, dan kalangan akademik. Versi 1.0 ditargetkan terbit dalam 4 minggu dengan tiga studi kasus dan biaya hosting Rp0.

Tiga keputusan di bawah belum dikonfirmasi oleh pemilik. Semuanya diambil sebagai asumsi kerja dan dapat diubah tanpa merombak struktur dokumen.

| Asumsi | Nilai yang dipakai | Dampak jika diubah |
| --- | --- | --- |
| Positioning | Information Systems & Digital Government Analyst | Hero, meta title, dan urutan studi kasus |
| Studi kasus awal | Tesis SPBE–Pemdi Jambi; migrasi monolith ke microservices; analisis taksonomi riset e-government | Isi halaman Proyek |
| Warna aksen | Biru tua (#1E3A8A) | Token warna saja |

## Latar belakang dan tujuan

Masalah utama: bukti kompetensi pemilik saat ini hanya berupa CV, sehingga pembaca tidak bisa menilai cara berpikir dan kualitas analisisnya. Pemilik adalah mahasiswa Magister Informatika UII, konsentrasi Sistem Informasi Enterprise, angkatan 2025. Ia sedang menyusun tesis analisis kesenjangan transisi SPBE ke Pemerintah Digital (Pemdi) di Provinsi Jambi.

Konteks kebijakan tesis menjadi pembeda yang kuat. Perpres 82/2023 menetapkan percepatan transformasi digital melalui Aplikasi SPBE Prioritas, dengan integrasi dan interoperabilitas sebagai prioritas ([data.go.id](https://data.go.id/news/2024/01/peran-satu-data-indonesia-pada-perpres-nomor-82-tahun-2023-sebagai-layanan-pertukaran-data/415)). Tidak banyak kandidat yang mampu menunjukkan analisis empiris di tingkat pemerintah daerah.

| Kode | Tujuan | Ukuran |
| --- | --- | --- |
| T1 | Menampilkan bukti kompetensi yang dapat diverifikasi | 3 studi kasus terbit pada v1.0 |
| T2 | Mengubah kunjungan menjadi kontak | Klik CTA (unduh CV, email, LinkedIn) |
| T3 | Membangun kredibilitas akademik | Halaman Riset dengan abstrak tesis dan status publikasi |
| T4 | Menjadi sampel kerja teknis | Skor Lighthouse ≥ 90 dan lolos WCAG 2.2 AA |

## Persona pengguna

Ketiga persona membaca bukti yang sama, yaitu tesis dan studi kasus, tetapi masing-masing mencari sinyal yang berbeda. Karena itu, setiap studi kasus wajib memuat tiga lapis informasi: hasil, metode, dan dasar teori.

| Persona | Pertanyaan yang dibawa | Waktu baca | Sinyal yang dicari | CTA utama |
| --- | --- | --- | --- | --- |
| Rekruter swasta (HR, hiring manager) | Apakah kandidat bisa menganalisis kebutuhan dan merancang sistem? | 30–90 detik | Peran, metode, artefak (BPMN, ERD, diagram arsitektur) | Unduh CV |
| Instansi pemerintah / GovTech | Apakah kandidat memahami regulasi SPBE/Pemdi dan konteks daerah? | 2–5 menit | Analisis kesenjangan, rujukan regulasi, rekomendasi | Email / unduh ringkasan kebijakan |
| Akademik (dosen, pemberi beasiswa) | Apakah kandidat punya arah riset yang jelas? | 3–10 menit | Pertanyaan riset, kerangka teori, metodologi, publikasi | Halaman Riset / Google Scholar |

Prioritas desain mengikuti persona dengan waktu baca tersingkat, yaitu rekruter. Hero dan kartu proyek harus terbaca dalam 30 detik, sedangkan detail untuk persona lain ditempatkan satu klik lebih dalam.

## Ruang lingkup

Versi 1.0 adalah situs statis tanpa backend, tanpa basis data, dan tanpa akun pengguna. Semua fitur di luar daftar *in-scope* ditunda ke v2.

**In-scope (v1.0)**

- 5 halaman inti (lihat Arsitektur informasi) dalam dua bahasa
- 3 halaman studi kasus dengan template yang seragam
- CV dalam format PDF yang dapat diunduh, versi ID dan EN
- Formulir kontak melalui layanan pihak ketiga gratis, atau tautan mailto
- SEO dasar, Open Graph, sitemap, dan data terstruktur schema.org/Person
- Analitik yang menghormati privasi, tanpa cookie

**Out-of-scope (ditunda ke v2 atau tidak dikerjakan)**

- Blog dengan CMS
- Mode gelap
- Animasi kompleks, 3D, atau efek parallax
- Panel admin dan login
- Bahasa ketiga

## Arsitektur informasi

Situs terdiri dari 5 halaman inti per bahasa, 1 tautan unduh CV, dan 3 halaman studi kasus. Semua halaman dapat dicapai dalam maksimal dua klik dari Beranda.

&#91;embedded content: peta situs v1.0 · 5 halaman inti, unduh CV, 3 studi kasus\]

Proyek diberi warna aksen karena halaman ini memuat bukti kompetensi. Setiap halaman lain, termasuk Riset dan Tentang, mengarahkan kembali ke studi kasus.

## Kebutuhan fungsional

Terdapat 14 kebutuhan: 9 *Must*, 3 *Should*, dan 2 *Could*. Prioritas memakai MoSCoW. Hanya kebutuhan *Must* yang menjadi syarat rilis v1.0.

| ID | Kebutuhan | Prioritas | Kriteria penerimaan |
| --- | --- | --- | --- |
| F-01 | Hero berisi nama, positioning, satu kalimat nilai, dan 2 CTA | Must | Terbaca tanpa scroll pada layar 360×640 |
| F-02 | Pengalih bahasa ID/EN di header | Must | URL terpisah (/id/, /en/), pilihan bahasa tersimpan di URL |
| F-03 | Daftar proyek berupa kartu (judul, peran, tag, satu baris hasil) | Must | 3 kartu tampil di halaman Beranda dan Proyek |
| F-04 | Halaman studi kasus dengan template tetap | Must | 5 bagian wajib terisi (lihat Strategi konten) |
| F-05 | Halaman Riset (abstrak tesis, status, kerangka) | Must | Status tesis dinyatakan eksplisit (mis. "proposal disetujui") |
| F-06 | Halaman Tentang dan timeline pendidikan | Must | Memuat UII, konsentrasi SIE, dan asal daerah (opsional) |
| F-07 | Unduh CV PDF per bahasa | Must | Ukuran file ≤ 500 KB, nama file berisi nama dan tahun |
| F-08 | Kontak: email, LinkedIn, GitHub | Must | Semua tautan aktif dan dibuka di tab yang sama |
| F-09 | Navigasi responsif dengan menu seluler | Must | Bisa dioperasikan dengan keyboard; ada tautan *skip to content* |
| F-10 | Formulir kontak | Should | Ada perlindungan spam; pesan sukses dan gagal ditampilkan |
| F-11 | Filter proyek berdasarkan tag | Should | Tetap berfungsi tanpa JavaScript (semua proyek tampil) |
| F-12 | Ringkasan kebijakan 1 halaman (PDF) untuk instansi | Should | Hanya diterbitkan setelah izin data diperoleh |
| F-13 | Halaman Publikasi | Could | Ditampilkan setelah ada ≥ 1 publikasi |
| F-14 | Tombol salin email | Could | Memberi umpan balik "tersalin" yang terbaca pembaca layar |

## Kebutuhan non-fungsional

Target performa memakai ambang "baik" Core Web Vitals yang diukur pada persentil ke-75 kunjungan: LCP ≤ 2,5 detik, INP ≤ 200 ms, dan CLS ≤ 0,1 ([web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)). Target aksesibilitas adalah WCAG 2.2 tingkat AA, yang menjadi W3C Recommendation sejak 5 Oktober 2023 ([W3C](https://www.w3.org/TR/WCAG22/)).

| ID | Kategori | Kebutuhan | Cara uji |
| --- | --- | --- | --- |
| NF-01 | Performa | LCP ≤ 2,5 dtk; INP ≤ 200 ms; CLS ≤ 0,1 | PageSpeed Insights, profil seluler |
| NF-02 | Performa | Total halaman Beranda ≤ 500 KB; JavaScript ≤ 50 KB | Tab Network di DevTools |
| NF-03 | Aksesibilitas | WCAG 2.2 AA; kontras teks ≥ 4,5:1 | axe DevTools + uji keyboard manual |
| NF-04 | Aksesibilitas | Target sentuh ≥ 24×24 px (SC 2.5.8) | Inspeksi manual |
| NF-05 | SEO | Tag hreflang ID/EN, sitemap.xml, meta description per halaman | Google Search Console |
| NF-06 | SEO | Data terstruktur schema.org/Person | Rich Results Test |
| NF-07 | Keamanan | HTTPS wajib; tidak ada data pribadi sensitif (NIK, alamat rumah, nomor telepon pribadi) | Tinjauan konten |
| NF-08 | Privasi | Analitik tanpa cookie; tanpa banner persetujuan | Tinjauan konfigurasi |
| NF-09 | Kompatibilitas | Dua versi terakhir Chrome, Firefox, Safari, dan Edge; lebar 360–1440 px | Uji lintas perambat |
| NF-10 | Pemeliharaan | Konten disimpan dalam Markdown; menambah proyek tanpa menyunting kode | Uji tambah 1 proyek |

Nomor induk mahasiswa (NIM) juga tidak ditampilkan. Data ini tidak dibutuhkan oleh pembaca mana pun dan hanya menambah risiko penyalahgunaan identitas.

## Spesifikasi desain

Arah desainnya adalah minimalis editorial: latar putih, satu warna aksen biru tua, tipografi yang tegas, dan grid 12 kolom yang rapi. Daya tarik dibangun lewat hierarki tipografi dan ruang kosong, bukan ilustrasi atau dekorasi. Kotak kosong dan kartu tanpa isi dilarang.

**Prinsip**

1. Satu aksen saja. Biru tua hanya dipakai untuk CTA, tautan, dan satu penanda aktif per layar.
2. Isi lebih dulu daripada wadah. Setiap kartu wajib memuat hasil yang konkret, bukan hanya judul.
3. Garis grid terlihat. Garis tipis abu-abu memisahkan bagian, menggantikan bayangan dan gradien.
4. Gerak secukupnya. Transisi ≤ 200 ms, dan dimatikan bila pengguna mengaktifkan `prefers-reduced-motion`.

**Token warna**

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| bg | #FFFFFF | Latar halaman |
| surface | #F8FAFC | Latar bagian alternatif |
| text-primary | #0F172A | Judul dan isi |
| text-secondary | #475569 | Keterangan dan metadata |
| border | #E2E8F0 | Garis grid dan pemisah |
| accent | #1E3A8A | CTA, tautan, fokus |
| accent-hover | #1E40AF | Status hover |

Kontras terhadap putih, dihitung dengan rumus luminans relatif WCAG: text-primary 17,85:1; text-secondary 7,58:1; accent 10,36:1; accent-hover 8,72:1. Keempatnya melampaui batas AA 4,5:1.

**Tipografi dan tata letak**

| Elemen | Spesifikasi |
| --- | --- |
| Huruf judul | Plus Jakarta Sans 700 (gratis, Google Fonts, self-host) |
| Huruf isi | Inter 400/500 |
| Skala | 14 / 16 / 20 / 28 / 40 / 56 px (rasio sekitar 1,25–1,4) |
| Panjang baris isi | 60–75 karakter |
| Grid | 12 kolom, kontainer maks 1120 px, gutter 24 px, margin seluler 20 px |
| Spasi | Kelipatan 8 px; jarak antarbagian 96 px desktop, 64 px seluler |
| Sudut | 8 px untuk kartu dan tombol |

**Komponen**

- Header: nama di kiri; navigasi dan pengalih ID/EN di kanan; garis bawah 1 px
- Hero: judul 56 px, satu kalimat nilai, CTA utama (aksen penuh) dan CTA sekunder (garis)
- Kartu proyek: tag, judul, peran, satu baris hasil, tautan "Baca studi kasus"
- Blok metrik: angka besar dengan label kecil, maksimal 3 per baris
- Timeline pendidikan: garis vertikal tipis dengan titik aksen untuk entri terbaru
- Footer: kontak, tautan CV, dan tahun

## Strategi konten dan bilingual

Konten menjadi risiko terbesar proyek ini, bukan kode. Saat ini yang tersedia baru CV dan materi tesis yang masih berjalan. Karena itu, penulisan konten dimulai pada minggu pertama, bersamaan dengan desain.

**Template studi kasus (wajib, 600–1.000 kata)**

1. Konteks dan masalah: siapa yang terdampak dan mengapa penting (≤ 120 kata)
2. Peran Anda: kerjakan sendiri atau dalam tim; bagian mana yang Anda tangani
3. Metode: kerangka, teknik, dan alat (mis. gap analysis, BPMN, ADR)
4. Hasil: temuan atau artefak; angka bila ada, tanpa klaim yang tidak bisa diverifikasi
5. Refleksi: keterbatasan dan apa yang akan dilakukan berbeda

**Tiga studi kasus awal**

| Studi kasus | Persona utama | Status materi | Catatan |
| --- | --- | --- | --- |
| Kesenjangan transisi SPBE ke Pemdi, Provinsi Jambi (Indikator 19–20, SP4N-LAPOR!) | Instansi, akademik | Tesis berjalan | Diberi label *work in progress*; data Diskominfo hanya ditampilkan setelah ada izin |
| Migrasi monolith ke microservices | Rekruter swasta | Tugas kuliah selesai | Tampilkan diagram arsitektur sebelum/sesudah dan alasan keputusan |
| Analisis taksonomi riset e-government | Akademik | Tugas kuliah selesai | Tampilkan kerangka klasifikasi dan sumber literatur |

**Aturan bilingual**

| Konten | Versi sumber | Versi kedua |
| --- | --- | --- |
| Beranda, Tentang, navigasi | ID dan EN setara | — |
| Studi kasus teknis (microservices, taksonomi) | EN | ID ringkas (≤ 300 kata) |
| Studi kasus SPBE–Pemdi | ID | EN ringkas (≤ 300 kata) |
| CV | Dua PDF terpisah | — |

Dengan aturan ini, hanya satu versi lengkap per studi kasus yang perlu ditulis, bukan dua. Versi ringkas wajib menautkan ke versi lengkap dan diberi label bahasanya.

## Teknologi dan hosting

Rekomendasinya adalah Astro sebagai generator situs statis, dengan konten Markdown, dihosting di GitHub Pages. Biaya infrastruktur Rp0; satu-satunya biaya opsional adalah domain .com atau .id per tahun.

| Lapisan | Pilihan | Alasan | Alternatif |
| --- | --- | --- | --- |
| Generator | Astro | Menghasilkan HTML statis dengan JavaScript minimal secara bawaan; mendukung i18n routing | HTML/CSS murni (lebih sederhana, tetapi duplikasi konten untuk 2 bahasa) |
| Gaya | CSS murni + custom properties untuk token | Tanpa dependensi; token desain mudah diubah | Tailwind CSS |
| Konten | Markdown (content collections) | Proyek baru cukup ditambah 1 file | — |
| Hosting | GitHub Pages | Gratis, HTTPS, repositori sekaligus menjadi bukti kode | Vercel, Netlify, Cloudflare Pages |
| Formulir | Layanan formulir gratis atau mailto | Tidak perlu backend | — |
| Analitik | Layanan tanpa cookie (mis. Cloudflare Web Analytics) | Tidak perlu banner persetujuan | GoatCounter |
| Domain | aimanhidayat.com / .id (perlu dicek ketersediaannya) | Kredibilitas profesional | Subdomain github.io |

Kemampuan dan kebijakan layanan pihak ketiga di atas belum diverifikasi ulang untuk Desember 2026. Periksa batas paket gratis masing-masing sebelum dipakai.

## Metrik keberhasilan

Ukuran keberhasilan yang paling penting adalah kontak nyata (undangan wawancara, email, atau ajakan kolaborasi), bukan jumlah kunjungan. Situs portofolio umumnya bertrafik rendah, sehingga target kunjungan tidak dijadikan syarat keberhasilan.

| Metrik | Target (3 bulan pertama setelah rilis) | Sumber data |
| --- | --- | --- |
| Kontak masuk yang menyebut situs | ≥ 3 | Email/LinkedIn, dicatat manual |
| Unduhan CV | Dipantau; belum ada target sampai ada data dasar | Event analitik |
| Pembaca studi kasus yang menggulir ≥ 75% halaman | Dipantau | Event analitik |
| Lighthouse (Performance, Accessibility, Best Practices, SEO) | ≥ 90 di keempat kategori | Lighthouse, profil seluler |
| Pelanggaran WCAG 2.2 AA otomatis | 0 | axe DevTools |
| Studi kasus terbit | 3 pada v1.0; +1 per semester | Repositori |

Target ≥ 3 kontak ditetapkan sebagai patokan awal, bukan berdasarkan data pembanding. Target ini perlu direvisi setelah 3 bulan.

## Roadmap

Versi 1.0 direncanakan rilis pada pekan 4–10 Januari 2027, dengan asumsi pengerjaan mulai 14 Desember 2026. Situs tidak boleh rilis sebelum kedua gate terlewati.

&#91;embedded content: roadmap v1.0 · 4 minggu, 2 gate\]

Minggu ketiga bertepatan dengan libur akhir tahun. Jika tertunda, seluruh jadwal digeser; QA tidak dipangkas. Pasca-rilis: satu studi kasus baru per semester, dan halaman Publikasi (F-13) dibuka setelah ada publikasi pertama.

## Risiko dan mitigasi

Risiko tertinggi adalah konten studi kasus yang tidak selesai, sehingga situs terbit sebagai CV berformat HTML. Risiko kedua adalah publikasi data tesis tanpa izin.

| Risiko | Dampak | Kemungkinan | Mitigasi |
| --- | --- | --- | --- |
| Konten studi kasus tidak selesai tepat waktu | Tinggi | Tinggi | Penulisan dimulai minggu 1; rilis ditunda daripada terbit dengan kartu kosong |
| Data Diskominfo Jambi atau hasil tesis dipublikasikan tanpa izin | Tinggi | Sedang | Hanya tampilkan metode dan kerangka sebelum izin tertulis dan persetujuan pembimbing |
| Positioning terlalu lebar untuk tiga persona | Sedang | Sedang | Satu label positioning; perbedaan persona ditangani lewat CTA dan lapisan konten |
| Versi EN tertinggal dari versi ID | Sedang | Tinggi | Aturan versi sumber; label bahasa pada versi ringkas |
| Desain terlihat generik/template | Sedang | Sedang | Hierarki tipografi tegas dan metrik konkret di setiap kartu; hindari ilustrasi stok |
| Data pribadi bocor (NIM, telepon, alamat) | Tinggi | Rendah | Daftar periksa NF-07 sebelum setiap rilis |

## Daftar pustaka

1. McQuade, B., & Pollard, B. (2020, diperbarui 7 Mei 2025). *How the Core Web Vitals metrics thresholds were defined*. web.dev, Google. <https://web.dev/articles/defining-core-web-vitals-thresholds>
2. Republik Indonesia. (2018). *Peraturan Presiden Nomor 95 Tahun 2018 tentang Sistem Pemerintahan Berbasis Elektronik*. Disebut dalam [KemenPANRB](https://menpan.go.id/site/berita-terkini/akselerasi-spbe-pembentukan-ina-digital-dan-upaya-cepat-integrasi-layanan-publik-digital).
3. Republik Indonesia. (2023). *Peraturan Presiden Nomor 82 Tahun 2023 tentang Percepatan Transformasi Digital dan Keterpaduan Layanan Digital Nasional*. Ditetapkan 18 Desember 2023. [JDIH BPK](https://peraturan.bpk.go.id/Details/273981/perpres-no-82-tahun-2023)
4. Satu Data Indonesia. (2024, 30 Januari). *Peran Satu Data Indonesia pada Perpres Nomor 82 Tahun 2023 sebagai Layanan Pertukaran Data*. [data.go.id](https://data.go.id/news/2024/01/peran-satu-data-indonesia-pada-perpres-nomor-82-tahun-2023-sebagai-layanan-pertukaran-data/415)
5. W3C. (2023, 5 Oktober; revisi 12 Desember 2024). *Web Content Accessibility Guidelines (WCAG) 2.2*. W3C Recommendation. <https://www.w3.org/TR/WCAG22/>
6. W3C. (t.t.). *WCAG 2.2 publication history*. <https://www.w3.org/standards/history/WCAG22>
