export const ROUTES = {
  dashboard: '/',
  time: '/time',
  projects: '/projects',
  reports: '/reports',
  settings: '/settings',
  notifications: '/notifications',
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
