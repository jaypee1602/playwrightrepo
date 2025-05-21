import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, WeekOptions } from 'date-fns';

/**
 * Returns a 2D array of Date objects representing full weeks for a given month.
 * Each week has 7 days, and includes days from adjacent months if needed.
 *
 * @param {Date} date - Any date within the target month.
 * @param {Object} options - Optional: { weekStartsOn: 0 (Sunday) to 6 (Saturday) }.
 * @returns {Date[][]} - Array of weeks (each week is an array of 7 Date objects).
 */
export function getFullWeeksAsDates(date, options: WeekOptions = { weekStartsOn: 1 }) {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);

  const calendarStart = startOfWeek(monthStart, options);
  const calendarEnd = endOfWeek(monthEnd, options);

  const weeks = [];
  let current = calendarStart;

  while (current <= calendarEnd) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      week.push(current);
      current = addDays(current, 1);
    }
    weeks.push(week);
  }

  return weeks;
}
