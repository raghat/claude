import { useState, useCallback } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
} from 'date-fns';
import type { View } from 'react-big-calendar';
import { Layout } from '@/components/layout/Layout';
import { Toolbar } from '@/components/layout/Toolbar';
import { CalendarView } from '@/components/calendar/CalendarView';
import { ChoreFormDialog } from '@/components/chores/ChoreFormDialog';
import { ChoreDetailDialog } from '@/components/chores/ChoreDetailDialog';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { useChoreStore } from '@/store/useChoreStore';
import type { CalendarEvent, Chore } from '@/types';

function getVisibleRange(date: Date, view: View) {
  if (view === 'week') {
    const start = startOfWeek(date);
    const end = endOfWeek(date);
    return { start, end: addDays(end, 1) };
  }
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const start = startOfWeek(monthStart);
  const end = addDays(endOfWeek(monthEnd), 1);
  return { start, end };
}

export default function App() {
  const [view, setView] = useState<View>('month');
  const [date, setDate] = useState(new Date());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterAssigneeIds, setFilterAssigneeIds] = useState<string[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editChore, setEditChore] = useState<Chore | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  const chores = useChoreStore((s) => s.chores);

  const { start: rangeStart, end: rangeEnd } = getVisibleRange(date, view);
  const events = useCalendarEvents(rangeStart, rangeEnd, filterAssigneeIds.length > 0 ? filterAssigneeIds : undefined);

  const handleSelectEvent = useCallback((event: CalendarEvent) => {
    setSelectedEvent(event);
    setDetailOpen(true);
  }, []);

  const handleRangeChange = useCallback((_range: { start: Date; end: Date }) => {
    // Range is computed from date+view, no need to store separately
  }, []);

  const handleAddChore = useCallback(() => {
    setEditChore(null);
    setFormOpen(true);
  }, []);

  const handleEditChore = useCallback((chore: Chore) => {
    setEditChore(chore);
    setFormOpen(true);
  }, []);

  return (
    <Layout
      filterAssigneeIds={filterAssigneeIds}
      onFilterChange={setFilterAssigneeIds}
      sidebarOpen={sidebarOpen}
      onSidebarClose={() => setSidebarOpen(false)}
    >
      <Toolbar
        view={view as 'month' | 'week'}
        onViewChange={setView}
        date={date}
        onDateChange={setDate}
        onAddChore={handleAddChore}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
      />

      {chores.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[60vh] text-muted-foreground">
          <p className="text-lg">No chores yet</p>
          <p className="text-sm mt-1">Click "Add Chore" to create your first recurring chore.</p>
        </div>
      ) : (
        <CalendarView
          events={events}
          view={view}
          date={date}
          onDateChange={setDate}
          onSelectEvent={handleSelectEvent}
          onRangeChange={handleRangeChange}
        />
      )}

      <ChoreFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        editChore={editChore}
      />

      <ChoreDetailDialog
        open={detailOpen}
        onOpenChange={setDetailOpen}
        event={selectedEvent}
        onEdit={handleEditChore}
      />
    </Layout>
  );
}
