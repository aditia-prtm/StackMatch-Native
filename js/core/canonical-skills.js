window.StackMatch = window.StackMatch || {};
window.StackMatch.core = window.StackMatch.core || {};

(() => {
  const CANONICAL_SKILLS = [
    // Frontend & Web Core
    { name: "HTML", category: "technical", has_roadmap: true },
    { name: "CSS", category: "technical", has_roadmap: true },
    { name: "JavaScript", category: "technical", has_roadmap: true },
    { name: "TypeScript", category: "technical", has_roadmap: true },
    { name: "React", category: "technical", has_roadmap: true },
    { name: "Next.js", category: "technical", has_roadmap: true },
    { name: "Vue.js", category: "technical", has_roadmap: true },
    { name: "Angular", category: "technical", has_roadmap: false },
    { name: "Tailwind CSS", category: "technical", has_roadmap: true },
    { name: "Responsive Design", category: "technical", has_roadmap: true },
    { name: "Web Accessibility", category: "technical", has_roadmap: false },
    { name: "State Management", category: "technical", has_roadmap: false },

    // Backend & API
    { name: "Node.js", category: "technical", has_roadmap: true },
    { name: "Express.js", category: "technical", has_roadmap: true },
    { name: "Python", category: "technical", has_roadmap: true },
    { name: "Django", category: "technical", has_roadmap: false },
    { name: "FastAPI", category: "technical", has_roadmap: false },
    { name: "PHP", category: "technical", has_roadmap: false },
    { name: "Laravel", category: "technical", has_roadmap: true },
    { name: "Go", category: "technical", has_roadmap: true },
    { name: "Java", category: "technical", has_roadmap: false },
    { name: "Spring Boot", category: "technical", has_roadmap: false },
    { name: "REST API", category: "technical", has_roadmap: true },
    { name: "GraphQL", category: "technical", has_roadmap: false },
    { name: "Authentication & Security", category: "technical", has_roadmap: true },

    // Database & Data
    { name: "SQL", category: "technical", has_roadmap: true },
    { name: "PostgreSQL", category: "technical", has_roadmap: true },
    { name: "MySQL", category: "technical", has_roadmap: true },
    { name: "MongoDB", category: "technical", has_roadmap: false },
    { name: "Redis", category: "technical", has_roadmap: false },
    { name: "Supabase", category: "technical", has_roadmap: true },
    { name: "Firebase", category: "technical", has_roadmap: false },
    { name: "Data Analysis", category: "technical", has_roadmap: true },
    { name: "Excel / Spreadsheet", category: "technical", has_roadmap: false },
    { name: "Machine Learning", category: "technical", has_roadmap: true },

    // Mobile
    { name: "React Native", category: "technical", has_roadmap: false },
    { name: "Flutter", category: "technical", has_roadmap: true },
    { name: "Kotlin", category: "technical", has_roadmap: false },
    { name: "Swift", category: "technical", has_roadmap: false },

    // DevOps, Cloud & Tooling
    { name: "Git", category: "technical", has_roadmap: true },
    { name: "Docker", category: "technical", has_roadmap: true },
    { name: "Linux", category: "technical", has_roadmap: true },
    { name: "CI/CD", category: "technical", has_roadmap: true },
    { name: "AWS", category: "technical", has_roadmap: false },
    { name: "Google Cloud", category: "technical", has_roadmap: false },
    { name: "Testing", category: "technical", has_roadmap: true },

    // Design & Product
    { name: "UI/UX Design", category: "technical", has_roadmap: true },
    { name: "Figma", category: "technical", has_roadmap: true },
    { name: "SEO", category: "technical", has_roadmap: false },

    // Soft Skills
    {
      name: "Komunikasi",
      category: "soft",
      has_roadmap: false,
      tip: "Latih menjelaskan ide teknis secara ringkas ke non-teknis, biasakan dokumentasi tertulis yang jelas.",
    },
    {
      name: "Kerja Tim",
      category: "soft",
      has_roadmap: false,
      tip: "Biasakan code review yang konstruktif, komunikasi progres di standup, dan berbagi konteks di repo.",
    },
    {
      name: "Problem Solving",
      category: "soft",
      has_roadmap: false,
      tip: "Pecah masalah besar jadi bagian kecil, reproduksi bug secara konsisten, dan catat akar masalahnya.",
    },
    {
      name: "Manajemen Waktu",
      category: "soft",
      has_roadmap: false,
      tip: "Prioritaskan tugas berdampak tinggi, pecah target mingguan, dan hindari multitasking berlebihan.",
    },
    {
      name: "Kepemimpinan",
      category: "soft",
      has_roadmap: false,
      tip: "Ambil inisiatif di proyek kelompok, bantu rekan yang stuck, dan dorong keputusan berbasis data.",
    },
    {
      name: "Adaptabilitas",
      category: "soft",
      has_roadmap: false,
      tip: "Biasakan membaca dokumentasi resmi saat menghadapi stack baru dan refleksikan feedback dengan cepat.",
    },
    {
      name: "Berpikir Kritis",
      category: "soft",
      has_roadmap: false,
      tip: "Pertanyakan asumsi di balik requirement, bandingkan trade-off sebelum memilih solusi.",
    },
    {
      name: "Bahasa Inggris",
      category: "soft",
      has_roadmap: false,
      tip: "Biasakan membaca dokumentasi teknis berbahasa Inggris dan menulis commit/PR message dalam Bahasa Inggris.",
    },
    {
      name: "Agile / Scrum",
      category: "soft",
      has_roadmap: false,
      tip: "Pahami alur sprint, backlog grooming, dan cara memecah user story menjadi task yang terukur.",
    },
  ];

  const SKILL_MAP = new Map(
    CANONICAL_SKILLS.map((skill) => [skill.name.toLowerCase(), skill])
  );

  function findCanonicalSkill(name) {
    return SKILL_MAP.get(String(name || "").trim().toLowerCase());
  }

  function skillSlug(name) {
    return encodeURIComponent(String(name || "").toLowerCase().replace(/\s+/g, "-"));
  }

  function findCanonicalSkillBySlug(slug) {
    const decoded = decodeURIComponent(String(slug || "")).toLowerCase();
    const direct = SKILL_MAP.get(decoded);
    if (direct) return direct;
    return CANONICAL_SKILLS.find(
      (s) => s.name.toLowerCase().replace(/\s+/g, "-") === decoded
    );
  }

  window.StackMatch.core.CANONICAL_SKILLS = CANONICAL_SKILLS;
  window.StackMatch.core.CANONICAL_SKILL_NAMES = CANONICAL_SKILLS.map((s) => s.name);
  window.StackMatch.core.findCanonicalSkill = findCanonicalSkill;
  window.StackMatch.core.skillSlug = skillSlug;
  window.StackMatch.core.findCanonicalSkillBySlug = findCanonicalSkillBySlug;
})();
