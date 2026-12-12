import { loadData } from '../data-loader.js';
import { getRouteLabel, isTracked, matchesRoute } from '../state.js';

const RING_RADIUS = 27;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

async function computeRouteProgress() {
  const [classes, characters, ravenEntries] = await Promise.all([
    loadData('classes.json'),
    loadData('characters.json'),
    loadData('pale-raven.json')
  ]);

  const routeClasses = classes.filter((c) => matchesRoute(c.routes));
  const routeChars = characters.filter((c) => matchesRoute(c.routes));
  const routeRaven = ravenEntries.filter((r) => matchesRoute(r.routes));

  const classesDone = routeClasses.filter((c) => isTracked('class', c.id)).length;
  const charsDone = routeChars.filter((c) => isTracked('char', c.id)).length;
  const ravenDone = routeRaven.filter((r) => isTracked('raven', r.character)).length;

  const totalItems = routeClasses.length + routeChars.length + routeRaven.length;
  const totalDone = classesDone + charsDone + ravenDone;
  const percent = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0;

  return {
    routeLabel: getRouteLabel(),
    totalDone,
    totalItems,
    percent,
    classes: {
      done: classesDone,
      total: routeClasses.length,
      pct: routeClasses.length ? Math.round((classesDone / routeClasses.length) * 100) : 0
    },
    characters: {
      done: charsDone,
      total: routeChars.length,
      pct: routeChars.length ? Math.round((charsDone / routeChars.length) * 100) : 0
    },
    raven: {
      done: ravenDone,
      total: routeRaven.length,
      pct: routeRaven.length ? Math.round((ravenDone / routeRaven.length) * 100) : 0
    }
  };
}

function buildProgressMarkup() {
  const dashArray = RING_CIRCUMFERENCE.toFixed(2);
  return `
    <section class="route-progress" aria-label="Overall campaign progress for the active route">
      <div class="rp-ring-wrap" aria-hidden="true">
        <svg class="rp-ring-svg" viewBox="0 0 68 68">
          <circle class="rp-ring-bg" cx="34" cy="34" r="${RING_RADIUS}" />
          <circle
            class="rp-ring-fg"
            data-rp-ring
            cx="34"
            cy="34"
            r="${RING_RADIUS}"
            stroke-dasharray="${dashArray}"
            stroke-dashoffset="${dashArray}"
          />
        </svg>
        <span class="rp-ring-pct" data-rp-pct>0%</span>
      </div>

      <div class="rp-main">
        <div class="route-progress-header">
          <div class="route-progress-title-group">
            <span class="route-progress-title">Campaign Progress</span>
            <span class="route-progress-route-tag" data-rp-route></span>
          </div>
          <span class="route-progress-fraction" data-rp-fraction>0 of 0 completed</span>
        </div>

        <div
          class="route-progress-track"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
          data-rp-bar
        >
          <div class="route-progress-fill" data-rp-fill></div>
        </div>

        <div class="rp-metrics">
          <div class="rp-metric">
            <div class="rp-metric-top">
              <span>Classes</span>
              <strong data-rp-classes>0/0</strong>
            </div>
            <div class="rp-mini-track"><div class="rp-mini-fill" data-rp-classes-bar></div></div>
          </div>

          <div class="rp-metric">
            <div class="rp-metric-top">
              <span>Units</span>
              <strong data-rp-chars>0/0</strong>
            </div>
            <div class="rp-mini-track"><div class="rp-mini-fill" data-rp-chars-bar></div></div>
          </div>

          <div class="rp-metric">
            <div class="rp-metric-top">
              <span>Pale Raven's Perch</span>
              <strong data-rp-raven>0/0</strong>
            </div>
            <div class="rp-mini-track"><div class="rp-mini-fill" data-rp-raven-bar></div></div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export async function renderRouteProgress(slotElement) {
  if (!slotElement) return;

  if (!slotElement.querySelector('.route-progress')) {
    slotElement.innerHTML = buildProgressMarkup();
  }

  const stats = await computeRouteProgress();

  const routeTag = slotElement.querySelector('[data-rp-route]');
  const fractionEl = slotElement.querySelector('[data-rp-fraction]');
  const pctEl = slotElement.querySelector('[data-rp-pct]');
  const barEl = slotElement.querySelector('[data-rp-bar]');
  const fillEl = slotElement.querySelector('[data-rp-fill]');
  const ringEl = slotElement.querySelector('[data-rp-ring]');

  const classesEl = slotElement.querySelector('[data-rp-classes]');
  const charsEl = slotElement.querySelector('[data-rp-chars]');
  const ravenEl = slotElement.querySelector('[data-rp-raven]');
  const classesBar = slotElement.querySelector('[data-rp-classes-bar]');
  const charsBar = slotElement.querySelector('[data-rp-chars-bar]');
  const ravenBar = slotElement.querySelector('[data-rp-raven-bar]');

  if (routeTag) routeTag.textContent = stats.routeLabel;
  if (fractionEl) fractionEl.textContent = `${stats.totalDone} of ${stats.totalItems} completed`;
  if (pctEl) pctEl.textContent = `${stats.percent}%`;
  if (barEl) barEl.setAttribute('aria-valuenow', String(stats.percent));
  if (fillEl) fillEl.style.width = `${stats.percent}%`;

  if (ringEl) {
    const offset = RING_CIRCUMFERENCE * (1 - stats.percent / 100);
    ringEl.style.strokeDashoffset = offset.toFixed(2);
  }

  if (classesEl) classesEl.textContent = `${stats.classes.done}/${stats.classes.total}`;
  if (charsEl) charsEl.textContent = `${stats.characters.done}/${stats.characters.total}`;
  if (ravenEl) ravenEl.textContent = `${stats.raven.done}/${stats.raven.total}`;
  if (classesBar) classesBar.style.width = `${stats.classes.pct}%`;
  if (charsBar) charsBar.style.width = `${stats.characters.pct}%`;
  if (ravenBar) ravenBar.style.width = `${stats.raven.pct}%`;
}
