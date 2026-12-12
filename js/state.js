const ROUTE_KEY = 'fefw_selected_route';

export function getSelectedRoute() {
  return localStorage.getItem(ROUTE_KEY) || 'all';
}

export function applyRouteTheme(route = getSelectedRoute()) {
  document.body.dataset.route = route;
}

export function setSelectedRoute(route) {
  localStorage.setItem(ROUTE_KEY, route);
  applyRouteTheme(route);
  window.dispatchEvent(new CustomEvent('routechange', { detail: { route } }));
}

export function matchesRoute(itemRoutes = ['all']) {
  const active = getSelectedRoute();
  if (active === 'all' || itemRoutes.includes('all')) return true;
  return itemRoutes.includes(active);
}

function getProgressKey() {
  return `fefw_progress_${getSelectedRoute()}`;
}

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(getProgressKey())) || {};
  } catch {
    return {};
  }
}

export function isTracked(category, id) {
  const data = readProgress();
  return Boolean(data[`${category}:${id}`]);
}

export function toggleTracked(category, id) {
  const data = readProgress();
  const key = `${category}:${id}`;
  data[key] = !data[key];
  localStorage.setItem(getProgressKey(), JSON.stringify(data));
  return data[key];
}