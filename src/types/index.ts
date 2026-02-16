export type Frequency = 'daily' | 'weekly' | 'monthly';

export interface RecurrenceRule {
  frequency: Frequency;
  daysOfWeek?: number[]; // 0=Sun, 1=Mon, ..., 6=Sat (for weekly)
  dayOfMonth?: number;   // 1-31 (for monthly)
  startDate: string;     // YYYY-MM-DD
  endDate?: string;      // YYYY-MM-DD
}

export interface Chore {
  id: string;
  title: string;
  description?: string;
  recurrence: RecurrenceRule;
  assigneeId: string | null;
  color: string;
  createdAt: string;
}

export interface ChoreCompletion {
  id: string;
  choreId: string;
  date: string;        // YYYY-MM-DD
  completedBy: string; // team member id
  completedAt: string; // ISO timestamp
}

export interface TeamMember {
  id: string;
  name: string;
  avatarColor: string;
}

export interface CalendarEvent {
  id: string;
  choreId: string;
  title: string;
  start: Date;
  end: Date;
  color: string;
  assigneeId: string | null;
  isCompleted: boolean;
  completionId?: string;
  date: string; // YYYY-MM-DD
}
