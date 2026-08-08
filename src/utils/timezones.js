// Curated set of world regions for the dashboard.
// IANA timezone identifiers are resolved live via Intl.DateTimeFormat,
// so DST transitions are handled correctly without manual offset math.
export const PRESET_ZONES = [
  { id: 'pune', label: 'Pune', tz: 'Asia/Kolkata', code: 'IST' },
  { id: 'london', label: 'London', tz: 'Europe/London', code: 'GMT' },
  { id: 'newyork', label: 'New York', tz: 'America/New_York', code: 'EST' },
  { id: 'tokyo', label: 'Tokyo', tz: 'Asia/Tokyo', code: 'JST' },
  { id: 'sydney', label: 'Sydney', tz: 'Australia/Sydney', code: 'AEST' },
  { id: 'dubai', label: 'Dubai', tz: 'Asia/Dubai', code: 'GST' },
  { id: 'losangeles', label: 'Los Angeles', tz: 'America/Los_Angeles', code: 'PST' },
  { id: 'berlin', label: 'Berlin', tz: 'Europe/Berlin', code: 'CET' },
  { id: 'singapore', label: 'Singapore', tz: 'Asia/Singapore', code: 'SGT' },
  { id: 'saopaulo', label: 'Sao Paulo', tz: 'America/Sao_Paulo', code: 'BRT' }
];

/** Returns a Date object representing "now" as seen in the given IANA timezone. */
export function getZonedDate(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).formatToParts(date);

  const map = {};
  for (const p of parts) map[p.type] = p.value;

  // Construct a local-equivalent Date so getHours/getMinutes/getSeconds
  // reflect the target zone's wall-clock time (used for analog hand math).
  return new Date(
    `${map.year}-${map.month}-${map.day}T${map.hour}:${map.minute}:${map.second}`
  );
}

export function formatDigital(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(date);
}

export function formatDateLine(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    day: '2-digit',
    month: 'short'
  }).format(date);
}

/** UTC offset string like "+05:30" for a given zone at a given instant. */
export function getUtcOffset(date, timeZone) {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'shortOffset'
  });
  const part = dtf.formatToParts(date).find((p) => p.type === 'timeZoneName');
  return part ? part.value.replace('GMT', 'UTC') : '';
}

export function isDaytime(date, timeZone) {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', { timeZone, hour: '2-digit', hour12: false }).format(date)
  );
  return hour >= 6 && hour < 18;
}
