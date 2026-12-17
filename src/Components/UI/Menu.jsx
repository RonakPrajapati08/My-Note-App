import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import Icon from "./Icon";

const MenuContext = createContext({ close: () => {} });

/**
 * Dropdown menu with keyboard support (↑ ↓ Home End Esc Tab).
 * <Menu label="More actions" trigger={(p) => <IconButton icon="more" label="More" {...p} />}>
 *   <MenuItem icon="trash" danger onSelect={...}>Delete all</MenuItem>
 * </Menu>
 */
export default function Menu({ trigger, align = "right", defaultOpen = false, children, className = "" }) {
  const [open, setOpen] = useState(defaultOpen);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const menuId = useId();

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus();
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const onListKey = (e) => {
    const items = [...listRef.current.querySelectorAll('[role="menuitem"]:not([disabled])')];
    const i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length]?.focus(); }
    else if (e.key === "Home") { e.preventDefault(); items[0]?.focus(); }
    else if (e.key === "End") { e.preventDefault(); items[items.length - 1]?.focus(); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <MenuContext.Provider value={{ close }}>
      <div ref={wrapRef} className={`relative inline-block ${className}`}>
        {trigger({
          ref: triggerRef,
          onClick: () => setOpen((o) => !o),
          onKeyDown: (e) => {
            if (e.key === "ArrowDown" && !open) { e.preventDefault(); setOpen(true); }
          },
          "aria-haspopup": "menu",
          "aria-expanded": open,
          "aria-controls": open ? menuId : undefined,
        })}
        {open && (
          <div
            ref={listRef}
            id={menuId}
            role="menu"
            onKeyDown={onListKey}
            className={`animate-fade-in absolute z-40 mt-2 min-w-[200px] p-1.5 rounded-card border border-border bg-surface shadow-pop ${
              align === "right" ? "right-0" : "left-0"
            }`}
          >
            {children}
          </div>
        )}
      </div>
    </MenuContext.Provider>
  );
}

export function MenuItem({ icon, danger = false, onSelect, children, disabled }) {
  const { close } = useContext(MenuContext);
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={() => {
        close(false);
        onSelect?.();
      }}
      className={`w-full flex items-center gap-2.5 h-9 px-2.5 rounded-lg text-sm font-medium text-left transition-colors focus:outline-none focus-visible:bg-border/60 disabled:opacity-50 ${
        danger ? "text-danger hover:bg-danger/10 focus-visible:bg-danger/10" : "text-ink hover:bg-border/60"
      }`}
    >
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}

export function MenuSeparator() {
  return <div role="separator" className="my-1.5 h-px bg-border" />;
}
