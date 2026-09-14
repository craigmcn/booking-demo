import { restaurant } from "../data/restaurant";

// Hours are keyed by JS Date#getDay() (0 = Sunday … 6 = Saturday).
const OPEN_HOURS: Record<number, { open: number; close: number } | null> = {
  0: { open: 17, close: 21 }, // Sunday 5–9pm
  1: null, // Monday closed
  2: { open: 17, close: 22 }, // Tue–Thu 5–10pm
  3: { open: 17, close: 22 },
  4: { open: 17, close: 22 },
  5: { open: 17, close: 23 }, // Fri–Sat 5–11pm
  6: { open: 17, close: 23 },
};

// Last reservation slot is an hour before close so the kitchen can seat and serve.
export function getHoursFor(
  date: Date,
): { open: number; close: number } | null {
  return OPEN_HOURS[date.getDay()];
}

export function isClosedOn(date: Date): boolean {
  return getHoursFor(date) === null;
}

export function validatePartySize(
  size: number,
  max: number = restaurant.maxPartySize,
): string | null {
  if (!Number.isInteger(size) || size < 1) {
    return "Party size must be at least 1.";
  }
  if (size > max) {
    return `For parties larger than ${max}, please call us directly.`;
  }
  return null;
}

/** `dateStr` is a "YYYY-MM-DD" string, as produced by an <input type="date">. */
export function validateDate(
  dateStr: string,
  now: Date = new Date(),
): string | null {
  if (!dateStr) return "Please choose a date.";

  const parsed = parseDateOnly(dateStr);
  if (!parsed) return "That doesn't look like a valid date.";

  const today = startOfDay(now);
  if (parsed < today) return "That date has already passed.";

  if (isClosedOn(parsed)) return "We're closed on Mondays — pick another day.";

  return null;
}

/** `time` is a "HH:MM" 24-hour string, as produced by an <input type="time">. */
export function validateTime(time: string, dateStr: string): string | null {
  if (!time) return "Please choose a time.";

  const parsedDate = parseDateOnly(dateStr);
  if (!parsedDate) return "Please choose a valid date first.";

  const hours = getHoursFor(parsedDate);
  if (!hours) return "We're closed that day.";

  const [hourStr, minuteStr] = time.split(":");
  const hour = Number(hourStr);
  const minute = Number(minuteStr);
  if (Number.isNaN(hour) || Number.isNaN(minute)) {
    return "That doesn't look like a valid time.";
  }

  const minutesSinceMidnight = hour * 60 + minute;
  const lastSeating = (hours.close - 1) * 60;
  if (
    minutesSinceMidnight < hours.open * 60 ||
    minutesSinceMidnight > lastSeating
  ) {
    return `Please pick a time between ${formatHour(hours.open)} and ${formatHour(hours.close - 1)}.`;
  }

  return null;
}

export function validateName(name: string): string | null {
  if (!name.trim()) return "Please tell us your name.";
  if (name.trim().length < 2) return "That name looks too short.";
  return null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | null {
  if (!email.trim()) return "Please add an email address.";
  if (!EMAIL_PATTERN.test(email.trim()))
    return "That email address doesn't look right.";
  return null;
}

const PHONE_PATTERN = /^[+()\d][\d\s().-]{6,}$/;

export function validatePhone(phone: string): string | null {
  if (!phone.trim()) return "Please add a phone number.";
  if (!PHONE_PATTERN.test(phone.trim()))
    return "That phone number doesn't look right.";
  return null;
}

function parseDateOnly(dateStr: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) return null;
  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  if (Number.isNaN(date.getTime())) return null;
  return date;
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatHour(hour24: number): string {
  const normalized = ((hour24 % 24) + 24) % 24;
  const period = normalized >= 12 ? "pm" : "am";
  const hour12 = normalized % 12 === 0 ? 12 : normalized % 12;
  return `${hour12}${period}`;
}
