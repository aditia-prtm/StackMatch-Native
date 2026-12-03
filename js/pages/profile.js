window.StackMatch = window.StackMatch || {};

window.StackMatch.initProfilePage = async function initProfilePage() {
  const root = document.getElementById("profile-root");
  if (!root) return;

  const sb = window.StackMatch.services?.getSupabase?.();
  const showToast = window.StackMatch.showToast;
  const core = window.StackMatch.core;

  if (!sb) {
    root.innerHTML = `
      <div class="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-6 text-sm text-amber-200">
        <p class="font-semibold">Supabase belum dikonfigurasi</p>
        <p class="mt-1">Isi <code>SUPABASE_URL</code> dan <code>SUPABASE_ANON_KEY</code> di <code>js/core/config.js</code> untuk menggunakan fitur Profil, Riwayat, dan Sinkronisasi Akun.</p>
        <a href="./index.html" class="mt-4 inline-flex h-10 items-center rounded-lg bg-white px-4 text-xs font-semibold text-zinc-950">Kembali ke Beranda</a>
      </div>`;
    return;
  }

  const user = await window.StackMatch.services.getCurrentUser();
  if (!user) {
    window.location.replace("./login.html?next=./profile.html");
    return;
  }

  const [
    { data: profileRow },
    { data: userSkillRows },
    { count: analysesCount },
    { data: progressRows },
  ] = await Promise.all([
    sb.from("profiles").select("display_name").eq("id", user.id).maybeSingle(),
    sb
      .from("user_skills")
      .select("skill_name, level")
      .eq("user_id", user.id)
      .order("skill_name", { ascending: true }),
    sb.from("analyses").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    sb.from("roadmap_progress").select("skill_name, step_id").eq("user_id", user.id),
  ]);

  let displayName = profileRow?.display_name || "";
  let savedSkills = userSkillRows || [];

  const progressMap = new Map();
  for (const row of progressRows || []) {
    if (!progressMap.has(row.skill_name)) progressMap.set(row.skill_name, new Set());
    progressMap.get(row.skill_name).add(row.step_id);
  }

  const roadmapEntries = Array.from(progressMap.entries())
    .map(([skillName, stepIds]) => {
      const rm = core.getRoadmap(skillName);
      if (!rm) return null;
      return { skillName, completed: stepIds.size, total: rm.steps.length };
    })
    .filter(Boolean);

  const { LEVEL_LABELS } = core.constants;

  function render() {
    const skillOptions = core.CANONICAL_SKILL_NAMES.filter(
      (name) => !savedSkills.some((s) => s.skill_name === name)
    )
      .map((name) => `<option value="${name}">${name}</option>`)
      .join("");

    const progressHtml =
      roadmapEntries.length === 0
        ? `<p class="text-sm leading-relaxed text-zinc-400">
            Belum ada langkah roadmap yang dicentang. Buka halaman roadmap skill yang ingin kamu pelajari untuk mulai melacak progres.
          </p>`
        : roadmapEntries
            .map((entry) => {
              const pct = entry.total > 0 ? Math.round((entry.completed / entry.total) * 100) : 0;
              return `
                <a href="./roadmap.html?skill=${core.skillSlug(entry.skillName)}" class="block rounded-xl border border-white/10 bg-[#0c0c0e] p-3.5 hover:border-white/25 transition-colors">
                  <div class="flex items-center justify-between text-xs font-medium mb-2">
                    <span class="text-white">${entry.skillName}</span>
                    <span class="tabular-nums text-emerald-400">${entry.completed}/${entry.total} (${pct}%)</span>
                  </div>
                  <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div class="h-full rounded-full bg-emerald-500" style="width: ${pct}%"></div>
                  </div>
                </a>`;
            })
            .join("");

    const savedSkillsHtml =
      savedSkills.length === 0
        ? `<p class="text-sm text-zinc-400">Belum ada skill tersimpan. Tambahkan skill di atas agar checklist analisis terisi otomatis.</p>`
        : savedSkills
            .map(
              (item) => `
              <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0c0c0e] px-4 py-3">
                <div>
                  <p class="text-sm font-semibold text-white">${item.skill_name}</p>
                  <p class="text-xs text-zinc-400">Level ${item.level} · ${LEVEL_LABELS[item.level] || ""}</p>
                </div>
                <div class="flex items-center gap-2">
                  <select
                    data-skill-level="${item.skill_name}"
                    class="rounded-lg border border-white/12 bg-[#141417] px-2.5 py-1.5 text-xs text-white"
                  >
                    ${[1, 2, 3, 4]
                      .map(
                        (lv) =>
                          `<option value="${lv}" ${item.level === lv ? "selected" : ""}>${lv} - ${LEVEL_LABELS[lv]}</option>`
                      )
                      .join("")}
                  </select>
                  <button
                    type="button"
                    data-delete-skill="${item.skill_name}"
                    class="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
                  >
                    Hapus
                  </button>
                </div>
              </div>`
            )
            .join("");

    root.innerHTML = `
      <div class="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 class="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">Profil Saya</h1>
          <p class="mt-1.5 text-sm sm:text-base text-zinc-400">
            Kelola akun, daftar skill tersimpan, dan progres roadmap kamu.
          </p>
        </div>

        <a
          href="./riwayat.html"
          class="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
        >
          Riwayat Analisis (${analysesCount ?? 0})
        </a>
      </div>

      <div class="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div class="space-y-6 lg:col-span-5">
          <div class="rounded-3xl border border-white/12 bg-[#141417]/95 p-6">
            <h2 class="text-base font-semibold text-white mb-4">Informasi Akun</h2>
            <form id="profile-name-form" class="space-y-4">
              <div>
                <label class="block text-xs font-medium text-zinc-400 mb-1">Email</label>
                <input
                  type="text"
                  disabled
                  value="${user.email || ""}"
                  class="w-full rounded-xl border border-white/10 bg-[#0c0c0e] px-3.5 py-2.5 text-sm text-zinc-400"
                />
              </div>
              <div>
                <label for="profile-display-name" class="block text-xs font-medium text-zinc-300 mb-1">Nama Tampilan</label>
                <input
                  id="profile-display-name"
                  type="text"
                  value="${displayName}"
                  placeholder="Nama panggilan kamu"
                  class="w-full rounded-xl border border-white/12 bg-[#0c0c0e] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-white/30 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                class="inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
              >
                Simpan Nama
              </button>
            </form>
          </div>

          <div class="rounded-3xl border border-white/12 bg-[#141417]/95 p-6">
            <h2 class="text-base font-semibold text-white mb-4">Progres Roadmap</h2>
            <div class="space-y-3">${progressHtml}</div>
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="rounded-3xl border border-white/12 bg-[#141417]/95 p-6">
            <h2 class="text-base font-semibold text-white">Daftar Skill Tersimpan (${savedSkills.length})</h2>
            <p class="mt-1 text-xs text-zinc-400 mb-4">
              Skill di sini otomatis mengisi checklist saat kamu menganalisis loker baru.
            </p>

            <form id="add-skill-form" class="mb-5 flex flex-wrap gap-2">
              <select
                id="add-skill-name"
                class="flex-1 min-w-[180px] rounded-xl border border-white/12 bg-[#0c0c0e] px-3 py-2 text-sm text-white"
              >
                ${skillOptions || '<option value="">Semua skill sudah ditambahkan</option>'}
              </select>
              <select
                id="add-skill-level"
                class="rounded-xl border border-white/12 bg-[#0c0c0e] px-3 py-2 text-sm text-white"
              >
                <option value="1">1 - Pemula</option>
                <option value="2" selected>2 - Dasar</option>
                <option value="3">3 - Menengah</option>
                <option value="4">4 - Mahir</option>
              </select>
              <button
                type="submit"
                class="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
              >
                Tambah
              </button>
            </form>

            <div class="space-y-2.5">${savedSkillsHtml}</div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("profile-name-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = document.getElementById("profile-display-name");
      const nextName = input?.value.trim() || "";
      const { error } = await sb.from("profiles").upsert({ id: user.id, display_name: nextName });
      if (error) {
        showToast("Gagal menyimpan nama tampilan.", "error");
        return;
      }
      displayName = nextName;
      showToast("Nama tampilan disimpan.");
    });

    document.getElementById("add-skill-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const skillName = document.getElementById("add-skill-name")?.value;
      const level = Number(document.getElementById("add-skill-level")?.value || 2);
      if (!skillName) return;

      const { error } = await sb.from("user_skills").upsert(
        {
          user_id: user.id,
          skill_name: skillName,
          level,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,skill_name" }
      );
      if (error) {
        showToast("Gagal menambah skill.", "error");
        return;
      }
      savedSkills = [...savedSkills, { skill_name: skillName, level }].sort((a, b) =>
        a.skill_name.localeCompare(b.skill_name)
      );
      showToast(`${skillName} ditambahkan ke profil.`);
      render();
    });

    root.querySelectorAll("select[data-skill-level]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        const skillName = sel.getAttribute("data-skill-level");
        const level = Number(sel.value);
        if (!skillName) return;
        const { error } = await sb
          .from("user_skills")
          .update({ level, updated_at: new Date().toISOString() })
          .eq("user_id", user.id)
          .eq("skill_name", skillName);
        if (error) {
          showToast("Gagal memperbarui level.", "error");
          return;
        }
        savedSkills = savedSkills.map((s) => (s.skill_name === skillName ? { ...s, level } : s));
        showToast(`Level ${skillName} diperbarui.`);
      });
    });

    root.querySelectorAll("button[data-delete-skill]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const skillName = btn.getAttribute("data-delete-skill");
        if (!skillName) return;
        if (!window.confirm(`Hapus skill "${skillName}" dari profil?`)) return;
        const { error } = await sb
          .from("user_skills")
          .delete()
          .eq("user_id", user.id)
          .eq("skill_name", skillName);
        if (error) {
          showToast("Gagal menghapus skill.", "error");
          return;
        }
        savedSkills = savedSkills.filter((s) => s.skill_name !== skillName);
        showToast(`${skillName} dihapus dari profil.`);
        render();
      });
    });
  }

  render();
};
