import type { FormSchema } from "./schema.ts";

/**
 * Esquema PROVISIONAL de demostración. P-06 (preguntas, campos obligatorios y reglas de revisión) sigue abierta:
 * estas preguntas no son requisitos oficiales. Lo único fijado por RF-09 es: nombre y al menos un medio de contacto.
 */
export const joinSchemaDemo: FormSchema = {
  id: "unete",
  version: "demo-1",
  provisional: true,
  steps: [
    {
      id: "experiencia",
      kind: "fields",
      title: "Tu experiencia",
      description: "Nos ayuda a saber desde dónde empiezas.",
      fields: [
        {
          id: "experiencia",
          type: "radio",
          label: "¿Cuánto tiempo llevas corriendo?",
          options: [
            { value: "no-corro", label: "Todavía no corro" },
            { value: "menos-1", label: "Menos de un año" },
            { value: "1-3", label: "Entre uno y tres años" },
            { value: "mas-3", label: "Más de tres años" },
          ],
        },
        {
          id: "frecuencia",
          type: "select",
          label: "¿Con qué frecuencia corres ahora?",
          placeholder: "Selecciona una opción",
          options: [
            { value: "ninguna", label: "Por ahora no corro" },
            { value: "1", label: "Una vez por semana" },
            { value: "2-3", label: "Dos o tres veces por semana" },
            { value: "4+", label: "Cuatro o más veces por semana" },
          ],
        },
      ],
    },
    {
      id: "objetivos",
      kind: "fields",
      title: "Lo que buscas",
      description: "Puedes marcar varias opciones.",
      fields: [
        {
          id: "objetivos",
          type: "checkbox",
          label: "¿Qué te gustaría encontrar en el club?",
          options: [
            { value: "acompanado", label: "Empezar a correr acompañado" },
            { value: "marcas", label: "Mejorar mis marcas" },
            { value: "carrera", label: "Prepararme para una carrera" },
            { value: "comunidad", label: "Conocer gente que corre" },
          ],
        },
        { id: "comentarios", type: "textarea", label: "¿Algo más que quieras contarnos?", placeholder: "Por ejemplo: me gustaría correr mi primer 10 km.", maxLength: 600 },
      ],
    },
    {
      id: "contacto",
      kind: "fields",
      title: "Cómo contactarte",
      fields: [
        { id: "nombre", type: "text", label: "Nombre", required: true, autoComplete: "name", placeholder: "Ana García", messages: { required: "Escribe tu nombre." } },
        { id: "correo", type: "email", label: "Correo electrónico", autoComplete: "email", inputMode: "email", placeholder: "ana@ejemplo.com" },
        { id: "telefono", type: "tel", label: "Teléfono", autoComplete: "tel", inputMode: "tel", placeholder: "999 123 4567" },
      ],
      groups: [
        {
          id: "medio-contacto",
          fields: ["correo", "telefono"],
          help: "Indica al menos un medio de contacto: correo electrónico o teléfono.",
          message: "Escribe un correo electrónico o un teléfono para poder contactarte.",
        },
      ],
    },
    { id: "revision", kind: "review", title: "Revisión y privacidad", description: "Revisa tus respuestas antes de enviar." },
  ],
  privacy: {
    title: "Aviso de privacidad (provisional)",
    provisional: true,
    paragraphs: [
      "Texto provisional de demostración: el aviso definitivo se acordará con el club (P-09).",
      "Usaremos tus datos de contacto y tus respuestas solo para responder a tu solicitud de ingreso al club.",
    ],
  },
};
