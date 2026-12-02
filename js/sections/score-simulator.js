window.StackMatch = window.StackMatch || {};

window.StackMatch.initScoreSimulator = function initScoreSimulator() {
  const { LEVEL_LABELS } = window.StackMatch.constants;
  const SAMPLE_ROLES = window.StackMatch.sampleRoles || [];

  const roleTabsEl = document.getElementById("sim-role-tabs");
  const scoreRingEl = document.getElementById("sim-score-ring");
  const scoreTextEl = document.getElementById("sim-score-text");
  const roleTitleEl = document.getElementById("sim-role-title");
  const metSummaryEl = document.getElementById("sim-met-summary");
  const priorityBoxEl = document.getElementById("sim-priority-box");
  const resetBtnEl = document.getElementById("sim-reset-btn");
  const skillsListEl = document.getElementById("sim-skills-list");

  if (!roleTabsEl || !scoreRingEl || !skillsListEl || !SAMPLE_ROLES.length) return;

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
    resetBtnEl?.classList.toggle("inline-flex", isModified);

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
              href="./roadmap.html?skill=${encodeURIComponent(priorityGap.name.toLowerCase().replace(/\s+/g, "-"))}"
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
};
