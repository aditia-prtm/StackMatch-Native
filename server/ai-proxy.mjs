/**
 * Lightweight zero-dependency Node.js AI Proxy for LokerLens Native.
 * Keeps GROQ_API_KEY strictly on the server side.
 *
 * Usage:
 *   $env:GROQ_API_KEY="gsk_..." ; node server/ai-proxy.mjs
 * Then set AI_API_BASE_URL: "http://localhost:8787" in js/core/config.js.
 */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

function loadEnvFiles() {
  const candidates = [
    path.join(projectRoot, ".env.local"),
    path.join(projectRoot, ".env"),
    path.resolve(projectRoot, "..", "loker-lens", ".env.local"),
  ];
  for (const filePath of candidates) {
    if (!fs.existsSync(filePath)) continue;
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key && !(key in process.env)) {
        process.env[key] = val;
      }
    }
  }
}

loadEnvFiles();

const PORT = Number(process.env.PORT || 8787);
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";
const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

const CANONICAL_SKILLS = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Angular",
  "Tailwind CSS", "Responsive Design", "Web Accessibility", "State Management",
  "Node.js", "Express.js", "Python", "Django", "FastAPI", "PHP", "Laravel", "Go",
  "Java", "Spring Boot", "REST API", "GraphQL", "Authentication & Security",
  "SQL", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "Firebase",
  "Data Analysis", "Excel / Spreadsheet", "Machine Learning",
  "React Native", "Flutter", "Kotlin", "Swift",
  "Git", "Docker", "Linux", "CI/CD", "AWS", "Google Cloud", "Testing",
  "UI/UX Design", "Figma", "SEO",
  "Komunikasi", "Kerja Tim", "Problem Solving", "Manajemen Waktu", "Kepemimpinan",
  "Adaptabilitas", "Berpikir Kritis", "Bahasa Inggris", "Agile / Scrum",
].join(", ");

const EXTRACT_SKILLS_PROMPT = `Kamu adalah asisten ekstraksi skill lowongan kerja yang presisi.
Tugasmu membaca teks lowongan kerja dan mengembalikan JSON valid SAJA tanpa markdown atau teks tambahan.
Aturan ketat:
1. Pilih HANYA nama skill yang persis ada di daftar kanonik berikut:
[${CANONICAL_SKILLS}]
2. Jangan pernah mengarang nama skill di luar daftar tersebut.
3. Tentukan "importance": "required" atau "nice_to_have".
4. Tentukan "minLevel" (integer 1-4).
5. Tentukan "category": "technical" atau "soft".
6. Format JSON: { "jobTitle": "Nama posisi singkat", "skills": [{ "name": "React", "category": "technical", "importance": "required", "minLevel": 3 }] }`;

const EXTRACT_CV_PROMPT = `Kamu adalah asisten pembaca CV yang presisi.
Kembalikan JSON valid SAJA tanpa markdown.
Pilih HANYA nama skill yang persis ada di daftar kanonik berikut:
[${CANONICAL_SKILLS}]
Format JSON: { "skills": [{ "name": "JavaScript", "level": 3 }] }`;

const EXPLAIN_PROMPT = `Kamu adalah mentor karier teknologi yang ringkas, objektif, dan suportif.
Tugasmu menulis penjelasan singkat (3-5 kalimat, Bahasa Indonesia) tentang kecocokan kandidat berdasarkan data skor yang diberikan.
JANGAN mengubah angka skor. Kembalikan JSON valid saja: { "explanation": "..." }`;

function extractJsonText(raw) {
  const trimmed = String(raw || "").trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced && fenced[1]) return fenced[1].trim();
  const first = trimmed.indexOf("{");
  const last = trimmed.lastIndexOf("}");
  if (first !== -1 && last > first) return trimmed.slice(first, last + 1);
  return trimmed;
}

async function callGroq(systemPrompt, userPrompt, temperature = 0, maxTokens = 4096) {
  if (!GROQ_API_KEY) {
    throw Object.assign(new Error("GROQ_API_KEY belum diset di environment."), { status: 500 });
  }

  const body = {
    model: GROQ_MODEL,
    temperature,
    max_completion_tokens: maxTokens,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  };
  if (GROQ_MODEL.startsWith("openai/gpt-oss")) {
    body.reasoning_effort = "low";
  }

  const res = await fetch(GROQ_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw Object.assign(new Error(`Groq API error (${res.status}): ${errText.slice(0, 200)}`), {
      status: 502,
    });
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content || "";
  return JSON.parse(extractJsonText(content));
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(data || "{}"));
      } catch {
        reject(Object.assign(new Error("Body harus berupa JSON valid."), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    });
    res.end();
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { error: { code: "METHOD_NOT_ALLOWED", message: "Gunakan metode POST." } });
    return;
  }

  try {
    const body = await readBody(req);

    if (req.url === "/extract-skills") {
      const jobText = String(body.jobText || "").trim();
      if (jobText.length < 50 || jobText.length > 8000) {
        return sendJson(res, 400, {
          error: { code: "INVALID_INPUT", message: "Panjang teks lowongan harus 50–8000 karakter." },
        });
      }
      const result = await callGroq(
        EXTRACT_SKILLS_PROMPT,
        `Ekstrak posisi dan daftar skill dari teks lowongan berikut:\n\n"""\n${jobText}\n"""`
      );
      return sendJson(res, 200, result);
    }

    if (req.url === "/extract-cv") {
      const cvText = String(body.cvText || "").trim();
      if (cvText.length < 50 || cvText.length > 15000) {
        return sendJson(res, 400, {
          error: { code: "INVALID_INPUT", message: "Panjang teks CV harus 50–15000 karakter." },
        });
      }
      const result = await callGroq(
        EXTRACT_CV_PROMPT,
        `Ekstrak skill dan perkiraan level dari teks CV berikut:\n\n"""\n${cvText}\n"""`
      );
      return sendJson(res, 200, result);
    }

    if (req.url === "/explain") {
      const result = await callGroq(EXPLAIN_PROMPT, JSON.stringify(body), 0.3, 1500);
      return sendJson(res, 200, result);
    }

    sendJson(res, 404, { error: { code: "NOT_FOUND", message: "Endpoint tidak ditemukan." } });
  } catch (err) {
    sendJson(res, err.status || 500, {
      error: { code: "INTERNAL_ERROR", message: err.message || "Terjadi kesalahan server." },
    });
  }
});

server.listen(PORT, () => {
  console.log(`[LokerLens AI Proxy] Listening on http://localhost:${PORT}`);
});
