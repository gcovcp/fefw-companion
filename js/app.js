import { getSelectedRoute, setSelectedRoute, applyRouteTheme } from './state.js';
import { renderClassesView } from './views/classes-view.js';
import { renderCharactersView } from './views/characters-view.js';
import { renderRavenView } from './views/raven-view.js';
import { renderRouteProgress } from './ui/route-progress.js';

const views = {
  classes: renderClassesView,
  characters: renderCharactersView,
  raven: renderRavenView
};

function getCurrentViewName() {
  const hash = window.location.hash.replace('#', '').trim();
  return views[hash] ? hash : 'classes';
}

function updateActiveNav(viewName) {
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.view === viewName);
  });
}

async function renderCurrentView() {
  const viewName = getCurrentViewName();
  const container = document.getElementById('app-content');
  updateActiveNav(viewName);

  try {
    await views[viewName](container);
  } catch (err) {
    container.innerHTML = `<div class="empty-state">${err.message}</div>`;
  }
}

function refreshActiveRouteProgress() {
  const slot = document.querySelector('#app-content .route-progress-slot');
  if (slot) {
    renderRouteProgress(slot);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const initialRoute = getSelectedRoute();
  applyRouteTheme(initialRoute);

  const routeSelector = document.getElementById('route-selector');
  routeSelector.value = initialRoute;

  routeSelector.addEventListener('change', (e) => {
    setSelectedRoute(e.target.value);
  });

  window.addEventListener('routechange', renderCurrentView);
  window.addEventListener('hashchange', renderCurrentView);
  window.addEventListener('progresschange', refreshActiveRouteProgress);

  renderCurrentView();
});
