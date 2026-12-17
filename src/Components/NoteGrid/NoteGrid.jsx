import NoteCard from "../NoteCard/NoteCard";
import {SkeletonCard, EmptyState} from "../UI/AppLoader";

export default function NoteGrid({
  notes, loading, viewMode, dark, tagMap,
  hasMore, remaining, onLoadMore,
  onEdit, onDelete, onFavorite, onArchive,
  onAdd,
}) {
  const gridClass = viewMode === "grid"
    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 md:gap-5"
    : "grid grid-cols-1 max-w-4xl gap-3";

  if (loading) {
    return (
      <div className={gridClass}>
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} dark={dark} />
        ))}
      </div>
    );
  }

  if (notes.length === 0) {
    return <EmptyState onAdd={onAdd} dark={dark} />;
  }

  return (
    <>
      <div className={gridClass}>
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onDelete={onDelete}
            onEdit={onEdit}
            onFavorite={onFavorite}
            onArchive={onArchive}
            listView={viewMode === "list"}
            dark={dark}
            tagMap={tagMap}
          />
        ))}
      </div>

      {/* Load More */}
      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={onLoadMore}
            className={`h-11 px-6 text-sm font-semibold rounded-xl border transition-all
              ${dark
                ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700 shadow-card"}`}
          >
            Load more ({remaining} remaining)
          </button>
        </div>
      )}
    </>
  );
}