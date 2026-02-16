import type { Frequency, RecurrenceRule } from '@/types';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const DAYS_OF_WEEK = [
  { value: 0, label: 'Sun' },
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
];

interface RecurrenceSelectorProps {
  value: RecurrenceRule;
  onChange: (rule: RecurrenceRule) => void;
}

export function RecurrenceSelector({ value, onChange }: RecurrenceSelectorProps) {
  const toggleDay = (day: number) => {
    const current = value.daysOfWeek ?? [];
    const next = current.includes(day)
      ? current.filter((d) => d !== day)
      : [...current, day].sort();
    onChange({ ...value, daysOfWeek: next.length > 0 ? next : [day] });
  };

  return (
    <div className="space-y-3">
      <div>
        <Label>Frequency</Label>
        <Select
          value={value.frequency}
          onValueChange={(f: Frequency) =>
            onChange({ ...value, frequency: f })
          }
        >
          <SelectTrigger className="mt-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {value.frequency === 'weekly' && (
        <div>
          <Label>Days of Week</Label>
          <div className="flex gap-1 mt-1">
            {DAYS_OF_WEEK.map((day) => (
              <button
                key={day.value}
                type="button"
                onClick={() => toggleDay(day.value)}
                className={`px-2 py-1 text-xs rounded border ${
                  (value.daysOfWeek ?? []).includes(day.value)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background hover:bg-accent'
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {value.frequency === 'monthly' && (
        <div>
          <Label>Day of Month</Label>
          <Input
            type="number"
            min={1}
            max={31}
            value={value.dayOfMonth ?? 1}
            onChange={(e) =>
              onChange({
                ...value,
                dayOfMonth: Math.min(31, Math.max(1, parseInt(e.target.value) || 1)),
              })
            }
            className="mt-1 w-20"
          />
        </div>
      )}

      <div className="flex gap-3">
        <div className="flex-1">
          <Label>Start Date</Label>
          <Input
            type="date"
            value={value.startDate}
            onChange={(e) => onChange({ ...value, startDate: e.target.value })}
            className="mt-1"
          />
        </div>
        <div className="flex-1">
          <Label>End Date (optional)</Label>
          <Input
            type="date"
            value={value.endDate ?? ''}
            onChange={(e) =>
              onChange({
                ...value,
                endDate: e.target.value || undefined,
              })
            }
            className="mt-1"
          />
        </div>
      </div>
    </div>
  );
}
