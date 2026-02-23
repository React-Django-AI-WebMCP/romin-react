import { createSlice } from '@reduxjs/toolkit';
import type { TimeEntry, Task, Project } from '@/types';

const mockProjects: Project[] = [
  { id: 'p1', name: 'Project Alpha' },
  { id: 'p2', name: 'Project Beta' },
  { id: 'p3', name: 'Internal' },
];

const mockTasks: Task[] = [
  { id: 't1', name: 'Design review', projectId: 'p1' },
  { id: 't2', name: 'API integration', projectId: 'p1' },
  { id: 't3', name: 'Documentation', projectId: 'p2' },
  { id: 't4', name: 'Standup', projectId: 'p3' },
  { id: 't5', name: 'Sprint planning', projectId: 'p3' },
];

const today = new Date().toISOString().slice(0, 10);

const mockEntries: TimeEntry[] = [
  {
    id: 'e1',
    taskId: 't1',
    taskName: 'Design review',
    projectId: 'p1',
    projectName: 'Project Alpha',
    date: today,
    startMinutes: 9 * 60,
    endMinutes: 10 * 60 + 30,
    status: 'submitted',
    submitted: true,
  },
  {
    id: 'e2',
    taskId: 't2',
    taskName: 'API integration',
    projectId: 'p1',
    projectName: 'Project Alpha',
    date: today,
    startMinutes: 11 * 60,
    endMinutes: 13 * 60,
    status: 'draft',
    submitted: false,
  },
  {
    id: 'e3',
    taskId: 't4',
    taskName: 'Standup',
    projectId: 'p3',
    projectName: 'Internal',
    date: today,
    startMinutes: 14 * 60,
    endMinutes: 14 * 60 + 30,
    status: 'submitted',
    submitted: true,
  },
];

function nextId(prefix: string, existing: { id: string }[]): string {
  const max = existing
    .filter((x) => x.id.startsWith(prefix))
    .map((x) => parseInt(x.id.slice(prefix.length), 10) || 0)
    .reduce((a, b) => Math.max(a, b), 0);
  return `${prefix}${max + 1}`;
}

interface TimeTrackerState {
  entries: TimeEntry[];
  tasks: Task[];
  projects: Project[];
}

const initialState: TimeTrackerState = {
  entries: mockEntries,
  tasks: mockTasks,
  projects: mockProjects,
};

const timeTrackerSlice = createSlice({
  name: 'timeTracker',
  initialState,
  reducers: {
    setEntries: (state, action: { payload: TimeEntry[] }) => {
      state.entries = action.payload;
    },
    addEntry: (state, action: { payload: TimeEntry }) => {
      state.entries.push(action.payload);
    },
    updateEntry: (state, action: { payload: TimeEntry }) => {
      const i = state.entries.findIndex((e) => e.id === action.payload.id);
      if (i !== -1) state.entries[i] = action.payload;
    },
    removeEntry: (state, action: { payload: string }) => {
      state.entries = state.entries.filter((e) => e.id !== action.payload);
    },
    moveEntryToDate: (state, action: { payload: { entryId: string; date: string } }) => {
      const entry = state.entries.find((e) => e.id === action.payload.entryId);
      if (entry) entry.date = action.payload.date;
    },
    createEntryFromTask: (
      state,
      action: {
        payload: {
          taskId: string;
          date: string;
          startMinutes: number;
          endMinutes: number;
        };
      }
    ) => {
      const { taskId, date, startMinutes, endMinutes } = action.payload;
      const task = state.tasks.find((t) => t.id === taskId);
      const project = task ? state.projects.find((p) => p.id === task.projectId) : null;
      if (!task || !project) return;
      const entry: TimeEntry = {
        id: nextId('e', state.entries),
        taskId: task.id,
        taskName: task.name,
        projectId: project.id,
        projectName: project.name,
        date,
        startMinutes,
        endMinutes,
        status: 'draft',
        submitted: false,
      };
      state.entries.push(entry);
    },
  },
});

export const {
  setEntries,
  addEntry,
  updateEntry,
  removeEntry,
  moveEntryToDate,
  createEntryFromTask,
} = timeTrackerSlice.actions;

export default timeTrackerSlice.reducer;
