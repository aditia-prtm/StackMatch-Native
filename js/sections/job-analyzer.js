window.StackMatch = window.StackMatch || {};

window.StackMatch.initJobAnalyzer = function initJobAnalyzer() {
  const { JOB_TEXT_MIN_LENGTH, JOB_TEXT_MAX_LENGTH, SAMPLE_JOB_TEXT } = window.StackMatch.constants;
  const showToast = window.StackMatch.showToast;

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
  const imageLockCard = document.getElementById("image-lock-card");
  const imageUploadArea = document.getElementById("image-upload-area");
  const imageTabLockIcon = document.getElementById("image-tab-lock-icon");

  if (!form || !textarea) return;

  let activeTab = "text";
  let previewObjectUrl = null;
  let isLoggedIn = false;

  function syncImageAuthUi() {
    imageLockCard?.classList.toggle("hidden", isLoggedIn);
    imageUploadArea?.classList.toggle("hidden", !isLoggedIn);
    imageTabLockIcon?.classList.toggle("hidden", isLoggedIn);
  }

  const sb = window.StackMatch.services?.getSupabase?.();
  if (sb) {
    sb.auth.getUser().then(({ data }) => {
      isLoggedIn = Boolean(data?.user);
      syncImageAuthUi();
    });
    sb.auth.onAuthStateChange((_event, authSession) => {
      isLoggedIn = Boolean(authSession?.user);
      syncImageAuthUi();
    });
  } else {
    syncImageAuthUi();
  }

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
    sampleBtn?.classList.toggle("inline-flex", isText);
    submitBtn?.classList.toggle("hidden", !isText);
    submitBtn?.classList.toggle("inline-flex", isText);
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

  imageInput?.addEventListener("change", async (e) => {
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

    const ocrWrap = document.getElementById("ocr-progress-wrap");
    const ocrPct = document.getElementById("ocr-progress-pct");
    const ocrBar = document.getElementById("ocr-progress-bar");
    const dropzone = document.getElementById("image-dropzone");
    const fileParser = window.StackMatch.services?.fileParser;

    if (!fileParser?.extractTextFromImage) {
      showToast("Preview gambar dimuat.");
      return;
    }

    dropzone?.classList.add("hidden");
    ocrWrap?.classList.remove("hidden");
    if (ocrPct) ocrPct.textContent = "0%";
    if (ocrBar) ocrBar.style.width = "0%";

    try {
      const text = await fileParser.extractTextFromImage(file, (pct) => {
        if (ocrPct) ocrPct.textContent = `${pct}%`;
        if (ocrBar) ocrBar.style.width = `${pct}%`;
      });

      if (!text || text.length < 20) {
        if (imageError) {
          imageError.textContent =
            "Teks pada gambar kurang jelas atau tidak terbaca. Coba gambar dengan resolusi lebih tajam.";
          imageError.classList.remove("hidden");
        }
        return;
      }

      textarea.value = text.slice(0, JOB_TEXT_MAX_LENGTH);
      setInputError(null);
      switchTab("text");
      showToast("Teks dari gambar berhasil dibaca! Silakan periksa sebelum analisis.");
    } catch {
      if (imageError) {
        imageError.textContent = "Gagal membaca teks dari gambar. Silakan coba gambar lain.";
        imageError.classList.remove("hidden");
      }
    } finally {
      ocrWrap?.classList.add("hidden");
      dropzone?.classList.remove("hidden");
    }
  });

  form.addEventListener("submit", async (e) => {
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

    const core = window.StackMatch.core;
    const ai = window.StackMatch.services?.ai;
    const isAiConfigured = window.StackMatch.services?.isAiConfigured?.() ?? false;

    const originalSubmitHtml = submitBtn?.innerHTML;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = isAiConfigured ? "Mengekstrak Skill..." : "Memproses...";
    }

    try {
      let extraction = null;

      if (isAiConfigured && ai?.extractSkills) {
        extraction = await ai.extractSkills(trimmed);
        if (!extraction || extraction.skills.length === 0) {
          setInputError("Skill tidak terdeteksi, coba tempel teks lowongan yang lebih lengkap.");
          return;
        }
      } else if (core && core.CANONICAL_SKILLS) {
        const lowerText = trimmed.toLowerCase();
        const detected = [];
        for (const skill of core.CANONICAL_SKILLS) {
          if (lowerText.includes(skill.name.toLowerCase())) {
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
        extraction = { jobTitle, skills };
      }

      if (core && extraction && core.saveAnalyzeSession) {
        const prevSession = core.loadAnalyzeSession();
        const prevLevels = prevSession?.userLevels || {};
        const nextLevels = {};
        for (const s of extraction.skills) {
          nextLevels[s.name] = prevLevels[s.name] ?? 0;
        }

        core.saveAnalyzeSession({
          runId: core.createRunId(),
          jobText: trimmed,
          extraction,
          userLevels: nextLevels,
          prefilledCount: 0,
          result: null,
          explanation: null,
          explainedRunId: null,
          savedRunId: null,
        });

        window.location.href = "./analyze-skills.html";
      }
    } catch (err) {
      showToast({
        tone: "error",
        message: err?.message || "Gagal menganalisis teks lowongan.",
        actionLabel: "Coba lagi",
        onAction: () => form.requestSubmit(),
      });
    } finally {
      if (submitBtn && originalSubmitHtml) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalSubmitHtml;
      }
    }
  });

  const existingSession = window.StackMatch.core?.loadAnalyzeSession?.();
  if (existingSession?.jobText && !textarea.value) {
    textarea.value = existingSession.jobText;
  }

  syncTextState();
};
