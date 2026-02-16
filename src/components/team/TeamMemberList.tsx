import { useTeamStore } from '@/store/useTeamStore';
import { useChoreStore } from '@/store/useChoreStore';
import { TeamMemberItem } from './TeamMemberItem';

interface TeamMemberListProps {
  filterAssigneeIds: string[];
  onFilterChange: (ids: string[]) => void;
}

export function TeamMemberList({ filterAssigneeIds, onFilterChange }: TeamMemberListProps) {
  const members = useTeamStore((s) => s.members);
  const removeMember = useTeamStore((s) => s.removeMember);
  const unassignMember = useChoreStore((s) => s.unassignMember);

  const handleToggleFilter = (id: string) => {
    if (filterAssigneeIds.includes(id)) {
      onFilterChange(filterAssigneeIds.filter((i) => i !== id));
    } else {
      onFilterChange([...filterAssigneeIds, id]);
    }
  };

  const handleRemove = (id: string) => {
    unassignMember(id);
    removeMember(id);
    onFilterChange(filterAssigneeIds.filter((i) => i !== id));
  };

  if (members.length === 0) {
    return (
      <p className="text-sm text-muted-foreground italic">
        No team members yet. Add someone below!
      </p>
    );
  }

  return (
    <div className="space-y-0.5">
      {members.map((member) => (
        <TeamMemberItem
          key={member.id}
          member={member}
          isFiltered={!filterAssigneeIds.includes(member.id) && filterAssigneeIds.length > 0}
          onToggleFilter={handleToggleFilter}
          onRemove={handleRemove}
        />
      ))}
    </div>
  );
}
