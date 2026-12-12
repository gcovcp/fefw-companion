const ROUTE_KEY = 'fefw_selected_route';

const ROUTE_LABELS = {
  all: 'All Routes',
  cai: "Cai's Path",
  dietrich: "Dietrich's Path",
  theodora: "Theodora's Path",
  leda: "Leda's Path"
};

let focusedUnitId = null;

export function setFocusedUnit(charId) {
  focusedUnitId = charId || null;
}

export function consumeFocusedUnit() {
  const target = focusedUnitId;
  focusedUnitId = null;
  return target;
}

export function getSelectedRoute() {
  return localStorage.getItem(ROUTE_KEY) || 'all';
}

export function getRouteLabel(route = getSelectedRoute()) {
  return ROUTE_LABELS[route] || route;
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

function readJsonStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

export function isTracked(category, id) {
  const data = readJsonStorage(getProgressKey(), {});
  return Boolean(data[`${category}:${id}`]);
}

export function toggleTracked(category, id) {
  const data = readJsonStorage(getProgressKey(), {});
  const key = `${category}:${id}`;
  data[key] = !data[key];
  localStorage.setItem(getProgressKey(), JSON.stringify(data));
  window.dispatchEvent(
    new CustomEvent('progresschange', {
      detail: { category, id, value: data[key] }
    })
  );
  return data[key];
}

/* === Active Squad ("My Squad") per route === */
function getSquadKey() {
  return `fefw_squad_${getSelectedRoute()}`;
}

export function getSquadSet() {
  const list = readJsonStorage(getSquadKey(), []);
  return new Set(Array.isArray(list) ? list : []);
}

export function isInSquad(charId) {
  return getSquadSet().has(charId);
}

export function toggleSquad(charId) {
  const set = getSquadSet();
  let added;
  if (set.has(charId)) {
    set.delete(charId);
    added = false;
  } else {
    set.add(charId);
    added = true;
  }
  localStorage.setItem(getSquadKey(), JSON.stringify([...set]));
  window.dispatchEvent(new CustomEvent('squadchange', { detail: { charId, added } }));
  return added;
}

/* === Target Class Progression (4 slots per unit per route) === */
function getPlansKey() {
  return `fefw_unit_plans_${getSelectedRoute()}`;
}

export const PLAN_SLOTS = ['early', 'advanced', 'master', 'divine'];

export function getUnitPlan(charId) {
  const allPlans = readJsonStorage(getPlansKey(), {});
  const saved = allPlans[charId] || {};
  return {
    early: saved.early || '',
    advanced: saved.advanced || '',
    master: saved.master || '',
    divine: saved.divine || ''
  };
}

export function setUnitPlanSlot(charId, slot, classId) {
  if (!PLAN_SLOTS.includes(slot)) return getUnitPlan(charId);
  const allPlans = readJsonStorage(getPlansKey(), {});
  const current = {
    early: '',
    advanced: '',
    master: '',
    divine: '',
    ...(allPlans[charId] || {})
  };
  current[slot] = classId || '';
  allPlans[charId] = current;
  localStorage.setItem(getPlansKey(), JSON.stringify(allPlans));
  return current;
}

export function clearUnitPlan(charId) {
  const allPlans = readJsonStorage(getPlansKey(), {});
  delete allPlans[charId];
  localStorage.setItem(getPlansKey(), JSON.stringify(allPlans));
  return { early: '', advanced: '', master: '', divine: '' };
}
