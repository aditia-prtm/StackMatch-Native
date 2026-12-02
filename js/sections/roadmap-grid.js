window.StackMatch = window.StackMatch || {};

window.StackMatch.renderRoadmapsGrid = function renderRoadmapsGrid() {
  const FEATURED_ROADMAPS = window.StackMatch.featuredRoadmaps || [];
  const gridEl = document.getElementById("roadmap-grid");
  if (!gridEl || !FEATURED_ROADMAPS.length) return;

  gridEl.innerHTML = FEATURED_ROADMAPS.map((skill, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const slug = encodeURIComponent(skill.toLowerCase().replace(/\s+/g, "-"));
    return `
      <a
        href="./roadmap.html?skill=${slug}"
        class="group flex items-center justify-between border-r border-b border-white/10 bg-[#09090b] px-6 py-5 transition-colors hover:bg-[#121215]"
      >
        <span class="text-base font-medium text-zinc-200 transition-colors group-hover:text-white">
          ${skill}
        </span>
        <span class="tabular-nums text-sm text-zinc-500 transition-colors group-hover:text-emerald-400">
          ${num}
        </span>
      </a>`;
  }).join("");
};
