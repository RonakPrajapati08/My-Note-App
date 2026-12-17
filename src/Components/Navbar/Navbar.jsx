const Icon = ({ d, size = 18, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const ICONS = {
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  close: "M6 18L18 6M6 6l12 12",
  grid: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z",
  list: "M4 6h16M4 12h16M4 18h16",
  sun: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z",
  moon: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z",
  plus: "M12 4v16m8-8H4",
  tag: "M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7h.01",
};

export default function Navbar({
  search,
  onSearch,
  viewMode,
  onViewMode,
  sortBy,
  onSort,
  onAdd,
  dark,
  onDark,
  sidebarCollapsed,
  onOpenTagForm,
}) {
  const shell = dark
    ? "bg-slate-900/80 border-slate-800"
    : "bg-white/80 border-slate-200";

  const field = dark
    ? "bg-slate-800/80 border-slate-700 text-slate-100 focus-within:border-brand-400 focus-within:ring-brand-500/30"
    : "bg-slate-100/80 border-transparent text-slate-800 focus-within:bg-white focus-within:border-brand-500 focus-within:ring-brand-500/20";

  const ghostBtn = dark
    ? "text-slate-300 hover:bg-slate-800 hover:text-white"
    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900";

  return (
    <>
      <header
        className={`fixed top-0 right-0 h-16 z-30 flex items-center gap-2 md:gap-3 px-3 md:px-6 border-b backdrop-blur-xl transition-all duration-300 ${shell}`}
        style={{ left: sidebarCollapsed ? "68px" : "240px" }}
      >
        {/* Search */}
        <label
          className={`flex-1 max-w-xl flex items-center gap-2.5 h-10 px-3.5 rounded-xl border text-sm ring-0 focus-within:ring-4 transition-all ${field}`}
        >
          <Icon d={ICONS.search} size={16} className="text-slate-400 shrink-0" />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search notes, tags…"
            aria-label="Search notes"
            className="flex-1 bg-transparent outline-none text-sm font-medium placeholder:text-slate-400 placeholder:font-normal min-w-0"
          />
          {search && (
            <button
              onClick={() => onSearch("")}
              aria-label="Clear search"
              className="text-slate-400 hover:text-slate-600 p-0.5 rounded"
            >
              <Icon d={ICONS.close} size={14} />
            </button>
          )}
        </label>

        <div className="flex-1 hidden md:block" />

        {/* Sort + view */}
        <div className="hidden md:flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => onSort(e.target.value)}
            aria-label="Sort notes"
            className={`h-10 text-[13px] font-semibold px-3 rounded-xl border outline-none cursor-pointer transition-colors focus:ring-4 focus:ring-brand-500/20 ${
              dark
                ? "bg-slate-800 border-slate-700 text-slate-200"
                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="title">Title A–Z</option>
          </select>

          <div
            className={`flex h-10 items-center rounded-xl border p-1 ${
              dark ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"
            }`}
            role="group"
            aria-label="View mode"
          >
            {["grid", "list"].map((v) => (
              <button
                key={v}
                onClick={() => onViewMode(v)}
                aria-pressed={viewMode === v}
                aria-label={`${v} view`}
                className={`h-8 w-8 grid place-items-center rounded-lg transition-all ${
                  viewMode === v
                    ? "bg-brand-600 text-white shadow-sm"
                    : dark
                      ? "text-slate-400 hover:text-white"
                      : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <Icon d={ICONS[v]} size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <button
          onClick={onDark}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          title={dark ? "Light mode" : "Dark mode"}
          className={`h-10 w-10 grid place-items-center rounded-xl transition-colors ${ghostBtn} ${
            dark ? "text-amber-300" : ""
          }`}
        >
          <Icon d={dark ? ICONS.sun : ICONS.moon} />
        </button>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={onOpenTagForm}
            className={`h-10 inline-flex items-center gap-2 px-4 text-sm font-semibold rounded-xl border transition-colors ${
              dark
                ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300"
            }`}
          >
            <Icon d={ICONS.tag} size={16} />
            Manage tags
          </button>
          <button
            onClick={onAdd}
            className="h-10 inline-flex items-center gap-2 px-4 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl shadow-sm shadow-brand-600/30 transition-all active:scale-[0.98] shrink-0"
          >
            <Icon d={ICONS.plus} size={16} />
            New note
          </button>
        </div>
      </header>

      {/* Mobile floating action button */}
      <button
        onClick={onAdd}
        aria-label="Create new note"
        className="fixed bottom-6 right-5 lg:hidden z-20 w-14 h-14 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white shadow-pop shadow-brand-600/40 grid place-items-center transition-transform active:scale-95"
      >
        <Icon d={ICONS.plus} size={22} />
      </button>
    </>
  );
}
