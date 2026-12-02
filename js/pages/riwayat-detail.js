window.StackMatch = window.StackMatch || {};

window.StackMatch.initRiwayatDetailPage = async function initRiwayatDetailPage() {
  const root = document.getElementById("riwayat-detail-root");
  if (!root) return;

  const sb = window.StackMatch.services?.getSupabase?.();
  const core = window.StackMatch.core;
  const { LEVEL_LABELS, IMPORTANCE_LABELS, getScoreInterpretation } = core.constants;

  if (!sb) {
    root.innerHTML = `
      <div class="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-6 text-sm text-amber-200">
        Supabase belum dikonfigurasi di <code>js/core/config.js</code>.
      </div>`;
    return;
  }

  const user = await window.StackMatch.services.getCurrentUser();
  const id = new URLSearchParams(window.location.search).get("id");
  if (!user) {
    window.location.replace(`./login.html?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
    return;
  }
  if (!id) {
    window.location.replace("./riwayat.html");
    return;
  }

  const [{ data: analysis }, { data: skillRows }] = await Promise.all([
    sb
      .from("analyses")
      .select("id, user_id, job_title, job_text, score, explanation, created_at")
      .eq("id", id)
      .eq("user_id", user.id)
      .single(),
    sb
      .from("analysis_skills")
      .select("id, analysis_id, skill_name, category, importance, min_level, user_level")
      .eq("analysis_id", id),
  ]);

  if (!analysis) {
    root.innerHTML = `
      <div class="rounded-3xl border border-white/12 bg-[#141417]/95 p-6 text-center">
        <p class="text-base text-zinc-300">Riwayat analisis tidak ditemukan.</p>
        <a href="./riwayat.html" class="mt-4 inline-flex h-10 items-center rounded-lg bg-white px-4 text-xs font-semibold text-zinc-950">Kembali ke Riwayat</a>
      </div>`;
    return;
  }

  const rows = skillRows || [];
  const extracted = rows.map((r) => ({
    name: r.skill_name,
    category: r.category,
    importance: r.importance,
    minLevel: r.min_level,
  }));
  const userLevels = {};
  for (const r of rows) {
    userLevels[r.skill_name] = r.user_level;
  }

  const match = core.calcMatch(extracted, userLevels);
  const interp = getScoreInterpretation(analysis.score);

  root.innerHTML = `
    <div class="rounded-3xl border border-white/12 bg-[#141417]/95 p-6">
      <div class="flex items-center gap-5">
        <div class="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-emerald-400/50 bg-emerald-500/10 text-emerald-300">
          <span class="tabular-nums text-3xl font-bold leading-none">${analysis.score}%</span>
          <span class="mt-1 text-[11px] font-medium opacity-80">Kecocokan</span>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-wide text-zinc-400">${analysis.job_title}</p>
          <h1 class="mt-1 text-xl font-bold text-white">${interp.label}</h1>
          <p class="mt-1 text-sm text-zinc-400">${match.matched.length} cocok · ${match.gaps.length} gap</p>
        </div>
      </div>
      ${
        analysis.explanation
          ? `<div class="mt-5 rounded-2xl border border-white/10 bg-[#0c0c0e] p-4">
              <p class="text-xs font-semibold text-emerald-400 mb-1">Penjelasan AI</p>
              <p class="text-sm leading-relaxed text-zinc-300">${analysis.explanation}</p>
            </div>`
          : ""
      }
    </div>

    <div class="grid gap-6 md:grid-cols-2">
      <section class="rounded-3xl border border-white/12 bg-[#141417]/95 p-6">
        <h2 class="text-base font-semibold text-white mb-4">Skill yang Perlu Ditingkatkan (${match.gaps.length})</h2>
        <div class="space-y-3">
          ${
            match.gaps.length === 0
              ? `<p class="text-sm text-emerald-300">Semua skill memenuhi target minimal!</p>`
              : match.gaps
                  .map(
                    (item) => `
                  <div class="rounded-xl border border-white/10 bg-[#0c0c0e] p-4">
                    <div class="flex items-center justify-between gap-2">
                      <div>
                        <p class="text-sm font-semibold text-white">${item.name} <span class="text-xs font-normal text-zinc-400">(${IMPORTANCE_LABELS[item.importance]})</span></p>
                        <p class="mt-1 text-xs text-zinc-400">Level ${item.userLevel} (${LEVEL_LABELS[item.userLevel]}) · Target ${item.minLevel}</p>
                      </div>
                      ${
                        item.hasRoadmap
                          ? `<a href="./roadmap.html?skill=${core.skillSlug(item.name)}" class="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200">Roadmap →</a>`
                          : ""
                      }
                    </div>
                  </div>`
                  )
                  .join("")
          }
        </div>
      </section>

      <section class="rounded-3xl border border-white/12 bg-[#141417]/95 p-6">
        <h2 class="text-base font-semibold text-white mb-4">Skill Terpenuhi (${match.matched.length})</h2>
        <div class="space-y-2.5">
          ${
            match.matched.length === 0
              ? `<p class="text-sm text-zinc-400">Belum ada skill yang mencapai level minimal.</p>`
              : match.matched
                  .map(
                    (item) => `
                  <div class="flex items-center justify-between rounded-xl border border-white/10 bg-[#0c0c0e] px-4 py-3">
                    <span class="text-sm font-semibold text-white">${item.name}</span>
                    <span class="text-xs text-emerald-300">Level ${item.userLevel}</span>
                  </div>`
                  )
                  .join("")
          }
        </div>
      </section>
    </div>
  `;
};
