window.StackMatch = window.StackMatch || {};

window.StackMatch.workflowSteps = [
  {
    id: "extract",
    step: "01",
    label: "Ekstraksi Loker",
    title: "Pilah skill wajib dan nilai tambah dari teks atau poster loker",
    description:
      "Sistem membaca deskripsi lowongan atau teks poster OCR, lalu menormalisasinya ke 58 skill kanonik teknis dan soft skill beserta target level minimalnya.",
    highlight: "Mendukung 58 skill kanonik teknis dan soft skill.",
    preview: {
      heading: "Contoh Output Ekstraksi",
      items: [
        { label: "React", tag: "Wajib, Min Lv 3", tone: "required" },
        { label: "TypeScript", tag: "Wajib, Min Lv 2", tone: "required" },
        { label: "Tailwind CSS", tag: "Nilai Tambah, Min Lv 2", tone: "bonus" },
        { label: "Komunikasi", tag: "Soft Skill", tone: "soft" },
      ],
    },
  },
  {
    id: "score",
    step: "02",
    label: "Penilaian & CV",
    title: "Hitung skor kecocokan dengan rumus deterministik",
    description:
      "Tandai level penguasaanmu (1 sampai 4) atau isi otomatis dari file CV (PDF atau DOCX). Perhitungan dilakukan dengan rumus tetap di kode, bukan tebakan.",
    highlight: "Bobot skill Wajib = 1,0 dan Nilai Tambah = 0,5.",
    preview: {
      heading: "Rincian Pembobotan Skor",
      items: [
        { label: "Skill Wajib terpenuhi penuh", tag: "Bobot 1.0", tone: "required" },
        { label: "Skill Nilai Tambah terpenuhi", tag: "Bobot 0.5", tone: "bonus" },
        { label: "Ekstraksi CV di browser", tag: "Tanpa simpan file", tone: "soft" },
      ],
    },
  },
  {
    id: "roadmap",
    step: "03",
    label: "Roadmap Belajar",
    title: "Tutup gap skill lewat langkah belajar bertahap",
    description:
      "Setiap skill teknis yang masih di bawah target langsung terhubung ke panduan belajar terstruktur beserta referensi dokumentasi resmi.",
    highlight: "30 roadmap terkurasi siap dipakai.",
    preview: {
      heading: "Struktur Roadmap: React",
      items: [
        { label: "1. Komponen, Props & JSX", tag: "Dasar", tone: "required" },
        { label: "2. State & Event Handling", tag: "Inti", tone: "required" },
        { label: "3. Hooks (useEffect & Custom Hook)", tag: "Menengah", tone: "bonus" },
      ],
    },
  },
  {
    id: "history",
    step: "04",
    label: "Riwayat & Profil",
    title: "Simpan riwayat analisis dan progres belajarmu",
    description:
      "Masuk dengan akun untuk menyimpan hasil analisis ke profil, mengisi otomatis skill dari daftar tersimpan, dan melacak progres roadmap.",
    highlight: "Data terisolasi aman per akun dengan Row Level Security.",
    preview: {
      heading: "Tersinkron ke Akunmu",
      items: [
        { label: "Riwayat Analisis Loker", tag: "Dashboard", tone: "required" },
        { label: "Profil Skill Tersimpan", tag: "Auto-prefill", tone: "bonus" },
        { label: "Checklist Progres Roadmap", tag: "Sinkron", tone: "soft" },
      ],
    },
  },
];

window.StackMatch.featuredRoadmaps = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Vue.js",
  "Tailwind CSS",
  "Responsive Design",
  "Node.js",
  "Express.js",
  "Python",
];
