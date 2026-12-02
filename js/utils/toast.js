window.LokerLens = window.LokerLens || {};

window.LokerLens.showToast = function showToast(message, tone = "success") {
  const root = document.getElementById("toast-root");
  if (!root) return;

  const toast = document.createElement("div");
  const borderClass =
    tone === "error"
      ? "border-rose-500/30 bg-[#141417] text-rose-200"
      : "border-emerald-500/30 bg-[#141417] text-zinc-100";

  toast.className = `ll-toast rounded-xl border px-4 py-3 text-sm shadow-xl shadow-black/60 backdrop-blur-md transition-opacity duration-200 ${borderClass}`;
  toast.textContent = message;
  root.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 200);
  }, 3200);
};
