window.StackMatch = window.StackMatch || {};

window.StackMatch.initWorkflowCarousel = function initWorkflowCarousel() {
  const WORKFLOW_STEPS = window.StackMatch.workflowSteps || [];
  const tabsEl = document.getElementById("workflow-tabs");
  const previewEl = document.getElementById("workflow-preview");
  if (!tabsEl || !previewEl || !WORKFLOW_STEPS.length) return;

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
};
