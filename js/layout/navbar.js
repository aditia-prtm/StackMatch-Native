window.LokerLens = window.LokerLens || {};

window.LokerLens.initMobileNav = function initMobileNav() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const iconOpen = document.getElementById("mobile-icon-open");
  const iconClose = document.getElementById("mobile-icon-close");
  if (!btn || !drawer || !iconOpen || !iconClose) return;

  function setOpen(open) {
    drawer.classList.toggle("hidden", !open);
    iconOpen.classList.toggle("hidden", open);
    iconClose.classList.toggle("hidden", !open);
    btn.setAttribute("aria-expanded", String(open));
  }

  btn.addEventListener("click", () => {
    const isHidden = drawer.classList.contains("hidden");
    setOpen(isHidden);
  });

  drawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
};
