import { z } from 'zod';

/**
 * Schema for time entry form (add/edit).
 * Required: task name, project id, start time, end time, date.
 */
export const timeEntryFormSchema = z
  .object({
    taskName: z.string().min(1, 'Task is required'),
    projectId: z.string().min(1, 'Project is required'),
    date: z.string().min(1, 'Date is required'),
    startTime: z.string().min(1, 'Start time is required'),
    endTime: z.string().min(1, 'End time is required'),
    description: z.string().optional(),
  })
  .refine(
    (data) => {
      const start = parseTimeToMinutes(data.startTime);
      const end = parseTimeToMinutes(data.endTime);
      return start != null && end != null && end > start;
    },
    { message: 'End time must be after start time', path: ['endTime'] }
  );

export type TimeEntryFormData = z.infer<typeof timeEntryFormSchema>;

/** Parse "HH:mm" to minutes from midnight, or null if invalid */
export function parseTimeToMinutes(time: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!match) return null;
  const h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

/** Format minutes from midnight to "HH:mm" */
export function formatMinutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}
