/**
 * Format Laravel date / datetime values for people rather than exposing
 * their serialized ISO timestamp (for example, 2026-12-15T00:00:00.000000Z).
 * Read the date portion as UTC so the calendar day never shifts by timezone.
 */
export function formatDisplayDate(value: string | null | undefined): string {
    if (!value) return '';

    const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!match) return String(value);

    const [, year, month, day] = match;
    const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));

    if (Number.isNaN(date.getTime())) return String(value);

    return new Intl.DateTimeFormat('en-PH', {
        day: 'numeric',
        month: 'long',
        timeZone: 'UTC',
        year: 'numeric',
    }).format(date);
}
