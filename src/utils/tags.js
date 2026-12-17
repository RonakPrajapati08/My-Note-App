// Single source of truth for tag colours: `settings/main.tags` in Firestore.
// Tags may be legacy strings or { name, color: { bg, text, dot } } objects.

export const tagName = (t) => (typeof t === "object" && t ? t.name : t);

const NEUTRAL = { bg: "#F1F5F9", text: "#334155", dot: "#94A3B8" };

// name -> { bg, text, dot }. Tags missing from settings get a neutral colour.
export const buildTagMap = (allTags = []) => {
  const map = {};
  allTags.forEach((t) => {
    const name = tagName(t);
    if (name) map[name] = (typeof t === "object" && t.color) || NEUTRAL;
  });
  return map;
};

const hueOf = (color) => {
  const m = /hsla?\(\s*(\d+)/.exec(color?.dot || color?.text || "");
  return m ? Number(m[1]) : null;
};

// Returns readable chip colours for light and dark themes.
export const tagStyle = (map, name, dark) => {
  const c = map?.[name] || NEUTRAL;
  const hue = hueOf(c);
  if (!dark) {
    return { bg: c.bg, text: c.text, dot: c.dot, border: c.dot + "33" };
  }
  if (hue === null) {
    return { bg: "rgba(148,163,184,0.16)", text: "#CBD5E1", dot: "#94A3B8", border: "rgba(148,163,184,0.3)" };
  }
  return {
    bg: `hsla(${hue}, 70%, 55%, 0.18)`,
    text: `hsl(${hue}, 85%, 80%)`,
    dot: `hsl(${hue}, 75%, 62%)`,
    border: `hsla(${hue}, 70%, 60%, 0.35)`,
  };
};
