import { format, addMonths, subMonths, addWeeks, subWeeks } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

type ViewType = 'month' | 'week';

interface ToolbarProps {
  view: ViewType;
  onViewChange: (view: ViewType) => void;
  date: Date;
  onDateChange: (date: Date) => void;
  onAddChore: () => void;
  onToggleSidebar: () => void;
}

export function Toolbar({
  view,
  onViewChange,
  date,
  onDateChange,
  onAddChore,
  onToggleSidebar,
}: ToolbarProps) {
  const navigate = (direction: 'prev' | 'next' | 'today') => {
    if (direction === 'today') {
      onDateChange(new Date());
      return;
    }
    const fn = view === 'month'
      ? direction === 'prev' ? subMonths : addMonths
      : direction === 'prev' ? subWeeks : addWeeks;
    onDateChange(fn(date, 1));
  };

  const label = view === 'month'
    ? format(date, 'MMMM yyyy')
    : `Week of ${format(date, 'MMM d, yyyy')}`;

  return (
    <div className="flex items-center justify-between gap-4 mb-4">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onToggleSidebar}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigate('prev')}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigate('today')}>
          Today
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigate('next')}>
          <ChevronRight className="h-4 w-4" />
        </Button>
        <h2 className="text-lg font-semibold ml-2">{label}</h2>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex border rounded-md">
          <Button
            variant={view === 'month' ? 'default' : 'ghost'}
            size="sm"
            className="rounded-r-none"
            onClick={() => onViewChange('month')}
          >
            Month
          </Button>
          <Button
            variant={view === 'week' ? 'default' : 'ghost'}
            size="sm"
            className="rounded-l-none"
            onClick={() => onViewChange('week')}
          >
            Week
          </Button>
        </div>
        <Button onClick={onAddChore} size="sm">
          <Plus className="h-4 w-4 mr-1" /> Add Chore
        </Button>
      </div>
    </div>
  );
}
