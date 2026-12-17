// import { useState, useRef, useEffect } from "react";

// const ALL_TAGS = ["work", "design", "personal", "dev"];

// const TAG_COLORS = {
//   work:     { bg: "#EEF2FF", text: "#4F46E5", border: "#C7D2FE" },
//   design:   { bg: "#FDF4FF", text: "#9333EA", border: "#E9D5FF" },
//   personal: { bg: "#F0FDF4", text: "#16A34A", border: "#BBF7D0" },
//   dev:      { bg: "#FFF7ED", text: "#EA580C", border: "#FED7AA" },
// };

// export default function NoteModal({ note, noteColors, onSave, onClose, dark }) {
//   const [title, setTitle] = useState(note?.title || "");
//   const [text, setText] = useState(note?.text || "");
//   const [color, setColor] = useState(note?.color || noteColors[0]);
//   const [tags, setTags] = useState(note?.tags || []);
//   const [error, setError] = useState("");
//   const [visible, setVisible] = useState(false);

//   const titleRef = useRef(null);

//   useEffect(() => {
//     // Animate in
//     setTimeout(() => setVisible(true), 10);
//     setTimeout(() => titleRef.current?.focus(), 120);
//   }, []);

//   const handleClose = () => {
//     setVisible(false);
//     setTimeout(onClose, 200);
//   };

//   const toggleTag = (t) =>
//     setTags((prev) =>
//       prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
//     );

//   const handleSave = () => {
//     if (!title.trim() && !text.trim()) {
//       setError("Please add a title or some content.");
//       return;
//     }
//     onSave({ title: title.trim(), text: text.trim(), color, tags });
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Escape") handleClose();
//     if (e.key === "Enter" && e.ctrlKey) handleSave();
//   };

//   const overlayBg = dark ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0.4)";
//   const modalBg = dark ? "#111827" : "#ffffff";
//   const borderColor = dark ? "#1F2937" : "#F3F4F6";
//   const inputBg = dark ? "transparent" : "transparent";
//   const textColor = dark ? "#F9FAFB" : "#111827";
//   const placeholderClass = "placeholder-gray-400";

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center p-4"
//       style={{
//         background: overlayBg,
//         backdropFilter: "blur(6px)",
//         opacity: visible ? 1 : 0,
//         transition: "opacity 0.2s ease",
//       }}
//       onClick={(e) => e.target === e.currentTarget && handleClose()}
//       onKeyDown={handleKeyDown}
//     >
//       <div
//         style={{
//           background: modalBg,
//           border: `1px solid ${borderColor}`,
//           transform: visible ? "scale(1) translateY(0)" : "scale(0.94) translateY(12px)",
//           transition: "transform 0.25s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease",
//           opacity: visible ? 1 : 0,
//         }}
//         className="w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
//       >
//         {/* Color Header Strip */}
//         <div
//           style={{
//             backgroundColor: dark ? "#1F2937" : color,
//             transition: "background-color 0.3s ease",
//           }}
//           className="px-6 pt-6 pb-4"
//         >
//           <div className="flex items-center justify-between mb-4">
//             <span
//               className="text-[10px] font-black uppercase tracking-widest"
//               style={{ color: dark ? "#6B7280" : "#9CA3AF" }}
//             >
//               {note?.id ? "Edit Note" : "New Note"}
//             </span>
//             <button
//               onClick={handleClose}
//               className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 transition-colors hover:bg-black/10"
//             >
//               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>
//           <input
//             ref={titleRef}
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             placeholder="Note title..."
//             style={{
//               background: inputBg,
//               color: textColor,
//               fontFamily: "'Sora', sans-serif",
//             }}
//             className={`w-full text-xl font-bold outline-none ${placeholderClass}`}
//           />
//         </div>

//         {/* Body */}
//         <div className="px-6 pb-6" style={{ background: modalBg }}>
//           <textarea
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             placeholder="Start writing your note..."
//             rows={5}
//             style={{
//               background: inputBg,
//               color: dark ? "#D1D5DB" : "#374151",
//               fontFamily: "'Sora', sans-serif",
//               resize: "none",
//             }}
//             className={`w-full text-sm leading-relaxed outline-none pt-3 ${placeholderClass}`}
//           />

//           {/* Error */}
//           {error && (
//             <div className="mb-4 flex items-center gap-2 text-red-500 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-xl text-sm">
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//               </svg>
//               {error}
//             </div>
//           )}

//           {/* Tags */}
//           <div className="mb-4">
//             <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
//               Tags
//             </p>
//             <div className="flex gap-2 flex-wrap">
//               {ALL_TAGS.map((t) => {
//                 const c = TAG_COLORS[t];
//                 const isActive = tags.includes(t);
//                 return (
//                   <button
//                     key={t}
//                     onClick={() => toggleTag(t)}
//                     style={isActive
//                       ? { backgroundColor: c.bg, color: c.text, borderColor: c.border }
//                       : {}}
//                     className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all
//                       ${isActive
//                         ? "border-opacity-100"
//                         : dark
//                           ? "border-gray-600 text-gray-500 hover:border-gray-500"
//                           : "border-gray-200 text-gray-500 hover:border-gray-300"}`}
//                   >
//                     {t}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Color Picker */}
//           <div className="mb-5">
//             <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
//               Card Color
//             </p>
//             <div className="flex gap-2 flex-wrap">
//               {noteColors.map((c) => (
//                 <button
//                   key={c}
//                   onClick={() => setColor(c)}
//                   style={{ backgroundColor: c }}
//                   className={`w-7 h-7 rounded-full border-2 transition-all hover:scale-110
//                     ${color === c
//                       ? "border-indigo-500 scale-110"
//                       : "border-transparent"}`}
//                   title={c}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* Hint */}
//           <p className="text-[10px] text-gray-400 mb-4">
//             Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-500 text-[10px] font-mono">Ctrl+Enter</kbd> to save quickly
//           </p>

//           {/* Action Buttons */}
//           <div className={`flex justify-end gap-3 pt-3 border-t ${dark ? "border-gray-700" : "border-gray-100"}`}>
//             <button
//               onClick={handleClose}
//               className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all
//                 ${dark
//                   ? "text-gray-400 bg-gray-700 hover:bg-gray-600"
//                   : "text-gray-600 bg-gray-100 hover:bg-gray-200"}`}
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleSave}
//               className="px-5 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
//             >
//               <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M5 13l4 4L19 7" />
//               </svg>
//               {note?.id ? "Save Changes" : "Create Note"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useRef, useState } from "react";
import Modal from "../UI/Modal";
import Button from "../UI/Button";
import IconButton from "../UI/IconButton";
import Icon from "../UI/Icon";
import TagPicker from "../UI/TagPicker";
import { isMac, noteBg, noteTint, NOTE_TINT_LABELS } from "../../utils/noteColors";
import { tagName } from "../../utils/tags";

export default function NoteModal({ note, noteColors = [], onSave, onClose, ALL_TAGS = [], tagMap = {} }) {
  const isNew = !note?.id;

  const [title, setTitle] = useState(note?.title || "");
  const [text, setText] = useState(note?.text || "");
  const [color, setColor] = useState(note?.color || noteColors[0]);
  const [tags, setTags] = useState(note?.tags || []);
  const [favorite, setFavorite] = useState(!!note?.favorite);
  const [mono, setMono] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [error, setError] = useState("");
  const [kb, setKb] = useState(false); // true while the user navigates with the keyboard
  const titleRef = useRef(null);

  const dirty =
    title !== (note?.title || "") ||
    text !== (note?.text || "") ||
    color !== (note?.color || noteColors[0]) ||
    favorite !== !!note?.favorite ||
    JSON.stringify(tags) !== JSON.stringify(note?.tags || []);

  const requestClose = () => (dirty ? setConfirmDiscard(true) : onClose());

  const save = () => {
    if (!title.trim() && !text.trim()) {
      setError("Please add a title or some content.");
      titleRef.current?.focus();
      return;
    }
    if (!isNew && !dirty) return onClose();
    onSave({ title: title.trim(), text: text.trim(), color, tags, favorite });
  };

  const onKeyDown = (e) => {
    if (e.key === "Tab") setKb(true);
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      save();
    }
  };

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const ring = kb ? "focus:ring-2 focus:ring-primary-ink/50" : "";
  const tagNames = ALL_TAGS.map(tagName).filter(Boolean);

  return (
    <>
      <Modal
        size="full"
        ariaLabel={isNew ? "New note" : "Edit note"}
        onClose={requestClose}
        closeOnOverlay={false}
        initialFocusRef={titleRef}
        overlayPadding={focusMode ? "p-0" : "p-0 sm:p-6"}
        panelStyle={{ backgroundColor: noteBg(color) }}
        panelClassName={`overflow-hidden ${
          focusMode ? "h-[100dvh] w-screen" : "h-[100dvh] w-full sm:h-[88vh] sm:w-[min(880px,92vw)] sm:rounded-modal"
        }`}
      >
        <div className="flex flex-col h-full min-h-0" onKeyDown={onKeyDown} onMouseDown={() => setKb(false)}>
          {/* Header */}
          <div className="h-14 shrink-0 flex items-center justify-between gap-2 px-4 sm:px-6">
            <span className="text-xs font-semibold text-muted">{isNew ? "New note" : "Edit note"}</span>
            <div className="flex items-center gap-1">
              <IconButton
                icon="star"
                filled={favorite}
                pressed={favorite}
                label={favorite ? "Remove from favorites" : "Add to favorites"}
                onClick={() => setFavorite((f) => !f)}
                className={favorite ? "!text-[#B45309] dark:!text-[#FBBF24]" : ""}
              />
              <IconButton
                icon={focusMode ? "minimize" : "maximize"}
                label={focusMode ? "Exit focus mode" : "Focus mode"}
                pressed={focusMode}
                onClick={() => setFocusMode((f) => !f)}
                className="hidden sm:inline-flex"
              />
              <IconButton icon="close" label="Close editor" onClick={requestClose} />
            </div>
          </div>

          {/* Title */}
          <div className="shrink-0 px-6 sm:px-10">
            <div className="max-w-[760px] mx-auto">
              <input
                ref={titleRef}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError("");
                }}
                placeholder="Untitled note"
                aria-label="Note title"
                className={`w-full bg-transparent outline-none rounded-control text-display font-bold tracking-tight text-ink placeholder:text-muted/70 ${ring}`}
              />
            </div>
          </div>

          {/* Content: one scroll area that fills the panel */}
          <div className="flex-1 min-h-0 px-6 sm:px-10 pt-3 pb-4">
            <div className="max-w-[760px] mx-auto h-full">
              <textarea
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setError("");
                }}
                placeholder="Start writing…"
                aria-label="Note content"
                spellCheck={!mono}
                className={`w-full h-full resize-none bg-transparent outline-none rounded-control text-base leading-[1.7] text-ink placeholder:text-muted/70 whitespace-pre-wrap ${
                  mono ? "font-mono text-sm leading-[1.6]" : ""
                } ${ring}`}
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="shrink-0 px-6 sm:px-10 pb-2 text-sm font-medium text-danger max-w-[800px] mx-auto w-full">
              {error}
            </p>
          )}

          {/* Footer: row 1 = tags (+ colour when creating), row 2 = info and actions */}
          <div className="shrink-0 border-t border-border bg-surface/70 px-4 sm:px-6 py-3 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <TagPicker allTags={tagNames} selected={tags} onChange={setTags} tagMap={tagMap} />
              </div>

              {isNew && noteColors.length > 0 && (
                <div role="radiogroup" aria-label="Note colour" className="flex flex-wrap justify-end items-center gap-1.5 max-w-[150px] sm:max-w-none shrink-0 pt-1">
                  {noteColors.map((c) => {
                    const on = c === color;
                    const label = NOTE_TINT_LABELS[noteTint(c)] || "Colour";
                    return (
                      <button
                        key={c}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        aria-label={label}
                        title={label}
                        onClick={() => setColor(c)}
                        style={{ backgroundColor: noteBg(c) }}
                        className={`w-7 h-7 rounded-full grid place-items-center border transition-shadow ${
                          on ? "border-primary-ink ring-2 ring-primary-ink/40" : "border-ink/25 hover:border-ink/50"
                        }`}
                      >
                        {on && <Icon name="check" size={14} className="text-primary-ink" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="text-xs text-muted tabular-nums">
                  {words} {words === 1 ? "word" : "words"} · {text.length} chars
                </span>
                <span className={`text-xs font-semibold ${dirty ? "text-primary-ink" : "text-muted"}`}>
                  {dirty ? "Unsaved changes" : isNew ? "" : "No changes"}
                </span>
                <button
                  type="button"
                  onClick={() => setMono((m) => !m)}
                  aria-pressed={mono}
                  title="Monospace font for code and diagrams"
                  className={`h-7 px-2.5 rounded-control text-xs font-semibold border transition-colors ${
                    mono ? "border-primary-ink text-primary-ink bg-primary/10" : "border-border text-muted hover:text-ink"
                  }`}
                >
                  Mono
                </button>
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <span className="hidden md:inline text-xs text-muted">{isMac() ? "⌘" : "Ctrl"} + Enter to save</span>
                <Button variant="secondary" onClick={requestClose}>Cancel</Button>
                <Button icon="check" onClick={save}>{isNew ? "Create note" : "Save changes"}</Button>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {confirmDiscard && (
        <Modal
          size="sm"
          role="alertdialog"
          labelledBy="discard-title"
          describedBy="discard-desc"
          onClose={() => setConfirmDiscard(false)}
        >
          <div className="p-6">
            <h3 id="discard-title" className="text-xl font-semibold">Discard your changes?</h3>
            <p id="discard-desc" className="text-sm text-muted mt-1.5">
              You have unsaved changes. If you leave now they will be lost.
            </p>
          </div>
          <div className="px-6 pb-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
            <Button variant="danger" onClick={onClose}>Discard changes</Button>
            <Button variant="secondary" onClick={() => setConfirmDiscard(false)}>Keep editing</Button>
          </div>
        </Modal>
      )}
    </>
  );
}
