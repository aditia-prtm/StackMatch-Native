document.addEventListener("DOMContentLoaded", () => {
  const ll = window.LokerLens || {};
  ll.initMobileNav?.();
  ll.renderMarqueeBackdrop?.();
  ll.initJobAnalyzer?.();
  ll.initScoreSimulator?.();
  ll.initWorkflowCarousel?.();
  ll.renderRoadmapsGrid?.();
  ll.initAuthPage?.();
});
