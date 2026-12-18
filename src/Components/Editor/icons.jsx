// Toolbar glyphs: 24px grid, same outline style as the app's Icon set.
const P = {
  bold: "M7 5h6a3.5 3.5 0 010 7H7zM7 12h7a3.5 3.5 0 010 7H7z",
  italic: "M19 4h-9M14 20H5M15 4L9 20",
  underline: "M6 4v7a6 6 0 0012 0V4M4 21h16",
  strike: "M4 12h16M16 6.5C15.3 5.2 13.9 4.5 12 4.5c-2.5 0-4 1.2-4 3 0 1.4.9 2.3 2.7 2.9M8 17.5c.7 1.3 2.1 2 4 2 2.5 0 4-1.2 4-3 0-.9-.4-1.6-1.2-2.1",
  link: "M10 14a4 4 0 005.66 0l3-3a4 4 0 00-5.66-5.66l-1 1M14 10a4 4 0 00-5.66 0l-3 3a4 4 0 005.66 5.66l1-1",
  table: "M3 5h18v14H3zM3 10h18M3 15h18M9 5v14M15 5v14",
  undo: "M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3",
  redo: "M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3",
  textColor: "M6 17L12 4l6 13M8.5 12h7M4 21h16",
  highlight: "M9 11l6 6M5 21l4-1 10-10-3-3L6 17zM13 7l3 3M3 21h3",
  alignLeft: "M4 6h16M4 10h10M4 14h16M4 18h10",
  alignCenter: "M4 6h16M7 10h10M4 14h16M7 18h10",
  alignRight: "M4 6h16M10 10h10M4 14h16M10 18h10",
  alignJustify: "M4 6h16M4 10h16M4 14h16M4 18h16",
  bullet: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
  numbered: "M10 6h10M10 12h10M10 18h10M4 5l1-1v4M4 14h2l-2 3h2",
  checklist: "M4 6l1.5 1.5L8 5M4 13l1.5 1.5L8 12M11 6h9M11 13h9M4 19h4M11 19h9",
  indent: "M4 6h16M12 10h8M12 14h8M4 18h16M4 9l3 3-3 3",
  outdent: "M4 6h16M12 10h8M12 14h8M4 18h16M7 9l-3 3 3 3",
  chevron: "M6 9l6 6 6-6",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  back: "M15 18l-6-6 6-6",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  check: "M5 13l4 4L19 7",
  alert: "M12 8v5m0 3h.01M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z",
  cloud: "M7 18a4 4 0 01-.5-7.97A5.5 5.5 0 0117 9a4.5 4.5 0 01.5 9z",
  copy: "M9 9h10v10H9zM5 15V5h10",
  download: "M12 4v11m0 0l-4-4m4 4l4-4M5 20h14",
  maximize: "M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4",
  minimize: "M8 4v4H4M16 4v4h4M8 20v-4H4M16 20v-4h4",
  trash: "M19 7l-.9 12.1A2 2 0 0116.1 21H7.9a2 2 0 01-2-1.9L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
  plus: "M12 5v14M5 12h14",
};

export default function Glyph({ name, size = 18, filled = false, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={P[name]} />
    </svg>
  );
}
