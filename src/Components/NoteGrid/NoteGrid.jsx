import NoteCard from "../NoteCard/NoteCard";
import Icon from "../UI/Icon";
import Button from "../UI/Button";
import { SkeletonCard, SkeletonRow, EmptyState, ErrorState } from "../UI/AppLoader";

const GRID = "grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]";

function Heading({ icon, children, count }) {
  return (
    <h2 className="flex items-center gap-2 text-sm font-semibold text-muted mb-3">
      {icon && <Icon name={icon} size={16} />}
      {children}
      <span className="text-xs font-medium tabular-nums">{count}</span>
    </h2>
  );
}

function ListHeader() {
  return (
    <div className="hidden md:grid grid-cols-[4px_minmax(0,1fr)_220px_96px_104px] gap-x-4 px-4 pb-2 text-xs font-semibold text-muted" aria-hidden="true">
      <span />
      <span>Title</span>
      <span>Tags</span>
      <span className="text-right">Date</span>
      <span />
    </div>
  );
}

export default function NoteGrid({
  notes, loading, error, viewMode, tagMap,
  hasMore, remaining, onLoadMore, onRetry,
  onEdit, onDelete, onFavorite, onArchive,
  section, filtered, onAdd, onShowAll, onClearFilters,
  groupFavorites,
}) {
  const list = viewMode === "list";

  if (error) return <ErrorState onRetry={onRetry} />;

  if (loading) {
    return (
      <div className={list ? "grid gap-3" : GRID} role="status" aria-label="Loading notes">
        {[...Array(list ? 6 : 8)].map((_, i) => (list ? <SkeletonRow key={i} /> : <SkeletonCard key={i} />))}
      </div>
    );
  }

  if (notes.length === 0) {
    if (filtered) return <EmptyState variant="filtered" onAction={onClearFilters} />;
    if (section === "favorites") return <EmptyState variant="favorites" onAction={onShowAll} />;
    if (section === "archived") return <EmptyState variant="archived" onAction={onShowAll} />;
    return <EmptyState variant="all" onAction={onAdd} />;
  }

  const card = (note) => (
    <NoteCard
      key={note.id}
      note={note}
      tagMap={tagMap}
      listView={list}
      onEdit={onEdit}
      onDelete={onDelete}
      onFavorite={onFavorite}
      onArchive={onArchive}
    />
  );
  const grid = (items) => <div className={list ? "grid gap-3" : GRID}>{items.map(card)}</div>;

  // "Favorites" first, then "Others" (each note appears once). Only on All Notes.
  const favs = groupFavorites ? notes.filter((n) => n.favorite) : [];
  const others = groupFavorites ? notes.filter((n) => !n.favorite) : notes;

  return (
    <>
      {list && <ListHeader />}
      {favs.length > 0 ? (
        <div className="space-y-8">
          <section aria-label="Favorites">
            <Heading icon="star" count={favs.length}>Favorites</Heading>
            {grid(favs)}
          </section>
          {others.length > 0 && (
            <section aria-label="Other notes">
              <Heading count={others.length}>Others</Heading>
              {grid(others)}
            </section>
          )}
        </div>
      ) : (
        grid(others)
      )}

      {hasMore && (
        <div className="flex justify-center mt-8">
          <Button variant="secondary" size="lg" onClick={onLoadMore}>
            Load more ({remaining} remaining)
          </Button>
        </div>
      )}
    </>
  );
}
