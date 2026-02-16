import { useMemo } from 'react';
import { parseISO, startOfDay } from 'date-fns';
import { useChoreStore } from '@/store/useChoreStore';
import { expandRecurrence } from '@/lib/recurrence';
import type { CalendarEvent } from '@/types';

export function useCalendarEvents(
  rangeStart: Date,
  rangeEnd: Date,
  filterAssigneeIds?: string[]
): CalendarEvent[] {
  const chores = useChoreStore((s) => s.chores);
  const completions = useChoreStore((s) => s.completions);

  return useMemo(() => {
    const events: CalendarEvent[] = [];

    for (const chore of chores) {
      if (
        filterAssigneeIds &&
        filterAssigneeIds.length > 0 &&
        !filterAssigneeIds.includes(chore.assigneeId ?? '')
      ) {
        continue;
      }

      const dates = expandRecurrence(chore, rangeStart, rangeEnd);

      for (const date of dates) {
        const completion = completions.find(
          (c) => c.choreId === chore.id && c.date === date
        );

        const dayStart = startOfDay(parseISO(date));
        const dayEnd = new Date(dayStart);
        dayEnd.setHours(23, 59, 59);

        events.push({
          id: `${chore.id}-${date}`,
          choreId: chore.id,
          title: chore.title,
          start: dayStart,
          end: dayEnd,
          color: chore.color,
          assigneeId: chore.assigneeId,
          isCompleted: !!completion,
          completionId: completion?.id,
          date,
        });
      }
    }

    return events;
  }, [chores, completions, rangeStart, rangeEnd, filterAssigneeIds]);
}
