import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import type { TeamMember } from '@/types';
import { AVATAR_COLORS } from '@/lib/utils';

interface TeamState {
  members: TeamMember[];
  addMember: (name: string) => void;
  removeMember: (id: string) => void;
  getMember: (id: string) => TeamMember | undefined;
}

export const useTeamStore = create<TeamState>()(
  persist(
    (set, get) => ({
      members: [],
      addMember: (name: string) => {
        const colorIndex = get().members.length % AVATAR_COLORS.length;
        set((state) => ({
          members: [
            ...state.members,
            {
              id: nanoid(),
              name,
              avatarColor: AVATAR_COLORS[colorIndex],
            },
          ],
        }));
      },
      removeMember: (id: string) => {
        set((state) => ({
          members: state.members.filter((m) => m.id !== id),
        }));
      },
      getMember: (id: string) => {
        return get().members.find((m) => m.id === id);
      },
    }),
    { name: 'office-chores-team' }
  )
);
