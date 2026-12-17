// Display-only helpers. They never change what is stored on a note.

const PLACEHOLDER = "Code or diagram";

// Plain-text preview: strips HTML, Markdown symbols and box-drawing characters.
export function plainPreview(raw) {
  if (!raw || !String(raw).trim()) return "";
  let t = String(raw);

  t = t
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?[a-z][^>]*>/gi, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'");

  t = t
    .replace(/```[a-z0-9]*/gi, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[\u2500-\u257F\u2580-\u259F\u25A0-\u25FF\u2190-\u21FF]/g, " ") // box drawing, blocks, shapes, arrows
    .replace(/^\s{0,3}(?:#{1,6}|>+|[-*+•]|\d+[.)])\s+/gm, "")
    .replace(/[-=_+|~*`#]{3,}/g, " ")
    .replace(/(\*\*|__|~~|`)/g, "")
    .replace(/\s+/g, " ")
    .trim();

  const readable = (t.match(/[\p{L}\p{N}]/gu) || []).length;
  return readable < 3 ? PLACEHOLDER : t;
}

// "Dec 17" for this year, "Dec 17, 2025" for other years.
export function formatNoteDate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  });
}
