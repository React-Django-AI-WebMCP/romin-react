import { useMemo, useState } from 'react';
import type { TimeEntry, Project } from '@/types';
import { formatDurationMinutes, getEntryDurationMinutes } from '@/types';
import { Button } from '@/components/common/ui/button';
import { Input } from '@/components/common/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/common/ui/select';

export interface EntryListViewProps {
  entries: TimeEntry[];
  projects: Project[];
  onEditEntry: (entry: TimeEntry) => void;
  onDeleteEntry: (entry: TimeEntry) => void;
}

export function EntryListView({
  entries,
  projects,
  onEditEntry,
  onDeleteEntry,
}: EntryListViewProps) {
  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filteredEntries = useMemo(() => {
    return entries.filter((e) => {
      if (search.trim()) {
        const q = search.toLowerCase();
        if (!e.taskName.toLowerCase().includes(q) && !e.projectName.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (projectFilter !== 'all' && e.projectId !== projectFilter) return false;
      if (statusFilter !== 'all' && (e.status ?? '') !== statusFilter) return false;
      if (dateFrom && e.date < dateFrom) return false;
      if (dateTo && e.date > dateTo) return false;
      return true;
    });
  }, [entries, search, projectFilter, statusFilter, dateFrom, dateTo]);

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          placeholder="Search for a task…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-48"
          aria-label="Search by task name"
        />
        <Select value={projectFilter} onValueChange={setProjectFilter}>
          <SelectTrigger className="w-40" aria-label="Filter by project">
            <SelectValue placeholder="All Projects" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            {projects.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36" aria-label="Filter by status">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="submitted">Submitted</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
          </SelectContent>
        </Select>
        <Input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="w-40"
          aria-label="Date from"
        />
        <Input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="w-40"
          aria-label="Date to"
        />
      </div>
      <div className="overflow-auto rounded-md border border-border-primary">
        <table className="w-full min-w-[600px] border-collapse text-left text-t10_body_2">
          <thead>
            <tr className="border-b border-border-primary bg-background-secondary">
              <th className="p-2 font-medium text-text-primary">Date</th>
              <th className="p-2 font-medium text-text-primary">Project</th>
              <th className="p-2 font-medium text-text-primary">Task</th>
              <th className="p-2 font-medium text-text-primary">Duration</th>
              <th className="p-2 font-medium text-text-primary">Description</th>
              <th className="p-2 font-medium text-text-primary">Status</th>
              <th className="p-2 font-medium text-text-primary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEntries.map((entry) => (
              <tr
                key={entry.id}
                className="border-b border-border-primary bg-background-primary transition-colors hover:bg-background-tertiary"
              >
                <td className="p-2 text-text-primary">{entry.date}</td>
                <td className="p-2 text-text-primary">{entry.projectName}</td>
                <td className="p-2 text-text-primary">{entry.taskName}</td>
                <td className="p-2 text-text-secondary">
                  {formatDurationMinutes(getEntryDurationMinutes(entry))}
                </td>
                <td className="max-w-48 truncate p-2 text-text-secondary">
                  {entry.description ?? '—'}
                </td>
                <td className="p-2 text-text-secondary">{entry.status ?? '—'}</td>
                <td className="p-2">
                  <div className="flex gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => onEditEntry(entry)}
                      aria-label={`Edit entry ${entry.taskName}`}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteEntry(entry)}
                      aria-label={`Delete entry ${entry.taskName}`}
                      className="text-text-alerts-error hover:text-text-danger"
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
