"use client";

import { Fragment, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ChevronDownIcon, MailIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { validateContact, type ContactData } from "@/lib/contact";

type ContactFormProps = {
  titleLines: string[];
  description: string;
  levels: string[];
  termsHref?: string;
  privacyHref?: string;
  /** Sin callback no hay a dónde enviar: se informa un error y se conservan los datos. */
  onSubmit?: (data: ContactData) => Promise<void>;
};

const EMPTY: ContactData = { firstName: "", lastName: "", email: "", level: "", message: "" };

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";
const control =
  "min-w-0 w-full border bg-(--color-surface) text-base leading-6 text-(--color-text) placeholder:text-(--color-text-muted) placeholder:opacity-100";
const border = (invalid: boolean) => (invalid ? "border-(--color-error)" : "border-(--color-control-border)");

/** Sección de contacto: en móvil una columna; en lg el texto a la izquierda y el formulario a la derecha. */
export function ContactForm({ titleLines, description, levels, termsHref, privacyHref, onSubmit }: ContactFormProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [data, setData] = useState<ContactData>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactData, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "ok" | "error"; text?: string }>({ kind: "idle" });

  const errors = validateContact(data);
  const shown = (k: keyof ContactData) => ((submitted || touched[k]) && errors[k]) || undefined;
  const set = (k: keyof ContactData) => (e: { target: { value: string } }) => setData((d) => ({ ...d, [k]: e.target.value }));
  const blur = (k: keyof ContactData) => () => setTouched((t) => ({ ...t, [k]: true }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const first = (Object.keys(errors) as (keyof ContactData)[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      if (!onSubmit) throw new Error("El envío aún no está disponible. Tus datos siguen aquí.");
      await onSubmit({ ...data, email: data.email.trim() });
      setStatus({ kind: "ok", text: "¡Gracias! Recibimos tu mensaje y te responderemos pronto." });
      setData(EMPTY);
      setTouched({});
      setSubmitted(false);
    } catch (err) {
      setStatus({ kind: "error", text: err instanceof Error ? err.message : "No pudimos enviar tu mensaje. Inténtalo de nuevo." });
    }
  }

  const sending = status.kind === "sending";

  return (
    <section id="contacto" aria-labelledby={`${id}-t`} className={`scroll-mt-28 border-t border-(--color-border) bg-(--color-background) px-5 py-10 md:px-8 md:py-16 ${font}`}>
      <div className="mx-auto w-full max-w-[1136px] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-12">
        <div>
        <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-(--color-link) uppercase">Hablemos</p>
        <h2
          id={`${id}-t`}
          className={`text-3xl leading-[1.1] font-medium tracking-[-0.025em] text-balance text-(--color-text) md:text-4xl ${font}`}
        >
          {titleLines.map((line, i) => (
            <Fragment key={line}>
              <span className="lg:block">{line}</span>
              {i < titleLines.length - 1 && " "}
            </Fragment>
          ))}
        </h2>
        <p className="mt-4 max-w-[540px] text-base leading-relaxed text-(--color-text-muted)">{description}</p>
        </div>

        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          className="mt-6 flex w-full min-w-0 flex-col gap-5 rounded-2xl lg:mt-0 border border-(--color-border) bg-(--color-surface) p-4 sm:p-6 lg:p-8"
        >
          {!onSubmit && <p className="rounded-xl bg-(--color-highlight) px-3 py-3 text-sm leading-relaxed text-(--color-text-muted)">Formulario de demostración. El envío aún no está disponible.</p>}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
            <Field id={`${id}-firstName`} label="Nombre" error={shown("firstName")}>
              {(p) => (
                <input {...p} name="firstName" type="text" autoComplete="given-name" placeholder="Ana" required value={data.firstName} onChange={set("firstName")} onBlur={blur("firstName")} className={cn(control, border(!!shown("firstName")), "h-12 rounded-xl px-4")} />
              )}
            </Field>
            <Field id={`${id}-lastName`} label="Apellidos" optional>
              {(p) => (
                <input {...p} name="lastName" type="text" autoComplete="family-name" placeholder="García" value={data.lastName} onChange={set("lastName")} className={cn(control, border(false), "h-12 rounded-xl px-4")} />
              )}
            </Field>
          </div>

          <Field id={`${id}-email`} label="Correo electrónico" error={shown("email")}>
            {(p) => (
              <div className="relative">
                <input {...p} name="email" type="email" inputMode="email" autoComplete="email" placeholder="ana@ejemplo.com" required value={data.email} onChange={set("email")} onBlur={blur("email")} className={cn(control, border(!!shown("email")), "h-12 rounded-xl pr-11 pl-4")} />
                <MailIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-(--color-text-muted)" />
              </div>
            )}
          </Field>

          <Field id={`${id}-level`} label="Tu experiencia corriendo" error={shown("level")}>
            {(p) => (
              <div className="relative">
                <select
                  {...p}
                  name="level"
                  required
                  value={data.level}
                  onChange={set("level")}
                  onBlur={blur("level")}
                  className={cn(control, border(!!shown("level")), "h-12 appearance-none rounded-xl pr-11 pl-4", !data.level && "text-(--color-text-muted)")}
                >
                  <option value="" disabled>
                    Selecciona tu nivel
                  </option>
                  {levels.map((l) => (
                    <option key={l} value={l} className="text-(--color-text)">
                      {l}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-(--color-text-muted)" />
              </div>
            )}
          </Field>

          <Field id={`${id}-message`} label="Mensaje" error={shown("message")}>
            {(p) => (
              <textarea {...p} name="message" rows={4} required placeholder="Cuéntanos qué buscas y qué te gustaría saber del club." value={data.message} onChange={set("message")} onBlur={blur("message")} className={cn(control, border(!!shown("message")), "block min-h-[106px] resize-y rounded-[20px] px-4 py-3")} />
            )}
          </Field>

          <div className="flex flex-col items-center pt-2">
            <button
              type="submit"
              disabled={sending}
              className="min-h-12 w-full rounded-full bg-(--color-primary-hover) px-6 py-3 text-base font-semibold text-(--color-on-primary) transition-colors duration-150 hover:bg-(--color-primary-active) active:bg-(--color-primary-active) disabled:cursor-wait disabled:bg-(--color-primary-active) motion-reduce:transition-none"
            >
              {sending ? "Enviando…" : "Enviar mensaje"}
            </button>
            <p role="status" aria-live="polite" className={cn("text-center text-sm empty:hidden", status.kind === "ok" ? "mt-3 text-(--color-success)" : "mt-3 text-(--color-error)")}>
              {status.kind === "ok" || status.kind === "error" ? status.text : ""}
            </p>
            <p className="mt-3 text-center text-[13px] leading-[21px] text-(--color-text-muted)">
              Al enviar, aceptas nuestros <TextLink href={termsHref}>términos</TextLink> y <TextLink href={privacyHref}>política de privacidad</TextLink>.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

type ControlProps = { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string; "aria-required"?: boolean };

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: (p: ControlProps) => ReactNode }) {
  const errId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm leading-5 font-medium text-(--color-text)">
        {label}
        {optional && <span className="font-normal text-(--color-text-muted)"> (opcional)</span>}
      </label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? errId : undefined, "aria-required": optional ? undefined : true })}
      {error && (
        <p id={errId} className="text-[13px] leading-5 text-(--color-error)">
          {error}
        </p>
      )}
    </div>
  );
}

function TextLink({ href, children }: { href?: string; children: ReactNode }) {
  // Sin destino configurado se muestra como texto, nunca como enlace vacío.
  if (!href) return <>{children}</>;
  return (
    <a href={href} className="text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)">
      {children}
    </a>
  );
}
