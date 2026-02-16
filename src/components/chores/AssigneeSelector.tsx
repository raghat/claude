import { useTeamStore } from '@/store/useTeamStore';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface AssigneeSelectorProps {
  value: string | null;
  onChange: (id: string | null) => void;
}

export function AssigneeSelector({ value, onChange }: AssigneeSelectorProps) {
  const members = useTeamStore((s) => s.members);

  return (
    <div>
      <Label>Assignee</Label>
      <Select
        value={value ?? '__none__'}
        onValueChange={(v) => onChange(v === '__none__' ? null : v)}
      >
        <SelectTrigger className="mt-1">
          <SelectValue placeholder="Unassigned" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="__none__">Unassigned</SelectItem>
          {members.map((m) => (
            <SelectItem key={m.id} value={m.id}>
              {m.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
