const STORAGE_KEY = 'fefw_selected_route';

export function getSelectedRoute() {
  return localStorage.getItem(STORAGE_KEY) || 'all';
}

export function setSelectedRoute(route) {
  localStorage.setItem(STORAGE_KEY, route);
  window.dispatchEvent(new CustomEvent('routechange', { detail: { route } }));
}

export function matchesRoute(itemRoutes = ['all']) {
  const active = getSelectedRoute();
  if (active === 'all' || itemRoutes.includes('all')) return true;
  return itemRoutes.includes(active);
}