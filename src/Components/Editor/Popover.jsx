import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Floating panel anchored to a toolbar control. Rendered in a portal with fixed
// positioning so the toolbar's horizontal scrolling can never clip it.
export default function Popover({ anchorRef, onClose, children, className = "", role = "menu", label }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ top: -9999, left: -9999 });

  useLayoutEffect(() => {
    const a = anchorRef.current?.getBoundingClientRect();
    const p = ref.current?.getBoundingClientRect();
    if (!a || !p) return;
    const left = Math.max(8, Math.min(a.left, window.innerWidth - p.width - 8));
    let top = a.bottom + 6;
    if (top + p.height > window.innerHeight - 8) top = Math.max(8, a.top - p.height - 6);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- measured after mount, needs the panel size
    setPos({ top, left });
  }, [anchorRef]);

  useEffect(() => {
    const onDown = (e) => {
      if (ref.current?.contains(e.target) || anchorRef.current?.contains(e.target)) return;
      onClose();
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    const onMove = () => onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("resize", onMove);
    // Close when the toolbar (or page) scrolls, but not when the panel itself does.
    const onScroll = (e) => {
      if (!ref.current?.contains(e.target)) onClose();
    };
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("resize", onMove);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [anchorRef, onClose]);

  return createPortal(
    <div
      ref={ref}
      role={role}
      aria-label={label}
      data-handles-escape
      style={{ top: pos.top, left: pos.left }}
      // keep the editor selection while interacting with the panel (inputs excepted)
      onMouseDown={(e) => {
        if (!(e.target instanceof HTMLInputElement)) e.preventDefault();
      }}
      className={`fixed z-[70] max-h-[70vh] overflow-y-auto rounded-card border border-border bg-surface p-1.5 shadow-pop animate-fade-in ${className}`}
    >
      {children}
    </div>,
    document.body,
  );
}
