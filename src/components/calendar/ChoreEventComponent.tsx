import { Check } from 'lucide-react';
import { useTeamStore } from '@/store/useTeamStore';
import { getInitials } from '@/lib/utils';
import type { CalendarEvent } from '@/types';

interface ChoreEventComponentProps {
  event: CalendarEvent;
}

export function ChoreEventComponent({ event }: ChoreEventComponentProps) {
  const getMember = useTeamStore((s) => s.getMember);
  const assignee = event.assigneeId ? getMember(event.assigneeId) : null;

  return (
    <div
      className="flex items-center gap-1 px-1 py-0.5 rounded text-white text-xs leading-tight overflow-hidden"
      style={{ backgroundColor: event.color }}
    >
      {event.isCompleted && (
        <Check className="h-3 w-3 shrink-0" />
      )}
      <span className="truncate">{event.title}</span>
      {assignee && (
        <span
          className="ml-auto shrink-0 inline-flex items-center justify-center h-4 w-4 rounded-full bg-white/30 text-[10px] font-bold"
          title={assignee.name}
        >
          {getInitials(assignee.name)}
        </span>
      )}
    </div>
  );
}
