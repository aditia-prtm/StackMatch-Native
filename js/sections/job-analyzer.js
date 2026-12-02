window.LokerLens = window.LokerLens || {};

window.LokerLens.initJobAnalyzer = function initJobAnalyzer() {
  const { JOB_TEXT_MIN_LENGTH, JOB_TEXT_MAX_LENGTH, SAMPLE_JOB_TEXT } = window.LokerLens.constants;
  const showToast = window.LokerLens.showToast;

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

    const core = window.LokerLens.core;
    if (core && core.CANONICAL_SKILLS && core.saveAnalyzeSession) {
      const lowerText = trimmed.toLowerCase();
      const detected = [];

      for (const skill of core.CANONICAL_SKILLS) {
        const needle = skill.name.toLowerCase();
        if (lowerText.includes(needle)) {
          detected.push({
            name: skill.name,
            category: skill.category,
            importance: detected.length < 4 ? "required" : "nice_to_have",
            minLevel: skill.category === "soft" ? 2 : 3,
          });
        }
      }

      const skills =
        detected.length >= 2
          ? detected.slice(0, 12)
          : [
              { name: "HTML", category: "technical", importance: "required", minLevel: 2 },
              { name: "CSS", category: "technical", importance: "required", minLevel: 2 },
              { name: "JavaScript", category: "technical", importance: "required", minLevel: 3 },
              { name: "React", category: "technical", importance: "required", minLevel: 3 },
              { name: "TypeScript", category: "technical", importance: "nice_to_have", minLevel: 2 },
            ];

      const firstLine = trimmed.split(/\r?\n/)[0]?.replace(/^lowongan\s*:\s*/i, "").trim();
      const jobTitle = firstLine && firstLine.length <= 80 ? firstLine : "Posisi Lowongan";

      const prevSession = core.loadAnalyzeSession();
      const prevLevels = prevSession?.userLevels || {};
      const nextLevels = {};
      for (const s of skills) {
        nextLevels[s.name] = prevLevels[s.name] ?? 0;
      }

      core.saveAnalyzeSession({
        runId: core.createRunId(),
        jobText: trimmed,
        extraction: { jobTitle, skills },
        userLevels: nextLevels,
        prefilledCount: 0,
        result: null,
        explanation: null,
        explainedRunId: null,
        savedRunId: null,
      });

      window.location.href = "./analyze-skills.html";
      return;
    }

    showToast("Teks lowongan valid!");
  });

  const existingSession = window.LokerLens.core?.loadAnalyzeSession?.();
  if (existingSession?.jobText && !textarea.value) {
    textarea.value = existingSession.jobText;
  }

  syncTextState();
};
