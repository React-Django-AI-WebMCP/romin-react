import { useDraggable } from '@dnd-kit/core';
import type { TimeEntry } from '@/types';

interface DraggableEntryCardProps {
  entry: TimeEntry;
  children: React.ReactNode;
}

export function DraggableEntryCard({ entry, children }: DraggableEntryCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: entry.id,
    data: { type: 'entry' as const, entryId: entry.id },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={isDragging ? 'opacity-50' : undefined}
    >
      {children}
    </div>
  );
}
