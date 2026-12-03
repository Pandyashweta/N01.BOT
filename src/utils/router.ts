import { useCallback, useEffect, useState } from 'react';

export type RoutePath =
  | '/'
  | '/pipeline'
  | '/demo'
  | '/architecture'
  | '/documentation'
  | '/repositories';

export interface NavItem {
  path: RoutePath;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Home' },
  { path: '/pipeline', label: 'Pipeline' },
  { path: '/demo', label: 'Demo' },
  { path: '/architecture', label: 'Architecture' },
  { path: '/documentation', label: 'Documentation' },
  { path: '/repositories', label: 'Repositories' },
];

const VALID_PATHS = new Set<string>(NAV_ITEMS.map((item) => item.path));

export function normalizeRoute(pathname: string): RoutePath {
  const cleaned = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return VALID_PATHS.has(cleaned) ? (cleaned as RoutePath) : '/';
}

export function useRouter() {
  const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: RoutePath) => {
    const normalized = normalizeRoute(to);
    if (window.location.pathname !== normalized) {
      window.history.pushState(null, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { route, navigate };
}
