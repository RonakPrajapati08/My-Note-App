// Single source of truth for tag colours: `settings/main.tags` in Firestore.
// Tags may be legacy strings or { name, color: { bg, text, dot } } objects.
// A tag that is not in settings is shown in a neutral colour (nothing is written back).

export const tagName = (t) => (typeof t === "object" && t ? t.name : t);

// name -> stored colour object ({} for tags without one).
export const buildTagMap = (allTags = []) => {
  const map = {};
  allTags.forEach((t) => {
    const name = tagName(t);
    if (name) map[name] = (typeof t === "object" && t.color) || {};
  });
  return map;
};

const hexToHue = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d < 0.08) return null; // grey: no meaningful hue
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return Math.round((h * 60 + 360) % 360);
};

// Hue (0-360) of the tag's own stored colour, or null when unknown / neutral.
export const tagHue = (map, name) => {
  const c = map?.[name];
  if (!c) return null;
  for (const v of [c.dot, c.text, c.bg]) {
    if (typeof v !== "string") continue;
    const m = /hsla?\(\s*(-?\d+(?:\.\d+)?)/.exec(v);
    if (m) return ((Number(m[1]) % 360) + 360) % 360;
    if (/^#[0-9a-f]{6}$/i.test(v)) {
      const h = hexToHue(v);
      if (h !== null) return h;
    }
  }
  return null;
};

// Inline colours for places that cannot use the .tag-chip class (e.g. sidebar).
export const tagStyle = (map, name, dark) => {
  const h = tagHue(map, name);
  if (h === null) {
    return {
      bg: "rgb(var(--muted) / 0.12)",
      text: "rgb(var(--muted))",
      dot: "rgb(var(--muted) / 0.6)",
      border: "rgb(var(--muted) / 0.3)",
    };
  }
  return dark
    ? {
        bg: `hsl(${h} 70% 55% / 0.18)`,
        text: `hsl(${h} 90% 82%)`,
        dot: `hsl(${h} 75% 62%)`,
        border: `hsl(${h} 70% 60% / 0.35)`,
      }
    : {
        bg: `hsl(${h} 85% 94%)`,
        text: `hsl(${h} 75% 26%)`,
        dot: `hsl(${h} 70% 45%)`,
        border: `hsl(${h} 70% 45% / 0.25)`,
      };
};
