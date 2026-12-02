window.LokerLens = window.LokerLens || {};

/**
 * Konfigurasi layanan eksternal untuk LokerLens Native.
 * Isi SUPABASE_URL dan SUPABASE_ANON_KEY dari Project Settings > API di dashboard Supabase kamu.
 */
window.LokerLens.config = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",
  // Opsional (Fase 5): URL base Edge Function / Proxy untuk AI Groq
  AI_API_BASE_URL: "",
};
