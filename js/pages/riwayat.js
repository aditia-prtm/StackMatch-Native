window.StackMatch = window.StackMatch || {};

window.StackMatch.initRiwayatPage = async function initRiwayatPage() {
  const root = document.getElementById("riwayat-root");
  if (!root) return;

  const sb = window.StackMatch.services?.getSupabase?.();
  const showToast = window.StackMatch.showToast;
  const { getScoreInterpretation } = window.StackMatch.core.constants;

  if (!sb) {
    root.innerHTML = `
      <div class="rounded-3xl border border-amber-500/30 bg-amber-500/10 p-6 text-sm text-amber-200">
        Supabase belum dikonfigurasi di <code>js/core/config.js</code>.
      </div>`;
    return;
  }

  const user = await window.StackMatch.services.getCurrentUser();
  if (!user) {
    window.location.replace("./login.html?next=./riwayat.html");
    return;
  }

  const { data: analyses } = await sb
    .from("analyses")
    .select("id, user_id, job_title, job_text, score, explanation, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  let history = analyses || [];

  function render() {
    const listHtml =
      history.length === 0
        ? `
        <div class="rounded-3xl border border-white/12 bg-[#141417]/95 py-12 px-6 text-center">
          <p class="text-base text-zinc-400">Belum ada riwayat analisis yang tersimpan.</p>
          <a href="./index.html#analyzer" class="mt-5 inline-flex h-11 items-center rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors">
            Mulai Analisis Pertama
          </a>
        </div>`
        : `<div class="space-y-3">
            ${history
              .map((item) => {
                const interp = getScoreInterpretation(item.score);
                const dateStr = new Date(item.created_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                });
                return `
                  <div class="flex flex-col gap-4 rounded-2xl border border-white/12 bg-[#141417]/95 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div class="min-w-0">
                      <div class="flex flex-wrap items-center gap-2.5">
                        <span class="tabular-nums rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                          ${item.score}%
                        </span>
                        <h2 class="truncate text-base font-semibold text-white">${item.job_title}</h2>
                      </div>
                      <p class="mt-1 text-xs text-zinc-400">${dateStr} · ${interp.label}</p>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <a
                        href="./riwayat-detail.html?id=${encodeURIComponent(item.id)}"
                        class="inline-flex h-9 items-center rounded-lg bg-white px-4 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors"
                      >
                        Lihat Detail
                      </a>
                      <button
                        type="button"
                        data-delete-id="${item.id}"
                        class="inline-flex h-9 items-center rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 text-xs font-medium text-rose-300 hover:bg-rose-500/20 transition-colors"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>`;
              })
              .join("")}
          </div>`;

    root.innerHTML = `
      <div class="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 class="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Riwayat Analisis (${history.length})
          </h1>
          <p class="mt-1.5 text-sm sm:text-base text-zinc-400">
            Semua hasil pencocokan lowongan kerja yang pernah kamu simpan.
          </p>
        </div>
        <a href="./index.html#analyzer" class="inline-flex h-11 items-center rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition-colors">
          + Analisis Baru
        </a>
      </div>
      ${listHtml}
    `;

    root.querySelectorAll("button[data-delete-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-delete-id");
        if (!id) return;
        if (!window.confirm("Yakin ingin menghapus riwayat analisis ini?")) return;
        const { error } = await sb.from("analyses").delete().eq("id", id).eq("user_id", user.id);
        if (error) {
          showToast("Gagal menghapus riwayat.", "error");
          return;
        }
        history = history.filter((item) => item.id !== id);
        showToast("Riwayat dihapus.");
        render();
      });
    });
  }

  render();
};
