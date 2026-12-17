import { useId } from "react";
import Icon from "./Icon";
import { Field, controlClass } from "./Input";

export default function Select({ label, hint, error, className = "", id, children, ...rest }) {
  const auto = useId();
  const selectId = id || auto;
  return (
    <Field label={label} htmlFor={selectId} hint={hint} error={error}>
      <div className="relative">
        <select
          id={selectId}
          className={`${controlClass} appearance-none pr-9 font-medium ${className}`}
          {...rest}
        >
          {children}
        </select>
        <Icon name="chevronDown" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
      </div>
    </Field>
  );
}
