window.StackMatch = window.StackMatch || {};

window.StackMatch.initAnalyzeResultPage = function initAnalyzeResultPage() {
  const resultRoot = document.getElementById("result-card-root");
  if (!resultRoot) return;

  const core = window.StackMatch.core;
  const { LEVEL_LABELS, IMPORTANCE_LABELS, CATEGORY_LABELS, getScoreInterpretation } = core.constants;

  const session = core.loadAnalyzeSession();
  if (!session || !session.extraction) {
    window.location.replace("./index.html#analyzer");
    return;
  }
  if (!session.result) {
    window.location.replace("./analyze-skills.html");
    return;
  }

  const { extraction, result } = session;
  const interp = getScoreInterpretation(result.score);

  const TONE_RING = {
    emerald: "border-emerald-400/50 text-emerald-300 bg-emerald-500/10",
    sky: "border-sky-400/50 text-sky-300 bg-sky-500/10",
    amber: "border-amber-400/50 text-amber-300 bg-amber-500/10",
    rose: "border-rose-400/50 text-rose-300 bg-rose-500/10",
  };

  const TONE_BADGE = {
    emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    sky: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    rose: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  };

  const gapNames = result.gaps.map((g) => g.name).slice(0, 3).join(", ");
  const mockExplanation =
    result.gaps.length === 0
      ? `Profil skill kamu sudah memenuhi seluruh target minimal untuk posisi ${extraction.jobTitle}. Kamu siap melanjutkan proses lamaran dengan percaya diri.`
      : `Kecocokan kamu untuk ${extraction.jobTitle} berada di angka ${result.score}% (${result.matched.length} skill terpenuhi, ${result.gaps.length} skill masih di bawah target). Prioritaskan peningkatan pada ${gapNames} lewat roadmap belajar di bawah.`;

  resultRoot.innerHTML = `
    <div class="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-5">
        <div class="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 ${TONE_RING[interp.tone]}">
          <span class="tabular-nums text-3xl font-bold leading-none">${result.score}%</span>
          <span class="mt-1 text-[11px] font-medium opacity-80">Kecocokan</span>
        </div>

        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-zinc-400">${extraction.jobTitle}</p>
          <div class="mt-1 flex flex-wrap items-center gap-2">
            <h1 class="text-xl font-bold text-white">${interp.label}</h1>
            <span class="rounded-md border px-2.5 py-0.5 text-xs font-medium ${TONE_BADGE[interp.tone]}">
              ${result.matched.length} cocok · ${result.gaps.length} gap
            </span>
          </div>
          <p class="mt-1 text-sm text-zinc-400">${interp.summary}</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <button
          id="copy-summary-btn"
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
        >
          Salin Ringkasan
        </button>
        <a
          href="./analyze-skills.html"
          class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
        >
          Ubah Level
        </a>
        <button
          id="new-analysis-btn"
          type="button"
          class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10 transition-colors"
        >
          Analisis Baru
        </button>
      </div>
    </div>

    <div class="mt-6 rounded-2xl border border-white/10 bg-[#0c0c0e] p-4">
      <p id="result-explain-label" class="text-xs font-semibold text-emerald-400 mb-1.5">Ringkasan Analisis</p>
      <p id="result-explain-text" class="text-sm leading-relaxed text-zinc-300">${session.explanation || mockExplanation}</p>
    </div>
  `;

  document.getElementById("new-analysis-btn")?.addEventListener("click", () => {
    core.clearAnalyzeSession();
    window.location.href = "./index.html#analyzer";
  });

  document.getElementById("copy-summary-btn")?.addEventListener("click", async () => {
    const summaryText = `StackMatch - ${extraction.jobTitle}\nSkor Kecocokan: ${result.score}% (${interp.label})\nSkill Terpenuhi: ${result.matched.length} | Gap: ${result.gaps.length}\n\n${document.getElementById("result-explain-text")?.textContent || ""}`;
    try {
      await navigator.clipboard?.writeText(summaryText);
    } catch {
      // Ignore clipboard fallback
    }
    window.alert("Ringkasan hasil analisis berhasil disalin!");
  });

  // Fetch AI explanation (if AI configured) and auto-save to Supabase (if logged in)
  (async () => {
    let finalExplanation = session.explanation || mockExplanation;
    const ai = window.StackMatch.services?.ai;
    const isAiConfigured = window.StackMatch.services?.isAiConfigured?.() ?? false;

    if (isAiConfigured && ai?.explainResult && session.explainedRunId !== session.runId) {
      const labelEl = document.getElementById("result-explain-label");
      const textEl = document.getElementById("result-explain-text");
      if (labelEl) labelEl.textContent = "Menyusun Penjelasan AI...";
      try {
        const aiText = await ai.explainResult({
          jobTitle: extraction.jobTitle,
          score: result.score,
          matched: result.matched.map((m) => ({ name: m.name, userLevel: m.userLevel, minLevel: m.minLevel })),
          gaps: result.gaps.map((g) => ({
            name: g.name,
            userLevel: g.userLevel,
            minLevel: g.minLevel,
            importance: g.importance,
          })),
        });
        if (aiText) {
          finalExplanation = aiText;
          if (labelEl) labelEl.textContent = "Penjelasan AI";
          if (textEl) textEl.textContent = aiText;
          const latest = core.loadAnalyzeSession();
          if (latest) {
            core.saveAnalyzeSession({
              ...latest,
              explanation: aiText,
              explainedRunId: latest.runId,
            });
          }
        }
      } catch {
        if (labelEl) labelEl.textContent = "Ringkasan Analisis";
      }
    }

    const sb = window.StackMatch.services?.getSupabase?.();
    const user = await window.StackMatch.services?.getCurrentUser?.();
    if (!sb || !user || session.savedRunId === session.runId) return;

    const { data: inserted, error: insertError } = await sb
      .from("analyses")
      .insert({
        user_id: user.id,
        job_title: extraction.jobTitle,
        job_text: (session.jobText || "").trim(),
        score: result.score,
        explanation: finalExplanation,
      })
      .select("id")
      .single();

    if (insertError || !inserted) return;

    const rows = extraction.skills.map((s) => ({
      analysis_id: inserted.id,
      skill_name: s.name,
      category: s.category,
      importance: s.importance,
      min_level: s.minLevel,
      user_level: session.userLevels[s.name] ?? 0,
    }));

    if (rows.length > 0) {
      await sb.from("analysis_skills").insert(rows);
    }

    const latest = core.loadAnalyzeSession();
    if (latest) {
      core.saveAnalyzeSession({ ...latest, savedRunId: latest.runId });
    }
    window.StackMatch.showToast?.("Hasil analisis tersimpan ke Profil.");
  })();

  const gapsCountEl = document.getElementById("gaps-count");
  const matchedCountEl = document.getElementById("matched-count");
  const gapsRoot = document.getElementById("gaps-list-root");
  const matchedRoot = document.getElementById("matched-list-root");

  if (gapsCountEl) gapsCountEl.textContent = String(result.gaps.length);
  if (matchedCountEl) matchedCountEl.textContent = String(result.matched.length);

  if (gapsRoot) {
    if (result.gaps.length === 0) {
      gapsRoot.innerHTML = `
        <div class="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          Semua skill yang dibutuhkan sudah memenuhi target minimal lowongan ini!
        </div>`;
    } else {
      gapsRoot.innerHTML = result.gaps
        .map((item) => {
          const canonical = core.findCanonicalSkill(item.name);
          const badgeClass =
            item.importance === "required"
              ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
              : "bg-white/[0.06] text-zinc-300 border-white/10";

          const roadmapBtn = item.hasRoadmap
            ? `<a
                href="./roadmap.html?skill=${core.skillSlug(item.name)}"
                class="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
              >
                Lihat Roadmap →
              </a>`
            : "";

          const tipBox =
            !item.hasRoadmap && canonical?.tip
              ? `<div class="mt-3 rounded-lg border border-white/10 bg-white/[0.04] p-2.5 text-xs text-zinc-300">
                  <span class="font-semibold text-emerald-400">Tips:</span> ${canonical.tip}
                </div>`
              : "";

          return `
            <div class="rounded-xl border border-white/10 bg-[#0c0c0e] p-4">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="text-sm font-semibold text-white">${item.name}</span>
                    <span class="rounded-md px-2 py-0.5 text-[11px] font-medium border ${badgeClass}">
                      ${IMPORTANCE_LABELS[item.importance]}
                    </span>
                  </div>
                  <p class="mt-1 text-xs text-zinc-400">
                    Level kamu: <strong class="text-white">${item.userLevel}</strong> (${LEVEL_LABELS[item.userLevel]}) ·
                    Target loker: <strong class="text-white">${item.minLevel}</strong> (${LEVEL_LABELS[item.minLevel]})
                  </p>
                </div>
                ${roadmapBtn}
              </div>
              ${tipBox}
            </div>`;
        })
        .join("");
    }
  }

  if (matchedRoot) {
    if (result.matched.length === 0) {
      matchedRoot.innerHTML = `
        <p class="text-sm text-zinc-400">
          Belum ada skill yang mencapai level minimal. Fokus pada skill wajib terlebih dahulu.
        </p>`;
    } else {
      matchedRoot.innerHTML = result.matched
        .map(
          (item) => `
          <div class="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0c0c0e] px-4 py-3">
            <div>
              <p class="text-sm font-semibold text-white">${item.name}</p>
              <p class="text-xs text-zinc-400">
                Level ${item.userLevel} (${LEVEL_LABELS[item.userLevel]}) · Min ${item.minLevel}
              </p>
            </div>
            <span class="rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
              Terpenuhi
            </span>
          </div>`
        )
        .join("");
    }
  }

  const tableBody = document.getElementById("skills-table-body");
  if (tableBody) {
    const allItems = [...result.gaps, ...result.matched];
    tableBody.innerHTML = allItems
      .map((item) => {
        const isMatched = item.ratio >= 1;
        return `
          <tr class="hover:bg-white/[0.02]">
            <td class="px-4 py-3 font-semibold text-white">${item.name}</td>
            <td class="px-4 py-3 text-zinc-400">${CATEGORY_LABELS[item.category] || item.category}</td>
            <td class="px-4 py-3">${IMPORTANCE_LABELS[item.importance]}</td>
            <td class="px-4 py-3 tabular-nums">${item.userLevel} (${LEVEL_LABELS[item.userLevel]})</td>
            <td class="px-4 py-3 tabular-nums">${item.minLevel} (${LEVEL_LABELS[item.minLevel]})</td>
            <td class="px-4 py-3">
              <span class="rounded-md border px-2 py-0.5 text-xs font-medium ${
                isMatched
                  ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                  : "border-rose-500/30 bg-rose-500/15 text-rose-300"
              }">
                ${isMatched ? "Terpenuhi" : "Gap"}
              </span>
            </td>
          </tr>`;
      })
      .join("");
  }
};
