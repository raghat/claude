import {
  addDays,
  addMonths,
  startOfDay,
  isBefore,
  isAfter,
  format,
  parseISO,
  getDay,
  getDate,
  setDate,
  isValid,
  eachDayOfInterval,
} from 'date-fns';
import type { Chore } from '@/types';

export function expandRecurrence(
  chore: Chore,
  rangeStart: Date,
  rangeEnd: Date
): string[] {
  const { recurrence } = chore;
  const dates: string[] = [];
  const start = startOfDay(parseISO(recurrence.startDate));
  const end = recurrence.endDate
    ? startOfDay(parseISO(recurrence.endDate))
    : null;

  const effectiveEnd = end && isBefore(end, rangeEnd) ? end : rangeEnd;

  if (isAfter(start, effectiveEnd)) return dates;

  const effectiveStart = isAfter(rangeStart, start) ? rangeStart : start;

  switch (recurrence.frequency) {
    case 'daily': {
      const interval = {
        start: startOfDay(effectiveStart),
        end: startOfDay(effectiveEnd),
      };
      if (isAfter(interval.start, interval.end)) break;
      const allDays = eachDayOfInterval(interval);
      for (const day of allDays) {
        if (!isBefore(day, start) && (!end || !isAfter(day, end))) {
          dates.push(format(day, 'yyyy-MM-dd'));
        }
      }
      break;
    }
    case 'weekly': {
      const daysOfWeek = recurrence.daysOfWeek ?? [getDay(start)];
      const interval = {
        start: startOfDay(effectiveStart),
        end: startOfDay(effectiveEnd),
      };
      if (isAfter(interval.start, interval.end)) break;
      const allDays = eachDayOfInterval(interval);
      for (const day of allDays) {
        if (
          daysOfWeek.includes(getDay(day)) &&
          !isBefore(day, start) &&
          (!end || !isAfter(day, end))
        ) {
          dates.push(format(day, 'yyyy-MM-dd'));
        }
      }
      break;
    }
    case 'monthly': {
      const dayOfMonth = recurrence.dayOfMonth ?? getDate(start);
      let current = startOfDay(effectiveStart);

      // Start from beginning of the month of effectiveStart
      current = setDate(current, 1);

      while (!isAfter(current, effectiveEnd)) {
        let targetDay = setDate(current, Math.min(dayOfMonth, getDaysInMonth(current)));
        targetDay = startOfDay(targetDay);

        if (
          isValid(targetDay) &&
          !isBefore(targetDay, start) &&
          !isBefore(targetDay, rangeStart) &&
          !isAfter(targetDay, effectiveEnd)
        ) {
          dates.push(format(targetDay, 'yyyy-MM-dd'));
        }
        current = addMonths(current, 1);
      }
      break;
    }
  }

  return dates;
}

function getDaysInMonth(date: Date): number {
  const next = addMonths(setDate(date, 1), 1);
  return getDate(addDays(next, -1));
}
