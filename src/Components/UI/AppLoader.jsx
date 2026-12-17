import Icon from "./Icon";
import Button from "./Button";

// ─── AppLoader (full-screen, while auth is being determined) ──────────────────
export function AppLoader() {
  return (
    <div className="min-h-screen grid place-items-center bg-bg" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-14 h-14 rounded-modal bg-primary grid place-items-center text-white shadow-hover">
            <Icon name="note" size={26} />
          </div>
          <span className="absolute -inset-2 rounded-[22px] border-2 border-primary/25 border-t-primary animate-spin" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold tracking-tight">Noteflow</h2>
          <p className="text-sm text-muted mt-0.5">Loading your workspace…</p>
        </div>
      </div>
    </div>
  );
}

// ─── Skeletons ────────────────────────────────────────────────────────────────
const bar = "bg-border/70 rounded-full";

export function SkeletonCard() {
  return (
    <div className="h-[220px] p-5 rounded-card border border-border bg-surface animate-pulse" aria-hidden="true">
      <div className={`h-4 w-3/4 mb-4 ${bar}`} />
      <div className={`h-3 w-full mb-2.5 ${bar}`} />
      <div className={`h-3 w-5/6 mb-2.5 ${bar}`} />
      <div className={`h-3 w-2/3 ${bar}`} />
      <div className="flex gap-2 mt-[52px]">
        <div className={`h-6 w-16 ${bar}`} />
        <div className={`h-6 w-16 ${bar}`} />
      </div>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="h-[72px] px-4 rounded-card border border-border bg-surface flex items-center gap-4 animate-pulse" aria-hidden="true">
      <div className={`w-1 h-10 ${bar}`} />
      <div className="flex-1">
        <div className={`h-4 w-1/3 mb-2.5 ${bar}`} />
        <div className={`h-3 w-2/3 ${bar}`} />
      </div>
      <div className={`hidden md:block h-6 w-32 ${bar}`} />
      <div className={`hidden md:block h-3 w-16 ${bar}`} />
    </div>
  );
}

// ─── Empty states (one clear action each) ─────────────────────────────────────
const EMPTY = {
  all: { icon: "note", title: "No notes yet", body: "Capture ideas, tasks and everything in between. Your first note takes a few seconds.", action: "Create your first note" },
  favorites: { icon: "star", title: "No favorites yet", body: "Star a note and it will be pinned here for quick access.", action: "Show all notes" },
  archived: { icon: "archive", title: "Nothing archived", body: "Archived notes are kept out of the way here. You can bring them back any time.", action: "Show all notes" },
  filtered: { icon: "search", title: "No matching notes", body: "Nothing matches your search or tag filter. Try different words or clear the filters.", action: "Clear search and filters" },
};

export function EmptyState({ variant = "all", onAction }) {
  const c = EMPTY[variant] || EMPTY.all;
  return (
    <div className="flex flex-col items-center text-center py-20 px-6 rounded-modal border border-dashed border-border bg-surface/60">
      <div className="w-14 h-14 rounded-card bg-primary/10 text-primary-ink grid place-items-center mb-5">
        <Icon name={c.icon} size={26} />
      </div>
      <h2 className="text-xl font-semibold">{c.title}</h2>
      <p className="text-sm text-muted max-w-sm mt-1.5 mb-6">{c.body}</p>
      <Button icon={variant === "all" ? "plus" : undefined} onClick={onAction}>{c.action}</Button>
    </div>
  );
}

// ─── Error state with Retry ───────────────────────────────────────────────────
export function ErrorState({ onRetry }) {
  return (
    <div role="alert" className="flex flex-col items-center text-center py-20 px-6 rounded-modal border border-danger/30 bg-danger/5">
      <div className="w-14 h-14 rounded-card bg-danger/10 text-danger grid place-items-center mb-5">
        <Icon name="alert" size={26} />
      </div>
      <h2 className="text-xl font-semibold">Couldn’t load your notes</h2>
      <p className="text-sm text-muted max-w-sm mt-1.5 mb-6">
        Check your internet connection and try again. Your notes are safe.
      </p>
      <Button variant="secondary" onClick={onRetry}>Retry</Button>
    </div>
  );
}

export default AppLoader;
