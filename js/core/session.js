window.LokerLens = window.LokerLens || {};
window.LokerLens.core = window.LokerLens.core || {};

(() => {
  const STORAGE_KEY = "lokerlens_analyze_session_v1";

  function loadAnalyzeSession() {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !parsed.extraction) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  function saveAnalyzeSession(session) {
    if (typeof window === "undefined") return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage quota errors
    }
  }

  function clearAnalyzeSession() {
    if (typeof window === "undefined") return;
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function createRunId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  window.LokerLens.core.loadAnalyzeSession = loadAnalyzeSession;
  window.LokerLens.core.saveAnalyzeSession = saveAnalyzeSession;
  window.LokerLens.core.clearAnalyzeSession = clearAnalyzeSession;
  window.LokerLens.core.createRunId = createRunId;
})();
