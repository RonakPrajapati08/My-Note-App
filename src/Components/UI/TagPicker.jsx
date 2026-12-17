import { useEffect, useId, useRef, useState } from "react";
import Icon from "./Icon";
import TagChip from "./TagChip";

// Multi-select tag picker: a button that opens a checklist; chosen tags show as chips.
// Tags come from settings.tags (passed in); nothing is created or written here.
export default function TagPicker({ allTags = [], selected = [], onChange, tagMap = {} }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId();

  const toggle = (name) =>
    onChange(selected.includes(name) ? selected.filter((t) => t !== name) : [...selected, name]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector("button")?.focus();
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    btnRef.current?.focus();
  };

  const onListKey = (e) => {
    const items = [...listRef.current.querySelectorAll("button")];
    const i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length]?.focus(); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div ref={wrapRef} data-handles-escape={open || undefined} className="relative flex flex-wrap items-center gap-2 min-w-0">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) { e.preventDefault(); e.stopPropagation(); close(); }
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        className="inline-flex items-center gap-2 h-9 px-3 rounded-control border border-border bg-surface text-sm font-semibold text-ink hover:bg-bg transition-colors"
      >
        <Icon name="tag" />
        {selected.length > 0 ? `Tags (${selected.length})` : "Add tags"}
        <Icon name="chevronDown" className="text-muted" />
      </button>

      {selected.map((t) => (
        <TagChip key={t} name={t} tagMap={tagMap} size="md" onRemove={() => toggle(t)} />
      ))}

      {open && (
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-multiselectable="true"
          aria-label="Tags"
          onKeyDown={onListKey}
          className="animate-fade-in absolute left-0 bottom-full mb-2 z-20 w-[240px] max-h-[260px] overflow-y-auto p-1.5 rounded-card border border-border bg-surface shadow-pop"
        >
          {allTags.length === 0 ? (
            <p className="px-2.5 py-2 text-sm text-muted">No tags yet. Create some with “Manage tags” in the sidebar.</p>
          ) : (
            allTags.map((t) => {
              const on = selected.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  role="option"
                  aria-selected={on}
                  onClick={() => toggle(t)}
                  className="w-full flex items-center gap-2.5 h-9 px-2.5 rounded-lg text-sm font-medium text-left text-ink hover:bg-border/60 focus:outline-none focus-visible:bg-border/60"
                >
                  <span className={`w-4 h-4 rounded border grid place-items-center shrink-0 ${on ? "bg-primary border-primary text-white" : "border-border"}`}>
                    {on && <Icon name="check" size={12} />}
                  </span>
                  <span className="truncate">{t}</span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
