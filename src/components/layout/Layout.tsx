import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: ReactNode;
  filterAssigneeIds: string[];
  onFilterChange: (ids: string[]) => void;
  sidebarOpen: boolean;
  onSidebarClose: () => void;
}

export function Layout({
  children,
  filterAssigneeIds,
  onFilterChange,
  sidebarOpen,
  onSidebarClose,
}: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        filterAssigneeIds={filterAssigneeIds}
        onFilterChange={onFilterChange}
        open={sidebarOpen}
        onClose={onSidebarClose}
      />
      <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
    </div>
  );
}
