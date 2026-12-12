import { loadData } from '../data-loader.js';
import { getRouteLabel, isTracked, matchesRoute } from '../state.js';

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
    classes: { done: classesDone, total: routeClasses.length },
    characters: { done: charsDone, total: routeChars.length },
    raven: { done: ravenDone, total: routeRaven.length }
  };
}

function buildProgressMarkup() {
  return `
    <section class="route-progress" aria-label="Progresso geral da rota ativa">
      <div class="route-progress-header">
        <div class="route-progress-title-group">
          <span class="route-progress-title">Progresso Geral da Rota</span>
          <span class="route-progress-route-tag" data-rp-route></span>
        </div>
        <div class="route-progress-numbers">
          <span class="route-progress-fraction" data-rp-fraction></span>
          <span class="route-progress-pct" data-rp-pct>0%</span>
        </div>
      </div>
      <div class="route-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-rp-bar>
        <div class="route-progress-fill" data-rp-fill></div>
      </div>
      <div class="route-progress-breakdown">
        <span class="route-progress-chip">
          <span class="route-progress-dot" aria-hidden="true"></span>
          Classes: <strong data-rp-classes>0/0</strong>
        </span>
        <span class="route-progress-chip">
          <span class="route-progress-dot" aria-hidden="true"></span>
          Unidades: <strong data-rp-chars>0/0</strong>
        </span>
        <span class="route-progress-chip">
          <span class="route-progress-dot" aria-hidden="true"></span>
          Pale Raven's Perch: <strong data-rp-raven>0/0</strong>
        </span>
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
  const classesEl = slotElement.querySelector('[data-rp-classes]');
  const charsEl = slotElement.querySelector('[data-rp-chars]');
  const ravenEl = slotElement.querySelector('[data-rp-raven]');

  if (routeTag) routeTag.textContent = stats.routeLabel;
  if (fractionEl) fractionEl.textContent = `${stats.totalDone} de ${stats.totalItems} concluídos`;
  if (pctEl) pctEl.textContent = `${stats.percent}%`;
  if (barEl) barEl.setAttribute('aria-valuenow', String(stats.percent));
  if (fillEl) fillEl.style.width = `${stats.percent}%`;
  if (classesEl) classesEl.textContent = `${stats.classes.done}/${stats.classes.total}`;
  if (charsEl) charsEl.textContent = `${stats.characters.done}/${stats.characters.total}`;
  if (ravenEl) ravenEl.textContent = `${stats.raven.done}/${stats.raven.total}`;
}
