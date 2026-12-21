/** Business hours used when no live calendar is connected: Monday to Friday, 9am to 5pm Central. */
export const businessZone = 'America/Chicago';
export const consultationMinutes = 30;
const openHour = 9;
const closeHour = 17;
const closedDates = new Set(['01-01', '07-04', '12-24', '12-25', '12-31']);

function zoneOffset(timestamp: number, zone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(timestamp));
  const get = (type: string) => Number(parts.find(part => part.type === type)?.value);
  return Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second')) - timestamp;
}

/** The UTC instant for a wall-clock time in a time zone. */
function zonedTime(year: number, month: number, day: number, hour: number, minute: number, zone: string) {
  const guess = Date.UTC(year, month, day, hour, minute);
  const first = guess - zoneOffset(guess, zone);
  return guess - zoneOffset(first, zone);
}

export function dateKey(timestamp: number, zone: string) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(timestamp));
}

/** Open 30 minute slots between two YYYY-MM-DD dates, keyed by date in the visitor's zone. */
export function businessHourSlots(start: string, end: string, zone: string, now = Date.now()) {
  const slots: Record<string, string[]> = {};
  const earliest = now + 12 * 3600_000;
  const first = new Date(start + 'T00:00:00Z');
  const last = new Date(end + 'T00:00:00Z');
  // Widen by a day each side so zone differences never drop a slot.
  for (let cursor = first.getTime() - 86400_000; cursor <= last.getTime() + 86400_000; cursor += 86400_000) {
    const date = new Date(cursor);
    const weekday = date.getUTCDay();
    const monthDay = String(date.getUTCMonth() + 1).padStart(2, '0') + '-' + String(date.getUTCDate()).padStart(2, '0');
    if (weekday === 0 || weekday === 6 || closedDates.has(monthDay)) continue;
    for (let minutes = openHour * 60; minutes + consultationMinutes <= closeHour * 60; minutes += consultationMinutes) {
      const instant = zonedTime(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), Math.floor(minutes / 60), minutes % 60, businessZone);
      if (instant < earliest) continue;
      const key = dateKey(instant, zone);
      if (key < start || key > end) continue;
      (slots[key] ??= []).push(new Date(instant).toISOString());
    }
  }
  return slots;
}
