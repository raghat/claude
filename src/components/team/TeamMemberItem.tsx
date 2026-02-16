import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getInitials } from '@/lib/utils';
import type { TeamMember } from '@/types';

interface TeamMemberItemProps {
  member: TeamMember;
  isFiltered: boolean;
  onToggleFilter: (id: string) => void;
  onRemove: (id: string) => void;
}

export function TeamMemberItem({
  member,
  isFiltered,
  onToggleFilter,
  onRemove,
}: TeamMemberItemProps) {
  const [confirmRemove, setConfirmRemove] = useState(false);

  const handleRemove = () => {
    if (confirmRemove) {
      onRemove(member.id);
      setConfirmRemove(false);
    } else {
      setConfirmRemove(true);
      setTimeout(() => setConfirmRemove(false), 3000);
    }
  };

  return (
    <div className="flex items-center gap-2 py-1 group">
      <button
        onClick={() => onToggleFilter(member.id)}
        className={`flex items-center gap-2 flex-1 min-w-0 rounded px-1 py-0.5 transition-colors ${
          isFiltered ? 'opacity-50' : 'hover:bg-accent'
        }`}
        title={isFiltered ? 'Click to show chores' : 'Click to filter out'}
      >
        <span
          className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
          style={{ backgroundColor: member.avatarColor }}
        >
          {getInitials(member.name)}
        </span>
        <span className="text-sm truncate">{member.name}</span>
      </button>
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6 opacity-0 group-hover:opacity-100 shrink-0"
        onClick={handleRemove}
      >
        <X className={`h-3 w-3 ${confirmRemove ? 'text-destructive' : ''}`} />
      </Button>
    </div>
  );
}
