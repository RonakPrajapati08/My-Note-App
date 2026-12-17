import { tagHue } from "../../utils/tags";

// Soft tint of the tag's own colour (settings.tags). Unknown tags are neutral.
// Colours switch with the theme through CSS (see .tag-chip in index.css).
export default function TagChip({ name, tagMap, size = "sm", onRemove, className = "" }) {
  const hue = tagHue(tagMap, name);
  return (
    <span
      style={hue === null ? undefined : { "--h": hue }}
      className={`tag-chip ${hue === null ? "tag-chip--neutral" : ""} inline-flex items-center gap-1.5 border rounded-full font-semibold max-w-full ${
        size === "sm" ? "text-xs h-6 px-2.5" : "text-sm h-7 px-3"
      } ${className}`}
    >
      <span className="tag-dot w-1.5 h-1.5 rounded-full shrink-0" />
      <span className="truncate">{name}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove tag ${name}`}
          className="-mr-1 ml-0.5 w-4 h-4 grid place-items-center rounded-full hover:bg-black/10 dark:hover:bg-white/10"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
}
