import { useDroppable } from '@dnd-kit/core';
import { cn } from '@/lib/utils';

interface DroppableDayProps {
  dateId: string;
  isOver: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function DroppableDay({ dateId, isOver, className, style }: DroppableDayProps) {
  const { setNodeRef } = useDroppable({
    id: `day-${dateId}`,
  });

  return (
    <div
      ref={setNodeRef}
      className={cn('flex-1 min-w-0', isOver && 'bg-background-brand/20', className)}
      style={{ minWidth: 120, ...style }}
    />
  );
}
