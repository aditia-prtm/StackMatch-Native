window.StackMatch = window.StackMatch || {};
window.StackMatch.core = window.StackMatch.core || {};

(() => {
  function calcMatch(skills, userLevels) {
    if (!Array.isArray(skills) || skills.length === 0) {
      return { score: 0, matched: [], gaps: [] };
    }

    const { IMPORTANCE_WEIGHTS } = window.StackMatch.core.constants;
    const findCanonicalSkill = window.StackMatch.core.findCanonicalSkill;

    let weightedSum = 0;
    let totalWeight = 0;
    const matched = [];
    const gaps = [];

    for (const skill of skills) {
      const rawLevel = (userLevels && userLevels[skill.name]) ?? 0;
      const userLevel = Math.max(0, Math.min(4, Math.round(rawLevel)));
      const ratio = Math.min(userLevel / skill.minLevel, 1);
      const weight = IMPORTANCE_WEIGHTS[skill.importance] ?? 1;

      weightedSum += ratio * weight;
      totalWeight += weight;

      const canonical = findCanonicalSkill(skill.name);
      const item = {
        name: skill.name,
        category: skill.category,
        importance: skill.importance,
        minLevel: skill.minLevel,
        userLevel,
        ratio,
        hasRoadmap: canonical?.has_roadmap ?? false,
      };

      if (ratio < 1) {
        gaps.push(item);
      } else {
        matched.push(item);
      }
    }

    // Sort gaps: required first, then largest deficit
    gaps.sort((a, b) => {
      if (a.importance !== b.importance) {
        return a.importance === "required" ? -1 : 1;
      }
      return a.ratio - b.ratio;
    });

    const score = totalWeight > 0 ? Math.round((weightedSum / totalWeight) * 100) : 0;
    return { score, matched, gaps };
  }

  window.StackMatch.core.calcMatch = calcMatch;
})();
