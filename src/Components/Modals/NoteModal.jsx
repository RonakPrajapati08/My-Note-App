import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Modal from "../UI/Modal";
import Button from "../UI/Button";
import IconButton from "../UI/IconButton";
import Icon from "../UI/Icon";
import Menu, { MenuItem, MenuSeparator } from "../UI/Menu";
import TagPicker from "../UI/TagPicker";
import RichTextEditor from "../Editor/RichTextEditor";
import useAutosave from "../../hooks/useAutosave";
import { noteToEditorHtml } from "../../utils/richText";
import { noteBg, noteTint, NOTE_TINT_LABELS } from "../../utils/noteColors";
import { tagName } from "../../utils/tags";

const toDate = (v) => (v?.toDate ? v.toDate() : v instanceof Date ? v : null);
const timeLabel = (d) => d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

// Same component for Create and Edit. Changes are auto-saved; `onSave(data, id)` persists
// them and resolves with the note id (so the first save of a new note creates it).
export default function NoteModal({ note, noteColors = [], onSave, onClose, ALL_TAGS = [], tagMap = {} }) {
  const isNew = !note?.id;

  const [title, setTitle] = useState(note?.title || "");
  const [initialHtml] = useState(() => noteToEditorHtml(note));
  const [text, setText] = useState(note?.text || "");
  const [color, setColor] = useState(note?.color || noteColors[0]);
  const [tags, setTags] = useState(note?.tags || []);
  const [favorite, setFavorite] = useState(!!note?.favorite);
  const [mono, setMono] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const titleRef = useRef(null);
  const editorRef = useRef(null);

  const latest = useRef({});
  const idRef = useRef(note?.id || null);
  const createdRef = useRef(false);
  const htmlRef = useRef(note?.html ?? null);
  useEffect(() => {
    latest.current = { title, text, color, tags, favorite };
  });

  const { status, lastSaved, error, markDirty, flush } = useAutosave({
    getSnapshot: () => {
      const d = latest.current;
      const html = htmlRef.current;
      // A brand-new note is only created once it has something in it.
      if (!idRef.current && !d.title.trim() && !d.text.trim()) return null;
      return { ...d, title: d.title.trim(), html: html ?? noteToEditorHtml({ text: d.text }) };
    },
    save: async (snap) => {
      const id = await onSave(snap, idRef.current);
      if (!idRef.current) createdRef.current = true;
      idRef.current = id;
    },
  });

  // Colour / tags / favourite changes are saved like any other edit.
  const metaKey = JSON.stringify([color, tags, favorite]);
  const prevMeta = useRef(metaKey);
  useEffect(() => {
    if (prevMeta.current === metaKey) return; // also true on StrictMode's second mount pass
    prevMeta.current = metaKey;
    markDirty();
  }, [metaKey, markDirty]);

  const finish = () => onClose({ created: createdRef.current });
  const requestClose = async () => {
    try {
      await flush();
      finish();
    } catch {
      setConfirmClose(true);
    }
  };

  const onEditorChange = ({ html, text: plain }) => {
    htmlRef.current = html;
    setText(plain);
    markDirty();
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Couldn't copy");
    }
  };
  const downloadText = () => {
    const blob = new Blob([`${title}\n\n${text}`], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${(title || "note").replace(/[^\w -]+/g, "").trim() || "note"}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const tagNames = ALL_TAGS.map(tagName).filter(Boolean);
  const stamp = lastSaved || toDate(note?.updatedAt) || null;

  let statusNode;
  if (status === "saving") statusNode = <span className="text-muted">Saving…</span>;
  else if (status === "error")
    statusNode = (
      <span className="text-danger font-semibold">
        {error}{" "}
        <button type="button" onClick={() => flush().catch(() => {})} className="underline">Retry</button>
      </span>
    );
  else if (status === "dirty") statusNode = <span className="text-muted">Unsaved changes…</span>;
  else if (status === "saved" || (!isNew && stamp))
    statusNode = (
      <span className="text-muted inline-flex items-center gap-1">
        <Icon name="cloudCheck" size={16} />
        {status === "saved" ? "Saved" : "Last edited"}
        {stamp ? ` · ${timeLabel(stamp)}` : ""}
      </span>
    );
  else if (!isNew) statusNode = <span className="text-muted">All changes saved</span>;
  else statusNode = <span className="text-muted">Not saved yet</span>;

  return (
    <>
      <Modal
        size="full"
        ariaLabel={isNew ? "New note" : "Edit note"}
        onClose={requestClose}
        closeOnOverlay={false}
        initialFocusRef={isNew ? titleRef : undefined}
        overlayPadding={focusMode ? "p-0" : "p-0 sm:p-5"}
        panelStyle={{ backgroundColor: noteBg(color) }}
        panelClassName={`overflow-hidden ${
          focusMode ? "h-[100dvh] w-screen" : "h-[100dvh] w-full sm:h-[92vh] sm:w-[min(1040px,96vw)] sm:rounded-modal"
        }`}
      >
        <div className="flex flex-col h-full min-h-0">
          {/* Header */}
          <div className="h-14 shrink-0 flex items-center justify-between gap-2 px-2 sm:px-4">
            <div className="flex items-center gap-1 min-w-0">
              <IconButton icon="back" label="Back to notes" onClick={requestClose} />
              <div role="status" aria-live="polite" className="text-xs truncate">{statusNode}</div>
            </div>
            <div className="flex items-center gap-1">
              <IconButton
                icon="star"
                filled={favorite}
                pressed={favorite}
                label={favorite ? "Remove from favorites" : "Add to favorites"}
                onClick={() => setFavorite((f) => !f)}
                className={favorite ? "!text-[#B45309] dark:!text-[#FBBF24]" : ""}
              />
              <button
                type="button"
                onClick={() => setFocusMode((f) => !f)}
                aria-pressed={focusMode}
                title={focusMode ? "Exit full screen" : "Open in full screen"}
                className={`hidden sm:inline-flex relative items-center gap-1.5 h-10 px-3 rounded-control text-sm font-semibold border transition-colors ${
                  focusMode
                    ? "border-border text-muted hover:text-ink hover:bg-border/60"
                    : "fs-hint border-primary-ink/40 bg-primary/10 text-primary-ink hover:bg-primary/20"
                }`}
              >
                <Icon name={focusMode ? "minimize" : "maximize"} />
                {focusMode ? "Exit full screen" : "Full screen"}
              </button>
              <Menu trigger={(p) => <IconButton icon="more" label="More actions" {...p} />}>
                <MenuItem icon="copy" onSelect={copyText}>Copy as plain text</MenuItem>
                <MenuItem icon="download" onSelect={downloadText}>Download as .txt</MenuItem>
                <MenuSeparator />
                <MenuItem icon="edit" checked={mono} onSelect={() => setMono((m) => !m)}>Monospace font</MenuItem>
              </Menu>
              <Button icon="check" onClick={requestClose} className="ml-1">Done</Button>
            </div>
          </div>

          <RichTextEditor
            content={initialHtml}
                        mono={mono}
            onChange={onEditorChange}
            onEditor={(ed) => (editorRef.current = ed)}
            canvasTop={
              <input
                ref={titleRef}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  markDirty();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    editorRef.current?.chain().focus("start").run();
                  }
                }}
                placeholder="Untitled note"
                aria-label="Note title"
                className="w-full bg-transparent outline-none rounded-control text-display font-bold tracking-tight text-ink placeholder:text-muted/70"
              />
            }
          />

          {/* Footer */}
          <div className="shrink-0 border-t border-border bg-surface/70 px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="min-w-0 flex-1 basis-[220px]">
              <TagPicker allTags={tagNames} selected={tags} onChange={setTags} tagMap={tagMap} />
            </div>
            <div className="flex items-center gap-3 ml-auto">
              {noteColors.length > 0 && (
                <div role="radiogroup" aria-label="Note colour" className="flex items-center gap-1.5">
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
                        className={`w-6 h-6 rounded-full grid place-items-center border transition-shadow ${
                          on ? "border-primary-ink ring-2 ring-primary-ink/40" : "border-ink/25 hover:border-ink/50"
                        }`}
                      >
                        {on && <Icon name="check" size={12} className="text-primary-ink" />}
                      </button>
                    );
                  })}
                </div>
              )}
              <span className="text-xs text-muted tabular-nums whitespace-nowrap">
                {words} {words === 1 ? "word" : "words"}
              </span>
            </div>
          </div>
        </div>
      </Modal>

      {confirmClose && (
        <Modal size="sm" role="alertdialog" labelledBy="discard-title" describedBy="discard-desc" onClose={() => setConfirmClose(false)}>
          <div className="p-6">
            <h3 id="discard-title" className="text-xl font-semibold">Couldn't save your changes</h3>
            <p id="discard-desc" className="text-sm text-muted mt-1.5">
              Your latest edits haven't been saved. Keep editing to retry, or close and lose them.
            </p>
          </div>
          <div className="px-6 pb-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
            <Button variant="danger" onClick={finish}>Close without saving</Button>
            <Button variant="secondary" onClick={() => setConfirmClose(false)}>Keep editing</Button>
          </div>
        </Modal>
      )}
    </>
  );
}
