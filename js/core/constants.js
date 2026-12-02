window.StackMatch = window.StackMatch || {};
window.StackMatch.core = window.StackMatch.core || {};

window.StackMatch.core.constants = {
  JOB_TEXT_MIN_LENGTH: 50,
  JOB_TEXT_MAX_LENGTH: 8000,
  CV_TEXT_MIN_LENGTH: 50,
  CV_TEXT_MAX_LENGTH: 15000,

  LEVEL_LABELS: {
    0: "Tidak dikuasai",
    1: "Pemula",
    2: "Dasar",
    3: "Menengah",
    4: "Mahir",
  },

  LEVEL_DESCRIPTIONS: {
    1: "Baru mengenal konsep dasar atau pernah mencoba sekilas",
    2: "Paham dasar dan bisa mengikuti tutorial/contoh",
    3: "Bisa memakai mandiri di proyek nyata",
    4: "Sangat menguasai, paham best practice dan optimasi",
  },

  IMPORTANCE_WEIGHTS: {
    required: 1,
    nice_to_have: 0.5,
  },

  IMPORTANCE_LABELS: {
    required: "Wajib",
    nice_to_have: "Nilai Tambah",
  },

  CATEGORY_LABELS: {
    technical: "Teknis",
    soft: "Soft Skill",
  },

  getScoreInterpretation(score) {
    if (score >= 80) {
      return {
        label: "Sangat Cocok",
        summary: "Profil skill kamu sudah sangat selaras dengan kebutuhan lowongan ini.",
        tone: "emerald",
      };
    }
    if (score >= 60) {
      return {
        label: "Cukup Cocok",
        summary: "Fondasi kamu sudah bagus, tinggal menutup beberapa skill yang masih kurang.",
        tone: "sky",
      };
    }
    if (score >= 40) {
      return {
        label: "Perlu Banyak Belajar",
        summary: "Ada beberapa skill kunci yang masih perlu dikejar sebelum melamar.",
        tone: "amber",
      };
    }
    return {
      label: "Belum Cocok",
      summary: "Masih banyak gap skill utama. Gunakan roadmap di bawah untuk mulai belajar bertahap.",
      tone: "rose",
    };
  },
};
