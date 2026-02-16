import { TeamMemberList } from '@/components/team/TeamMemberList';
import { AddTeamMemberForm } from '@/components/team/AddTeamMemberForm';

interface SidebarProps {
  filterAssigneeIds: string[];
  onFilterChange: (ids: string[]) => void;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ filterAssigneeIds, onFilterChange, open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-[280px] border-r bg-background p-4 transition-transform md:static md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6 h-full">
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Team Members
            </h2>
            <TeamMemberList
              filterAssigneeIds={filterAssigneeIds}
              onFilterChange={onFilterChange}
            />
            <AddTeamMemberForm />
          </div>
        </div>
      </aside>
    </>
  );
}
