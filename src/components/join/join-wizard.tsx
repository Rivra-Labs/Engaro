"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRightIcon, CheckIcon, InfoIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FieldRenderer, fieldDomId } from "@/components/join/field-renderer";
import { firstError, isVisible, payload, validateField, validateStep, visibleFields } from "@/lib/join/validate";
import { createDemoAdapter, type SubmitAdapter } from "@/lib/join/submit";
import type { Answers, Field, FormSchema } from "@/lib/join/schema";

type JoinWizardProps = {
  schema: FormSchema;
  title: string;
  description?: string;
  /** Sin adaptador se usa la demo: no envía nada. `?demo=error` en la URL prueba el camino de error. */
  submit?: SubmitAdapter;
  /** Ancla del CTA de la cabecera. */
  anchorId?: string;
};

type Status = "idle" | "sending" | "done" | "error";

const font = "[font-family:ui-sans-serif,system-ui,sans-serif]";
const demoSubmit = createDemoAdapter({
  result: () => (new URLSearchParams(window.location.search).get("demo") === "error" ? "error" : "success"),
});
const primaryBtn =
  "inline-flex min-h-12 min-w-0 flex-1 items-center justify-center gap-3 rounded-full bg-(--color-primary-hover) px-5 py-3 text-base font-semibold text-(--color-on-primary) transition-colors duration-150 hover:bg-(--color-primary-active) active:bg-(--color-primary-active) disabled:cursor-wait disabled:bg-(--color-primary-active) motion-reduce:transition-none sm:flex-none sm:min-w-40";
const secondaryBtn =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-(--color-control-border) bg-(--color-surface) px-5 py-3 text-base font-medium text-(--color-text) transition-colors duration-150 hover:bg-(--color-highlight) disabled:cursor-wait motion-reduce:transition-none";
const textBtn = "min-h-11 text-sm font-medium text-(--color-link) underline underline-offset-[0.2em] hover:text-(--color-link-hover)";

/** Prueba breve por pasos construida desde el esquema. Las respuestas viven solo en memoria durante la visita. */
export function JoinWizard({ schema, title, description, submit = demoSubmit, anchorId = "solicitud" }: JoinWizardProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [touched, setTouched] = useState<Set<string>>(() => new Set());
  const [attempted, setAttempted] = useState<Set<string>>(() => new Set());
  const [status, setStatus] = useState<Status>("idle");
  // Qué enfocar después del próximo render: encabezado del paso, un campo o la confirmación.
  const focusTarget = useRef<string | null>(null);
  const setFocusTarget = (id: string) => (focusTarget.current = id);
  const root = useRef<HTMLDivElement>(null);

  const isDemo = submit === demoSubmit;
  const total = schema.steps.length;
  const current = schema.steps[step];
  const stepErrors = validateStep(current, answers);
  const wasAttempted = attempted.has(current.id);

  // Sin dependencias: corre tras cada render; solo actúa si quedó un foco pendiente.
  useEffect(() => {
    if (!focusTarget.current) return;
    root.current?.querySelector<HTMLElement>(`#${focusTarget.current}`)?.focus();
    focusTarget.current = null;
  });

  // Error de campo: al salir de él o tras intentar avanzar; una vez visible, se actualiza al corregir.
  const fieldError = (f: Field) => (touched.has(f.id) || wasAttempted ? stepErrors[f.id] : undefined);
  const set = (id: string, v: string | string[]) => setAnswers((a) => ({ ...a, [id]: v }));
  const touch = (id: string) => setTouched((t) => (t.has(id) ? t : new Set(t).add(id)));
  const goTo = (i: number) => {
    setStep(i);
    setFocusTarget("paso-titulo");
  };

  function next() {
    setAttempted((s) => new Set(s).add(current.id));
    if (Object.keys(stepErrors).length) {
      const first = firstError({ ...schema, steps: [current] }, answers).field;
      if (first) setFocusTarget(fieldDomId(first));
      return;
    }
    goTo(step + 1);
  }

  async function send() {
    if (status === "sending") return;
    const err = firstError(schema, answers);
    if (err.step >= 0) {
      setAttempted(new Set(schema.steps.map((s) => s.id)));
      setStep(err.step);
      setFocusTarget(err.field ? fieldDomId(err.field) : "paso-titulo");
      return;
    }
    setStatus("sending");
    try {
      await submit(payload(schema, answers));
      setStatus("done");
      setFocusTarget("demo-fin");
    } catch {
      setStatus("error");
    }
  }

  function restart() {
    setAnswers({});
    setTouched(new Set());
    setAttempted(new Set());
    setStatus("idle");
    goTo(0);
  }

  return (
    <section id={anchorId} aria-labelledby="solicitud-titulo" className={`min-w-0 scroll-mt-28 ${font}`}>
      <div ref={root} className="w-full min-w-0 rounded-3xl border border-(--color-border) border-t-4 border-t-(--color-primary) bg-(--color-surface) p-5 shadow-sm sm:p-7 lg:p-8">
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-(--color-link) uppercase">Tu próximo paso</p>
        <h2 id="solicitud-titulo" className={`text-2xl leading-tight font-medium tracking-[-0.02em] text-(--color-text) lg:text-3xl ${font}`}>
          {title}
        </h2>
        {description && <p className="mt-2 text-base leading-relaxed text-(--color-text-muted)">{description}</p>}
        {/* Un solo aviso, antes de empezar; no se repite en cada pregunta. */}
        {(isDemo || schema.provisional) && (
          <div className="mt-5 flex items-start gap-3 rounded-xl bg-(--color-highlight) px-4 py-3 text-(--color-text)">
            <InfoIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-(--color-link)" />
            <div>
            {isDemo && <p className="text-sm font-semibold">Esta es una demostración; no se enviarán tus datos.</p>}
            {schema.provisional && <p className="text-sm text-(--color-text-muted)">Las preguntas son provisionales hasta que el club las defina.</p>}
            </div>
          </div>
        )}

        {status === "done" ? (
          <div className="mt-6">
            <h3 id="demo-fin" tabIndex={-1} className={`text-xl font-medium tracking-normal text-(--color-text) ${font}`}>
              Demostración completada
            </h3>
            <p className="mt-4 rounded-[10px] border-2 border-(--color-info) px-4 py-3 text-base font-semibold text-(--color-info)">
              Esto es una demostración; tu solicitud no se envió
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                className={secondaryBtn}
                onClick={() => {
                  setStatus("idle");
                  goTo(total - 1);
                }}
              >
                Volver al resumen
              </button>
              <button type="button" className={textBtn} onClick={restart}>
                Empezar de nuevo
              </button>
            </div>
          </div>
        ) : (
          <form
            noValidate
            className="mt-6"
            aria-busy={status === "sending"}
            onSubmit={(e) => {
              e.preventDefault();
              if (current.kind === "review") send();
              else next();
            }}
          >
            <p aria-live="polite" className="text-sm font-medium text-(--color-text-muted)">
              Paso {step + 1} de {total}
            </p>
            <progress value={step + 1} max={total} aria-label={`Paso ${step + 1} de ${total}: ${current.title}`} className="mt-2 h-2 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-(--color-primary) [&::-webkit-progress-bar]:bg-(--color-highlight) [&::-webkit-progress-value]:bg-(--color-primary)" />
            <ol aria-label="Etapas de tu solicitud" className="mt-3 grid gap-2" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
              {schema.steps.map((s, i) => (
                <li key={s.id} aria-current={i === step ? "step" : undefined} className={cn("min-w-0 text-center text-xs leading-4", i === step ? "font-semibold text-(--color-link)" : "text-(--color-text-muted)")}>
                  <span className={cn("mx-auto mb-1 flex size-6 items-center justify-center rounded-full", i <= step ? "bg-(--color-highlight) text-(--color-link)" : "bg-(--color-background)")}>
                    {i < step ? <><CheckIcon aria-hidden className="size-3.5" /><span className="sr-only">Completado: </span></> : i + 1}
                  </span>
                  {s.title}
                </li>
              ))}
            </ol>
            <h3 id="paso-titulo" tabIndex={-1} className={`mt-5 text-xl font-medium tracking-normal text-(--color-text) ${font}`}>
              {current.title}
            </h3>
            {current.description && <p className="mt-1 text-sm leading-relaxed text-(--color-text-muted)">{current.description}</p>}

            {current.kind === "fields" ? (
              <div className="mt-5 flex flex-col gap-6">
                {visibleFields(current, answers).map((f) => {
                  const group = current.groups?.find((g) => g.fields.includes(f.id));
                  const groupError = group && wasAttempted ? stepErrors[group.id] : undefined;
                  const isLastOfGroup = group && group.fields.filter((id) => current.fields.some((x) => x.id === id && isVisible(x, answers))).at(-1) === f.id;
                  const groupIds = group ? [`grupo-${group.id}-ayuda`, ...(groupError ? [`grupo-${group.id}-error`] : [])] : [];
                  return (
                    <Fragment key={f.id}>
                      {group && group.fields[0] === f.id && (
                        <p id={`grupo-${group.id}-ayuda`} className="-mb-2 text-sm leading-5 text-(--color-text-muted)">
                          {group.help}
                        </p>
                      )}
                      <FieldRenderer
                        field={f}
                        value={answers[f.id]}
                        error={fieldError(f)}
                        describedBy={groupIds}
                        onChange={(v) => set(f.id, v)}
                        onBlur={() => touch(f.id)}
                      />
                      {isLastOfGroup && groupError && (
                        <p id={`grupo-${group.id}-error`} className="-mt-3 text-[13px] leading-5 font-medium text-(--color-error)">
                          Error: {groupError}
                        </p>
                      )}
                    </Fragment>
                  );
                })}
              </div>
            ) : (
              <Review schema={schema} answers={answers} onEdit={goTo} />
            )}

            {current.kind === "review" && (
              <aside aria-labelledby="privacidad-titulo" className="mt-6 rounded-xl bg-(--color-highlight) p-5">
                <h4 id="privacidad-titulo" className={`text-base font-medium tracking-normal text-(--color-text) ${font}`}>
                  {schema.privacy.title}
                </h4>
                {schema.privacy.paragraphs.map((p) => (
                  <p key={p} className={cn("mt-2 text-sm leading-relaxed text-(--color-text-muted)", schema.privacy.provisional && p === schema.privacy.paragraphs[0] && "font-medium text-(--color-info)")}>
                    {p}
                  </p>
                ))}
                {schema.privacy.href && (
                  <a href={schema.privacy.href} className={cn(textBtn, "mt-2 inline-flex items-center")}>
                    Leer el aviso de privacidad completo
                  </a>
                )}
              </aside>
            )}

            {status === "error" && (
              <p role="alert" className="mt-6 rounded-2xl border border-(--color-error) px-4 py-3 text-sm font-medium text-(--color-error)">
                No se pudo completar la demostración. Inténtalo de nuevo.
              </p>
            )}

            <div className="mt-7 flex items-center justify-between gap-3 border-t border-(--color-border) pt-5">
              {step > 0 ? (
                <button type="button" className={secondaryBtn} onClick={() => goTo(step - 1)} disabled={status === "sending"}>
                  Atrás
                </button>
              ) : (
                <span className="hidden sm:block" />
              )}
              <button type="submit" className={primaryBtn} disabled={status === "sending"}>
                {current.kind !== "review" ? "Continuar" : status === "sending" ? "Enviando…" : status === "error" ? "Reintentar" : "Enviar solicitud"}
                {current.kind !== "review" && <ArrowRightIcon aria-hidden className="size-4 shrink-0" />}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function Review({ schema, answers, onEdit }: { schema: FormSchema; answers: Answers; onEdit: (step: number) => void }) {
  const label = (f: Field, v: string | string[]) => {
    if ("options" in f) {
      const names = (Array.isArray(v) ? v : [v]).map((x) => f.options.find((o) => o.value === x)?.label ?? x);
      return names.join(", ");
    }
    return Array.isArray(v) ? v.join(", ") : v;
  };
  return (
    <div className="mt-6 flex flex-col gap-4">
      {schema.steps.map((s, i) =>
        s.kind === "fields" ? (
          <section key={s.id} aria-labelledby={`resumen-${s.id}`} className="rounded-2xl border border-(--color-border) p-4">
            <div className="flex items-center justify-between gap-3">
              <h4 id={`resumen-${s.id}`} className="text-sm font-medium text-(--color-text) [font-family:inherit]">
                {s.title}
              </h4>
              <button type="button" onClick={() => onEdit(i)} className={textBtn}>
                Editar<span className="sr-only"> {s.title.toLowerCase()}</span>
              </button>
            </div>
            <dl className="mt-2 flex flex-col gap-2">
              {visibleFields(s, answers).map((f) => {
                const v = answers[f.id];
                const has = Array.isArray(v) ? v.length > 0 : !!v?.trim();
                return (
                  <div key={f.id}>
                    <dt className="text-[13px] text-(--color-text-muted)">{f.label}</dt>
                    <dd className={cn("text-sm [overflow-wrap:anywhere]", has ? "text-(--color-text)" : "text-(--color-text-muted) italic")}>
                      {has ? label(f, v!) : "Sin respuesta"}
                      {has && validateField(f, answers) && <span className="font-medium text-(--color-error) not-italic"> · {validateField(f, answers)}</span>}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>
        ) : null,
      )}
    </div>
  );
}
