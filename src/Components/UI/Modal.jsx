import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const FOCUSABLE =
  'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

const SIZES = { sm: "max-w-[440px] max-h-[90vh]", md: "max-w-[560px] max-h-[90vh]", lg: "max-w-[880px] max-h-[90vh]", full: "" };

// Only the top-most modal reacts to Esc / Tab (supports a dialog opened from a dialog).
let nextId = 1;
const stack = [];

/**
 * Accessible modal: focus moves in, Tab stays inside, Esc closes,
 * focus returns to the opener, page scroll is locked.
 * Render it only while open: {open && <Modal onClose={...}>…</Modal>}
 * Pass `labelledBy` (id of the title) or `ariaLabel`.
 */
export default function Modal({
  onClose,
  labelledBy,
  describedBy,
  ariaLabel,
  size = "sm",
  role = "dialog",
  closeOnOverlay = true,
  overlayPadding = "p-4",
  initialFocusRef,
  className = "",
  panelClassName = "",
  panelStyle,
  children,
}) {
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const opener = document.activeElement;
    const panel = panelRef.current;
    const myId = nextId++;
    stack.push(myId);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.getClientRects().length > 0);

    // Move focus into the dialog (requested element, else first control, else the panel).
    (initialFocusRef?.current || focusables()[0] || panel).focus();

    const onKey = (e) => {
      if (stack[stack.length - 1] !== myId) return;
      if (e.key === "Escape") {
        // A popover/menu inside the dialog handles its own Esc first.
        if (document.activeElement?.closest("[data-handles-escape]")) return;
        e.stopPropagation();
        onCloseRef.current?.();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) {
        e.preventDefault();
        panel.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!panel.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);

    return () => {
      document.removeEventListener("keydown", onKey, true);
      stack.splice(stack.indexOf(myId), 1);
      document.body.style.overflow = prevOverflow;
      if (opener && typeof opener.focus === "function" && document.contains(opener)) opener.focus();
    };
  }, [initialFocusRef]);

  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center ${overlayPadding} bg-black/50 animate-overlay ${className}`}
      onMouseDown={(e) => {
        if (closeOnOverlay && e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        ref={panelRef}
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-label={ariaLabel}
        tabIndex={-1}
        style={panelStyle}
        className={`animate-modal w-full ${SIZES[size] ?? ""} flex flex-col border border-border bg-surface text-ink shadow-pop outline-none ${size === "full" ? "" : "rounded-modal"} ${panelClassName}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

export function ModalHeader({ children, className = "" }) {
  return <div className={`px-6 pt-6 pb-2 shrink-0 ${className}`}>{children}</div>;
}
export function ModalBody({ children, className = "" }) {
  return <div className={`px-6 py-3 overflow-y-auto min-h-0 ${className}`}>{children}</div>;
}
export function ModalFooter({ children, className = "" }) {
  return (
    <div className={`px-6 py-4 shrink-0 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 border-t border-border ${className}`}>
      {children}
    </div>
  );
}
