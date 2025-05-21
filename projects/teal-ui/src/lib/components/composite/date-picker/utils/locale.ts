import { setDay } from 'date-fns';
import { getWeekStartByLocale } from 'weekstart';

export function monthsForLocale(
  localeName = 'de-DE',
  monthFormat: 'numeric' | '2-digit' | 'long' | 'short' | 'narrow' | undefined = 'long',
) {
  const format = new Intl.DateTimeFormat(localeName, { month: monthFormat }).format;
  return Array.from({ length: 12 }, (_, m) => format(new Date(2025, m)));
}

/**
 * Returns the names of the weekdays for a given locale and format starting from Sunday.
 * @param localeName
 * @param weekdayFormat
 */
export function weekDaysForLocale(
  localeName = 'de-DE',
  weekdayFormat: 'narrow' | 'short' | 'long' | undefined = 'narrow',
) {
  const format = new Intl.DateTimeFormat(localeName, { weekday: weekdayFormat }).format;
  return Array.from({ length: 7 }, (_, d) => format(setDay(new Date(), d)));
}

/**
 * Returns the first weekday of the week for a given locale.
 * 0 = Sunday, 1 = Monday, ..., 6 = Saturday
 * @param localeName
 * @returns {number} weekday index
 */
export function firstDayOfWeekForLocale(localeName = 'de-DE'): number {
  return getWeekStartByLocale(localeName);
}
