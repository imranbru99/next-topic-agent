export function startOfUtcDay(date: Date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

export function isBeforeToday(dueOn: Date, today = new Date()) {
  return startOfUtcDay(dueOn).getTime() < startOfUtcDay(today).getTime();
}

export function addUtcDays(date: Date, days: number) {
  return new Date(startOfUtcDay(date).getTime() + days * 86400000);
}

export function sameUtcDay(a: Date, b: Date) {
  return startOfUtcDay(a).getTime() === startOfUtcDay(b).getTime();
}

export function dayOffset(dueOn: Date, today = new Date()) {
  return Math.round((startOfUtcDay(dueOn).getTime() - startOfUtcDay(today).getTime()) / 86400000);
}

export function formatIsoDate(date: Date) {
  const day = startOfUtcDay(date);
  const year = day.getUTCFullYear();
  const month = String(day.getUTCMonth() + 1).padStart(2, "0");
  const d = String(day.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${d}`;
}

export function parseIsoDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return date;
}

export function formatStamp(date: Date) {
  return `${date.toISOString().slice(0, 16).replace("T", " ")} UTC`;
}

export function offsetLabel(offset: number) {
  if (offset === 0) return "due today";
  if (offset === 1) return "due tomorrow";
  if (offset === -1) return "due yesterday";
  if (offset > 1) return `due in ${offset} days`;
  return `due ${Math.abs(offset)} days ago`;
}

export function parseMonth(value: string | undefined, fallback = new Date()) {
  const match = /^(\d{4})-(\d{2})$/.exec(value || "");
  const base = startOfUtcDay(fallback);
  if (!match) return new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), 1));
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), 1));
  return new Date(Date.UTC(year, month - 1, 1));
}

export function shiftMonth(monthStart: Date, delta: number) {
  return new Date(Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth() + delta, 1));
}

export function monthKey(date: Date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function monthTitle(date: Date) {
  return date.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}
