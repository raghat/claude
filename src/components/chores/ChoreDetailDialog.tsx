import { format, parseISO } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Pencil, Trash2, Undo2 } from 'lucide-react';
import { useChoreStore } from '@/store/useChoreStore';
import { useTeamStore } from '@/store/useTeamStore';
import type { CalendarEvent, Chore } from '@/types';

interface ChoreDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event: CalendarEvent | null;
  onEdit: (chore: Chore) => void;
}

export function ChoreDetailDialog({
  open,
  onOpenChange,
  event,
  onEdit,
}: ChoreDetailDialogProps) {
  const chores = useChoreStore((s) => s.chores);
  const markComplete = useChoreStore((s) => s.markComplete);
  const unmarkComplete = useChoreStore((s) => s.unmarkComplete);
  const deleteChore = useChoreStore((s) => s.deleteChore);
  const members = useTeamStore((s) => s.members);

  if (!event) return null;

  const chore = chores.find((c) => c.id === event.choreId);
  if (!chore) return null;

  const assignee = chore.assigneeId
    ? members.find((m) => m.id === chore.assigneeId)
    : null;

  const handleComplete = () => {
    if (event.isCompleted && event.completionId) {
      unmarkComplete(event.completionId);
    } else {
      markComplete(chore.id, event.date, assignee?.id ?? 'unknown');
    }
    onOpenChange(false);
  };

  const handleEdit = () => {
    onOpenChange(false);
    onEdit(chore);
  };

  const handleDelete = () => {
    deleteChore(chore.id);
    onOpenChange(false);
  };

  const frequencyLabel = {
    daily: 'Daily',
    weekly: 'Weekly',
    monthly: 'Monthly',
  }[chore.recurrence.frequency];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: chore.color }}
            />
            <DialogTitle>{chore.title}</DialogTitle>
          </div>
          <DialogDescription>
            {format(parseISO(event.date), 'EEEE, MMMM d, yyyy')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 text-sm">
          {chore.description && (
            <p className="text-muted-foreground">{chore.description}</p>
          )}
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{frequencyLabel}</Badge>
            {event.isCompleted && (
              <Badge variant="default" className="bg-green-600">Completed</Badge>
            )}
          </div>
          {assignee && (
            <p>
              <span className="text-muted-foreground">Assigned to:</span>{' '}
              <span className="font-medium">{assignee.name}</span>
            </p>
          )}
        </div>

        <DialogFooter className="flex-row gap-2 sm:gap-2">
          <Button
            variant={event.isCompleted ? 'outline' : 'default'}
            size="sm"
            onClick={handleComplete}
            className={event.isCompleted ? '' : 'bg-green-600 hover:bg-green-700'}
          >
            {event.isCompleted ? (
              <><Undo2 className="h-4 w-4 mr-1" /> Undo</>
            ) : (
              <><Check className="h-4 w-4 mr-1" /> Complete</>
            )}
          </Button>
          <Button variant="outline" size="sm" onClick={handleEdit}>
            <Pencil className="h-4 w-4 mr-1" /> Edit
          </Button>
          <Button variant="destructive" size="sm" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-1" /> Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
