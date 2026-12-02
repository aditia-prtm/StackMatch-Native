window.StackMatch = window.StackMatch || {};
window.StackMatch.services = window.StackMatch.services || {};

(() => {
  const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
  const DEFAULT_GROQ_MODEL = "openai/gpt-oss-20b";

  function getAiBaseUrl() {
    const raw = window.StackMatch.config?.AI_API_BASE_URL || "";
    return raw.replace(/\/+$/, "");
  }

  function getDirectGroqKey() {
    return (window.StackMatch.config?.GROQ_API_KEY || "").trim();
  }

  function isAiConfigured() {
    return Boolean(getAiBaseUrl() || getDirectGroqKey());
  }

  function extractJsonText(raw) {
    const trimmed = String(raw || "").trim();
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced && fenced[1]) return fenced[1].trim();
    const first = trimmed.indexOf("{");
    const last = trimmed.lastIndexOf("}");
    if (first !== -1 && last > first) return trimmed.slice(first, last + 1);
    return trimmed;
  }

  async function callGroqDirect(systemPrompt, userPrompt, temperature = 0, maxTokens = 4096) {
    const apiKey = getDirectGroqKey();
    const model = window.StackMatch.config?.GROQ_MODEL || DEFAULT_GROQ_MODEL;

    const sendReq = async (useJsonFormat) => {
      const body = {
        model,
        temperature,
        max_completion_tokens: maxTokens,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      };
      if (model.startsWith("openai/gpt-oss")) {
        body.reasoning_effort = "low";
      }
      if (useJsonFormat) {
        body.response_format = { type: "json_object" };
      }

      return fetch(GROQ_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
      });
    };

    let res = await sendReq(true);
    if (res.status === 400) {
      res = await sendReq(false);
    }

    if (res.status === 429) {
      const err = new Error("Layanan AI sedang sibuk, coba lagi sebentar.");
      err.code = "RATE_LIMITED";
      throw err;
    }

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      const err = new Error(`Gagal menghubungi layanan AI (${res.status}): ${errText.slice(0, 140)}`);
      err.code = "LLM_ERROR";
      throw err;
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content || "";
    return JSON.parse(extractJsonText(content));
  }

  async function postJson(endpoint, body) {
    const baseUrl = getAiBaseUrl();
    const headers = { "Content-Type": "application/json" };
    const sb = window.StackMatch.services?.getSupabase?.();
    if (sb) {
      try {
        const { data } = await sb.auth.getSession();
        const token = data?.session?.access_token;
        if (token) headers.Authorization = `Bearer ${token}`;
      } catch {
        // Ignore auth header errors
      }
    }

    const res = await fetch(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data?.error?.message || `Permintaan AI gagal (${res.status}).`;
      const err = new Error(msg);
      err.code = data?.error?.code || "LLM_ERROR";
      throw err;
    }

    return data;
  }

  async function extractSkills(jobText) {
    if (!isAiConfigured()) return null;

    const skillList = (window.StackMatch.core?.CANONICAL_SKILL_NAMES || []).join(", ");
    const systemPrompt = `Kamu adalah asisten ekstraksi skill lowongan kerja yang presisi.
Tugasmu membaca teks lowongan kerja dan mengembalikan JSON valid SAJA tanpa markdown atau teks tambahan.
Aturan ketat:
1. Pilih HANYA nama skill yang persis ada di daftar kanonik berikut:
[${skillList}]
2. Jangan pernah mengarang nama skill di luar daftar tersebut.
3. Tentukan "importance": "required" atau "nice_to_have".
4. Tentukan "minLevel" (integer 1-4).
5. Tentukan "category": "technical" atau "soft".
6. Format JSON: { "jobTitle": "Nama posisi singkat", "skills": [{ "name": "React", "category": "technical", "importance": "required", "minLevel": 3 }] }`;
    const userPrompt = `Ekstrak posisi dan daftar skill dari teks lowongan berikut:\n\n"""\n${jobText}\n"""`;

    let validated = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      const raw = getAiBaseUrl()
        ? await postJson("/extract-skills", { jobText })
        : await callGroqDirect(systemPrompt, userPrompt);
      validated = window.StackMatch.core.validateExtraction(raw);
      if (validated) break;
    }

    if (!validated) {
      const err = new Error("Format hasil ekstraksi AI tidak sesuai. Silakan coba lagi.");
      err.code = "LLM_ERROR";
      throw err;
    }

    return validated;
  }

  async function extractCv(cvText) {
    if (!isAiConfigured()) {
      throw new Error("GROQ_API_KEY belum diisi di js/core/config.js.");
    }

    const skillList = (window.StackMatch.core?.CANONICAL_SKILL_NAMES || []).join(", ");
    const systemPrompt = `Kamu adalah asisten pembaca CV yang presisi.
Kembalikan JSON valid SAJA tanpa markdown.
Pilih HANYA nama skill yang persis ada di daftar kanonik berikut:
[${skillList}]
Format JSON: { "skills": [{ "name": "JavaScript", "level": 3 }] }`;
    const userPrompt = `Ekstrak skill dan perkiraan level dari teks CV berikut:\n\n"""\n${cvText}\n"""`;

    let skills = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      const raw = getAiBaseUrl()
        ? await postJson("/extract-cv", { cvText })
        : await callGroqDirect(systemPrompt, userPrompt);
      skills = window.StackMatch.core.validateCvExtraction(raw);
      if (skills) break;
    }

    if (!skills) {
      throw new Error("Format hasil pembacaan CV tidak sesuai. Silakan coba lagi.");
    }
    return skills;
  }

  async function explainResult({ jobTitle, score, matched, gaps }) {
    if (!isAiConfigured()) return null;

    let data;
    if (getAiBaseUrl()) {
      data = await postJson("/explain", { jobTitle, score, matched, gaps });
    } else {
      const systemPrompt = `Kamu adalah mentor karier teknologi yang ringkas, objektif, dan suportif.
Tugasmu menulis penjelasan singkat (3-5 kalimat, Bahasa Indonesia) tentang kecocokan kandidat berdasarkan data skor yang diberikan.
JANGAN mengubah angka skor. Kembalikan JSON valid saja: { "explanation": "..." }`;
      data = await callGroqDirect(
        systemPrompt,
        JSON.stringify({ jobTitle, score, matched, gaps }),
        0.3,
        1500
      );
    }

    return typeof data?.explanation === "string" ? data.explanation.trim() : null;
  }

  window.StackMatch.services.isAiConfigured = isAiConfigured;
  window.StackMatch.services.ai = {
    extractSkills,
    extractCv,
    explainResult,
  };
})();
