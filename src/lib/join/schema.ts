// Tipos del formulario "Únete". Las preguntas concretas viven en un esquema aparte (demo-schema.ts hasta que P-06 se acuerde).
export type Option = { value: string; label: string };
export type Answers = Record<string, string | string[]>;

type FieldBase = {
  /** Estable: se usa como clave de respuesta e id del control. */
  id: string;
  label: string;
  help?: string;
  required?: boolean;
  /** Solo aplica (se muestra, valida y envía) si otra respuesta tiene este valor. */
  visibleIf?: { field: string; equals: string };
  messages?: { required?: string; format?: string };
};
type TextLike = FieldBase & { placeholder?: string; autoComplete?: string; inputMode?: "text" | "email" | "tel" | "numeric"; maxLength?: number };
export type TextField = TextLike & { type: "text" | "email" | "tel" | "textarea" };
export type Field =
  | (TextLike & { type: "text" | "email" | "tel" | "textarea" })
  | (FieldBase & { type: "select"; options: Option[]; placeholder?: string })
  | (FieldBase & { type: "radio" | "checkbox"; options: Option[] });

/** Regla de grupo: al menos uno de los campos con valor (p. ej. correo o teléfono). */
export type FieldGroup = { id: string; fields: string[]; help: string; message: string };

export type Step =
  | { id: string; kind: "fields"; title: string; description?: string; fields: Field[]; groups?: FieldGroup[] }
  | { id: string; kind: "review"; title: string; description?: string };

export type PrivacyNotice = {
  title: string;
  paragraphs: string[];
  /** Aviso completo; sin él solo se muestra el resumen. */
  href?: string;
  /** Texto provisional de demostración, no el aviso legal definitivo. */
  provisional?: boolean;
};

export type FormSchema = { id: string; version: string; steps: Step[]; privacy: PrivacyNotice; provisional?: boolean };
