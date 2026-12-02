window.StackMatch = window.StackMatch || {};

window.StackMatch.initAnalyzeSkillsPage = function initAnalyzeSkillsPage() {
  const container = document.getElementById("skills-list-container");
  if (!container) return;

  const core = window.StackMatch.core;
  const { LEVEL_LABELS, LEVEL_DESCRIPTIONS, IMPORTANCE_LABELS, CATEGORY_LABELS } = core.constants;

  let session = core.loadAnalyzeSession();
  if (!session || !session.extraction || !Array.isArray(session.extraction.skills)) {
    window.location.replace("./index.html#analyzer");
    return;
  }

  const jobTitleEl = document.getElementById("skills-job-title");
  const totalCountEl = document.getElementById("skills-total-count");
  const calcBtn = document.getElementById("calc-score-btn");

  if (jobTitleEl) jobTitleEl.textContent = session.extraction.jobTitle;
  if (totalCountEl) totalCountEl.textContent = String(session.extraction.skills.length);

  // Auto-prefill from user_skills & unlock CV/Save actions when logged in
  (async () => {
    const sb = window.StackMatch.services?.getSupabase?.();
    const user = await window.StackMatch.services?.getCurrentUser?.();
    if (!sb || !user) return;

    const cvLoginLink = document.getElementById("cv-login-link");
    cvLoginLink?.classList.add("hidden");
    cvLoginLink?.classList.remove("inline-flex");

    const openCvBtnEl = document.getElementById("open-cv-modal-btn");
    openCvBtnEl?.classList.remove("hidden");
    openCvBtnEl?.classList.add("inline-flex");

    const saveProfileBtn = document.getElementById("save-profile-skills-btn");
    saveProfileBtn?.classList.remove("hidden");
    saveProfileBtn?.classList.add("inline-flex");
    saveProfileBtn?.addEventListener("click", async () => {
      const rows = session.extraction.skills
        .filter((s) => (session.userLevels[s.name] ?? 0) > 0)
        .map((s) => ({
          user_id: user.id,
          skill_name: s.name,
          level: session.userLevels[s.name],
          updated_at: new Date().toISOString(),
        }));
      if (rows.length === 0) return;
      saveProfileBtn.disabled = true;
      const { error } = await sb.from("user_skills").upsert(rows, { onConflict: "user_id,skill_name" });
      saveProfileBtn.disabled = false;
      if (error) {
        window.StackMatch.showToast?.("Gagal menyimpan skill ke profil.", "error");
      } else {
        window.StackMatch.showToast?.(`${rows.length} skill disimpan ke profil.`);
      }
    });

    const { data: savedRows } = await sb
      .from("user_skills")
      .select("skill_name, level")
      .eq("user_id", user.id);
    if (!savedRows || savedRows.length === 0) return;

    const savedMap = new Map(savedRows.map((r) => [r.skill_name, r.level]));
    let prefilled = 0;
    for (const s of session.extraction.skills) {
      if ((session.userLevels[s.name] ?? 0) === 0 && savedMap.has(s.name)) {
        session.userLevels[s.name] = savedMap.get(s.name);
        prefilled++;
      }
    }
    if (prefilled > 0) {
      core.saveAnalyzeSession(session);
      window.StackMatch.showToast?.(`${prefilled} skill otomatis diisi dari profil skill tersimpan.`);
      render();
    }
  })();

  // CV Uploader Modal
  const cvModal = document.getElementById("cv-modal");
  const openCvBtn = document.getElementById("open-cv-modal-btn");
  const closeCvBtn = document.getElementById("close-cv-modal-btn");
  const cvInput = document.getElementById("cv-file-input");
  const cvStatus = document.getElementById("cv-modal-status");

  openCvBtn?.addEventListener("click", () => cvModal?.classList.remove("hidden"));
  closeCvBtn?.addEventListener("click", () => cvModal?.classList.add("hidden"));
  cvModal?.addEventListener("click", (e) => {
    if (e.target === cvModal) cvModal.classList.add("hidden");
  });

  cvInput?.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const parser = window.StackMatch.services?.fileParser;
    const ai = window.StackMatch.services?.ai;
    const { CV_TEXT_MIN_LENGTH, CV_TEXT_MAX_LENGTH } = core.constants;

    if (cvStatus) {
      cvStatus.textContent = "Membaca file CV di browser...";
      cvStatus.className = "mt-3 text-xs text-zinc-300";
      cvStatus.classList.remove("hidden");
    }

    try {
      const lower = file.name.toLowerCase();
      let cvText = "";
      if (lower.endsWith(".pdf")) {
        cvText = await parser.parsePdfFile(file);
      } else if (lower.endsWith(".docx")) {
        cvText = await parser.parseDocxFile(file);
      } else {
        throw new Error("Format file harus .pdf atau .docx.");
      }

      if (!cvText || cvText.length < CV_TEXT_MIN_LENGTH) {
        throw new Error("Teks CV terlalu sedikit atau tidak terbaca.");
      }

      const trimmedCv = cvText.slice(0, CV_TEXT_MAX_LENGTH);
      let cvSkills = [];

      if (window.StackMatch.services?.isAiConfigured?.() && ai?.extractCv) {
        if (cvStatus) cvStatus.textContent = "Mengekstrak skill dari CV dengan AI...";
        cvSkills = await ai.extractCv(trimmedCv);
      } else {
        const lowerCv = trimmedCv.toLowerCase();
        cvSkills = core.CANONICAL_SKILLS.filter((s) => lowerCv.includes(s.name.toLowerCase())).map((s) => ({
          name: s.name,
          level: 2,
        }));
      }

      const cvMap = new Map(cvSkills.map((s) => [s.name, s.level]));
      let matchedCount = 0;
      for (const s of session.extraction.skills) {
        if (cvMap.has(s.name)) {
          session.userLevels[s.name] = cvMap.get(s.name);
          matchedCount++;
        }
      }
      core.saveAnalyzeSession(session);
      render();
      cvModal?.classList.add("hidden");
      window.StackMatch.showToast?.(
        matchedCount > 0
          ? `${matchedCount} skill di checklist terisi otomatis dari CV.`
          : `CV terbaca (${cvSkills.length} skill), namun belum ada yang cocok dengan lowongan ini.`
      );
    } catch (err) {
      if (cvStatus) {
        cvStatus.textContent = err?.message || "Gagal membaca file CV.";
        cvStatus.className = "mt-3 text-xs font-medium text-rose-400";
      }
    } finally {
      cvInput.value = "";
    }
  });

  function render() {
    const skills = session.extraction.skills;
    const userLevels = session.userLevels || {};

    container.innerHTML = skills
      .map((skill) => {
        const level = userLevels[skill.name] ?? 0;
        const checked = level > 0;
        const importanceBadge =
          skill.importance === "required"
            ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
            : "border-white/12 bg-white/[0.06] text-zinc-300";

        const levelButtons = [1, 2, 3, 4]
          .map((lv) => {
            const active = level === lv;
            return `
              <button
                type="button"
                data-skill="${skill.name}"
                data-level="${lv}"
                title="${LEVEL_DESCRIPTIONS[lv]}"
                class="rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-emerald-400/50 bg-emerald-500 text-zinc-950 font-semibold"
                    : "border-white/12 bg-[#141417] text-zinc-300 hover:border-white/30 hover:text-white"
                }"
              >
                <span class="tabular-nums font-bold">${lv}</span> · ${LEVEL_LABELS[lv]}
              </button>`;
          })
          .join("");

        return `
          <div class="rounded-2xl border ${
            checked ? "border-emerald-500/30 bg-[#0c0c0e]" : "border-white/10 bg-[#0c0c0e]"
          } p-4 transition-colors">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <label class="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  data-toggle-skill="${skill.name}"
                  ${checked ? "checked" : ""}
                  class="mt-1 h-4 w-4 rounded border-white/20 accent-emerald-500"
                />
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-sm sm:text-base font-semibold text-white">${skill.name}</span>
                    <span class="rounded-md border px-2 py-0.5 text-[11px] font-medium ${importanceBadge}">
                      ${IMPORTANCE_LABELS[skill.importance]}
                    </span>
                    <span class="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-zinc-400">
                      ${CATEGORY_LABELS[skill.category]}
                    </span>
                  </div>
                  <p class="mt-1 text-xs text-zinc-400">
                    Target minimal lowongan: <strong class="text-zinc-200">Level ${skill.minLevel} (${LEVEL_LABELS[skill.minLevel]})</strong>
                  </p>
                </div>
              </label>
            </div>

            ${
              checked
                ? `<div class="mt-3.5 border-t border-white/[0.08] pt-3">
                    <p class="mb-2 text-xs text-zinc-400">Pilih tingkat penguasaanmu:</p>
                    <div class="flex flex-wrap gap-2">
                      ${levelButtons}
                    </div>
                  </div>`
                : ""
            }
          </div>`;
      })
      .join("");

    container.querySelectorAll("input[data-toggle-skill]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const name = cb.getAttribute("data-toggle-skill");
        if (!name) return;
        session.userLevels[name] = cb.checked ? 2 : 0;
        core.saveAnalyzeSession(session);
        render();
      });
    });

    container.querySelectorAll("button[data-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.getAttribute("data-skill");
        const lv = Number(btn.getAttribute("data-level"));
        if (!name || Number.isNaN(lv)) return;
        session.userLevels[name] = lv;
        core.saveAnalyzeSession(session);
        render();
      });
    });
  }

  calcBtn?.addEventListener("click", () => {
    const result = core.calcMatch(session.extraction.skills, session.userLevels);
    session = {
      ...session,
      result,
    };
    core.saveAnalyzeSession(session);
    window.location.href = "./analyze-result.html";
  });

  render();
};
