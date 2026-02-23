import { useCallback, useMemo, useState } from 'react';
import type { TimeEntryFormData } from '@/lib/validators';
import { parseTimeToMinutes } from '@/lib/validators';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  type DragOverEvent,
} from '@dnd-kit/core';
import { useDispatch, useSelector } from 'react-redux';
import type { TimeEntry } from '@/types';
import { formatDurationMinutes, getEntryDurationMinutes } from '@/types';
import { moveEntryToDate, createEntryFromTask, addEntry, updateEntry, removeEntry } from '@/store/timeTrackerSlice';
import type { RootState } from '@/store/store';
import { toISODate, getWeekStart, getWeekDates } from '@/utils/dateUtils';
import { CalendarGrid } from './CalendarGrid';
import { TaskListPane } from './TaskListPane';
import { DroppableDay } from './DroppableDay';
import { EntryFormModal } from './EntryFormModal';
import { EntryListView } from './EntryListView';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import { UnsubmittedAuditView } from './UnsubmittedAuditView';
import { getEntriesInConflict } from '@/utils/conflictUtils';
import { Button } from '@/components/common/ui/button';

const DEFAULT_TASK_DROP_START = 9 * 60; // 9:00
const DEFAULT_TASK_DROP_DURATION = 60; // 1 hour

export function TimeTrackerDnd() {
  const dispatch = useDispatch();
  const entries = useSelector((state: RootState) => state.timeTracker.entries);
  const tasks = useSelector((state: RootState) => state.timeTracker.tasks);
  const projects = useSelector((state: RootState) => state.timeTracker.projects);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<'entry' | 'task' | null>(null);
  const [overDate, setOverDate] = useState<string | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editEntry, setEditEntry] = useState<TimeEntry | null>(null);
  const [view, setView] = useState<'calendar' | 'list' | 'audit'>('calendar');
  const [entryToDelete, setEntryToDelete] = useState<TimeEntry | null>(null);

  const weekStart = getWeekStart(new Date());
  const weekDates = getWeekDates(weekStart, 7);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
    const data = event.active.data.current;
    if (data?.type === 'entry') setActiveType('entry');
    else if (data?.type === 'task') setActiveType('task');
    else setActiveType(null);
  }, []);

  const handleDragOver = useCallback((event: DragOverEvent) => {
    const id = event.over?.id;
    if (id && typeof id === 'string' && id.startsWith('day-')) {
      setOverDate(id.slice(4));
    } else {
      setOverDate(null);
    }
  }, []);

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const over = event.over;
      setActiveId(null);
      setActiveType(null);
      setOverDate(null);
      if (!over?.id || typeof over.id !== 'string' || !over.id.startsWith('day-')) return;
      const date = over.id.slice(4);
      const data = event.active.data.current;
      if (data?.type === 'entry' && data.entryId) {
        dispatch(moveEntryToDate({ entryId: data.entryId, date }));
      } else if (data?.type === 'task' && data.taskId) {
        dispatch(
          createEntryFromTask({
            taskId: data.taskId,
            date,
            startMinutes: DEFAULT_TASK_DROP_START,
            endMinutes: DEFAULT_TASK_DROP_START + DEFAULT_TASK_DROP_DURATION,
          })
        );
      }
    },
    [dispatch]
  );

  const activeEntry = activeType === 'entry' && activeId ? entries.find((e) => e.id === activeId) : null;
  const activeTask = activeType === 'task' && activeId ? tasks.find((t) => t.id === activeId) : null;

  const entriesInConflict = useMemo(() => getEntriesInConflict(entries), [entries]);

  const handleEntryFormSubmit = useCallback(
    (data: TimeEntryFormData) => {
      const startMinutes = parseTimeToMinutes(data.startTime) ?? 0;
      const endMinutes = parseTimeToMinutes(data.endTime) ?? 0;
      const project = projects.find((p) => p.id === data.projectId);
      const projectName = project?.name ?? '';

      if (editEntry) {
        dispatch(
          updateEntry({
            ...editEntry,
            taskName: data.taskName,
            projectId: data.projectId,
            projectName,
            date: data.date,
            startMinutes,
            endMinutes,
            description: data.description,
          })
        );
        setEditEntry(null);
      } else {
        const nextId = 'e' + (entries.length + 1);
        dispatch(
          addEntry({
            id: nextId,
            taskId: '',
            taskName: data.taskName,
            projectId: data.projectId,
            projectName,
            date: data.date,
            startMinutes,
            endMinutes,
            description: data.description,
            status: 'draft',
            submitted: false,
          })
        );
      }
    },
    [dispatch, editEntry, entries.length, projects]
  );

  return (
    <>
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex h-full flex-1 flex-col overflow-hidden">
        <div className="flex shrink-0 items-center justify-between border-b border-border-primary px-4 py-2">
          <div className="flex gap-1">
            <Button
              variant={view === 'calendar' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setView('calendar')}
            >
              Calendar
            </Button>
            <Button
              variant={view === 'list' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setView('list')}
            >
              List
            </Button>
            <Button
              variant={view === 'audit' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setView('audit')}
            >
              Audit
            </Button>
          </div>
          <Button onClick={() => { setEditEntry(null); setAddModalOpen(true); }}>Add entry</Button>
        </div>
        <div className="flex flex-1 overflow-hidden">
        {view === 'calendar' && (
          <>
        <TaskListPane
          tasks={tasks}
          selectedTaskId={null}
          renderTaskItem={(task) => (
            <span className="text-t10_body_2">{task.name}</span>
          )}
        />
        <div className="relative flex flex-1 flex-col overflow-auto p-4">
          <CalendarGrid
            weekDates={weekDates}
            entries={entries}
            entriesInConflict={entriesInConflict}
            renderEntryCard={(entry) => (
              <>
                <span className="text-t10_body_2 font-medium text-text-primary">{entry.taskName}</span>
                <span className="text-t14_caption text-text-secondary">
                  {formatDurationMinutes(getEntryDurationMinutes(entry))}
                </span>
              </>
            )}
            dropTargetDate={overDate}
            onEntryClick={setEditEntry}
          />
          {/* Droppable day columns overlay - pointer-events auto when dragging so drops work */}
          <div
            className="absolute flex gap-0"
            style={{
              left: 96,
              top: 16,
              right: 16,
              bottom: 16,
              pointerEvents: activeId ? 'auto' : 'none',
            }}
          >
            {weekDates.map((d) => {
              const dateStr = toISODate(d);
              return (
                <DroppableDay
                  key={dateStr}
                  dateId={dateStr}
                  isOver={overDate === dateStr}
                />
              );
            })}
          </div>
        </div>
          </>
        )}
        {view === 'list' && (
          <div className="flex-1 overflow-auto">
            <EntryListView
              entries={entries}
              projects={projects}
              onEditEntry={setEditEntry}
              onDeleteEntry={setEntryToDelete}
            />
          </div>
        )}
        {view === 'audit' && (
          <div className="flex-1 overflow-auto">
            <UnsubmittedAuditView entries={entries} />
          </div>
        )}
        </div>
      </div>
      <DragOverlay>
        {activeEntry ? (
          <div className="rounded border border-border-primary bg-background-secondary px-3 py-2 shadow-elevation300 opacity-90">
            <span className="text-t10_body_2 font-medium">{activeEntry.taskName}</span>
            <span className="ml-2 text-t14_caption text-text-secondary">
              {formatDurationMinutes(getEntryDurationMinutes(activeEntry))}
            </span>
          </div>
        ) : activeTask ? (
          <div className="rounded border border-border-primary bg-background-secondary px-3 py-2 shadow-elevation300 opacity-90">
            <span className="text-t10_body_2 font-medium">{activeTask.name}</span>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
    <EntryFormModal
      open={addModalOpen || !!editEntry}
      onOpenChange={(open) => {
        if (!open) {
          setAddModalOpen(false);
          setEditEntry(null);
        }
      }}
      projects={projects}
      entry={editEntry}
      onSubmit={handleEntryFormSubmit}
    />
    <DeleteConfirmModal
      open={!!entryToDelete}
      onOpenChange={(open) => !open && setEntryToDelete(null)}
      entry={entryToDelete}
      onConfirm={() => {
        if (entryToDelete) {
          dispatch(removeEntry(entryToDelete.id));
          setEntryToDelete(null);
        }
      }}
    />
    </>
  );
}
