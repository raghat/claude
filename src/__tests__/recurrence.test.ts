import { describe, it, expect } from 'vitest';
import { expandRecurrence } from '../lib/recurrence';
import type { Chore } from '../types';

function makeChore(overrides: Partial<Chore> = {}): Chore {
  return {
    id: 'test-1',
    title: 'Test Chore',
    recurrence: {
      frequency: 'daily',
      startDate: '2024-01-01',
    },
    assigneeId: null,
    color: '#3b82f6',
    createdAt: '2024-01-01T00:00:00Z',
    ...overrides,
  };
}

describe('expandRecurrence', () => {
  describe('daily', () => {
    it('generates dates within range', () => {
      const chore = makeChore();
      const dates = expandRecurrence(
        chore,
        new Date('2024-01-01'),
        new Date('2024-01-05')
      );
      expect(dates).toEqual([
        '2024-01-01',
        '2024-01-02',
        '2024-01-03',
        '2024-01-04',
        '2024-01-05',
      ]);
    });

    it('respects startDate', () => {
      const chore = makeChore({
        recurrence: { frequency: 'daily', startDate: '2024-01-03' },
      });
      const dates = expandRecurrence(
        chore,
        new Date('2024-01-01'),
        new Date('2024-01-05')
      );
      expect(dates).toEqual(['2024-01-03', '2024-01-04', '2024-01-05']);
    });

    it('respects endDate', () => {
      const chore = makeChore({
        recurrence: { frequency: 'daily', startDate: '2024-01-01', endDate: '2024-01-03' },
      });
      const dates = expandRecurrence(
        chore,
        new Date('2024-01-01'),
        new Date('2024-01-05')
      );
      expect(dates).toEqual(['2024-01-01', '2024-01-02', '2024-01-03']);
    });

    it('returns empty for range before startDate', () => {
      const chore = makeChore({
        recurrence: { frequency: 'daily', startDate: '2024-02-01' },
      });
      const dates = expandRecurrence(
        chore,
        new Date('2024-01-01'),
        new Date('2024-01-31')
      );
      expect(dates).toEqual([]);
    });
  });

  describe('weekly', () => {
    it('generates dates for specified days of week', () => {
      const chore = makeChore({
        recurrence: {
          frequency: 'weekly',
          daysOfWeek: [1, 4], // Mon, Thu
          startDate: '2024-01-01', // Monday
        },
      });
      const dates = expandRecurrence(
        chore,
        new Date('2024-01-01'),
        new Date('2024-01-14')
      );
      // Mon 1/1, Thu 1/4, Mon 1/8, Thu 1/11, Mon?
      expect(dates).toContain('2024-01-01'); // Mon
      expect(dates).toContain('2024-01-04'); // Thu
      expect(dates).toContain('2024-01-08'); // Mon
      expect(dates).toContain('2024-01-11'); // Thu
      expect(dates).not.toContain('2024-01-02'); // Tue
    });

    it('defaults to startDate day of week if daysOfWeek not specified', () => {
      const chore = makeChore({
        recurrence: {
          frequency: 'weekly',
          startDate: '2024-01-03', // Wednesday
        },
      });
      const dates = expandRecurrence(
        chore,
        new Date('2024-01-01'),
        new Date('2024-01-21')
      );
      // Should only have Wednesdays: 1/3, 1/10, 1/17
      expect(dates).toEqual(['2024-01-03', '2024-01-10', '2024-01-17']);
    });
  });

  describe('monthly', () => {
    it('generates dates on specified day of month', () => {
      const chore = makeChore({
        recurrence: {
          frequency: 'monthly',
          dayOfMonth: 15,
          startDate: '2024-01-01',
        },
      });
      const dates = expandRecurrence(
        chore,
        new Date('2024-01-01'),
        new Date('2024-04-30')
      );
      expect(dates).toEqual([
        '2024-01-15',
        '2024-02-15',
        '2024-03-15',
        '2024-04-15',
      ]);
    });

    it('handles month boundaries (day 31 in Feb)', () => {
      const chore = makeChore({
        recurrence: {
          frequency: 'monthly',
          dayOfMonth: 31,
          startDate: '2024-01-01',
        },
      });
      const dates = expandRecurrence(
        chore,
        new Date('2024-01-01'),
        new Date('2024-04-30')
      );
      expect(dates).toContain('2024-01-31');
      expect(dates).toContain('2024-02-29'); // 2024 is a leap year
      expect(dates).toContain('2024-03-31');
      expect(dates).toContain('2024-04-30');
    });

    it('handles leap year Feb 29', () => {
      const chore = makeChore({
        recurrence: {
          frequency: 'monthly',
          dayOfMonth: 29,
          startDate: '2024-01-01',
        },
      });
      const dates = expandRecurrence(
        chore,
        new Date('2024-02-01'),
        new Date('2024-03-31')
      );
      expect(dates).toContain('2024-02-29');
      expect(dates).toContain('2024-03-29');
    });

    it('handles non-leap year Feb 29', () => {
      const chore = makeChore({
        recurrence: {
          frequency: 'monthly',
          dayOfMonth: 29,
          startDate: '2023-01-01',
        },
      });
      const dates = expandRecurrence(
        chore,
        new Date('2023-02-01'),
        new Date('2023-02-28')
      );
      // Feb 2023 has only 28 days, so day 29 → 28
      expect(dates).toContain('2023-02-28');
    });
  });
});
