export interface MenuItemConfig {
  text: string;
  path: string;
}

export const menuConfig: MenuItemConfig[] = [
  { text: 'Search', path: '/search' },
  { text: 'Admin', path: '/admin' },
  { text: 'PIM', path: '/pim' },
  { text: 'Leave', path: '/leave' },
  { text: 'Time', path: '/time' },
  { text: 'Recruitment', path: '/recruitment' },
  { text: 'My Info', path: '/my-info' },
  { text: 'Performance', path: '/performance' },
  { text: 'Dashboard', path: '/dashboard' },
  { text: 'Directory', path: '/directory' },
  { text: 'Maintenance', path: '/maintenance' },
  { text: 'Claim', path: '/claim' },
  { text: 'Buzz', path: '/buzz' },
];

export function getMenuLabelByPath(pathname: string): string | undefined {
  const normalized = pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;
  const match = menuConfig.find((m) => normalized === m.path || normalized.startsWith(m.path + '/'));
  return match?.text;
}


