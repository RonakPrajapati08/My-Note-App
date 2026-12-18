import { useCallback, useEffect, useRef, useState } from "react";
import { useEditorState } from "@tiptap/react";
import Glyph from "./icons";
import Popover from "./Popover";
import { normalizeUrl } from "../../utils/richText";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
const MOD = isMac ? "⌘" : "Ctrl+";

const BLOCKS = [
  { id: "p", label: "Normal text", cls: "text-sm" },
  { id: "h1", label: "Heading 1", cls: "text-xl font-bold" },
  { id: "h2", label: "Heading 2", cls: "text-lg font-bold" },
  { id: "h3", label: "Heading 3", cls: "text-base font-semibold" },
];
const FONTS = [
  { label: "Default", value: null },
  { label: "Arial", value: "Arial, Helvetica, sans-serif" },
  { label: "Verdana", value: "Verdana, Geneva, sans-serif" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Times New Roman", value: '"Times New Roman", Times, serif' },
  { label: "Courier New", value: '"Courier New", Courier, monospace' },
];
const SIZES = [12, 14, 16, 18, 20, 24, 30, 36];
const ALIGNS = [
  { id: "left", label: "Align left", icon: "alignLeft" },
  { id: "center", label: "Align center", icon: "alignCenter" },
  { id: "right", label: "Align right", icon: "alignRight" },
  { id: "justify", label: "Justify", icon: "alignJustify" },
];
const TEXT_COLORS = ["#111827", "#6B7280", "#DC2626", "#EA580C", "#CA8A04", "#16A34A", "#0D9488", "#2563EB", "#7C3AED", "#DB2777"];
const HIGHLIGHTS = ["#FEF08A", "#FDE68A", "#FED7AA", "#FECACA", "#FBCFE8", "#E9D5FF", "#BFDBFE", "#A7F3D0", "#D1D5DB"];

const btn =
  "inline-flex items-center justify-center gap-1 h-10 min-w-10 sm:h-9 sm:min-w-9 px-1.5 rounded-control text-sm font-medium text-muted transition-colors hover:bg-border/60 hover:text-ink disabled:opacity-40 disabled:pointer-events-none";
const btnOn = "!bg-primary/15 !text-primary-ink";

// Buttons never take focus from the editor on mouse/touch, so the selection survives.
const keepSelection = (e) => e.preventDefault();

function Tip({ label, keys }) {
  return keys ? `${label} (${keys})` : label;
}

function TbButton({ icon, label, keys, active, disabled, onClick, children, className = "", innerRef, ...rest }) {
  return (
    <button
      ref={innerRef}
      type="button"
      title={Tip({ label, keys })}
      aria-label={label}
      aria-pressed={active === undefined ? undefined : !!active}
      disabled={disabled}
      onMouseDown={keepSelection}
      onClick={onClick}
      className={`${btn} ${active ? btnOn : ""} ${className}`}
      {...rest}
    >
      {icon && <Glyph name={icon} />}
      {children}
    </button>
  );
}

// A toolbar button that opens a popover. `children(close)` renders the panel.
function Dropdown({ label, icon, text, textClass = "", width = "", active, disabled, panelClass = "", children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <TbButton
        innerRef={ref}
        label={label}
        icon={icon}
        active={active}
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`${text ? "px-2" : ""} ${width}`}
      >
        {text && <span className={`truncate ${textClass}`}>{text}</span>}
        <Glyph name="chevron" size={14} className="opacity-70" />
      </TbButton>
      {open && (
        <Popover anchorRef={ref} onClose={close} label={label} className={panelClass}>
          {children(close)}
        </Popover>
      )}
    </>
  );
}

function Item({ icon, active, children, onClick, className = "", disabled, danger }) {
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 min-h-9 px-2.5 rounded-lg text-left transition-colors disabled:opacity-40 disabled:pointer-events-none ${
        danger ? "text-danger hover:bg-danger/10" : "text-ink hover:bg-border/60"
      } ${active ? "bg-primary/10 font-semibold" : ""} ${className}`}
    >
      {icon && <Glyph name={icon} size={16} className="text-muted" />}
      <span className="flex-1 truncate">{children}</span>
      {active && <Glyph name="check" size={14} className="text-primary-ink" />}
    </button>
  );
}

function Swatches({ colors, current, onPick, onClear, clearLabel, label }) {
  return (
    <div className="p-1 w-[188px]" role="group" aria-label={label}>
      <div className="grid grid-cols-5 gap-1.5">
        {colors.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={`${label} ${c}`}
            title={c}
            onClick={() => onPick(c)}
            style={{ backgroundColor: c }}
            className={`h-7 w-7 rounded-full border border-ink/20 grid place-items-center hover:scale-110 transition-transform ${
              current?.toLowerCase() === c.toLowerCase() ? "ring-2 ring-primary-ink ring-offset-1 ring-offset-surface" : ""
            }`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={onClear}
        className="mt-2 w-full h-8 rounded-lg text-xs font-semibold text-muted hover:bg-border/60 hover:text-ink"
      >
        {clearLabel}
      </button>
    </div>
  );
}

function LinkPanel({ editor, close, initial }) {
  const [url, setUrl] = useState(initial);
  const [err, setErr] = useState("");
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const apply = () => {
    if (!url.trim()) return remove();
    const href = normalizeUrl(url);
    if (!href) return setErr("Enter a valid web, email or phone link.");
    const chain = editor.chain().focus().extendMarkRange("link");
    if (editor.state.selection.empty && !editor.isActive("link")) {
      chain.insertContent({ type: "text", text: href.replace(/^mailto:|^tel:/, ""), marks: [{ type: "link", attrs: { href } }] }).run();
    } else {
      chain.setLink({ href }).run();
    }
    close();
  };
  const remove = () => {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    close();
  };

  return (
    <form
      className="w-[min(320px,calc(100vw-32px))] p-1.5"
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
    >
      <label htmlFor="rte-link" className="block text-xs font-semibold text-muted mb-1.5">Link address</label>
      <input
        id="rte-link"
        ref={inputRef}
        value={url}
        onChange={(e) => {
          setUrl(e.target.value);
          setErr("");
        }}
        placeholder="https://example.com"
        inputMode="url"
        autoComplete="off"
        className="w-full h-10 px-3 rounded-control border border-border bg-bg text-sm text-ink outline-none focus:border-primary-ink focus:ring-2 focus:ring-primary-ink/30"
      />
      {err && <p role="alert" className="mt-1.5 text-xs text-danger">{err}</p>}
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={remove}
          disabled={!initial}
          className="h-9 px-3 rounded-control text-sm font-semibold text-danger hover:bg-danger/10 disabled:opacity-40 disabled:pointer-events-none"
        >
          Remove
        </button>
        <button type="submit" className="h-9 px-4 rounded-control text-sm font-semibold bg-primary text-white hover:bg-primary-hover">
          Apply
        </button>
      </div>
    </form>
  );
}

const Sep = () => <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-border" />;

export default function EditorToolbar({ editor, linkOpen, setLinkOpen }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      if (!e) return {};
      const a = e.getAttributes("textStyle");
      const blockId = e.isActive("heading", { level: 1 }) ? "h1" : e.isActive("heading", { level: 2 }) ? "h2" : e.isActive("heading", { level: 3 }) ? "h3" : "p";
      return {
        blockId,
        bold: e.isActive("bold"),
        italic: e.isActive("italic"),
        underline: e.isActive("underline"),
        strike: e.isActive("strike"),
        link: e.isActive("link"),
        linkHref: e.getAttributes("link").href || "",
        bullet: e.isActive("bulletList"),
        ordered: e.isActive("orderedList"),
        task: e.isActive("taskList"),
        inTable: e.isActive("table"),
        align: ["center", "right", "justify"].find((x) => e.isActive({ textAlign: x })) || "left",
        font: a.fontFamily || null,
        size: a.fontSize ? parseInt(a.fontSize, 10) : null,
        color: a.color || null,
        highlight: e.getAttributes("highlight").color || null,
        canUndo: e.can().undo(),
        canRedo: e.can().redo(),
        canIndent: e.can().sinkListItem("listItem") || e.can().sinkListItem("taskItem"),
        canOutdent: e.can().liftListItem("listItem") || e.can().liftListItem("taskItem"),
      };
    },
  });
  const linkRef = useRef(null);
  const closeLink = useCallback(() => setLinkOpen(false), [setLinkOpen]);
  const c = () => editor.chain().focus();

  const setBlock = (id) => {
    if (id === "p") c().setParagraph().run();
    else c().setHeading({ level: Number(id[1]) }).run();
  };
  const font = FONTS.find((f) => f.value === s.font);
  const block = BLOCKS.find((b) => b.id === s.blockId);
  const alignIcon = ALIGNS.find((a) => a.id === s.align).icon;
  const listIcon = s.task ? "checklist" : s.ordered ? "numbered" : "bullet";

  return (
    <div
      role="toolbar"
      aria-label="Text formatting"
      aria-orientation="horizontal"
      className="flex items-center gap-0.5 overflow-x-auto overscroll-x-contain px-2 sm:px-4 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <Dropdown label="Text style" text={block.label} width="min-w-[116px] justify-between" panelClass="min-w-[190px]">
        {(close) =>
          BLOCKS.map((b) => (
            <Item key={b.id} active={s.blockId === b.id} onClick={() => { setBlock(b.id); close(); }}>
              <span className={b.cls}>{b.label}</span>
            </Item>
          ))
        }
      </Dropdown>

      <Dropdown label="Lists" icon={listIcon} active={s.bullet || s.ordered || s.task} panelClass="min-w-[210px]">
        {(close) => (
          <>
            <Item icon="bullet" active={s.bullet} onClick={() => { c().toggleBulletList().run(); close(); }}>Bulleted list</Item>
            <Item icon="numbered" active={s.ordered} onClick={() => { c().toggleOrderedList().run(); close(); }}>Numbered list</Item>
            <Item icon="checklist" active={s.task} onClick={() => { c().toggleTaskList().run(); close(); }}>Checklist</Item>
            <div role="separator" className="my-1 h-px bg-border" />
            <Item icon="indent" disabled={!s.canIndent} onClick={() => { (editor.can().sinkListItem("taskItem") ? c().sinkListItem("taskItem") : c().sinkListItem("listItem")).run(); close(); }}>Indent (Tab)</Item>
            <Item icon="outdent" disabled={!s.canOutdent} onClick={() => { (editor.can().liftListItem("taskItem") ? c().liftListItem("taskItem") : c().liftListItem("listItem")).run(); close(); }}>Outdent (Shift+Tab)</Item>
          </>
        )}
      </Dropdown>

      <Sep />
      <TbButton icon="bold" label="Bold" keys={`${MOD}B`} active={s.bold} onClick={() => c().toggleBold().run()} />
      <TbButton icon="italic" label="Italic" keys={`${MOD}I`} active={s.italic} onClick={() => c().toggleItalic().run()} />
      <TbButton icon="underline" label="Underline" keys={`${MOD}U`} active={s.underline} onClick={() => c().toggleUnderline().run()} />
      <TbButton icon="strike" label="Strikethrough" keys={`${MOD}Shift+S`} active={s.strike} onClick={() => c().toggleStrike().run()} />

      <Sep />
      <Dropdown label="Font family" text={font?.label || "Default"} width="w-[112px] justify-between" panelClass="min-w-[200px]">
        {(close) =>
          FONTS.map((f) => (
            <Item
              key={f.label}
              active={(s.font || null) === f.value}
              onClick={() => {
                if (f.value) c().setFontFamily(f.value).run();
                else c().unsetFontFamily().run();
                close();
              }}
            >
              <span style={f.value ? { fontFamily: f.value } : undefined}>{f.label}</span>
            </Item>
          ))
        }
      </Dropdown>
      <Dropdown label="Font size" text={s.size ? String(s.size) : "Size"} width="w-[68px] justify-between" panelClass="min-w-[110px]">
        {(close) => (
          <>
            <Item active={!s.size} onClick={() => { c().unsetFontSize().run(); close(); }}>Default</Item>
            {SIZES.map((n) => (
              <Item key={n} active={s.size === n} onClick={() => { c().setFontSize(`${n}px`).run(); close(); }}>{n}</Item>
            ))}
          </>
        )}
      </Dropdown>

      <Sep />
      <Dropdown label="Text colour" icon="textColor" panelClass="!p-2">
        {(close) => (
          <Swatches
            label="Text colour"
            colors={TEXT_COLORS}
            current={s.color}
            clearLabel="Default colour"
            onPick={(col) => { c().setColor(col).run(); close(); }}
            onClear={() => { c().unsetColor().run(); close(); }}
          />
        )}
      </Dropdown>
      <Dropdown label="Highlight colour" icon="highlight" active={!!s.highlight} panelClass="!p-2">
        {(close) => (
          <Swatches
            label="Highlight"
            colors={HIGHLIGHTS}
            current={s.highlight}
            clearLabel="No highlight"
            onPick={(col) => { c().setHighlight({ color: col }).run(); close(); }}
            onClear={() => { c().unsetHighlight().run(); close(); }}
          />
        )}
      </Dropdown>

      <Sep />
      <Dropdown label="Alignment" icon={alignIcon} panelClass="min-w-[180px]">
        {(close) =>
          ALIGNS.map((a) => (
            <Item key={a.id} icon={a.icon} active={s.align === a.id} onClick={() => { c().setTextAlign(a.id).run(); close(); }}>{a.label}</Item>
          ))
        }
      </Dropdown>

      <Sep />
      <TbButton
        innerRef={linkRef}
        icon="link"
        label="Insert link"
        keys={`${MOD}K`}
        active={s.link || linkOpen}
        onClick={() => setLinkOpen((o) => !o)}
      />
      {linkOpen && (
        <Popover anchorRef={linkRef} onClose={closeLink} role="dialog" label="Insert link">
          <LinkPanel editor={editor} close={closeLink} initial={s.linkHref} />
        </Popover>
      )}
      <Dropdown label="Table" icon="table" active={s.inTable} panelClass="min-w-[220px]">
        {(close) => (
          <>
            <Item icon="table" disabled={s.inTable} onClick={() => { c().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(); close(); }}>Insert 3 × 3 table</Item>
            <div role="separator" className="my-1 h-px bg-border" />
            <Item disabled={!s.inTable} onClick={() => { c().addRowBefore().run(); close(); }}>Add row above</Item>
            <Item disabled={!s.inTable} onClick={() => { c().addRowAfter().run(); close(); }}>Add row below</Item>
            <Item disabled={!s.inTable} onClick={() => { c().addColumnBefore().run(); close(); }}>Add column left</Item>
            <Item disabled={!s.inTable} onClick={() => { c().addColumnAfter().run(); close(); }}>Add column right</Item>
            <Item disabled={!s.inTable} onClick={() => { c().toggleHeaderRow().run(); close(); }}>Toggle header row</Item>
            <div role="separator" className="my-1 h-px bg-border" />
            <Item danger disabled={!s.inTable} onClick={() => { c().deleteRow().run(); close(); }}>Delete row</Item>
            <Item danger disabled={!s.inTable} onClick={() => { c().deleteColumn().run(); close(); }}>Delete column</Item>
            <Item danger icon="trash" disabled={!s.inTable} onClick={() => { c().deleteTable().run(); close(); }}>Delete table</Item>
          </>
        )}
      </Dropdown>

      <Sep />
      <TbButton icon="undo" label="Undo" keys={`${MOD}Z`} disabled={!s.canUndo} onClick={() => c().undo().run()} />
      <TbButton icon="redo" label="Redo" keys={`${MOD}Y`} disabled={!s.canRedo} onClick={() => c().redo().run()} />
    </div>
  );
}
