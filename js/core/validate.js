window.StackMatch = window.StackMatch || {};
window.StackMatch.core = window.StackMatch.core || {};

(() => {
  function clampRequiredLevel(value, fallback = 2) {
    const num = typeof value === "number" ? value : Number(value);
    if (!Number.isFinite(num)) return fallback;
    const rounded = Math.round(num);
    if (rounded < 1) return 1;
    if (rounded > 4) return 4;
    return rounded;
  }

  function normalizeImportance(value) {
    return value === "nice_to_have" ? "nice_to_have" : "required";
  }

  function validateExtraction(raw) {
    if (!raw || typeof raw !== "object") return null;

    const findCanonicalSkill = window.StackMatch.core.findCanonicalSkill;
    const rawTitle = typeof raw.jobTitle === "string" ? raw.jobTitle.trim() : "";
    const jobTitle = rawTitle.length > 0 ? rawTitle.slice(0, 120) : "Posisi Lowongan";

    if (!Array.isArray(raw.skills)) return null;

    const deduped = new Map();

    for (const item of raw.skills) {
      if (!item || typeof item !== "object") continue;
      if (typeof item.name !== "string") continue;

      const canonical = findCanonicalSkill(item.name);
      if (!canonical) continue;

      const importance = normalizeImportance(item.importance);
      const minLevel = clampRequiredLevel(item.minLevel, 2);

      const existing = deduped.get(canonical.name);
      if (!existing) {
        deduped.set(canonical.name, {
          name: canonical.name,
          category: canonical.category,
          importance,
          minLevel,
        });
      } else {
        deduped.set(canonical.name, {
          name: canonical.name,
          category: canonical.category,
          importance:
            existing.importance === "required" || importance === "required"
              ? "required"
              : "nice_to_have",
          minLevel: Math.max(existing.minLevel, minLevel),
        });
      }
    }

    return {
      jobTitle,
      skills: Array.from(deduped.values()),
    };
  }

  function validateCvExtraction(raw) {
    if (!raw || typeof raw !== "object") return null;
    if (!Array.isArray(raw.skills)) return null;

    const findCanonicalSkill = window.StackMatch.core.findCanonicalSkill;
    const deduped = new Map();

    for (const item of raw.skills) {
      if (!item || typeof item !== "object") continue;
      if (typeof item.name !== "string") continue;

      const canonical = findCanonicalSkill(item.name);
      if (!canonical) continue;

      const level = clampRequiredLevel(item.level, 2);
      const existing = deduped.get(canonical.name);
      if (!existing || level > existing.level) {
        deduped.set(canonical.name, { name: canonical.name, level });
      }
    }

    return Array.from(deduped.values());
  }

  window.StackMatch.core.validateExtraction = validateExtraction;
  window.StackMatch.core.validateCvExtraction = validateCvExtraction;
})();
