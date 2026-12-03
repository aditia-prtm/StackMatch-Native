window.StackMatch = window.StackMatch || {};

window.StackMatch.initRoadmapPage = function initRoadmapPage() {
  const dirEl = document.getElementById("roadmap-directory");
  const stepsRoot = document.getElementById("roadmap-steps-root");
  if (!dirEl || !stepsRoot) return;

  const core = window.StackMatch.core;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("skill") || "react";
  const canonical = core.findCanonicalSkillBySlug(slug) || core.findCanonicalSkill("React");

  if (!canonical) return;

  const roadmap = core.getRoadmap(canonical.name);
  const allSkills = core.getAllRoadmapSkills();

  const SKILL_VIDEOS = {
    HTML: { id: "UB1O30fR-EE", title: "HTML Crash Course For Absolute Beginners" },
    CSS: { id: "yfoY53QXEnI", title: "CSS Crash Course For Absolute Beginners" },
    "Responsive Design": { id: "yfoY53QXEnI", title: "CSS & Responsive Layout Fundamentals" },
    JavaScript: { id: "hdI2bqOjy3c", title: "JavaScript Crash Course For Beginners" },
    TypeScript: { id: "gp5H0Vw39k8", title: "TypeScript Tutorial for Beginners" },
    React: { id: "LDB4uaJ87e0", title: "React JS Crash Course" },
    "Next.js": { id: "wm5gMKuwSYk", title: "Next.js Crash Course" },
    "Tailwind CSS": { id: "dFgzHOX84xQ", title: "Tailwind CSS Crash Course" },
    "Node.js": { id: "fBNz5xF-Kx4", title: "Node.js Crash Course" },
    "Express.js": { id: "fBNz5xF-Kx4", title: "Node.js & Express Backend Basics" },
    Python: { id: "_uQrJ0TkZlc", title: "Python Full Course for Beginners" },
    SQL: { id: "7S_tz1z_5bA", title: "SQL Course for Beginners" },
    PostgreSQL: { id: "7S_tz1z_5bA", title: "SQL & Relational Database Basics" },
    MySQL: { id: "7S_tz1z_5bA", title: "SQL & MySQL Database Basics" },
    Git: { id: "8JJ101D3knE", title: "Git Tutorial for Beginners" },
  };
  const videoInfo = SKILL_VIDEOS[canonical.name] || null;

  document.title = `${roadmap ? roadmap.title : canonical.name} | StackMatch`;

  const titleEl = document.getElementById("roadmap-title");
  const summaryEl = document.getElementById("roadmap-summary");
  const activeNameEl = document.getElementById("roadmap-active-name");

  if (titleEl) titleEl.textContent = roadmap ? roadmap.title : `Panduan ${canonical.name}`;
  if (summaryEl) {
    summaryEl.textContent = roadmap ? roadmap.summary : "Tips praktis untuk mengasah skill ini.";
  }
  if (activeNameEl) activeNameEl.textContent = canonical.name;

  document.getElementById("roadmap-search-btn")?.addEventListener("click", () => {
    const query = window.prompt("Masukkan nama skill yang ingin dicari (contoh: React, Python, Docker):");
    if (!query || !query.trim()) return;
    const found = allSkills.find((name) => name.toLowerCase().includes(query.trim().toLowerCase()));
    if (!found) {
      window.alert(`Roadmap untuk "${query.trim()}" belum tersedia di daftar 30 roadmap.`);
      return;
    }
    window.location.href = `./roadmap.html?skill=${core.skillSlug(found)}`;
  });

  dirEl.innerHTML = allSkills
    .map((name) => {
      const active = name === canonical.name;
      return `
        <a
          href="./roadmap.html?skill=${core.skillSlug(name)}"
          class="truncate rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            active
              ? "bg-white text-zinc-950 font-semibold"
              : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
          }"
        >
          ${name}
        </a>`;
    })
    .join("");

  if (!roadmap) {
    stepsRoot.innerHTML = `
      <div class="rounded-2xl border border-white/12 bg-[#121215] p-6 sm:p-8">
        <p class="text-base leading-relaxed text-zinc-200">
          ${canonical.tip || "Skill ini belum memiliki roadmap bertahap khusus. Mulai dengan latihan langsung pada proyek kecil dan dokumentasikan hasilnya."}
        </p>
      </div>`;
    return;
  }

  let completedIds = new Set();
  let currentUser = null;
  const sb = window.StackMatch.services?.getSupabase?.();
  const showToast = window.StackMatch.showToast;

  (async () => {
    if (!sb) return;
    currentUser = await window.StackMatch.services?.getCurrentUser?.();
    if (!currentUser) return;
    const { data: rows } = await sb
      .from("roadmap_progress")
      .select("step_id")
      .eq("user_id", currentUser.id)
      .eq("skill_name", canonical.name);
    if (rows) {
      completedIds = new Set(rows.map((r) => r.step_id));
      renderSteps();
    }
  })();

  function renderSteps() {
    const steps = roadmap.steps || [];
    const completedCount = steps.filter((s) => completedIds.has(s.id)).length;
    const pct = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

    stepsRoot.innerHTML = `
      <div class="space-y-6">
        <div class="rounded-2xl border border-white/12 bg-[#121215] p-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="text-sm font-medium text-zinc-400">Progres Belajar ${canonical.name}</p>
              <p class="mt-1 text-xl font-bold text-white">
                ${completedCount} dari ${steps.length} langkah selesai (
                <span class="tabular-nums text-emerald-400">${pct}%</span>)
              </p>
            </div>
            ${
              !currentUser
                ? `<a
                    href="./login.html?next=${encodeURIComponent(`./roadmap.html?skill=${core.skillSlug(canonical.name)}`)}"
                    class="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Masuk untuk Simpan Progres
                  </a>`
                : ""
            }
          </div>
          <div class="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div class="h-full rounded-full bg-emerald-500 transition-all duration-300" style="width: ${pct}%"></div>
          </div>
        </div>

        ${
          videoInfo
            ? `<div class="rounded-2xl border border-white/12 bg-[#121215] p-5 sm:p-6">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <p class="text-xs font-semibold uppercase tracking-wide text-emerald-400">Video Pengenalan Skill</p>
                    <h3 class="text-base font-semibold text-white">${videoInfo.title}</h3>
                  </div>
                  <a
                    href="https://www.youtube.com/watch?v=${videoInfo.id}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    Buka di YouTube ↗
                  </a>
                </div>
                <div class="aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090b]">
                  <iframe
                    class="h-full w-full"
                    src="https://www.youtube.com/embed/${videoInfo.id}?enablejsapi=1"
                    title="${videoInfo.title}"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  ></iframe>
                </div>
              </div>`
            : ""
        }

        <div class="space-y-4">
          ${steps
            .map((step, idx) => {
              const done = completedIds.has(step.id);
              const resources = Array.isArray(step.resources) ? step.resources : [];
              return `
                <div class="rounded-2xl border ${
                  done ? "border-emerald-500/35 bg-[#121215]" : "border-white/12 bg-[#121215]"
                } p-5 sm:p-6 transition-colors">
                  <div class="flex items-start gap-4">
                    <button
                      type="button"
                      data-step-toggle="${step.id}"
                      aria-label="${done ? "Tandai belum selesai" : "Tandai selesai"}"
                      class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        done
                          ? "border-emerald-400 bg-emerald-500 text-zinc-950"
                          : "border-white/20 bg-[#09090b] text-zinc-400 hover:border-white/40 hover:text-white"
                      }"
                    >
                      ${
                        done
                          ? `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>`
                          : `<span class="tabular-nums text-xs font-semibold">${idx + 1}</span>`
                      }
                    </button>

                    <div class="min-w-0 flex-1">
                      <h3 class="text-lg font-semibold ${done ? "text-emerald-300" : "text-white"}">
                        ${step.title}
                      </h3>
                      <p class="mt-1.5 text-sm leading-relaxed text-zinc-400">${step.description}</p>
                      ${
                        resources.length > 0
                          ? `<div class="mt-4 flex flex-wrap gap-2">
                              ${resources
                                .map(
                                  (res) => `
                                <a
                                  href="${res.url}"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  class="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10 hover:text-white transition-colors"
                                >
                                  ${res.label} ↗
                                </a>`
                                )
                                .join("")}
                            </div>`
                          : ""
                      }
                    </div>
                  </div>
                </div>`;
            })
            .join("")}
        </div>
      </div>`;

    stepsRoot.querySelectorAll("button[data-step-toggle]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!sb || !currentUser) {
          showToast?.({
            tone: "info",
            message: "Masuk terlebih dahulu untuk menyimpan progres roadmap kamu.",
          });
          return;
        }
        const stepId = btn.getAttribute("data-step-toggle");
        if (!stepId) return;
        const wasDone = completedIds.has(stepId);
        if (wasDone) {
          completedIds.delete(stepId);
        } else {
          completedIds.add(stepId);
        }
        renderSteps();

        if (wasDone) {
          const { error } = await sb
            .from("roadmap_progress")
            .delete()
            .eq("user_id", currentUser.id)
            .eq("skill_name", canonical.name)
            .eq("step_id", stepId);
          if (error) {
            completedIds.add(stepId);
            renderSteps();
            showToast?.("Gagal memperbarui progres. Coba lagi sebentar.", "error");
          }
        } else {
          const { error } = await sb.from("roadmap_progress").upsert(
            { user_id: currentUser.id, skill_name: canonical.name, step_id: stepId },
            { onConflict: "user_id,skill_name,step_id", ignoreDuplicates: true }
          );
          if (error) {
            completedIds.delete(stepId);
            renderSteps();
            showToast?.("Gagal memperbarui progres. Coba lagi sebentar.", "error");
          }
        }
      });
    });
  }

  renderSteps();
};
