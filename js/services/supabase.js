window.LokerLens = window.LokerLens || {};
window.LokerLens.services = window.LokerLens.services || {};

(() => {
  let client = null;

  function getSupabaseKey() {
    const cfg = window.LokerLens.config || {};
    return cfg.SUPABASE_PUBLISHABLE_KEY || cfg.SUPABASE_ANON_KEY || "";
  }

  function isSupabaseConfigured() {
    const cfg = window.LokerLens.config || {};
    return Boolean(cfg.SUPABASE_URL && getSupabaseKey() && window.supabase?.createClient);
  }

  function getSupabase() {
    if (!isSupabaseConfigured()) return null;
    if (!client) {
      const cfg = window.LokerLens.config;
      client = window.supabase.createClient(cfg.SUPABASE_URL, getSupabaseKey());
    }
    return client;
  }

  async function getCurrentUser() {
    const sb = getSupabase();
    if (!sb) return null;
    try {
      const { data } = await sb.auth.getUser();
      return data?.user ?? null;
    } catch {
      return null;
    }
  }

  window.LokerLens.services.isSupabaseConfigured = isSupabaseConfigured;
  window.LokerLens.services.getSupabase = getSupabase;
  window.LokerLens.services.getCurrentUser = getCurrentUser;
})();
