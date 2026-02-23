import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/common/ui/dialog';
import { Button } from '@/components/common/ui/button';
import { Input } from '@/components/common/ui/input';
import { Label } from '@/components/common/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/common/ui/select';
import {
  timeEntryFormSchema,
  type TimeEntryFormData,
  formatMinutesToTime,
} from '@/lib/validators';
import type { TimeEntry, Project } from '@/types';

interface EntryFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projects: Project[];
  entry?: TimeEntry | null;
  onSubmit: (data: TimeEntryFormData) => void;
}

const defaultValues: TimeEntryFormData = {
  taskName: '',
  projectId: '',
  date: new Date().toISOString().slice(0, 10),
  startTime: '09:00',
  endTime: '10:00',
  description: '',
};

export function EntryFormModal({
  open,
  onOpenChange,
  projects,
  entry,
  onSubmit,
}: EntryFormModalProps) {
  const isEdit = !!entry;

  const form = useForm<TimeEntryFormData>({
    resolver: zodResolver(timeEntryFormSchema),
    defaultValues,
    values: entry
      ? {
          taskName: entry.taskName,
          projectId: entry.projectId,
          date: entry.date,
          startTime: formatMinutesToTime(entry.startMinutes),
          endTime: formatMinutesToTime(entry.endMinutes),
          description: entry.description ?? '',
        }
      : undefined,
  });

  const handleSubmit = form.handleSubmit((data) => {
    onSubmit(data);
    onOpenChange(false);
    form.reset(defaultValues);
  });

  const handleCancel = () => {
    onOpenChange(false);
    form.reset(entry ? undefined : defaultValues);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Add Entry Details' : 'New Task Entry'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor="taskName">Task</Label>
            <Input
              id="taskName"
              placeholder="Task name"
              {...form.register('taskName')}
            />
            {form.formState.errors.taskName && (
              <p className="text-t14_caption text-text-alerts-error">
                {form.formState.errors.taskName.message}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="projectId">Project</Label>
            <Select
              value={form.watch('projectId')}
              onValueChange={(v) => form.setValue('projectId', v)}
            >
              <SelectTrigger id="projectId">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.formState.errors.projectId && (
              <p className="text-t14_caption text-text-alerts-error">
                {form.formState.errors.projectId.message}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" {...form.register('date')} />
              {form.formState.errors.date && (
                <p className="text-t14_caption text-text-alerts-error">
                  {form.formState.errors.date.message}
                </p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="startTime">Start time</Label>
              <Input id="startTime" type="time" {...form.register('startTime')} />
              {form.formState.errors.startTime && (
                <p className="text-t14_caption text-text-alerts-error">
                  {form.formState.errors.startTime.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="endTime">End time</Label>
              <Input id="endTime" type="time" {...form.register('endTime')} />
              {form.formState.errors.endTime && (
                <p className="text-t14_caption text-text-alerts-error">
                  {form.formState.errors.endTime.message}
                </p>
              )}
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description (optional)</Label>
            <textarea
              id="description"
              className="flex min-h-20 w-full rounded-md border border-border-primary bg-background-primary px-3 py-2 text-t10_body_2 text-text-primary placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focusRing-primary disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Description"
              {...form.register('description')}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit">{isEdit ? 'Save' : 'Add'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
