/**
 * Domain types for Time Tracker — Nexus (from requirement document).
 */

export interface Project {
  id: string;
  name: string;
}

export interface Task {
  id: string;
  name: string;
  projectId: string;
}

export type EntryStatus = 'draft' | 'submitted' | 'approved';

export interface TimeEntry {
  id: string;
  taskId: string;
  taskName: string;
  projectId: string;
  projectName: string;
  /** ISO date string (YYYY-MM-DD) */
  date: string;
  /** Time in minutes from midnight (0–1439) */
  startMinutes: number;
  /** Time in minutes from midnight (0–1439), must be >= startMinutes */
  endMinutes: number;
  description?: string;
  status?: EntryStatus;
  /** Projected/planned entry (e.g. dashed border in UI) */
  isProjected?: boolean;
  /** Unsubmitted for audit view */
  submitted?: boolean;
}

export function formatDurationMinutes(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function getEntryDurationMinutes(entry: TimeEntry): number {
  return entry.endMinutes - entry.startMinutes;
}
