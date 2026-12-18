import { useEffect, useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import { Table, TableRow, TableHeader, TableCell } from "@tiptap/extension-table";
import { TaskList, TaskItem } from "@tiptap/extension-list";
import { Placeholder } from "@tiptap/extensions";
import EditorToolbar from "./EditorToolbar";
import "./editor.css";

/**
 * Reusable rich-text editor used by both Create Note and Edit Note.
 * `content` is only read on mount (initial HTML); changes are reported through
 * `onChange({ html, text })`, which fires only for real user edits.
 */
export default function RichTextEditor({ content = "", onChange, onEditor, autoFocus = false, mono = false, canvasTop = null }) {
  const [linkOpen, setLinkOpen] = useState(false);
  const changeRef = useRef(onChange);
  useEffect(() => {
    changeRef.current = onChange;
  });

  const editor = useEditor({
    content,
    autofocus: autoFocus ? "end" : false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        link: {
          openOnClick: false,
          autolink: true,
          defaultProtocol: "https",
          protocols: ["mailto", "tel"],
          HTMLAttributes: { rel: "noopener noreferrer nofollow", target: "_blank" },
        },
      }),
      TextStyleKit.configure({ backgroundColor: false, lineHeight: false }),
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      TaskList,
      TaskItem.configure({ nested: true }),
      Placeholder.configure({ placeholder: "Start writing your note..." }),
    ],
    editorProps: {
      attributes: {
        "aria-label": "Note content",
        "aria-multiline": "true",
        role: "textbox",
        spellcheck: "true",
      },
      handleKeyDown: (_view, e) => {
        if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
          e.preventDefault();
          setLinkOpen(true);
          return true;
        }
        return false;
      },
      // Links are edited in place; Ctrl/Cmd+click follows them.
      handleClick: (_view, _pos, e) => {
        const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
        if (a && (e.ctrlKey || e.metaKey)) {
          window.open(a.getAttribute("href"), "_blank", "noopener,noreferrer");
          return true;
        }
        return false;
      },
    },
    onUpdate: ({ editor: ed }) => {
      changeRef.current?.({
        html: ed.isEmpty ? "" : ed.getHTML(),
        text: ed.getText({ blockSeparator: "\n" }).trim(),
      });
    },
  });

  useEffect(() => {
    onEditor?.(editor);
  }, [editor, onEditor]);

  if (!editor) return null;

  return (
    <div className="flex flex-col min-h-0 flex-1">
      <div className="shrink-0 border-y border-border bg-surface/80">
        <EditorToolbar editor={editor} linkOpen={linkOpen} setLinkOpen={setLinkOpen} />
      </div>
      <div
        className="flex-1 min-h-0 overflow-y-auto cursor-text"
        onMouseDown={(e) => {
          // Clicking the empty canvas around the text starts writing at the end.
          if (e.target === e.currentTarget) {
            e.preventDefault();
            editor.chain().focus("end").run();
          }
        }}
      >
        <div className="w-full px-5 sm:px-10 pt-6">{canvasTop}</div>
        <EditorContent editor={editor} className={`rte w-full px-5 sm:px-10 pt-2 pb-5 min-h-full ${mono ? "rte--mono" : ""}`} />
      </div>
    </div>
  );
}
