# Combined Requirement & UI Documentation

## 1. Document Purpose & Rules (non-negotiable)

- This document describes **WHAT** the system must do and **WHAT** is visible and interactable in the UI; it does not describe **HOW** (no APIs, database schemas, backend or frontend logic, or technical architecture).
- Do not invent logic; where behavior or rules are ambiguous, mark them as **NEEDS CLARIFICATION**.
- Use simple, human-readable language.

---

## 2. System / Module Description

- **Name**: Time Tracker — Nexus
- **Scope**: The Time Tracker module allows users to view and manage time entries on a calendar, drag and drop entries (including from a task list) to assign them to days and times, add or edit entries, filter and search entries, and view timesheet conflicts and unsubmitted audit information. Smaller or mobile-specific components are out of scope for this document.
- **Design reference**: [02.1 Time Tracker - Nexus (Figma)](https://www.figma.com/design/4Qf2rnpZ0qrOpR6vilPUQ3/02.1-Time-Tracker---Nexus?node-id=12568-210659) — node `12568:210659`.

---

## 3. Functional Requirements (WHAT the system must do)

### 3.1 Drag and drop (entries and task list)

- The system must allow the user to select and drag a time entry.
- The system must show visual feedback that an entry is being dragged (e.g. a ghost or semi-transparent copy following the pointer).
- The system must treat drop targets as **days**; dropping an entry on a valid drop target must move or assign that entry to that day.
- When the user drops an entry on an **invalid** drop target, the system must **revert** the entry (return it to its previous position or state).
- The system must allow the user to **drag from the task list** to add an entry for that task at a **particular time on a particular date** on the calendar.
- After a valid drop, the system must update the display so the entry appears in its new location.

### 3.2 Calendar and task list

- The system must display a calendar view showing existing time entries.
- The system must show a task list (e.g. in a left pane or sidebar) from which the user can drag a task onto the calendar to create an entry at a chosen time and date.
- The system must provide clear visual feedback when a task or entry is selected or being dragged.

### 3.3 Timesheet conflicts

- A **timesheet conflict** is when an entry **overlaps with another entry in the same time duration** (same time range).
- The system must detect overlapping time entries and treat them as conflicts (overlapped).
- The system must show that entries are in conflict (e.g. overlap indication, warning icon, or callout).
- The system may show a way to review or acknowledge conflicts (e.g. a “Review Timesheet Conflicts” modal); the exact mechanism is as shown in the design. Projected entries, if present, must be distinguishable from actual entries (e.g. different style or label).

### 3.4 Adding and editing entries

- The system must allow the user to start adding a new time entry or placeholder.
- The system must present a form or modal to capture at least: task (or task name), project, time (start/end or duration), date, and optionally description.
- The system must allow the user to submit the new entry and then show it on the calendar (or in the relevant list).
- The system must allow the user to edit an existing time entry (e.g. via an “Add Entry Details” or edit form/modal with pre-filled fields).
- The system must validate required fields before an entry can be added or saved; invalid submissions must not create or update the entry.

### 3.5 Entry list, filters, and search

- The system must allow the user to view a list (e.g. table) of time entries with at least: date, project, task, duration, and optionally description and status.
- The system must provide filtering (e.g. by project, date range, status) and search (e.g. by task name) so the user can narrow the list.
- The system must show the filtered or search results in the list/table.

### 3.6 Destructive actions and audit

- The system must ask for confirmation before performing destructive actions (e.g. deleting an entry), using a clear prompt (e.g. “Are you sure you want to delete this entry?”) with options such as Yes / No.
- The system must track and display **unsubmitted** time entries (e.g. in an audit log or dedicated list) so the user can see which entries are not yet submitted.

---

## 4. UI Documentation (WHAT is visible and interactable)

### 4.1 Layout and navigation

- **Left sidebar**: Vertical navigation with icons for areas such as Dashboard, Time, Projects, Reports, Settings, Notifications. “Time” (or equivalent) can be highlighted to indicate the current section.
- **Top header**: Shows context such as “Today — [day], [date]”, a search input, and user/profile controls.
- **Main content area**: Shows either the calendar view, the entry list/table, or other views depending on context. Content is structured in clear sections (e.g. calendar grid, task list pane, table, filters).

### 4.2 Screens and flows

#### 4.2.1 Dragging entries through project tasks

- **Layout**: Main content shows columns (e.g. by day) with time entry cards/blocks. A task list may be visible (e.g. left pane).
- **Visible actions**:
  - **Drag**: Time entry cards and task list items are draggable.
  - **Drop**: Valid drop targets (days) show feedback when a dragged item is over them; placement indicators (e.g. line or placeholder between entries) show where the entry will go.
- **UI components**: Entry cards (rectangular blocks with task name, time logged, possibly project/status); columns or zones for each day; task list items.
- **Data displayed**: Task name, project (if shown), duration (e.g. “1h 30m”), status or icon (e.g. check) on entries.
- **Visual states**: Default; while dragging (ghost/copy); valid drop target highlighted (e.g. border or background); invalid drop results in revert with no persistent change.

#### 4.2.2 Calendar flow

- **Layout**: Calendar grid with days as columns and time slots as rows; time entries as colored blocks in cells. A task list may appear in a left pane.
- **Visible actions**:
  - **Click**: Select a task in the list; select a calendar cell or entry; open add/edit entry.
  - **Drag**: Drag entries within the calendar or from the task list onto the calendar.
  - **Hover**: Hover feedback on tasks and entries.
- **UI components**: Calendar grid; time entry blocks (colored by project or status); task list with clickable items; conflict callouts or icons (e.g. warning) on overlapping entries.
- **Data displayed**: Day and time labels; entry blocks with task name and duration; project/status via color or label; conflict indicators where entries overlap.
- **Visual states**: Default; selected task (e.g. highlighted background); overlapping entries (stacked or with conflict indicator); projected entries (e.g. dashed border or different style) if shown.

#### 4.2.3 Timesheet conflicts and projected entries

- **Layout**: Same calendar or list view, with conflict indicators and optionally a modal.
- **Visible actions**: **Click** to open conflict review or acknowledge (e.g. “Review Timesheet Conflicts” modal with Resolve / Cancel or similar).
- **UI components**: Overlapping blocks or conflict callouts; optional modal with title, short description, and action buttons.
- **Data displayed**: Overlap or conflict message; list or summary of conflicting entries if in a modal.
- **Visual states**: Overlapping entries; warning/error style for conflict; modal open/closed.

#### 4.2.4 New task entry / Add entry

- **Layout**: Modal or overlay on top of the calendar or list.
- **Visible actions**: **Click** “Add” (or equivalent) to submit; **Click** “Cancel” to close without saving; **Type** or **Select** in each field.
- **UI components**: Modal (e.g. title “New Task Entry” or “Add Entry”); text input for task name; dropdown or select for project; time inputs (start time, end time, or duration); date input; optional description (textarea); primary button (e.g. “Add”); secondary button (e.g. “Cancel”).
- **Data displayed**: Field labels; placeholders; selected or entered values.
- **Visual states**: Default; focus; validation error (if shown); disabled submit until required fields are valid (if applicable).

#### 4.2.5 Entry list with filters and search

- **Layout**: Table or list with a filter/search bar at the top.
- **Visible actions**: **Type** in search (e.g. “Search for a task…”); **Click** or **Select** filter options (e.g. project, date range, status); **Click** row or action to edit or delete an entry.
- **UI components**: Search input; filter dropdowns (e.g. “All Projects”, “Today”, “All Statuses”); table with columns (Date, Project, Task, Duration, Description, Status, Actions); row actions (e.g. edit, delete).
- **Data displayed**: One row per entry with date, project, task, duration, description, status; filter and search placeholders and selected values.
- **Visual states**: Default; hover on row; selected or focused row; active filter.

#### 4.2.6 Edit entry details

- **Layout**: Modal or form (e.g. “Add Entry Details”) with pre-filled fields.
- **Visible actions**: Same as new entry (edit fields, submit, cancel).
- **UI components**: Same as new task entry modal but with values pre-filled for the chosen entry.
- **Data displayed**: Labels and current entry values.
- **Visual states**: Same as new entry form.

#### 4.2.7 Confirmation and audit log

- **Layout**: Confirmation modal (e.g. “Are you sure?” with Yes/No); optional audit view with table of unsubmitted entries.
- **Visible actions**: **Click** Yes to confirm destructive action; **Click** No to cancel. In audit view, user can review unsubmitted entries (further actions as per design).
- **UI components**: Small modal with question and two buttons; table for unsubmitted entries (columns e.g. date, project, duration, submission status).
- **Data displayed**: Confirmation text; list of unsubmitted entries and their attributes.
- **Visual states**: Modal open/closed; default button states.

### 4.3 Explicit unknowns

- None at this time for the in-scope flows (drag-and-drop, calendar, conflicts, new/edit entry, filters, audit). Any new ambiguity found when implementing from the Figma file should be marked as **NEEDS CLARIFICATION** in a future update of this document.

---

## 5. Domain Terminology

- **Entry**: A single logged time segment (a block of time associated with a task and optionally a project, with start/end or duration).
- **Project**: A grouping or category to which tasks (and their time entries) can be assigned.
- **Task**: A unit of work; entries are logged against tasks.
- **Calendar**: The view that shows time slots (e.g. by day and hour) and time entries as blocks within those slots.
- **Drop target**: A valid area where a dragged entry (or task) can be dropped; in this document, drop targets represent **day** (the entry is assigned to that day).
- **Timesheet conflict**: Two or more entries that **overlap in the same time duration** (same time range).
- **Projected entry**: An entry that represents planned or projected time (as opposed to confirmed/logged time), if the design shows such a concept; style may differ (e.g. dashed border).
- **Audit log (unsubmitted)**: A list or view of time entries that have not yet been submitted (e.g. for approval or payroll).
- **Placeholder**: A time slot or entry that reserves time without full details, if the design uses this term; otherwise same idea as an entry with minimal data.
