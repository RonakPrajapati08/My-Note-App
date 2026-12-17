import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import Icon from "./Icon";

const MenuContext = createContext({ close: () => {} });

/**
 * Dropdown menu with keyboard support (↑ ↓ Home End Esc Tab).
 * <Menu label="More actions" trigger={(p) => <IconButton icon="more" label="More" {...p} />}>
 *   <MenuItem icon="trash" danger onSelect={...}>Delete all</MenuItem>
 * </Menu>
 */
export default function Menu({ trigger, align = "right", placement = "bottom", defaultOpen = false, children, className = "" }) {
  const [open, setOpen] = useState(defaultOpen);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const menuId = useId();

  // Only items that are actually rendered (some can be hidden by responsive CSS).
  const items = () =>
    [...(listRef.current?.querySelectorAll('[role^="menuitem"]:not([disabled])') || [])].filter(
      (el) => el.getClientRects().length > 0,
    );

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    items()[0]?.focus();
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const onListKey = (e) => {
    const list = items();
    const i = list.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); list[(i + 1) % list.length]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); list[(i - 1 + list.length) % list.length]?.focus(); }
    else if (e.key === "Home") { e.preventDefault(); list[0]?.focus(); }
    else if (e.key === "End") { e.preventDefault(); list[list.length - 1]?.focus(); }
    else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <MenuContext.Provider value={{ close }}>
      <div ref={wrapRef} data-handles-escape={open || undefined} className={`relative inline-block ${className}`}>
        {trigger({
          ref: triggerRef,
          onClick: () => setOpen((o) => !o),
          onKeyDown: (e) => {
            if (e.key === "ArrowDown" && !open) { e.preventDefault(); setOpen(true); }
            if (e.key === "Escape" && open) { e.preventDefault(); e.stopPropagation(); close(); }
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
            className={`animate-fade-in absolute z-40 min-w-[220px] p-1.5 rounded-card border border-border bg-surface shadow-pop ${
              placement === "top" ? "bottom-full mb-2" : "mt-2"
            } ${align === "right" ? "right-0" : "left-0"}`}
          >
            {children}
          </div>
        )}
      </div>
    </MenuContext.Provider>
  );
}

export function MenuItem({ icon, danger = false, checked, onSelect, children, disabled }) {
  const { close } = useContext(MenuContext);
  return (
    <button
      type="button"
      role={checked === undefined ? "menuitem" : "menuitemradio"}
      aria-checked={checked === undefined ? undefined : checked}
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
      <span className="flex-1 truncate">{children}</span>
      {checked && <Icon name="check" className="text-primary-ink" />}
    </button>
  );
}

export function MenuLabel({ children }) {
  return <div className="px-2.5 pt-1.5 pb-1 text-xs font-semibold text-muted">{children}</div>;
}

export function MenuSeparator() {
  return <div role="separator" className="my-1.5 h-px bg-border" />;
}
