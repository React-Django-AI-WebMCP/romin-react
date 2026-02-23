import { Outlet, NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Clock,
  FolderKanban,
  BarChart3,
  Settings,
  Bell,
  Search,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/constants';

const navItems = [
  { to: ROUTES.dashboard, label: 'Dashboard', icon: LayoutDashboard },
  { to: ROUTES.time, label: 'Time', icon: Clock },
  { to: ROUTES.projects, label: 'Projects', icon: FolderKanban },
  { to: ROUTES.reports, label: 'Reports', icon: BarChart3 },
  { to: ROUTES.settings, label: 'Settings', icon: Settings },
  { to: ROUTES.notifications, label: 'Notifications', icon: Bell },
];

const todayLabel = () => {
  const d = new Date();
  const day = d.toLocaleDateString('en-US', { weekday: 'long' });
  const date = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return `Today — ${day}, ${date}`;
};

export const MainLayout = () => {
  return (
    <div className="flex h-screen flex-col bg-background-primary">
      <div className="flex flex-1 overflow-hidden">
        <aside
          className="flex w-16 flex-col border-r border-border-primary bg-background-secondary"
          aria-label="Main navigation"
        >
          <nav className="flex flex-1 flex-col gap-1 p-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-center rounded-md p-2 text-icon-secondary transition-colors hover:bg-background-tertiary hover:text-text-primary',
                    isActive && 'bg-background-brand text-text-brand'
                  )
                }
                aria-label={label}
                aria-current={undefined}
              >
                <Icon className="h-6 w-6" aria-hidden />
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="flex flex-1 flex-col overflow-hidden">
          <header className="flex h-14 shrink-0 items-center gap-4 border-b border-border-primary bg-background-primary px-6">
            <span className="text-t10_body_2 text-text-secondary">{todayLabel()}</span>
            <div className="flex-1" />
            <div className="flex items-center gap-2">
              <label className="sr-only" htmlFor="header-search">
                Search
              </label>
              <div className="flex items-center rounded-md border border-border-primary bg-background-secondary px-3 py-1.5">
                <Search className="mr-2 h-4 w-4 text-icon-secondary" aria-hidden />
                <input
                  id="header-search"
                  type="search"
                  placeholder="Search"
                  className="w-48 border-0 bg-transparent text-t10_body_2 text-text-primary outline-none placeholder:text-text-tertiary"
                  aria-label="Search"
                />
              </div>
              <button
                type="button"
                className="rounded-full p-1.5 text-icon-primary hover:bg-background-tertiary hover:text-text-primary"
                aria-label="User menu"
              >
                <User className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};
