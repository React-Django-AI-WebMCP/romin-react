import { useMemo } from 'react';
import type { TimeEntry } from '@/types';
import { formatDayLabel, formatDateShort, toISODate } from '@/utils/dateUtils';
import { cn } from '@/lib/utils';
import { DraggableEntryCard } from './DraggableEntryCard';

export const HOURS_START = 6;
export const HOURS_END = 22;
const SLOTS_PER_HOUR = 2;
export const TOTAL_SLOTS = (HOURS_END - HOURS_START) * SLOTS_PER_HOUR;
export const MINUTES_PER_SLOT = 60 / SLOTS_PER_HOUR;
const ROW_HEIGHT = 48;

export interface CalendarGridProps {
  weekDates: Date[];
  entries: TimeEntry[];
  entriesInConflict?: Set<string>;
  getEntryStyle?: (entry: TimeEntry) => string;
  renderEntryCard: (entry: TimeEntry) => React.ReactNode;
  dropTargetDate?: string | null;
  onEntryClick?: (entry: TimeEntry) => void;
}

export function CalendarGrid({
  weekDates,
  entries,
  entriesInConflict = new Set(),
  getEntryStyle,
  renderEntryCard,
  dropTargetDate,
  onEntryClick,
}: CalendarGridProps) {
  const timeSlots = useMemo(() => {
    const slots: number[] = [];
    for (let i = 0; i < TOTAL_SLOTS; i++) {
      slots.push(HOURS_START * 60 + i * MINUTES_PER_SLOT);
    }
    return slots;
  }, []);

  const entriesByDay = useMemo(() => {
    const map = new Map<string, TimeEntry[]>();
    for (const e of entries) {
      const list = map.get(e.date) ?? [];
      list.push(e);
      map.set(e.date, list);
    }
    return map;
  }, [entries]);

  return (
    <div className="flex flex-col overflow-auto">
      <div
        className="relative min-w-[600px]"
        style={{
          display: 'grid',
          gridTemplateColumns: `80px repeat(${weekDates.length}, minmax(120px, 1fr))`,
          gridTemplateRows: `40px repeat(${TOTAL_SLOTS}, ${ROW_HEIGHT}px)`,
        }}
      >
        {/* Header: empty corner */}
        <div className="border-b border-r border-border-primary bg-background-secondary" />
        {/* Day headers */}
        {weekDates.map((d) => (
          <div
            key={d.toISOString()}
            className={cn(
              'border-b border-r border-border-primary bg-background-secondary p-2 text-center',
              dropTargetDate === toISODate(d) && 'bg-background-brand'
            )}
          >
            <div className="text-t14_caption text-text-tertiary">{formatDayLabel(d)}</div>
            <div className="text-t10_body_2 font-medium text-text-primary">{formatDateShort(d)}</div>
          </div>
        ))}
        {/* Time labels + day columns */}
        {timeSlots.map((slotMinutes) => {
          const hour = Math.floor(slotMinutes / 60);
          const min = slotMinutes % 60;
          const label = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
          return (
            <div key={`time-${slotMinutes}`} className="contents">
              <div className="border-b border-r border-border-primary bg-background-secondary py-1 pr-2 text-right text-t14_caption text-text-tertiary">
                {label}
              </div>
              {weekDates.map((d) => (
                <div
                  key={`${toISODate(d)}-${slotMinutes}`}
                  className="border-b border-r border-border-primary bg-background-primary"
                />
              ))}
            </div>
          );
        })}
        {/* Entry blocks: positioned per day column */}
        {weekDates.map((d, colIndex) => {
          const dateStr = toISODate(d);
          const dayEntries = entriesByDay.get(dateStr) ?? [];
          return (
            <div
              key={`entries-${dateStr}`}
              className="pointer-events-none"
              style={{
                gridColumn: colIndex + 2,
                gridRow: `2 / -1`,
                display: 'grid',
                gridTemplateRows: `repeat(${TOTAL_SLOTS}, ${ROW_HEIGHT}px)`,
              }}
            >
              {dayEntries.map((entry) => {
                const slotStart =
                  (entry.startMinutes - HOURS_START * 60) / MINUTES_PER_SLOT;
                const slotSpan = Math.max(
                  1,
                  Math.ceil((entry.endMinutes - entry.startMinutes) / MINUTES_PER_SLOT)
                );
                const conflict = entriesInConflict.has(entry.id);
                return (
                  <div
                    key={entry.id}
                    role="button"
                    tabIndex={0}
                    className={cn(
                      'pointer-events-auto flex cursor-pointer flex-col justify-center rounded border border-border-primary bg-background-secondary px-2',
                      getEntryStyle?.(entry) ?? 'bg-background-brand',
                      conflict && 'border-2 border-text-alerts-error'
                    )}
                    style={{
                      gridRowStart: Math.floor(slotStart) + 1,
                      gridRowEnd: `span ${Math.ceil(slotSpan)}`,
                      ...(entry.isProjected ? { borderStyle: 'dashed' } : {}),
                    }}
                    data-entry-id={entry.id}
                    onClick={(e) => { e.stopPropagation(); onEntryClick?.(entry); }}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onEntryClick?.(entry); } }}
                  >
                    <DraggableEntryCard entry={entry}>
                      {renderEntryCard(entry)}
                    </DraggableEntryCard>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
