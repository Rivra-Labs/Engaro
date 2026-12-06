// Calkiní, Campeche usa la zona de Mérida (RN-04).
export const TIME_ZONE = "America/Merida";
const LOCALE = "es-MX";

const dateFmt = new Intl.DateTimeFormat(LOCALE, { timeZone: TIME_ZONE, dateStyle: "long" });
const dateTimeFmt = new Intl.DateTimeFormat(LOCALE, {
  timeZone: TIME_ZONE,
  dateStyle: "long",
  timeStyle: "short",
});

export const formatDate = (iso: string) => dateFmt.format(new Date(iso));
export const formatDateTime = (iso: string) => dateTimeFmt.format(new Date(iso));

/** Segundos → "h:mm:ss" o "m:ss" si dura menos de una hora. */
export function formatRaceTime(totalSeconds: number) {
  const s = Math.round(totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}

const kmFmt = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 3 });
export const formatDistance = (km: number) => `${kmFmt.format(km)} km`;

/** Temporada = año calendario en hora local (P-03 provisional). */
export const seasonOf = (iso: string) =>
  Number(new Intl.DateTimeFormat("en", { timeZone: TIME_ZONE, year: "numeric" }).format(new Date(iso)));

export const isUpcoming = (startsAt: string, now = new Date()) => new Date(startsAt) >= now;

/** Segundos → "HH:MM:SS" siempre con horas, como en las marcas personales. */
export function formatClockTime(totalSeconds: number) {
  const s = Math.round(totalSeconds);
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");
}

// Fechas de calendario ("2026-04-12"): se formatean en UTC para que la zona horaria no las mueva de día.
const calendarFmt = new Intl.DateTimeFormat(LOCALE, { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" });
export const formatCalendarDate = (isoDate: string) => calendarFmt.format(new Date(`${isoDate.slice(0, 10)}T00:00:00Z`)).replace(".", "");

/** Minutos de lectura estimados a 200 palabras por minuto (mínimo 1). Se calcula del texto, no se inventa. */
export const readingMinutes = (text: string) => Math.max(1, Math.ceil(text.trim().split(/\s+/).filter(Boolean).length / 200));

/** "Ana García" → "AG". */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/** Un evento sin hora se guarda solo con fecha ("2027-01-09"). */
export const hasTime = (startsAt: string) => startsAt.length > 10;

/**
 * Fecha de un evento en SU zona horaria (no la del navegador). Sin hora, la fecha se lee tal cual (UTC)
 * para que no se recorra de día.
 */
export function eventDate(startsAt: string, timeZone = TIME_ZONE) {
  const tz = hasTime(startsAt) ? timeZone : "UTC";
  const d = new Date(hasTime(startsAt) ? startsAt : `${startsAt}T00:00:00Z`);
  const part = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(LOCALE, { timeZone: tz, ...o }).format(d);
  return {
    day: part({ day: "numeric" }),
    monthYear: part({ month: "long", year: "numeric" }),
    full: part({ weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  };
}

/** "7:00 – 10:00 a.m." en la zona del evento; undefined si no hay hora. */
export function eventTimeRange(startsAt: string, endsAt?: string, timeZone = TIME_ZONE) {
  if (!hasTime(startsAt)) return undefined;
  const fmt = new Intl.DateTimeFormat(LOCALE, { timeZone, hour: "numeric", minute: "2-digit" });
  return endsAt ? fmt.formatRange(new Date(startsAt), new Date(endsAt)) : fmt.format(new Date(startsAt));
}
