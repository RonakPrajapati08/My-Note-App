import Icon from "../UI/Icon";
import IconButton from "../UI/IconButton";
import TagChip from "../UI/TagChip";
import { noteBg, noteStrip } from "../../utils/noteColors";
import { formatNoteDate, plainPreview } from "../../utils/text";

const MAX_CHIPS = 2;

// `max` is lowered to 1 when the date is long ("Jun 14, 2025") so chips are not squeezed.
function Tags({ tags = [], tagMap, max = MAX_CHIPS }) {
  const shown = tags.slice(0, max);
  const extra = tags.length - shown.length;
  return (
    <div className="flex items-center gap-1.5 min-w-0 overflow-hidden">
      {shown.map((t) => (
        <TagChip key={t} name={t} tagMap={tagMap} className="min-w-0 max-w-[104px]" />
      ))}
      {extra > 0 && (
        <span className="text-xs font-semibold text-muted shrink-0" title={tags.slice(max).join(", ")}>
          +{extra}
        </span>
      )}
    </div>
  );
}

export default function NoteCard({ note, onDelete, onEdit, onFavorite, onArchive, listView, tagMap }) {
  const title = note.title?.trim();
  const preview = plainPreview(note.text);
  const date = formatNoteDate(note.createdAt);

  const actions = (
    <div className="relative z-10 flex items-center gap-0.5 shrink-0">
      <div className="card-action flex items-center gap-0.5">
        <IconButton
          size="sm"
          icon="archive"
          label={note.archived ? "Unarchive note" : "Archive note"}
          onClick={() => onArchive(note.id, note.archived)}
        />
        <IconButton size="sm" variant="danger" icon="trash" label="Delete note" onClick={() => onDelete(note.id)} />
      </div>
      <IconButton
        size="sm"
        icon="star"
        filled={!!note.favorite}
        pressed={!!note.favorite}
        label={note.favorite ? "Remove from favorites" : "Add to favorites"}
        onClick={() => onFavorite(note.id, note.favorite)}
        className={note.favorite ? "!text-[#B45309] dark:!text-[#FBBF24]" : "card-action"}
      />
    </div>
  );

  const openButton = (
    <button
      type="button"
      onClick={() => onEdit(note)}
      className={`note-card__open text-left font-semibold text-ink ${
        listView ? "block w-full truncate text-base" : "line-clamp-2 text-base leading-snug"
      }`}
    >
      {title || <span className="text-muted font-medium">Untitled</span>}
    </button>
  );

  const previewEl = preview ? (
    <p className={`text-sm leading-[1.6] text-muted ${listView ? "truncate" : "line-clamp-4"}`}>{preview}</p>
  ) : (
    <p className="text-sm text-muted/80">No content yet</p>
  );

  if (listView) {
    return (
      <article
        style={{ backgroundColor: noteBg(note.color) }}
        className="note-card relative grid items-center gap-x-4 px-4 min-h-[72px] py-2 rounded-card border border-border shadow-rest grid-cols-[4px_minmax(0,1fr)_auto] md:grid-cols-[4px_minmax(0,1fr)_220px_96px_104px]"
      >
        <span className="w-1 self-stretch my-1 rounded-full" style={{ backgroundColor: noteStrip(note.color) }} aria-hidden="true" />
        <div className="min-w-0">
          {openButton}
          {previewEl}
          {/* phones: tags and date stack under the title */}
          <div className="md:hidden flex items-center gap-2 mt-1.5 min-w-0">
            <Tags tags={note.tags} tagMap={tagMap} max={1} />
            <span className="text-xs font-medium text-muted whitespace-nowrap ml-auto">{date}</span>
          </div>
        </div>
        <div className="hidden md:block min-w-0">
          <Tags tags={note.tags} tagMap={tagMap} />
        </div>
        <span className="hidden md:block text-xs font-medium text-muted text-right whitespace-nowrap">{date}</span>
        <div className="flex justify-end">{actions}</div>
      </article>
    );
  }

  return (
    <article
      style={{ backgroundColor: noteBg(note.color) }}
      className="note-card relative flex flex-col h-[220px] p-5 rounded-card border border-border shadow-rest"
    >
      <div className="absolute top-2.5 right-2.5 z-10">{actions}</div>

      <div className="flex-1 min-h-0 overflow-hidden pr-7">
        <div className="mb-1.5">{openButton}</div>
        {previewEl}
      </div>

      <div className="flex items-center justify-between gap-3 pt-3 min-h-[36px] shrink-0">
        <Tags tags={note.tags} tagMap={tagMap} max={date.includes(",") ? 1 : MAX_CHIPS} />
        <span className="text-xs font-medium text-muted whitespace-nowrap">{date}</span>
      </div>
    </article>
  );
}
