// Konten halaman Riset (F-05). Status tesis WAJIB dinyatakan eksplisit.
// Sebelum izin tertulis Diskominfo Jambi dan persetujuan pembimbing:
// tampilkan hanya metode dan kerangka, bukan data atau temuan.
import type { Lang } from './site';

interface Research {
  title: string;
  /** TODO(Aiman): perbarui sesuai tahap nyata, mis. "Proposal disetujui (Bulan Tahun)". */
  status: string;
  statusDate: string;
  abstract: string[];
  questions: string[];
  framework: { term: string; desc: string }[];
  method: string[];
  /** href kosong = tampil tanpa tautan */
  regulations: { label: string; href: string }[];
  publicationsNote: string;
}

export const research: Record<Lang, Research> = {
  id: {
    title:
      'Analisis Kesenjangan Transisi Sistem Pemerintahan Berbasis Elektronik (SPBE) ke Pemerintah Digital di Provinsi Jambi',
    status: 'Tesis sedang berjalan: tahap penyusunan proposal',
    statusDate: 'Diperbarui Desember 2026',
    abstract: [
      'Perpres 95/2018 menjadikan SPBE kerangka tata kelola pemerintahan elektronik di Indonesia. Perpres 82/2023 kemudian menggeser fokus ke percepatan transformasi digital dan keterpaduan layanan digital nasional, dengan integrasi dan interoperabilitas melalui Aplikasi SPBE Prioritas sebagai prioritas.',
      'Pergeseran ini menuntut pemerintah daerah berpindah dari kepatuhan terhadap indikator evaluasi menuju layanan yang benar-benar terintegrasi. Penelitian ini memetakan kondisi SPBE Pemerintah Provinsi Jambi saat ini, merumuskan kondisi yang dituju dalam kerangka Pemerintah Digital, lalu mengidentifikasi kesenjangan di antara keduanya. Fokus penelitian adalah indikator 19–20 evaluasi SPBE dan layanan pengaduan SP4N-LAPOR!.',
      'Keluaran yang diharapkan adalah daftar kesenjangan yang diprioritaskan beserta rekomendasi yang dapat ditindaklanjuti oleh perangkat daerah.',
    ],
    questions: [
      'Bagaimana kondisi penerapan SPBE Pemerintah Provinsi Jambi pada indikator yang diteliti?',
      'Kondisi apa yang dituntut oleh kerangka Pemerintah Digital menurut Perpres 82/2023 untuk aspek yang sama?',
      'Kesenjangan apa yang paling menentukan, dan rekomendasi apa yang realistis untuk menutupnya?',
    ],
    framework: [
      { term: 'Gap analysis', desc: 'Membandingkan kondisi saat ini (as-is) dengan kondisi yang dituju (to-be), lalu memprioritaskan selisihnya.' },
      { term: 'Model kematangan SPBE', desc: 'Tingkat kematangan dalam evaluasi SPBE sebagai titik acuan kondisi saat ini.' },
      { term: 'Integrasi dan interoperabilitas layanan', desc: 'Prinsip Perpres 82/2023 sebagai acuan kondisi yang dituju.' },
    ],
    method: [
      'Studi dokumen: regulasi, hasil evaluasi SPBE, dan dokumen perencanaan daerah.',
      'Wawancara semi-terstruktur dengan pengelola SPBE dan layanan pengaduan di perangkat daerah terkait.',
      'Pemodelan proses as-is dan to-be untuk alur pengaduan (BPMN).',
      'Analisis kesenjangan dan penyusunan prioritas rekomendasi.',
    ],
    regulations: [
      { label: 'Perpres 95/2018 tentang SPBE', href: '' },
      { label: 'Perpres 82/2023 tentang Percepatan Transformasi Digital dan Keterpaduan Layanan Digital Nasional', href: 'https://peraturan.bpk.go.id/Details/273981/perpres-no-82-tahun-2023' },
    ],
    publicationsNote: 'Belum ada publikasi. Halaman Publikasi dibuka setelah publikasi pertama terbit.',
  },
  en: {
    title:
      'Gap Analysis of the Transition from Electronic-Based Government Systems (SPBE) to Digital Government in Jambi Province, Indonesia',
    status: "Master's thesis in progress: proposal stage",
    statusDate: 'Updated December 2026',
    abstract: [
      "Presidential Regulation 95/2018 established SPBE as Indonesia's e-government governance framework. Presidential Regulation 82/2023 then shifted the focus to accelerating digital transformation and national digital service integration, prioritising integration and interoperability through Priority SPBE Applications.",
      'This shift requires local governments to move from complying with evaluation indicators to delivering genuinely integrated services. The study maps the current state of SPBE in the Jambi Provincial Government, defines the target state under the Digital Government framework, and identifies the gaps between them. It focuses on SPBE evaluation indicators 19–20 and the SP4N-LAPOR! public complaint service.',
      'The expected output is a prioritised list of gaps with recommendations that regional agencies can act on.',
    ],
    questions: [
      'What is the current state of SPBE implementation in the Jambi Provincial Government on the indicators studied?',
      'What does the Digital Government framework under Regulation 82/2023 require for the same aspects?',
      'Which gaps matter most, and which recommendations are realistic for closing them?',
    ],
    framework: [
      { term: 'Gap analysis', desc: 'Comparing the current (as-is) state with the target (to-be) state and prioritising the difference.' },
      { term: 'SPBE maturity model', desc: 'Maturity levels from the national SPBE evaluation as the baseline for the current state.' },
      { term: 'Service integration and interoperability', desc: 'Principles of Regulation 82/2023 as the reference for the target state.' },
    ],
    method: [
      'Document review: regulations, SPBE evaluation results, and regional planning documents.',
      'Semi-structured interviews with SPBE and complaint-service managers in the relevant agencies.',
      'As-is and to-be process modelling of the complaint workflow (BPMN).',
      'Gap analysis and prioritisation of recommendations.',
    ],
    regulations: [
      { label: 'Presidential Regulation 95/2018 on SPBE (Indonesian)', href: '' },
      { label: 'Presidential Regulation 82/2023 on Accelerating Digital Transformation (Indonesian)', href: 'https://peraturan.bpk.go.id/Details/273981/perpres-no-82-tahun-2023' },
    ],
    publicationsNote: 'No publications yet. A Publications page will open after the first one appears.',
  },
};
