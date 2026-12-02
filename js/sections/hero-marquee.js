window.StackMatch = window.StackMatch || {};

window.StackMatch.renderMarqueeBackdrop = function renderMarqueeBackdrop() {
  const container = document.getElementById("marquee-rows");
  const rows = window.StackMatch.marqueeRows || [];
  if (!container || !rows.length) return;

  container.innerHTML = rows
    .map((row) => {
      const trackClass = row.direction === "left" ? "marquee-track-left" : "marquee-track-right";
      const copyHtml = [0, 1]
        .map(
          () => `
          <div class="flex shrink-0 gap-3 pr-3">
            ${row.items
              .map(
                (img) => `
              <div class="relative h-44 w-60 shrink-0 overflow-hidden rounded-2xl bg-zinc-900 sm:h-52 sm:w-72 lg:h-56 lg:w-80">
                <img src="${img.src}" alt="${img.alt}" class="h-full w-full object-cover opacity-55" />
              </div>`
              )
              .join("")}
          </div>`
        )
        .join("");

      return `
        <div class="overflow-hidden">
          <div class="${trackClass}" style="--marquee-duration: ${row.duration}s;">
            ${copyHtml}
          </div>
        </div>`;
    })
    .join("");
};
