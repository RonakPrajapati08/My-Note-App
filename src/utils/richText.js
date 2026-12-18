// Rich-text helpers.
//
// Storage model (Firestore note document):
//   text  – plain text derived from the content. Unchanged field: search, card
//           previews, backups and older clients keep working with it.
//   html  – rich content (TipTap/ProseMirror HTML). Only present on notes saved
//           by the rich editor.
// Notes without `html` are legacy plain-text notes; they are converted on open.
// HTML is never injected into the page: it is only parsed by the editor's
// schema, which drops anything it does not know (scripts, handlers, iframes…).

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function plainTextToHtml(text) {
  const t = String(text ?? "").replace(/\r\n?/g, "\n");
  if (!t.trim()) return "";
  return t
    .split("\n")
    .map((line) => (line ? `<p>${esc(line)}</p>` : "<p></p>"))
    .join("");
}

// Content to load into the editor for a stored note (or "" for a new note).
export function noteToEditorHtml(note) {
  if (!note) return "";
  if (typeof note.html === "string" && note.html.trim()) return note.html;
  return plainTextToHtml(note.text);
}

const SAFE_LINK = /^(https?:|mailto:|tel:)/i;

// "example.com" -> "https://example.com"; unsafe schemes (javascript:, data:) -> null.
export function normalizeUrl(raw) {
  const v = String(raw ?? "").trim();
  if (!v) return null;
  if (SAFE_LINK.test(v)) return v;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return null;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return `mailto:${v}`;
  return `https://${v}`;
}
