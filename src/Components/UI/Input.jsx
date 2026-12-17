import { useId, useState } from "react";
import Icon from "./Icon";

export const controlClass =
  "w-full h-10 px-3 rounded-control bg-surface text-ink text-sm border border-border placeholder:text-muted/80 transition-colors duration-150 focus:outline-none focus:border-primary-ink focus:ring-2 focus:ring-primary-ink/25 disabled:opacity-60 disabled:cursor-not-allowed";

export function Field({ label, htmlFor, hint, error, children }) {
  return (
    <div>
      {label && (
        <label htmlFor={htmlFor} className="block text-sm font-semibold text-ink mb-1.5">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${htmlFor}-msg`} role="alert" className="text-xs text-danger mt-1.5">{error}</p>
      ) : hint ? (
        <p id={`${htmlFor}-msg`} className="text-xs text-muted mt-1.5">{hint}</p>
      ) : null}
    </div>
  );
}

// `icon`: leading icon name. `revealable`: password show/hide toggle.
export default function Input({
  label,
  hint,
  error,
  icon,
  revealable = false,
  type = "text",
  className = "",
  id,
  ref,
  ...rest
}) {
  const auto = useId();
  const inputId = id || auto;
  const [shown, setShown] = useState(false);
  const isPassword = type === "password" && revealable;

  return (
    <Field label={label} htmlFor={inputId} hint={hint} error={error}>
      <div className="relative">
        {icon && (
          <Icon name={icon} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
        )}
        <input
          ref={ref}
          id={inputId}
          type={isPassword && shown ? "text" : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${inputId}-msg` : undefined}
          className={`${controlClass} ${icon ? "pl-10" : ""} ${isPassword ? "pr-11" : ""} ${error ? "!border-danger focus:!ring-danger/25" : ""} ${className}`}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShown((s) => !s)}
            aria-label={shown ? "Hide password" : "Show password"}
            aria-pressed={shown}
            className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 grid place-items-center rounded-lg text-muted hover:text-ink hover:bg-border/60"
          >
            <Icon name={shown ? "eyeOff" : "eye"} />
          </button>
        )}
      </div>
    </Field>
  );
}
