import { CircleAlert, TriangleAlert } from "lucide-react";
import type { FieldMessage } from "@/types/concrete";

interface NumberFieldProps {
  id: string;
  label: string;
  /** Short unit shown beside the field, e.g. "ft". */
  unit?: string;
  /** Spoken unit for screen readers, e.g. "feet". */
  unitLong?: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  message?: FieldMessage;
  integer?: boolean;
  placeholder?: string;
  optional?: boolean;
}

/**
 * Text input tuned for numbers. type="text" + inputMode keeps the numeric
 * keyboard on mobile while letting us show our own clear validation messages.
 */
export function NumberField({
  id,
  label,
  unit,
  unitLong,
  value,
  onChange,
  hint,
  message,
  integer = false,
  placeholder,
  optional = false,
}: NumberFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const msgId = message ? `${id}-msg` : undefined;
  const describedBy = [msgId, hintId].filter(Boolean).join(" ") || undefined;
  const isError = message?.type === "error";

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {/* Spaces live in plain text nodes so screen readers hear "Length in feet", not "Lengthin feet". */}
        {label}
        {unit && (
          <>
            {" "}
            <span aria-hidden="true" className="text-muted">
              ({unit})
            </span>
            <span className="sr-only">in {unitLong ?? unit}</span>
          </>
        )}
        {optional && (
          <>
            {" "}
            <span className="font-normal text-muted">(optional)</span>
          </>
        )}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          name={id}
          type="text"
          inputMode={integer ? "numeric" : "decimal"}
          autoComplete="off"
          spellCheck={false}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={isError || undefined}
          aria-describedby={describedBy}
          className={`block h-12 w-full rounded-xl border bg-white pl-3.5 text-base text-ink transition-colors placeholder:text-concrete hover:border-concrete focus:outline-none focus:ring-4 ${
            unit ? "pr-16" : "pr-3.5"
          } ${
            isError
              ? "border-red-600 focus:border-red-600 focus:ring-red-600/20"
              : "border-line focus:border-brand focus:ring-brand/15"
          }`}
        />
        {unit && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-1.5 right-1.5 flex items-center rounded-lg bg-cream px-2.5 text-sm font-medium text-muted"
          >
            {unit}
          </span>
        )}
      </div>
      {message && (
        <p
          id={msgId}
          className={`mt-1.5 flex items-start gap-1.5 text-sm ${isError ? "text-red-700" : "text-amber-800"}`}
        >
          {isError ? (
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          ) : (
            <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          )}
          <span>
            <span className="sr-only">{isError ? "Error: " : "Warning: "}</span>
            {message.text}
          </span>
        </p>
      )}
      {hint && (
        <p id={hintId} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
