import Icon from "./Icon";

const VARIANTS = {
  ghost: "text-muted hover:bg-border/60 hover:text-ink",
  secondary: "bg-surface text-ink border border-border hover:bg-bg",
  danger: "text-muted hover:bg-danger/10 hover:text-danger",
  primary: "bg-primary text-white hover:bg-primary-hover",
};

const SIZES = { sm: "w-8 h-8", md: "w-10 h-10" };

// `label` is required: it becomes the accessible name and the tooltip.
export default function IconButton({
  icon,
  label,
  variant = "ghost",
  size = "md",
  pressed,
  filled = false,
  className = "",
  type = "button",
  ref,
  ...rest
}) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      className={`inline-flex items-center justify-center rounded-control transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      <Icon name={icon} filled={filled} />
    </button>
  );
}
