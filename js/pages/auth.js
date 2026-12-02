window.LokerLens = window.LokerLens || {};

window.LokerLens.initAuthPage = function initAuthPage() {
  const showToast = window.LokerLens.showToast;
  const tabLogin = document.getElementById("auth-tab-login");
  const tabRegister = document.getElementById("auth-tab-register");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const heading = document.getElementById("auth-heading");
  const subheading = document.getElementById("auth-subheading");
  const loginError = document.getElementById("login-error");
  const registerError = document.getElementById("register-error");

  if (!tabLogin || !tabRegister || !loginForm || !registerForm) return;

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

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    loginError?.classList.add("hidden");
    showToast("Tampilan login berhasil disubmit (mode tampilan native).");
  });

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const pwInput = document.getElementById("register-password");
    if (pwInput && pwInput.value.length < 6) {
      if (registerError) {
        registerError.textContent = "Password minimal 6 karakter.";
        registerError.classList.remove("hidden");
      }
      return;
    }
    registerError?.classList.add("hidden");
    showToast("Tampilan pendaftaran berhasil disubmit (mode tampilan native).");
  });
};
