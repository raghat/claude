import { useCallback, useMemo } from 'react';
import { Calendar, dateFnsLocalizer, type View } from 'react-big-calendar';
import {
  format,
  parse,
  startOfWeek,
  getDay,
} from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import { ChoreEventComponent } from './ChoreEventComponent';
import type { CalendarEvent } from '@/types';

const locales = { 'en-US': enUS };
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

interface CalendarViewProps {
  events: CalendarEvent[];
  view: View;
  date: Date;
  onDateChange: (date: Date) => void;
  onSelectEvent: (event: CalendarEvent) => void;
  onRangeChange: (range: { start: Date; end: Date }) => void;
}

export function CalendarView({
  events,
  view,
  date,
  onDateChange,
  onSelectEvent,
  onRangeChange,
}: CalendarViewProps) {
  const eventStyleGetter = useCallback((event: CalendarEvent) => ({
    style: {
      backgroundColor: event.color,
      opacity: event.isCompleted ? 0.6 : 1,
      border: 'none',
    },
  }), []);

  const components = useMemo(() => ({
    event: ChoreEventComponent,
  }), []);

  const handleRangeChange = useCallback(
    (range: Date[] | { start: Date; end: Date }) => {
      if (Array.isArray(range)) {
        onRangeChange({ start: range[0], end: range[range.length - 1] });
      } else {
        onRangeChange(range);
      }
    },
    [onRangeChange]
  );

  return (
    <div className="h-[calc(100vh-120px)]">
      <Calendar
        localizer={localizer}
        events={events}
        view={view}
        date={date}
        onNavigate={onDateChange}
        onView={() => {}}
        onSelectEvent={onSelectEvent}
        onRangeChange={handleRangeChange}
        eventPropGetter={eventStyleGetter}
        components={components}
        popup
        selectable={false}
      />
    </div>
  );
}
