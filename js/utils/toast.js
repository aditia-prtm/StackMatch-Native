window.StackMatch = window.StackMatch || {};

window.StackMatch.showToast = function showToast(messageOrOpts, toneArg = "success") {
  const root = document.getElementById("toast-root");
  if (!root) return;

  const opts =
    typeof messageOrOpts === "string"
      ? { message: messageOrOpts, tone: toneArg }
      : messageOrOpts || {};

  const message = opts.message || "";
  const tone = opts.tone || "success";
  const actionLabel = opts.actionLabel || null;
  const onAction = typeof opts.onAction === "function" ? opts.onAction : null;

  const toast = document.createElement("div");
  const borderClass =
    tone === "error"
      ? "border-rose-500/30 bg-[#141417] text-rose-200"
      : tone === "info"
        ? "border-sky-500/30 bg-[#141417] text-sky-100"
        : "border-emerald-500/30 bg-[#141417] text-zinc-100";

  toast.className = `ll-toast flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm shadow-xl shadow-black/60 backdrop-blur-md transition-opacity duration-200 ${borderClass}`;

  const textSpan = document.createElement("span");
  textSpan.textContent = message;
  toast.appendChild(textSpan);

  if (actionLabel && onAction) {
    const actionBtn = document.createElement("button");
    actionBtn.type = "button";
    actionBtn.textContent = actionLabel;
    actionBtn.className =
      "shrink-0 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/25 transition-colors";
    actionBtn.addEventListener("click", () => {
      toast.remove();
      onAction();
    });
    toast.appendChild(actionBtn);
  }

  root.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 200);
  }, actionLabel ? 5000 : 3200);
};
