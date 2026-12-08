// Data pribadi dan tautan. Satu-satunya file yang perlu diubah untuk kontak dan CV.
// Daftar periksa NF-07: jangan tambahkan NIM, NIK, atau alamat rumah.
// Nomor WhatsApp ditampilkan atas permintaan pemilik (8 Des 2026).

export const site = {
  name: 'Mohd. Aiman Hidayat',
  email: 'aimanhidayat00034555@gmail.com',
  // WhatsApp: format internasional tanpa "+" dan tanpa angka 0 di depan (0822... → 62822...).
  whatsapp: '6282259364560',
  whatsappDisplay: '0822-5936-4560',
  // TODO(Aiman): ganti dengan URL profil asli.
  linkedin: 'https://www.linkedin.com/in/username',
  github: 'https://github.com/username',
  // Kosongkan jika belum punya profil Google Scholar; tautan tidak akan ditampilkan.
  scholar: '',
  // Kredit foto latar Gunung Kerinci (src/assets/gunung-kerinci.jpg), tampil di footer.
  // TODO(Aiman): isi nama fotografer/sumber, mis. 'Foto: Nama Fotografer'. Kosong = tidak ditampilkan.
  photoCredit: '',
  // F-07: file ditaruh di public/cv/, ≤ 500 KB, nama berisi nama dan tahun.
  cv: {
    id: '/cv/Mohd-Aiman-Hidayat-CV-2026-ID.pdf',
    en: '/cv/Mohd-Aiman-Hidayat-CV-2026-EN.pdf',
  },
} as const;

export type Lang = 'id' | 'en';

// Tautan yang langsung membuka chat WhatsApp, dengan pesan pembuka terisi.
const waGreeting: Record<Lang, string> = {
  id: 'Halo Aiman, saya melihat portofolio Anda dan ingin berdiskusi.',
  en: 'Hi Aiman, I saw your portfolio and would like to get in touch.',
};
export const whatsappUrl = (lang: Lang) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waGreeting[lang])}`;

export interface EducationEntry {
  period: string | Record<Lang, string>;
  institution: string;
  degree: Record<Lang, string>;
  detail: Record<Lang, string>;
  current?: boolean;
}

export const education: EducationEntry[] = [
  {
    period: { id: '2025 – sekarang', en: '2025 – present' },
    institution: 'Universitas Islam Indonesia (UII)',
    degree: {
      id: 'Magister Informatika',
      en: "Master's in Informatics",
    },
    detail: {
      id: 'Konsentrasi Sistem Informasi Enterprise (SIE). Tesis: analisis kesenjangan transisi SPBE ke Pemerintah Digital di Provinsi Jambi.',
      en: 'Enterprise Information Systems concentration. Thesis: gap analysis of the transition from SPBE (e-government) to Digital Government in Jambi Province.',
    },
    current: true,
  },
  {
    period: '2020 – 2024',
    institution: 'Universitas Islam Negeri (UIN) Sulthan Thaha Saifuddin Jambi',
    degree: { id: 'Sarjana Sistem Informasi (S1)', en: "Bachelor's in Information Systems" },
    detail: {
      id: 'Program Studi Sistem Informasi, Fakultas Sains dan Teknologi.',
      en: 'Information Systems study programme, Faculty of Science and Technology.',
    },
  },
  {
    period: '',
    institution: 'SMA Negeri 11 Kerinci',
    degree: { id: 'Sekolah Menengah Atas', en: 'Senior high school' },
    detail: { id: '', en: '' },
  },
  {
    period: '',
    institution: 'SMP Negeri 27 Kerinci',
    degree: { id: 'Sekolah Menengah Pertama', en: 'Junior high school' },
    detail: { id: '', en: '' },
  },
  {
    period: '',
    institution: 'MIS No. 32/E.3 Ujung Pasir',
    degree: { id: 'Madrasah Ibtidaiyah', en: 'Islamic primary school' },
    detail: { id: '', en: '' },
  },
];
