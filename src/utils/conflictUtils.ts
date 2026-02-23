import type { TimeEntry } from '@/types';

/**
 * Two entries overlap if they share the same date and their time ranges intersect.
 */
function entriesOverlap(a: TimeEntry, b: TimeEntry): boolean {
  if (a.date !== b.date) return false;
  return a.startMinutes < b.endMinutes && b.startMinutes < a.endMinutes;
}

/**
 * Returns a set of entry IDs that are part of at least one conflict (overlapping pair).
 */
export function getEntriesInConflict(entries: TimeEntry[]): Set<string> {
  const conflictIds = new Set<string>();
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      if (entriesOverlap(entries[i], entries[j])) {
        conflictIds.add(entries[i].id);
        conflictIds.add(entries[j].id);
      }
    }
  }
  return conflictIds;
}
