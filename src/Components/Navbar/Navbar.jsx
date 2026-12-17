import { useEffect, useRef } from "react";
import Icon from "../UI/Icon";
import IconButton from "../UI/IconButton";
import Select from "../UI/Select";
import Menu, { MenuItem, MenuLabel, MenuSeparator } from "../UI/Menu";
import { controlClass } from "../UI/Input";
import { isMac } from "../../utils/noteColors";

const SORTS = [
  { value: "date-desc", label: "Newest first" },
  { value: "date-asc", label: "Oldest first" },
  { value: "title", label: "Title A–Z" },
];

export default function Navbar({
  search,
  onSearch,
  viewMode,
  onViewMode,
  sortBy,
  onSort,
  onAdd,
  onMenu, // opens the drawer on mobile
  showMenuButton,
  onDeleteAll,
  canDeleteAll,
}) {
  const searchRef = useRef(null);

  // Ctrl/⌘ + K focuses the search box.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 h-16 flex items-center gap-2 md:gap-3 px-3 sm:px-6 bg-surface border-b border-border">
        {showMenuButton && <IconButton icon="menu" label="Open menu" onClick={onMenu} />}

        {/* Search */}
        <div className="relative flex-1 min-w-0 max-w-[560px]">
          <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          <input
            ref={searchRef}
            type="search"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                onSearch("");
                e.currentTarget.blur();
              }
            }}
            placeholder="Search notes"
            aria-label="Search notes"
            className={`${controlClass} pl-10 pr-3 lg:pr-16 [&::-webkit-search-cancel-button]:hidden`}
          />
          {search ? (
            <IconButton
              icon="close"
              label="Clear search"
              size="sm"
              onClick={() => {
                onSearch("");
                searchRef.current?.focus();
              }}
              className="absolute right-1 top-1/2 -translate-y-1/2"
            />
          ) : (
            <kbd
              aria-hidden="true"
              className="hidden lg:inline-flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center h-6 px-1.5 rounded-md border border-border bg-bg text-xs font-semibold text-muted"
            >
              {isMac() ? "⌘ K" : "Ctrl K"}
            </kbd>
          )}
        </div>

        {/* Sort + view (tablet and up). On phones they live in the ⋯ menu. */}
        <div className="hidden md:block w-[168px] ml-auto shrink-0">
          <Select aria-label="Sort notes" value={sortBy} onChange={(e) => onSort(e.target.value)}>
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </Select>
        </div>

        <div
          role="group"
          aria-label="View mode"
          className="hidden md:flex items-center h-10 p-0.5 rounded-control border border-border bg-surface shrink-0"
        >
          {["grid", "list"].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => onViewMode(v)}
              aria-pressed={viewMode === v}
              aria-label={`${v === "grid" ? "Grid" : "List"} view`}
              title={`${v === "grid" ? "Grid" : "List"} view`}
              className={`w-9 h-8 grid place-items-center rounded-lg transition-colors ${
                viewMode === v ? "bg-primary/10 text-primary-ink" : "text-muted hover:text-ink"
              }`}
            >
              <Icon name={v} />
            </button>
          ))}
        </div>

        {/* Overflow menu: Delete All lives here */}
        <Menu
          className="ml-auto md:ml-0 shrink-0"
          trigger={(p) => <IconButton icon="more" label="More actions" variant="secondary" {...p} />}
        >
          <div className="md:hidden">
            <MenuLabel>Sort by</MenuLabel>
            {SORTS.map((s) => (
              <MenuItem key={s.value} checked={sortBy === s.value} onSelect={() => onSort(s.value)}>
                {s.label}
              </MenuItem>
            ))}
            <MenuSeparator />
            <MenuLabel>View</MenuLabel>
            <MenuItem icon="grid" checked={viewMode === "grid"} onSelect={() => onViewMode("grid")}>Grid view</MenuItem>
            <MenuItem icon="list" checked={viewMode === "list"} onSelect={() => onViewMode("list")}>List view</MenuItem>
            <MenuSeparator />
          </div>
          <MenuItem icon="trash" danger disabled={!canDeleteAll} onSelect={onDeleteAll}>
            Delete all notes…
          </MenuItem>
        </Menu>
      </header>

      {/* Phones: floating "New note" (the sidebar button is inside the drawer) */}
      <button
        type="button"
        onClick={onAdd}
        aria-label="New note"
        className="md:hidden fixed bottom-5 right-5 z-30 w-14 h-14 rounded-2xl bg-primary hover:bg-primary-hover text-white shadow-hover grid place-items-center transition-colors active:translate-y-px"
      >
        <Icon name="plus" size={22} />
      </button>
    </>
  );
}
