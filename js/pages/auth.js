window.StackMatch = window.StackMatch || {};

window.StackMatch.initAuthPage = function initAuthPage() {
  const showToast = window.StackMatch.showToast;
  const sb = window.StackMatch.services?.getSupabase?.();
  const configured = window.StackMatch.services?.isSupabaseConfigured?.() ?? false;

  const tabLogin = document.getElementById("auth-tab-login");
  const tabRegister = document.getElementById("auth-tab-register");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const heading = document.getElementById("auth-heading");
  const subheading = document.getElementById("auth-subheading");
  const loginError = document.getElementById("login-error");
  const registerError = document.getElementById("register-error");
  const setupNotice = document.getElementById("auth-setup-notice");

  if (!tabLogin || !tabRegister || !loginForm || !registerForm) return;

  if (!configured && setupNotice) {
    setupNotice.classList.remove("hidden");
  }

  const params = new URLSearchParams(window.location.search);
  const nextRaw = params.get("next") || "./profile.html";
  const nextPath = nextRaw.startsWith("./") || nextRaw.startsWith("/") ? nextRaw : "./profile.html";

  // Handle redirect back from Supabase email confirmation (success or error in hash/query)
  if (sb) {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const urlErr = hashParams.get("error_description") || params.get("error_description");
    if (urlErr && loginError) {
      loginError.textContent = urlErr.replace(/\+/g, " ");
      loginError.classList.remove("hidden");
    }

    sb.auth.getUser().then(({ data }) => {
      if (data?.user) {
        window.location.replace(nextPath);
      }
    });

    sb.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session?.user) {
        window.location.replace(nextPath);
      }
    });
  }

  function switchAuthTab(mode) {
    const isLogin = mode === "login";
    tabLogin.setAttribute("aria-selected", String(isLogin));
    tabRegister.setAttribute("aria-selected", String(!isLogin));

    tabLogin.className = `h-10 rounded-lg text-sm font-semibold transition-colors ${
      isLogin ? "bg-white/15 text-white" : "text-zinc-400 hover:text-white"
    }`;
    tabRegister.className = `h-10 rounded-lg text-sm font-semibold transition-colors ${
      !isLogin ? "bg-white/15 text-white" : "text-zinc-400 hover:text-white"
    }`;

    loginForm.classList.toggle("hidden", !isLogin);
    registerForm.classList.toggle("hidden", isLogin);

    if (heading) heading.textContent = isLogin ? "Masuk ke akunmu" : "Buat akun baru";
    if (subheading) {
      subheading.textContent = isLogin
        ? "Gunakan email dan password yang sudah terdaftar."
        : "Daftar gratis untuk menyimpan riwayat dan progres roadmap.";
    }
    loginError?.classList.add("hidden");
    registerError?.classList.add("hidden");
  }

  tabLogin.addEventListener("click", () => switchAuthTab("login"));
  tabRegister.addEventListener("click", () => switchAuthTab("register"));

  document.querySelectorAll("button[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-toggle-password");
      const input = targetId ? document.getElementById(targetId) : null;
      if (!input) return;

      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      btn.setAttribute("aria-label", isHidden ? "Sembunyikan password" : "Lihat password");
      btn.querySelector(".eye-open")?.classList.toggle("hidden", isHidden);
      btn.querySelector(".eye-closed")?.classList.toggle("hidden", !isHidden);
    });
  });

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError?.classList.add("hidden");

    if (!sb) {
      if (loginError) {
        loginError.textContent = "Supabase belum dikonfigurasi di js/core/config.js.";
        loginError.classList.remove("hidden");
      }
      return;
    }

    const email = document.getElementById("login-email")?.value.trim() || "";
    const password = document.getElementById("login-password")?.value || "";

    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      if (loginError) {
        loginError.textContent = "Email atau password salah. Silakan periksa kembali.";
        loginError.classList.remove("hidden");
      }
      return;
    }

    showToast("Berhasil masuk!");
    window.location.href = nextPath;
  });

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    registerError?.classList.add("hidden");

    const email = document.getElementById("register-email")?.value.trim() || "";
    const password = document.getElementById("register-password")?.value || "";

    if (password.length < 6) {
      if (registerError) {
        registerError.textContent = "Password minimal 6 karakter.";
        registerError.classList.remove("hidden");
      }
      return;
    }

    if (!sb) {
      if (registerError) {
        registerError.textContent = "Supabase belum dikonfigurasi di js/core/config.js.";
        registerError.classList.remove("hidden");
      }
      return;
    }

    const redirectUrl = new URL("./login.html", window.location.href);
    redirectUrl.searchParams.set("next", nextPath);

    const { data, error } = await sb.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl.href,
      },
    });
    if (error) {
      if (registerError) {
        registerError.textContent = error.message;
        registerError.classList.remove("hidden");
      }
      return;
    }

    if (data?.session) {
      showToast("Akun berhasil dibuat!");
      window.location.href = nextPath;
    } else {
      registerForm.classList.add("hidden");
      const confirmCard = document.getElementById("register-confirm-card");
      const confirmEmail = document.getElementById("register-confirm-email");
      if (confirmEmail) confirmEmail.textContent = email;
      confirmCard?.classList.remove("hidden");
    }
  });
};
