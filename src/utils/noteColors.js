// Notes store one of 8 legacy hex "colour keys". Each maps to the closest
// design-system tint; the actual light/dark values live in CSS variables
// (--note-<tint>) so components never hardcode colours.
const KEY_TO_TINT = {
  "#EEF2FF": "purple", // Lavender
  "#F0FDF4": "green",  // Mint
  "#FFF7ED": "orange", // Peach
  "#FDF4FF": "pink",   // Lilac
  "#FFFBEB": "yellow", // Butter
  "#F0F9FF": "blue",   // Sky
  "#FFF1F2": "red",    // Rose
  "#F0FDFA": "teal",   // Teal
};

export const NOTE_TINT_LABELS = {
  blue: "Blue", teal: "Teal", green: "Green", yellow: "Yellow",
  orange: "Orange", red: "Red", pink: "Pink", purple: "Purple",
};

export const noteTint = (color) => KEY_TO_TINT[(color || "").toUpperCase()] || null;

// CSS colour for a note background. Unknown / missing colour -> plain surface.
export const noteBg = (color) => {
  const t = noteTint(color);
  return t ? `rgb(var(--note-${t}))` : "rgb(var(--surface))";
};

// Saturated accent for list-row colour strips (CSS variable, theme independent).
export const noteStrip = (color) => {
  const t = noteTint(color);
  return t ? `rgb(var(--strip-${t}))` : "rgb(var(--border))";
};

export const isMac = () =>
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || "");
