import { test } from "node:test";
import assert from "node:assert/strict";
import { eventDate, eventTimeRange, initials, formatCalendarDate, formatClockTime, readingMinutes, formatDistance, formatRaceTime, isUpcoming, seasonOf } from "./format.ts";

test("formatRaceTime", () => {
  assert.equal(formatRaceTime(59), "0:59");
  assert.equal(formatRaceTime(25 * 60 + 7), "25:07");
  assert.equal(formatRaceTime(3600 + 5 * 60 + 9), "1:05:09");
});

test("formatDistance", () => {
  assert.equal(formatDistance(10), "10 km");
  assert.equal(formatDistance(21.0975), "21.098 km");
});

test("seasonOf usa la hora local de Calkiní", () => {
  // 1 ene 05:00 UTC = 31 dic 23:00 en Mérida
  assert.equal(seasonOf("2026-01-01T05:00:00Z"), 2025);
  assert.equal(seasonOf("2026-01-01T06:00:00Z"), 2026);
});

test("isUpcoming", () => {
  const now = new Date("2026-06-01T12:00:00Z");
  assert.equal(isUpcoming("2026-06-02T00:00:00Z", now), true);
  assert.equal(isUpcoming("2026-05-31T00:00:00Z", now), false);
});

test("formatClockTime siempre con horas", () => {
  assert.equal(formatClockTime(1305), "00:21:45");
  assert.equal(formatClockTime(6135), "01:42:15");
});

test("formatCalendarDate no se recorre de día por la zona horaria", () => {
  assert.equal(formatCalendarDate("2026-04-12"), "12 abr 2026");
  assert.equal(formatCalendarDate("2026-01-01"), "1 ene 2026");
});

test("readingMinutes", () => {
  assert.equal(readingMinutes("hola"), 1);
  assert.equal(readingMinutes(Array(401).fill("x").join(" ")), 3);
});

test("eventDate usa la zona del evento, no la del equipo ni la del navegador", () => {
  // 23:30 en Cancún (UTC-5) del 31 de dic: en Mérida (UTC-6) seguiría siendo el 31, en UTC ya sería 1 de enero.
  assert.equal(eventDate("2026-12-31T23:30:00-05:00", "America/Cancun").day, "31");
  assert.deepEqual(eventDate("2027-04-18"), { day: "18", monthYear: "abril de 2027", full: "domingo, 18 de abril de 2027" });
});

test("eventTimeRange", () => {
  assert.equal(eventTimeRange("2027-01-09"), undefined);
  assert.match(eventTimeRange("2027-02-14T06:00:00-05:00", undefined, "America/Cancun")!, /^6:00/);
  assert.match(eventTimeRange("2026-12-20T07:00:00-06:00", "2026-12-20T10:00:00-06:00")!, /7:00.*10:00/);
});

test("initials", () => {
  assert.equal(initials("Ana  Ejemplo García"), "AE");
});
