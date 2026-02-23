import { useDraggable } from '@dnd-kit/core';
import type { Task } from '@/types';

interface DraggableTaskItemProps {
  task: Task;
  children: React.ReactNode;
  className?: string;
}

export function DraggableTaskItem({ task, children, className }: DraggableTaskItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
    data: { type: 'task' as const, taskId: task.id },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={isDragging ? 'opacity-50 ' + (className ?? '') : className}
    >
      {children}
    </div>
  );
}
