import type { TimeEntry } from '@/types';
import { formatDurationMinutes, getEntryDurationMinutes } from '@/types';

export interface UnsubmittedAuditViewProps {
  entries: TimeEntry[];
}

export function UnsubmittedAuditView({ entries }: UnsubmittedAuditViewProps) {
  const unsubmitted = entries.filter((e) => e.submitted === false);

  return (
    <div className="flex flex-col gap-4 p-4">
      <h2 className="text-t5_sub_heading_3 text-text-primary">Unsubmitted time entries</h2>
      <div className="overflow-auto rounded-md border border-border-primary">
        <table className="w-full min-w-[400px] border-collapse text-left text-t10_body_2">
          <thead>
            <tr className="border-b border-border-primary bg-background-secondary">
              <th className="p-2 font-medium text-text-primary">Date</th>
              <th className="p-2 font-medium text-text-primary">Project</th>
              <th className="p-2 font-medium text-text-primary">Task</th>
              <th className="p-2 font-medium text-text-primary">Duration</th>
              <th className="p-2 font-medium text-text-primary">Submission status</th>
            </tr>
          </thead>
          <tbody>
            {unsubmitted.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-4 text-center text-text-secondary">
                  No unsubmitted entries
                </td>
              </tr>
            ) : (
              unsubmitted.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-border-primary bg-background-primary"
                >
                  <td className="p-2 text-text-primary">{entry.date}</td>
                  <td className="p-2 text-text-primary">{entry.projectName}</td>
                  <td className="p-2 text-text-primary">{entry.taskName}</td>
                  <td className="p-2 text-text-secondary">
                    {formatDurationMinutes(getEntryDurationMinutes(entry))}
                  </td>
                  <td className="p-2 text-text-secondary">Not submitted</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
