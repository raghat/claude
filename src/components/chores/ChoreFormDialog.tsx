import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RecurrenceSelector } from './RecurrenceSelector';
import { AssigneeSelector } from './AssigneeSelector';
import { ColorPicker } from './ColorPicker';
import { useChoreStore } from '@/store/useChoreStore';
import { CHORE_COLORS } from '@/lib/utils';
import type { Chore, RecurrenceRule } from '@/types';

interface ChoreFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editChore?: Chore | null;
}

export function ChoreFormDialog({ open, onOpenChange, editChore }: ChoreFormDialogProps) {
  const addChore = useChoreStore((s) => s.addChore);
  const updateChore = useChoreStore((s) => s.updateChore);

  const defaultRecurrence: RecurrenceRule = {
    frequency: 'weekly',
    daysOfWeek: [1],
    startDate: format(new Date(), 'yyyy-MM-dd'),
  };

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [recurrence, setRecurrence] = useState<RecurrenceRule>(defaultRecurrence);
  const [assigneeId, setAssigneeId] = useState<string | null>(null);
  const [color, setColor] = useState<string>(CHORE_COLORS[0]);

  useEffect(() => {
    if (editChore) {
      setTitle(editChore.title);
      setDescription(editChore.description ?? '');
      setRecurrence(editChore.recurrence);
      setAssigneeId(editChore.assigneeId);
      setColor(editChore.color);
    } else {
      setTitle('');
      setDescription('');
      setRecurrence(defaultRecurrence);
      setAssigneeId(null);
      setColor(CHORE_COLORS[0]);
    }
  }, [editChore, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const choreData = {
      title: title.trim(),
      description: description.trim() || undefined,
      recurrence,
      assigneeId,
      color,
    };

    if (editChore) {
      updateChore(editChore.id, choreData);
    } else {
      addChore(choreData);
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editChore ? 'Edit Chore' : 'Add Chore'}</DialogTitle>
          <DialogDescription>
            {editChore ? 'Update the chore details below.' : 'Create a new recurring chore for your team.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Clean kitchen"
              className="mt-1"
              autoFocus
            />
          </div>
          <div>
            <Label htmlFor="description">Description (optional)</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Additional details..."
              className="mt-1"
            />
          </div>
          <RecurrenceSelector value={recurrence} onChange={setRecurrence} />
          <AssigneeSelector value={assigneeId} onChange={setAssigneeId} />
          <ColorPicker value={color} onChange={setColor} />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!title.trim()}>
              {editChore ? 'Save Changes' : 'Create Chore'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
