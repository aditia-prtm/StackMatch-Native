window.StackMatch = window.StackMatch || {};

window.StackMatch.initMobileNav = function initMobileNav() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const iconOpen = document.getElementById("mobile-icon-open");
  const iconClose = document.getElementById("mobile-icon-close");

  if (btn && drawer && iconOpen && iconClose) {
    function setOpen(open) {
      drawer.classList.toggle("hidden", !open);
      iconOpen.classList.toggle("hidden", open);
      iconClose.classList.toggle("hidden", !open);
      btn.setAttribute("aria-expanded", String(open));
    }

    btn.addEventListener("click", () => {
      setOpen(drawer.classList.contains("hidden"));
    });

    drawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

  // Background Focus Audio + Play/Pause Button in Navbar
  (function initBgAudio() {
    const navEl = document.querySelector("header nav[aria-label='Navigasi utama']");
    const headerRow = document.querySelector("header > div");
    const desktopGroup = navEl?.parentElement;
    if (!navEl || !headerRow || !desktopGroup || document.getElementById("nav-audio-btn")) return;

    let audio = document.getElementById("ll-bg-audio");
    if (!audio) {
      audio = document.createElement("audio");
      audio.id = "ll-bg-audio";
      audio.src = "./media/focus-loop.wav";
      audio.loop = true;
      audio.preload = "none";
      document.body.appendChild(audio);
    }

    const audioBtn = document.createElement("button");
    audioBtn.id = "nav-audio-btn";
    audioBtn.type = "button";
    audioBtn.setAttribute("aria-label", "Putar audio fokus");
    audioBtn.title = "Putar / Jeda Audio Fokus";
    audioBtn.className =
      "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

    const PLAY_SVG = `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
    const PAUSE_SVG = `<svg class="h-4 w-4 text-emerald-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;

    function syncAudioBtn() {
      const playing = !audio.paused;
      audioBtn.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
      audioBtn.setAttribute("aria-label", playing ? "Jeda audio fokus" : "Putar audio fokus");
      audioBtn.classList.toggle("border-emerald-500/40", playing);
      audioBtn.classList.toggle("bg-emerald-500/10", playing);
    }

    function pauseAudio() {
      if (!audio.paused) {
        audio.pause();
        syncAudioBtn();
      }
    }

    audioBtn.addEventListener("click", async () => {
      if (audio.paused) {
        try {
          await audio.play();
        } catch {
          // Ignore autoplay block
        }
      } else {
        audio.pause();
      }
      syncAudioBtn();
    });

    // Auto-pause when user clicks/plays an embedded video iframe
    window.addEventListener("blur", () => {
      if (document.activeElement?.tagName === "IFRAME") {
        pauseAudio();
      }
    });

    window.addEventListener("message", (event) => {
      if (typeof event.origin !== "string" || !event.origin.includes("youtube.com")) return;
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.event === "onStateChange" && data?.info === 1) {
          pauseAudio();
        }
      } catch {
        // Ignore non-JSON postMessage
      }
    });

    syncAudioBtn();

    const rightActions = document.createElement("div");
    rightActions.className = "flex items-center gap-2";
    headerRow.insertBefore(rightActions, desktopGroup);
    rightActions.appendChild(audioBtn);
    rightActions.appendChild(desktopGroup);
    if (btn) rightActions.appendChild(btn);

    window.StackMatch.pauseBgAudio = pauseAudio;
  })();

  // Dynamic Auth State in Navbar (when Supabase is configured)
  const sb = window.StackMatch.services?.getSupabase?.();
  if (!sb) return;

  const desktopAuth = document.getElementById("nav-auth-slot");
  const mobileAuth = document.getElementById("mobile-auth-slot");

  async function renderAuthNav(user) {
    let displayName = null;
    if (user) {
      try {
        const { data: profile } = await sb
          .from("profiles")
          .select("display_name")
          .eq("id", user.id)
          .maybeSingle();
        displayName = profile?.display_name || null;
      } catch {
        displayName = null;
      }
    }

    const label = displayName || user?.email?.split("@")[0] || "Akun";

    if (desktopAuth) {
      if (!user) {
        desktopAuth.innerHTML = `
          <a
            href="./login.html"
            class="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Masuk
          </a>`;
      } else {
        desktopAuth.innerHTML = `
          <div class="relative" id="nav-profile-menu">
            <button
              id="nav-profile-trigger"
              type="button"
              class="flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
              <span class="max-w-[150px] truncate">${label}</span>
            </button>
            <div
              id="nav-profile-dropdown"
              class="hidden absolute right-0 mt-2 w-56 rounded-xl border border-white/12 bg-[#141417] p-1.5 text-white shadow-lg"
            >
              <div class="border-b border-white/10 px-3 py-2">
                <p class="text-xs text-zinc-400">Masuk sebagai</p>
                <p class="truncate text-sm font-medium text-white">${user.email || ""}</p>
              </div>
              <a
                href="./profile.html"
                class="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-200 hover:bg-white/[0.07]"
              >
                Profil Saya
              </a>
              <a
                href="./riwayat.html"
                class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-200 hover:bg-white/[0.07]"
              >
                Riwayat Analisis
              </a>
              <button
                id="nav-logout-btn"
                type="button"
                class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-400 hover:bg-rose-500/10"
              >
                Keluar
              </button>
            </div>
          </div>`;

        const trigger = document.getElementById("nav-profile-trigger");
        const dropdown = document.getElementById("nav-profile-dropdown");
        trigger?.addEventListener("click", (e) => {
          e.stopPropagation();
          dropdown?.classList.toggle("hidden");
        });
        document.addEventListener("click", (e) => {
          const menu = document.getElementById("nav-profile-menu");
          if (menu && !menu.contains(e.target)) {
            dropdown?.classList.add("hidden");
          }
        });
        document.getElementById("nav-logout-btn")?.addEventListener("click", async () => {
          await sb.auth.signOut();
          window.location.href = "./index.html";
        });
      }
    }

    if (mobileAuth) {
      if (!user) {
        mobileAuth.innerHTML = `
          <a
            href="./login.html"
            class="mobile-nav-link flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200"
          >
            Masuk / Daftar
          </a>`;
      } else {
        mobileAuth.innerHTML = `
          <div class="space-y-1">
            <a href="./profile.html" class="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.06]">
              Profil Saya (${label})
            </a>
            <a href="./riwayat.html" class="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.06]">
              Riwayat Analisis
            </a>
            <button
              id="mobile-logout-btn"
              type="button"
              class="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium text-rose-400 hover:bg-rose-500/10"
            >
              Keluar
            </button>
          </div>`;

        document.getElementById("mobile-logout-btn")?.addEventListener("click", async () => {
          await sb.auth.signOut();
          window.location.href = "./index.html";
        });
      }
    }
  }

  sb.auth.getUser().then(({ data }) => {
    void renderAuthNav(data?.user ?? null);
  });

  sb.auth.onAuthStateChange((_event, session) => {
    void renderAuthNav(session?.user ?? null);
  });
};
