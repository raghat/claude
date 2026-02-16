import { describe, it, expect, beforeEach } from 'vitest';
import { useChoreStore } from '../store/useChoreStore';
import { useTeamStore } from '../store/useTeamStore';

describe('useTeamStore', () => {
  beforeEach(() => {
    useTeamStore.setState({ members: [] });
  });

  it('adds a team member', () => {
    useTeamStore.getState().addMember('Alice');
    const members = useTeamStore.getState().members;
    expect(members).toHaveLength(1);
    expect(members[0].name).toBe('Alice');
    expect(members[0].id).toBeTruthy();
    expect(members[0].avatarColor).toBeTruthy();
  });

  it('removes a team member', () => {
    useTeamStore.getState().addMember('Alice');
    useTeamStore.getState().addMember('Bob');
    const alice = useTeamStore.getState().members[0];
    useTeamStore.getState().removeMember(alice.id);
    expect(useTeamStore.getState().members).toHaveLength(1);
    expect(useTeamStore.getState().members[0].name).toBe('Bob');
  });

  it('gets a member by id', () => {
    useTeamStore.getState().addMember('Alice');
    const alice = useTeamStore.getState().members[0];
    expect(useTeamStore.getState().getMember(alice.id)).toBe(alice);
    expect(useTeamStore.getState().getMember('nonexistent')).toBeUndefined();
  });
});

describe('useChoreStore', () => {
  beforeEach(() => {
    useChoreStore.setState({ chores: [], completions: [] });
  });

  it('adds a chore', () => {
    useChoreStore.getState().addChore({
      title: 'Clean kitchen',
      recurrence: { frequency: 'daily', startDate: '2024-01-01' },
      assigneeId: null,
      color: '#3b82f6',
    });
    const chores = useChoreStore.getState().chores;
    expect(chores).toHaveLength(1);
    expect(chores[0].title).toBe('Clean kitchen');
    expect(chores[0].id).toBeTruthy();
    expect(chores[0].createdAt).toBeTruthy();
  });

  it('updates a chore', () => {
    useChoreStore.getState().addChore({
      title: 'Clean kitchen',
      recurrence: { frequency: 'daily', startDate: '2024-01-01' },
      assigneeId: null,
      color: '#3b82f6',
    });
    const id = useChoreStore.getState().chores[0].id;
    useChoreStore.getState().updateChore(id, { title: 'Wash dishes' });
    expect(useChoreStore.getState().chores[0].title).toBe('Wash dishes');
  });

  it('deletes a chore and its completions', () => {
    useChoreStore.getState().addChore({
      title: 'Clean kitchen',
      recurrence: { frequency: 'daily', startDate: '2024-01-01' },
      assigneeId: null,
      color: '#3b82f6',
    });
    const id = useChoreStore.getState().chores[0].id;
    useChoreStore.getState().markComplete(id, '2024-01-01', 'user1');
    useChoreStore.getState().deleteChore(id);
    expect(useChoreStore.getState().chores).toHaveLength(0);
    expect(useChoreStore.getState().completions).toHaveLength(0);
  });

  it('marks and unmarks completion', () => {
    useChoreStore.getState().addChore({
      title: 'Clean kitchen',
      recurrence: { frequency: 'daily', startDate: '2024-01-01' },
      assigneeId: null,
      color: '#3b82f6',
    });
    const choreId = useChoreStore.getState().chores[0].id;

    useChoreStore.getState().markComplete(choreId, '2024-01-01', 'user1');
    expect(useChoreStore.getState().completions).toHaveLength(1);

    const completion = useChoreStore.getState().completions[0];
    expect(completion.choreId).toBe(choreId);
    expect(completion.date).toBe('2024-01-01');

    useChoreStore.getState().unmarkComplete(completion.id);
    expect(useChoreStore.getState().completions).toHaveLength(0);
  });

  it('unassigns a member from all chores', () => {
    useChoreStore.getState().addChore({
      title: 'Chore 1',
      recurrence: { frequency: 'daily', startDate: '2024-01-01' },
      assigneeId: 'member-1',
      color: '#3b82f6',
    });
    useChoreStore.getState().addChore({
      title: 'Chore 2',
      recurrence: { frequency: 'daily', startDate: '2024-01-01' },
      assigneeId: 'member-2',
      color: '#ef4444',
    });

    useChoreStore.getState().unassignMember('member-1');
    expect(useChoreStore.getState().chores[0].assigneeId).toBeNull();
    expect(useChoreStore.getState().chores[1].assigneeId).toBe('member-2');
  });
});
