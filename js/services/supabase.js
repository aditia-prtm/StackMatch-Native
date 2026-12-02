window.StackMatch = window.StackMatch || {};
window.StackMatch.services = window.StackMatch.services || {};

(() => {
  let client = null;

  function getSupabaseKey() {
    const cfg = window.StackMatch.config || {};
    return cfg.SUPABASE_PUBLISHABLE_KEY || cfg.SUPABASE_ANON_KEY || "";
  }

  function isSupabaseConfigured() {
    const cfg = window.StackMatch.config || {};
    return Boolean(cfg.SUPABASE_URL && getSupabaseKey() && window.supabase?.createClient);
  }

  function getSupabase() {
    if (!isSupabaseConfigured()) return null;
    if (!client) {
      const cfg = window.StackMatch.config;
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

  window.StackMatch.services.isSupabaseConfigured = isSupabaseConfigured;
  window.StackMatch.services.getSupabase = getSupabase;
  window.StackMatch.services.getCurrentUser = getCurrentUser;
})();
