import type { Task } from '@/types';
import { cn } from '@/lib/utils';
import { DraggableTaskItem } from './DraggableTaskItem';

export interface TaskListPaneProps {
  tasks: Task[];
  selectedTaskId: string | null;
  onTaskSelect?: (taskId: string) => void;
  renderTaskItem: (task: Task) => React.ReactNode;
  className?: string;
}

export function TaskListPane({
  tasks,
  selectedTaskId,
  onTaskSelect,
  renderTaskItem,
  className,
}: TaskListPaneProps) {
  return (
    <aside
      className={cn('flex w-56 shrink-0 flex-col border-r border-border-primary bg-background-secondary', className)}
      aria-label="Task list"
    >
      <div className="border-b border-border-primary p-2">
        <h2 className="text-t7_section_title_2 text-text-primary">Tasks</h2>
      </div>
      <ul className="flex flex-1 flex-col gap-1 overflow-auto p-2">
        {tasks.map((task) => (
          <li key={task.id}>
            <DraggableTaskItem
              task={task}
              className={cn(
                'cursor-grab rounded-md border border-border-primary bg-background-primary px-2 py-2 text-t10_body_2 text-text-primary transition-colors hover:bg-background-tertiary active:cursor-grabbing',
                selectedTaskId === task.id && 'bg-background-brand border-text-brand'
              )}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onTaskSelect?.(task.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onTaskSelect?.(task.id);
                  }
                }}
                data-task-id={task.id}
              >
                {renderTaskItem(task)}
              </div>
            </DraggableTaskItem>
          </li>
        ))}
      </ul>
    </aside>
  );
}
