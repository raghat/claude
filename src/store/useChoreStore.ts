import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import type { Chore, ChoreCompletion } from '@/types';

interface ChoreState {
  chores: Chore[];
  completions: ChoreCompletion[];
  addChore: (chore: Omit<Chore, 'id' | 'createdAt'>) => void;
  updateChore: (id: string, updates: Partial<Omit<Chore, 'id' | 'createdAt'>>) => void;
  deleteChore: (id: string) => void;
  markComplete: (choreId: string, date: string, completedBy: string) => void;
  unmarkComplete: (completionId: string) => void;
  getCompletionsForChore: (choreId: string, date: string) => ChoreCompletion | undefined;
  unassignMember: (memberId: string) => void;
}

export const useChoreStore = create<ChoreState>()(
  persist(
    (set, get) => ({
      chores: [],
      completions: [],
      addChore: (chore) => {
        set((state) => ({
          chores: [
            ...state.chores,
            {
              ...chore,
              id: nanoid(),
              createdAt: new Date().toISOString(),
            },
          ],
        }));
      },
      updateChore: (id, updates) => {
        set((state) => ({
          chores: state.chores.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        }));
      },
      deleteChore: (id) => {
        set((state) => ({
          chores: state.chores.filter((c) => c.id !== id),
          completions: state.completions.filter((c) => c.choreId !== id),
        }));
      },
      markComplete: (choreId, date, completedBy) => {
        set((state) => ({
          completions: [
            ...state.completions,
            {
              id: nanoid(),
              choreId,
              date,
              completedBy,
              completedAt: new Date().toISOString(),
            },
          ],
        }));
      },
      unmarkComplete: (completionId) => {
        set((state) => ({
          completions: state.completions.filter((c) => c.id !== completionId),
        }));
      },
      getCompletionsForChore: (choreId, date) => {
        return get().completions.find(
          (c) => c.choreId === choreId && c.date === date
        );
      },
      unassignMember: (memberId) => {
        set((state) => ({
          chores: state.chores.map((c) =>
            c.assigneeId === memberId ? { ...c, assigneeId: null } : c
          ),
        }));
      },
    }),
    { name: 'office-chores-data' }
  )
);
