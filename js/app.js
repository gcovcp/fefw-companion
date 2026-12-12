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

function updateRouteSwitcherUI(activeRoute) {
  document.querySelectorAll('#route-pills .route-pill').forEach((pill) => {
    const isActive = pill.dataset.route === activeRoute;
    pill.classList.toggle('active', isActive);
    pill.setAttribute('aria-pressed', String(isActive));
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
  updateRouteSwitcherUI(initialRoute);

  const routePills = document.getElementById('route-pills');
  if (routePills) {
    routePills.addEventListener('click', (e) => {
      const btn = e.target.closest('.route-pill');
      if (!btn) return;
      const nextRoute = btn.dataset.route;
      if (nextRoute === getSelectedRoute()) return;
      setSelectedRoute(nextRoute);
    });
  }

  window.addEventListener('routechange', (e) => {
    updateRouteSwitcherUI(e.detail?.route || getSelectedRoute());
    renderCurrentView();
  });
  window.addEventListener('hashchange', renderCurrentView);
  window.addEventListener('progresschange', refreshActiveRouteProgress);

  renderCurrentView();
});
