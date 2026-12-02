(() => {
  "use strict";

  const JOB_TEXT_MIN_LENGTH = 50;
  const JOB_TEXT_MAX_LENGTH = 8000;

  const SAMPLE_JOB_TEXT = `Lowongan: Junior Frontend Developer

Kami mencari Frontend Developer yang antusias untuk bergabung dengan tim produk kami.

Kualifikasi Wajib:
- Menguasai HTML, CSS, dan JavaScript modern (ES6+)
- Berpengalaman membangun antarmuka dengan React atau Next.js
- Terbiasa menggunakan Tailwind CSS dan Responsive Design
- Memahami konsumsi REST API dan manajemen kode menggunakan Git
- Mampu berkomunikasi dengan baik dan bekerja dalam tim

Nilai Tambah:
- Mengenal TypeScript dan Testing dasar
- Terbiasa dengan Figma untuk membaca desain UI/UX`;

  const MARQUEE_ROWS = [
    {
      direction: "left",
      duration: 92,
      items: [
        { src: "./hero/lawyer.jpeg", alt: "Profesi hukum" },
        { src: "./hero/teacher.jpg", alt: "Profesi pengajar" },
        { src: "./hero/webdev.png", alt: "Web developer" },
        { src: "./hero/cyber-security.png", alt: "Cyber security" },
        { src: "./hero/manager.jpg", alt: "Project manager" },
        { src: "./hero/entrepeneur.jpg", alt: "Entrepreneur" },
      ],
    },
    {
      direction: "right",
      duration: 98,
      items: [
        { src: "./hero/manager.jpg", alt: "Project manager" },
        { src: "./hero/entrepeneur.jpg", alt: "Entrepreneur" },
        { src: "./hero/cyber-security.png", alt: "Cyber security" },
        { src: "./hero/lawyer.jpeg", alt: "Profesi hukum" },
        { src: "./hero/webdev.png", alt: "Web developer" },
        { src: "./hero/teacher.jpg", alt: "Profesi pengajar" },
      ],
    },
    {
      direction: "left",
      duration: 95,
      items: [
        { src: "./hero/webdev.png", alt: "Web developer" },
        { src: "./hero/lawyer.jpeg", alt: "Profesi hukum" },
        { src: "./hero/manager.jpg", alt: "Project manager" },
        { src: "./hero/teacher.jpg", alt: "Profesi pengajar" },
        { src: "./hero/entrepeneur.jpg", alt: "Entrepreneur" },
        { src: "./hero/cyber-security.png", alt: "Cyber security" },
      ],
    },
  ];

  const LEVEL_LABELS = {
    0: "Belum",
    1: "Dasar",
    2: "Menengah",
    3: "Mahir",
  };

  const SAMPLE_ROLES = [
    {
      id: "frontend",
      label: "Frontend",
      roleTitle: "Frontend Developer (Junior)",
      skills: [
        {
          name: "CSS",
          required: true,
          minLevel: 2,
          defaultUserLevel: 3,
          roadmapHint: "Pelajari layout Flexbox, Grid, dan responsive design.",
        },
        {
          name: "React",
          required: true,
          minLevel: 3,
          defaultUserLevel: 1,
          roadmapHint: "Kuasai React (State, Hooks & Component Pattern).",
        },
        {
          name: "TypeScript",
          required: false,
          minLevel: 2,
          defaultUserLevel: 2,
          roadmapHint: "Pahami tipe dasar, interface, dan generics.",
        },
      ],
    },
    {
      id: "backend",
      label: "Backend",
      roleTitle: "Backend Engineer (Entry)",
      skills: [
        {
          name: "Node.js",
          required: true,
          minLevel: 2,
          defaultUserLevel: 2,
          roadmapHint: "Bangun REST API modular dan async error handling.",
        },
        {
          name: "PostgreSQL",
          required: true,
          minLevel: 2,
          defaultUserLevel: 1,
          roadmapHint: "Pelajari query relasional, index, dan optimasi SQL.",
        },
        {
          name: "Docker",
          required: false,
          minLevel: 1,
          defaultUserLevel: 0,
          roadmapHint: "Kenali container, Dockerfile, dan docker-compose.",
        },
      ],
    },
    {
      id: "fullstack",
      label: "Fullstack",
      roleTitle: "Fullstack Web Developer",
      skills: [
        {
          name: "Next.js",
          required: true,
          minLevel: 2,
          defaultUserLevel: 2,
          roadmapHint: "Pertajam App Router, Server Actions, dan caching.",
        },
        {
          name: "TypeScript",
          required: true,
          minLevel: 2,
          defaultUserLevel: 2,
          roadmapHint: "Terapkan type-safety end-to-end dari API ke UI.",
        },
        {
          name: "Tailwind CSS",
          required: false,
          minLevel: 2,
          defaultUserLevel: 3,
          roadmapHint: "Rapikan design token dan responsive utility classes.",
        },
      ],
    },
  ];

  const WORKFLOW_STEPS = [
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

  const FEATURED_ROADMAPS = [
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

  function showToast(message, tone = "success") {
    const root = document.getElementById("toast-root");
    if (!root) return;

    const toast = document.createElement("div");
    const borderClass =
      tone === "error"
        ? "border-rose-500/30 bg-[#141417] text-rose-200"
        : "border-emerald-500/30 bg-[#141417] text-zinc-100";

    toast.className = `rounded-xl border px-4 py-3 text-sm shadow-xl shadow-black/60 backdrop-blur-md transition-opacity duration-200 ${borderClass}`;
    toast.textContent = message;
    root.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 200);
    }, 3200);
  }

  function renderMarqueeBackdrop() {
    const container = document.getElementById("marquee-rows");
    if (!container) return;

    container.innerHTML = MARQUEE_ROWS.map((row) => {
      const trackClass = row.direction === "left" ? "marquee-track-left" : "marquee-track-right";
      const copyHtml = [0, 1]
        .map(
          () => `
          <div class="flex shrink-0 gap-3 pr-3">
            ${row.items
              .map(
                (img) => `
              <div class="relative h-44 w-60 shrink-0 overflow-hidden rounded-2xl bg-zinc-900 sm:h-52 sm:w-72 lg:h-56 lg:w-80">
                <img src="${img.src}" alt="${img.alt}" class="h-full w-full object-cover opacity-55" />
              </div>`
              )
              .join("")}
          </div>`
        )
        .join("");

      return `
        <div class="overflow-hidden">
          <div class="${trackClass}" style="--marquee-duration: ${row.duration}s;">
            ${copyHtml}
          </div>
        </div>`;
    }).join("");
  }

  function initMobileNav() {
    const btn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    const iconOpen = document.getElementById("mobile-icon-open");
    const iconClose = document.getElementById("mobile-icon-close");
    if (!btn || !drawer || !iconOpen || !iconClose) return;

    function setOpen(open) {
      drawer.classList.toggle("hidden", !open);
      iconOpen.classList.toggle("hidden", open);
      iconClose.classList.toggle("hidden", !open);
      btn.setAttribute("aria-expanded", String(open));
    }

    btn.addEventListener("click", () => {
      const isHidden = drawer.classList.contains("hidden");
      setOpen(isHidden);
    });

    drawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  function initJobAnalyzer() {
    const form = document.getElementById("job-analyzer-form");
    const modeBadge = document.getElementById("mode-badge");
    const textTabBody = document.getElementById("text-tab-body");
    const imageTabBody = document.getElementById("image-tab-body");
    const tabBtnText = document.getElementById("tab-btn-text");
    const tabBtnImage = document.getElementById("tab-btn-image");
    const textarea = document.getElementById("job-text-input");
    const charCountEl = document.getElementById("job-char-count");
    const errorEl = document.getElementById("job-input-error");
    const sampleBtn = document.getElementById("sample-job-btn");
    const resetBtn = document.getElementById("reset-job-btn");
    const submitBtn = document.getElementById("submit-job-btn");
    const imageInput = document.getElementById("job-image-input");
    const previewWrap = document.getElementById("image-preview-wrap");
    const previewImg = document.getElementById("image-preview-img");
    const imageError = document.getElementById("image-error");

    if (!form || !textarea) return;

    let activeTab = "text";
    let previewObjectUrl = null;

    function setInputError(msg) {
      if (!errorEl) return;
      if (msg) {
        errorEl.textContent = msg;
        errorEl.className = "font-medium text-rose-400";
      } else {
        errorEl.textContent = ".";
        errorEl.className = "text-transparent select-none";
      }
    }

    function syncTextState() {
      const len = textarea.value.trim().length;
      if (charCountEl) {
        charCountEl.textContent = `${len}/${JOB_TEXT_MAX_LENGTH}`;
        charCountEl.className =
          len > JOB_TEXT_MAX_LENGTH
            ? "tabular-nums font-semibold text-rose-400"
            : "tabular-nums text-zinc-500";
      }
      if (resetBtn) {
        resetBtn.classList.toggle("hidden", !(activeTab === "text" && textarea.value.length > 0));
      }
    }

    function switchTab(nextTab) {
      activeTab = nextTab;
      const isText = nextTab === "text";

      if (modeBadge) {
        modeBadge.textContent = isText ? "Teks ke Analisis Skill" : "Poster ke Analisis Skill";
      }
      textTabBody?.classList.toggle("hidden", !isText);
      imageTabBody?.classList.toggle("hidden", isText);

      if (tabBtnText && tabBtnImage) {
        tabBtnText.setAttribute("aria-selected", String(isText));
        tabBtnImage.setAttribute("aria-selected", String(!isText));
        tabBtnText.className = `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${
          isText ? "bg-white/15 font-semibold text-white" : "font-medium text-zinc-400 hover:text-white"
        }`;
        tabBtnImage.className = `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors ${
          !isText ? "bg-white/15 font-semibold text-white" : "font-medium text-zinc-400 hover:text-white"
        }`;
      }

      sampleBtn?.classList.toggle("hidden", !isText);
      submitBtn?.classList.toggle("hidden", !isText);
      syncTextState();
    }

    tabBtnText?.addEventListener("click", () => switchTab("text"));
    tabBtnImage?.addEventListener("click", () => switchTab("image"));

    textarea.addEventListener("input", () => {
      setInputError(null);
      syncTextState();
    });

    sampleBtn?.addEventListener("click", () => {
      textarea.value = SAMPLE_JOB_TEXT;
      setInputError(null);
      syncTextState();
    });

    resetBtn?.addEventListener("click", () => {
      textarea.value = "";
      setInputError(null);
      syncTextState();
    });

    imageInput?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        if (imageError) {
          imageError.textContent = "Pilih file gambar (PNG, JPG, atau WEBP).";
          imageError.classList.remove("hidden");
        }
        return;
      }

      imageError?.classList.add("hidden");
      if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
      previewObjectUrl = URL.createObjectURL(file);
      if (previewImg && previewWrap) {
        previewImg.src = previewObjectUrl;
        previewWrap.classList.remove("hidden");
      }
      showToast("Preview gambar dimuat (mode tampilan native).");
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (activeTab === "image") {
        switchTab("text");
        return;
      }

      const trimmed = textarea.value.trim();
      if (trimmed.length < JOB_TEXT_MIN_LENGTH) {
        setInputError(`Teks lowongan terlalu pendek (minimal ${JOB_TEXT_MIN_LENGTH} karakter).`);
        return;
      }
      if (trimmed.length > JOB_TEXT_MAX_LENGTH) {
        setInputError(`Teks lowongan terlalu panjang (maksimal ${JOB_TEXT_MAX_LENGTH} karakter).`);
        return;
      }

      setInputError(null);
      showToast("Teks lowongan valid! Halaman hasil analisis akan tersedia di tahap berikutnya.");
    });

    syncTextState();
  }

  function initScoreSimulator() {
    const roleTabsEl = document.getElementById("sim-role-tabs");
    const scoreRingEl = document.getElementById("sim-score-ring");
    const scoreTextEl = document.getElementById("sim-score-text");
    const roleTitleEl = document.getElementById("sim-role-title");
    const metSummaryEl = document.getElementById("sim-met-summary");
    const priorityBoxEl = document.getElementById("sim-priority-box");
    const resetBtnEl = document.getElementById("sim-reset-btn");
    const skillsListEl = document.getElementById("sim-skills-list");

    if (!roleTabsEl || !scoreRingEl || !skillsListEl) return;

    const radius = 34;
    const circumference = 2 * Math.PI * radius;
    scoreRingEl.setAttribute("stroke-dasharray", String(circumference));

    let activeRoleId = "frontend";
    const levelsByRole = Object.fromEntries(
      SAMPLE_ROLES.map((r) => [
        r.id,
        Object.fromEntries(r.skills.map((s) => [s.name, s.defaultUserLevel])),
      ])
    );

    function render() {
      const currentRole = SAMPLE_ROLES.find((r) => r.id === activeRoleId) || SAMPLE_ROLES[0];
      const currentLevels = levelsByRole[currentRole.id];

      const isModified = currentRole.skills.some(
        (s) => (currentLevels[s.name] ?? 0) !== s.defaultUserLevel
      );
      resetBtnEl?.classList.toggle("hidden", !isModified);

      // Role tabs
      roleTabsEl.innerHTML = SAMPLE_ROLES.map((role) => {
        const selected = role.id === activeRoleId;
        return `
          <button
            type="button"
            role="tab"
            data-role-id="${role.id}"
            aria-selected="${selected}"
            class="h-10 rounded-lg px-4 text-sm font-medium transition-colors ${
              selected ? "bg-white text-zinc-950 font-semibold" : "text-zinc-400 hover:text-white"
            }"
          >
            ${role.label}
          </button>`;
      }).join("");

      roleTabsEl.querySelectorAll("button[data-role-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeRoleId = btn.getAttribute("data-role-id") || "frontend";
          render();
        });
      });

      // Score calculation
      let weightedEarned = 0;
      let totalWeight = 0;
      let metCount = 0;
      let priorityGap = null;

      for (const skill of currentRole.skills) {
        const userLv = currentLevels[skill.name] ?? 0;
        const weight = skill.required ? 2 : 1;
        const ratio = Math.min(userLv / skill.minLevel, 1);
        weightedEarned += ratio * weight;
        totalWeight += weight;

        const gap = Math.max(skill.minLevel - userLv, 0);
        if (gap === 0) {
          metCount += 1;
        } else if (
          !priorityGap ||
          (skill.required && !priorityGap.required) ||
          (skill.required === priorityGap.required && gap > priorityGap.gap)
        ) {
          priorityGap = { ...skill, gap };
        }
      }

      const score = totalWeight > 0 ? Math.round((weightedEarned / totalWeight) * 100) : 0;
      const strokeDashoffset = circumference - (score / 100) * circumference;
      const ringColor = score >= 75 ? "#34d399" : score >= 50 ? "#10b981" : "#f59e0b";

      scoreRingEl.setAttribute("stroke", ringColor);
      scoreRingEl.setAttribute("stroke-dashoffset", String(strokeDashoffset));
      if (scoreTextEl) scoreTextEl.textContent = `${score}%`;
      if (roleTitleEl) roleTitleEl.textContent = currentRole.roleTitle;
      if (metSummaryEl) {
        metSummaryEl.textContent = `${metCount} dari ${currentRole.skills.length} skill memenuhi target`;
      }

      if (priorityBoxEl) {
        if (priorityGap) {
          priorityBoxEl.innerHTML = `
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-sm leading-relaxed text-zinc-300">
                <span class="font-semibold text-emerald-400">Prioritas (${priorityGap.name}): </span>
                ${priorityGap.roadmapHint}
              </p>
              <a
                href="#roadmaps"
                class="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-white px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                Buka Roadmap
              </a>
            </div>`;
        } else {
          priorityBoxEl.innerHTML = `
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-sm font-medium leading-relaxed text-emerald-400">
                Semua skill target terpenuhi. Uji dengan lowongan aslimu di atas.
              </p>
              <a
                href="#analyzer"
                class="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-white px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                Analisis Loker
              </a>
            </div>`;
        }
      }

      // Skill rows
      skillsListEl.innerHTML = currentRole.skills
        .map((skill) => {
          const userLv = currentLevels[skill.name] ?? 0;
          const met = userLv >= skill.minLevel;
          const gap = Math.max(skill.minLevel - userLv, 0);

          const levelButtons = [0, 1, 2, 3]
            .map((lv) => {
              const active = userLv === lv;
              const btnClass = active
                ? met
                  ? "bg-emerald-500 text-zinc-950"
                  : "bg-rose-500 text-white"
                : "border border-white/12 bg-[#09090b] text-zinc-400 hover:border-white/30 hover:text-white";
              return `
                <button
                  type="button"
                  data-skill="${skill.name}"
                  data-level="${lv}"
                  title="Level ${lv}: ${LEVEL_LABELS[lv]}"
                  class="tabular-nums h-11 min-w-[2.75rem] rounded-xl px-3 text-sm font-semibold transition-colors ${btnClass}"
                >
                  ${lv}
                </button>`;
            })
            .join("");

          return `
            <div class="flex flex-col gap-4 py-5 first:pt-6 last:pb-1 sm:flex-row sm:items-center sm:justify-between">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2.5">
                  <p class="text-lg font-semibold text-white">${skill.name}</p>
                  <span class="rounded-md px-2.5 py-0.5 text-xs font-semibold ${
                    skill.required ? "bg-emerald-500/15 text-emerald-300" : "bg-white/[0.08] text-zinc-300"
                  }">
                    ${skill.required ? "Wajib" : "Nilai Tambah"}
                  </span>
                </div>
                <p class="mt-1 text-sm text-zinc-400">
                  Target minimal level ${skill.minLevel} (${LEVEL_LABELS[skill.minLevel]}).
                  <span class="${met ? "font-medium text-emerald-400" : "font-medium text-rose-400"}">
                    ${met ? "Terpenuhi" : `Kurang ${gap} level`}
                  </span>
                </p>
              </div>
              <div class="flex items-center gap-2 self-start sm:self-center" role="group" aria-label="Pilih level penguasaan ${skill.name}">
                ${levelButtons}
              </div>
            </div>`;
        })
        .join("");

      skillsListEl.querySelectorAll("button[data-skill]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const skillName = btn.getAttribute("data-skill");
          const lv = Number(btn.getAttribute("data-level"));
          if (skillName && !Number.isNaN(lv)) {
            levelsByRole[currentRole.id][skillName] = lv;
            render();
          }
        });
      });
    }

    resetBtnEl?.addEventListener("click", () => {
      const currentRole = SAMPLE_ROLES.find((r) => r.id === activeRoleId) || SAMPLE_ROLES[0];
      levelsByRole[currentRole.id] = Object.fromEntries(
        currentRole.skills.map((s) => [s.name, s.defaultUserLevel])
      );
      render();
    });

    render();
  }

  function initWorkflowCarousel() {
    const tabsEl = document.getElementById("workflow-tabs");
    const previewEl = document.getElementById("workflow-preview");
    if (!tabsEl || !previewEl) return;

    let activeId = WORKFLOW_STEPS[0].id;

    function render() {
      const current = WORKFLOW_STEPS.find((s) => s.id === activeId) || WORKFLOW_STEPS[0];

      tabsEl.innerHTML = WORKFLOW_STEPS.map((item) => {
        const isSelected = item.id === activeId;
        return `
          <button
            type="button"
            role="tab"
            data-step-id="${item.id}"
            aria-selected="${isSelected}"
            class="group flex w-full items-start gap-5 py-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
              isSelected ? "text-white" : "text-zinc-400 hover:text-zinc-200"
            }"
          >
            <span class="tabular-nums pt-0.5 text-sm font-semibold transition-colors ${
              isSelected ? "text-emerald-400" : "text-zinc-500 group-hover:text-zinc-300"
            }">
              ${item.step}
            </span>
            <div class="min-w-0 flex-1">
              <p class="text-xl font-semibold tracking-tight">${item.label}</p>
              ${
                isSelected
                  ? `<div class="mt-2.5 space-y-2">
                      <p class="text-base leading-relaxed text-zinc-300">${item.description}</p>
                      <p class="text-sm font-medium text-emerald-400">${item.highlight}</p>
                    </div>`
                  : ""
              }
            </div>
          </button>`;
      }).join("");

      tabsEl.querySelectorAll("button[data-step-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.getAttribute("data-step-id") || WORKFLOW_STEPS[0].id;
          render();
        });
      });

      previewEl.innerHTML = `
        <div class="border-b border-white/10 pb-5">
          <p class="text-sm font-medium text-emerald-400">
            Tahap ${current.step} · ${current.label}
          </p>
          <h3 class="mt-2 text-2xl font-semibold leading-snug text-white">
            ${current.title}
          </h3>
        </div>
        <div class="mt-6">
          <p class="text-sm font-medium text-zinc-400">${current.preview.heading}</p>
          <div class="mt-4 divide-y divide-white/[0.08] rounded-2xl border border-white/10 bg-[#09090b]">
            ${current.preview.items
              .map((row) => {
                const badgeClass =
                  row.tone === "required"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : row.tone === "bonus"
                      ? "bg-amber-500/15 text-amber-300"
                      : "bg-white/10 text-zinc-300";
                return `
                  <div class="flex items-center justify-between gap-4 px-5 py-4">
                    <span class="text-base font-medium text-white">${row.label}</span>
                    <span class="shrink-0 rounded-lg px-3 py-1 text-xs font-semibold ${badgeClass}">
                      ${row.tag}
                    </span>
                  </div>`;
              })
              .join("")}
          </div>
        </div>`;
    }

    render();
  }

  function renderRoadmapsGrid() {
    const gridEl = document.getElementById("roadmap-grid");
    if (!gridEl) return;

    gridEl.innerHTML = FEATURED_ROADMAPS.map((skill, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      return `
        <a
          href="#roadmaps"
          class="group flex items-center justify-between border-r border-b border-white/10 bg-[#09090b] px-6 py-5 transition-colors hover:bg-[#121215]"
        >
          <span class="text-base font-medium text-zinc-200 transition-colors group-hover:text-white">
            ${skill}
          </span>
          <span class="tabular-nums text-sm text-zinc-500 transition-colors group-hover:text-emerald-400">
            ${num}
          </span>
        </a>`;
    }).join("");
  }

  function initAuthPage() {
    const tabLogin = document.getElementById("auth-tab-login");
    const tabRegister = document.getElementById("auth-tab-register");
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const heading = document.getElementById("auth-heading");
    const subheading = document.getElementById("auth-subheading");
    const loginError = document.getElementById("login-error");
    const registerError = document.getElementById("register-error");

    if (!tabLogin || !tabRegister || !loginForm || !registerForm) return;

    function switchAuthTab(mode) {
      const isLogin = mode === "login";
      tabLogin.setAttribute("aria-selected", String(isLogin));
      tabRegister.setAttribute("aria-selected", String(!isLogin));

      tabLogin.className = `h-10 rounded-lg text-sm font-semibold transition-colors ${
        isLogin ? "bg-white/15 text-white" : "text-zinc-400 hover:text-white"
      }`;
      tabRegister.className = `h-10 rounded-lg text-sm font-semibold transition-colors ${
        !isLogin ? "bg-white/15 text-white" : "text-zinc-400 hover:text-white"
      }`;

      loginForm.classList.toggle("hidden", !isLogin);
      registerForm.classList.toggle("hidden", isLogin);

      if (heading) heading.textContent = isLogin ? "Masuk ke akunmu" : "Buat akun baru";
      if (subheading) {
        subheading.textContent = isLogin
          ? "Gunakan email dan password yang sudah terdaftar."
          : "Daftar gratis untuk menyimpan riwayat dan progres roadmap.";
      }
      loginError?.classList.add("hidden");
      registerError?.classList.add("hidden");
    }

    tabLogin.addEventListener("click", () => switchAuthTab("login"));
    tabRegister.addEventListener("click", () => switchAuthTab("register"));

    document.querySelectorAll("button[data-toggle-password]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-toggle-password");
        const input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;

        const isHidden = input.type === "password";
        input.type = isHidden ? "text" : "password";
        btn.setAttribute("aria-label", isHidden ? "Sembunyikan password" : "Lihat password");
        btn.querySelector(".eye-open")?.classList.toggle("hidden", isHidden);
        btn.querySelector(".eye-closed")?.classList.toggle("hidden", !isHidden);
      });
    });

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      loginError?.classList.add("hidden");
      showToast("Tampilan login berhasil disubmit (mode tampilan native).");
    });

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const pwInput = document.getElementById("register-password");
      if (pwInput && pwInput.value.length < 6) {
        if (registerError) {
          registerError.textContent = "Password minimal 6 karakter.";
          registerError.classList.remove("hidden");
        }
        return;
      }
      registerError?.classList.add("hidden");
      showToast("Tampilan pendaftaran berhasil disubmit (mode tampilan native).");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderMarqueeBackdrop();
    initMobileNav();
    initJobAnalyzer();
    initScoreSimulator();
    initWorkflowCarousel();
    renderRoadmapsGrid();
    initAuthPage();
  });
})();
