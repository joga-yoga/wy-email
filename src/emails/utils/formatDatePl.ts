const TIME_ZONE = "Europe/Warsaw";

export function formatDatePl(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/**
 * `20:00`, in Warsaw wall-clock time.
 *
 * ⚠ The timezone is pinned rather than left to the runtime. Rendering happens on a
 * server whose clock is almost certainly UTC, and a class at 20:00 Warsaw would
 * otherwise be announced as 18:00 — an off-by-two-hours email about a schedule change is
 * worse than no email.
 */
export function formatTimePl(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(date);
}

/** `pon., 3 września` — the day, without repeating the year for near-term sessions. */
export function formatDayPl(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("pl-PL", {
    weekday: "short",
    day: "numeric",
    month: "long",
    timeZone: TIME_ZONE,
  }).format(date);
}

/**
 * `Czw., 3 września` — sentence case.
 *
 * ⚠ Not `text-transform: capitalize`, which uppercases *every* word and yields
 * "Czw., 3 Września". Polish month names are lower case.
 */
export function formatDayPlSentence(value: string): string {
  const label = formatDayPl(value);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/** `3 września o 12:00` — the deadline phrasing the session drawer uses. */
export function formatDeadlinePl(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  const day = new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    timeZone: TIME_ZONE,
  }).format(date);
  return `${day} o ${formatTimePl(value)}`;
}

/** `75 min`, or an empty string when the end time is unknown. */
export function formatDurationPl(start?: string | null, end?: string | null): string {
  if (!start || !end) {
    return "";
  }
  const startMs = new Date(start).getTime();
  const endMs = new Date(end).getTime();
  if (Number.isNaN(startMs) || Number.isNaN(endMs) || endMs <= startMs) {
    return "";
  }
  return `${Math.round((endMs - startMs) / 60000)} min`;
}
