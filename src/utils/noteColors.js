// Light note colours (stored on notes) -> dark-theme equivalents.
const DARK = {
  "#EEF2FF": "#1E2347", // Lavender
  "#F0FDF4": "#14301F", // Mint
  "#FFF7ED": "#3A2412", // Peach
  "#FDF4FF": "#341A3D", // Lilac
  "#FFFBEB": "#35290E", // Butter
  "#F0F9FF": "#12293A", // Sky
  "#FFF1F2": "#3A1A22", // Rose
  "#F0FDFA": "#11302E", // Teal
};

export const noteBg = (color, dark) =>
  dark ? DARK[(color || "").toUpperCase()] || "#111827" : color || "#FFFFFF";

export const isMac = () =>
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
