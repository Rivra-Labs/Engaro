"use client";

import { ChevronDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Field, TextField } from "@/lib/join/schema";

type FieldRendererProps = {
  field: Field;
  value: string | string[] | undefined;
  error?: string;
  /** Ids extra para aria-describedby (p. ej. ayuda y error del grupo de contacto). */
  describedBy?: string[];
  onChange: (value: string | string[]) => void;
  onBlur: () => void;
};

const control =
  "w-full border bg-(--color-surface) text-base leading-6 text-(--color-text) placeholder:text-(--color-text-muted) placeholder:opacity-100";
const border = (invalid: boolean) => (invalid ? "border-(--color-error)" : "border-(--color-control-border)");
export const fieldDomId = (id: string) => `campo-${id}`;

/** Un renderizador por tipo de campo; todo el contenido llega del esquema. */
export function FieldRenderer({ field: f, value, error, describedBy = [], onChange, onBlur }: FieldRendererProps) {
  const id = fieldDomId(f.id);
  const helpId = f.help ? `${id}-ayuda` : undefined;
  const errId = error ? `${id}-error` : undefined;
  const describe = [helpId, errId, ...describedBy].filter(Boolean).join(" ") || undefined;
  const aria = { "aria-invalid": error ? true : undefined, "aria-describedby": describe };
  const mark = <span className="font-normal text-(--color-text-muted)"> {f.required ? "(obligatorio)" : "(opcional)"}</span>;
  const extras = (
    <>
      {f.help && (
        <p id={helpId} className="text-[13px] leading-5 text-(--color-text-muted)">
          {f.help}
        </p>
      )}
      {error && (
        <p id={errId} className="text-[13px] leading-5 font-medium text-(--color-error)">
          Error: {error}
        </p>
      )}
    </>
  );

  if (f.type === "radio" || f.type === "checkbox") {
    const selected = f.type === "checkbox" ? (Array.isArray(value) ? value : []) : value;
    return (
      <fieldset className="flex min-w-0 flex-col gap-2.5" {...aria} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && onBlur()}>
        <legend className="mb-1 text-sm leading-5 font-medium text-(--color-text)">
          {f.label}
          {mark}
        </legend>
        {f.options.map((o) => {
          const checked = f.type === "checkbox" ? (selected as string[]).includes(o.value) : selected === o.value;
          return (
            <label
              key={o.value}
              className={cn(
                // Toda la fila es el label; el control nativo sigue visible (la marca indica la selección, no solo el color).
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-[10px] border px-4 py-3 text-base text-(--color-text) transition-colors duration-150 motion-reduce:transition-none",
                checked ? "border-(--color-primary) bg-(--color-highlight) font-medium" : "border-(--color-control-border) bg-(--color-surface) hover:bg-(--color-highlight)",
              )}
            >
              <input
                type={f.type}
                name={f.id}
                value={o.value}
                checked={checked}
                onChange={() =>
                  onChange(
                    f.type === "checkbox"
                      ? checked
                        ? (selected as string[]).filter((v) => v !== o.value)
                        : [...(selected as string[]), o.value]
                      : o.value,
                  )
                }
                className="size-5 shrink-0 accent-(--color-primary)"
              />
              {o.label}
            </label>
          );
        })}
        {extras}
      </fieldset>
    );
  }

  const text = typeof value === "string" ? value : "";
  const label = (
    <label htmlFor={id} className="text-sm leading-5 font-medium text-(--color-text)">
      {f.label}
      {mark}
    </label>
  );

  if (f.type === "select") {
    return (
      <div className="flex flex-col gap-2">
        {label}
        <div className="relative">
          <select
            id={id}
            name={f.id}
            value={text}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            {...aria}
            className={cn(control, border(!!error), "min-w-0 h-12 appearance-none rounded-xl pr-11 pl-4", !text && "text-(--color-text-muted)")}
          >
            <option value="">{f.placeholder ?? "Selecciona una opción"}</option>
            {f.options.map((o) => (
              <option key={o.value} value={o.value} className="text-(--color-text)">
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-(--color-text-muted)" />
        </div>
        {extras}
      </div>
    );
  }

  const t = f as TextField;
  const common = {
    id,
    name: f.id,
    value: text,
    placeholder: t.placeholder,
    autoComplete: t.autoComplete,
    inputMode: t.inputMode,
    maxLength: t.maxLength,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
    onBlur,
    ...aria,
  };
  return (
    <div className="flex flex-col gap-2">
      {label}
      {f.type === "textarea" ? (
        <textarea {...common} rows={4} className={cn(control, border(!!error), "block min-h-28 resize-y rounded-[20px] px-4 py-3")} />
      ) : (
        <input {...common} type={f.type} className={cn(control, border(!!error), "min-w-0 h-12 rounded-xl px-4")} />
      )}
      {extras}
    </div>
  );
}
