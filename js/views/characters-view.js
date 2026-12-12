import { loadData } from '../data-loader.js';
import { matchesRoute, isTracked, toggleTracked } from '../state.js';
import {
  UI_ICONS,
  coordsToPoints,
  getRadarCoords,
  renderCharacterCrest,
  renderGrowthRadarSvg,
  renderWeaponPill,
  resolveCrestPalette
} from '../ui/icons.js';
import { renderRouteProgress } from '../ui/route-progress.js';
import { showToast } from '../ui/toast.js';

const STAT_ORDER = ['HP', 'Str', 'Mag', 'Dex', 'Spd', 'Lck', 'Def', 'Res'];
const TIER_ORDER = ['Beginner', 'Specialist', 'Advanced', 'Master', 'Divine'];

const radarAnimState = new WeakMap();

function renderGroupedClassOptions(availableClasses, selectedId) {
  return TIER_ORDER.map((tier) => {
    const tierClasses = availableClasses.filter((c) => c.tier === tier);
    if (!tierClasses.length) return '';
    const options = tierClasses
      .map((c) => `<option value="${c.id}" ${c.id === selectedId ? 'selected' : ''}>${c.name}</option>`)
      .join('');
    return `<optgroup label="${tier}">${options}</optgroup>`;
  }).join('');
}

function formatRouteBadge(routes = []) {
  const labels = {
    all: 'Todas',
    cai: 'Cai',
    dietrich: 'Dietrich',
    theodora: 'Theodora',
    leda: 'Leda'
  };
  return routes.map((r) => labels[r] || r).join(' • ');
}

function clampPercent(value) {
  return Math.min(100, Math.max(0, value));
}

function computeTotalsMap(char, simClass) {
  const totals = {};
  STAT_ORDER.forEach((stat) => {
    const base = Number(char.growths[stat]) || 0;
    const bonus = simClass?.growths ? (Number(simClass.growths[stat]) || 0) : 0;
    totals[stat] = base + bonus;
  });
  return totals;
}

function sumStats(map) {
  return STAT_ORDER.reduce((acc, s) => acc + (Number(map[s]) || 0), 0);
}

function animateRadarPolygon(cardEl, targetTotals) {
  const poly = cardEl.querySelector('[data-radar-total]');
  if (!poly) return;

  const targetCoords = getRadarCoords(targetTotals);
  const existing = radarAnimState.get(cardEl);
  if (existing?.rafId) {
    cancelAnimationFrame(existing.rafId);
  }

  const startCoords = existing?.currentCoords || targetCoords;
  const duration = 380;
  const startTime = performance.now();

  function step(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const currentCoords = startCoords.map((pt, i) => ({
      stat: pt.stat,
      x: Number((pt.x + (targetCoords[i].x - pt.x) * eased).toFixed(2)),
      y: Number((pt.y + (targetCoords[i].y - pt.y) * eased).toFixed(2))
    }));

    poly.setAttribute('points', coordsToPoints(currentCoords));
    currentCoords.forEach((pt) => {
      const dot = cardEl.querySelector(`[data-radar-dot="${pt.stat}"]`);
      if (dot) {
        dot.setAttribute('cx', String(pt.x));
        dot.setAttribute('cy', String(pt.y));
      }
    });

    const state = { currentCoords, rafId: null };
    if (t < 1) {
      state.rafId = requestAnimationFrame(step);
    }
    radarAnimState.set(cardEl, state);
  }

  radarAnimState.set(cardEl, { currentCoords: startCoords, rafId: requestAnimationFrame(step) });
}

function renderGrowthRow(stat, base, bonus) {
  const total = base + bonus;
  const widthPct = clampPercent(total);
  const rowClasses = [
    'growth-row',
    total >= 50 ? 'is-high' : '',
    bonus > 0 ? 'has-bonus' : '',
    bonus < 0 ? 'has-penalty' : ''
  ].filter(Boolean).join(' ');

  const deltaClass = bonus > 0 ? 'is-positive' : bonus < 0 ? 'is-negative' : '';
  const deltaText = bonus !== 0 ? (bonus > 0 ? `+${bonus}%` : `${bonus}%`) : '';

  return `
    <div class="${rowClasses}" data-stat="${stat}">
      <div class="growth-row-top">
        <span class="growth-label">${stat}</span>
        <span class="growth-value-group">
          <span class="growth-val">${total}%</span>
          <span class="growth-delta ${deltaClass}">${deltaText}</span>
        </span>
      </div>
      <div
        class="growth-track"
        role="progressbar"
        aria-label="Crescimento de ${stat}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${total}"
      >
        <div class="growth-fill" style="width: ${widthPct}%"></div>
      </div>
    </div>
  `;
}

function updateCardGrowthsInPlace(cardEl, char, simClass) {
  const baseTotal = sumStats(char.growths);
  const totalsMap = computeTotalsMap(char, simClass);
  const newTotal = sumStats(totalsMap);
  const totalDelta = newTotal - baseTotal;

  const legendEl = cardEl.querySelector('[data-growths-legend]');
  if (legendEl) {
    legendEl.textContent = simClass ? `${simClass.name} (${simClass.tier})` : 'Valores base';
  }

  const totalBadge = cardEl.querySelector('[data-char-total-growth]');
  if (totalBadge) {
    const deltaPart = totalDelta !== 0
      ? ` <em class="${totalDelta > 0 ? 'is-pos' : 'is-neg'}">${totalDelta > 0 ? `+${totalDelta}%` : `${totalDelta}%`}</em>`
      : '';
    totalBadge.innerHTML = `Total <strong>${newTotal}%</strong>${deltaPart}`;
  }

  const simWeaponsEl = cardEl.querySelector('[data-sim-weapons]');
  if (simWeaponsEl) {
    if (simClass?.weapons?.length) {
      simWeaponsEl.innerHTML = simClass.weapons.map((w) => renderWeaponPill(w)).join('');
      simWeaponsEl.classList.add('has-weapons');
    } else {
      simWeaponsEl.innerHTML = '';
      simWeaponsEl.classList.remove('has-weapons');
    }
  }

  STAT_ORDER.forEach((stat) => {
    const row = cardEl.querySelector(`.growth-row[data-stat="${stat}"]`);
    if (!row) return;

    const base = Number(char.growths[stat]) || 0;
    const bonus = simClass?.growths ? (Number(simClass.growths[stat]) || 0) : 0;
    const total = base + bonus;
    const widthPct = clampPercent(total);

    row.classList.toggle('is-high', total >= 50);
    row.classList.toggle('has-bonus', bonus > 0);
    row.classList.toggle('has-penalty', bonus < 0);

    const valEl = row.querySelector('.growth-val');
    const deltaEl = row.querySelector('.growth-delta');
    const trackEl = row.querySelector('.growth-track');
    const fillEl = row.querySelector('.growth-fill');

    if (valEl) valEl.textContent = `${total}%`;
    if (deltaEl) {
      deltaEl.textContent = bonus !== 0 ? (bonus > 0 ? `+${bonus}%` : `${bonus}%`) : '';
      deltaEl.classList.toggle('is-positive', bonus > 0);
      deltaEl.classList.toggle('is-negative', bonus < 0);
    }
    if (trackEl) trackEl.setAttribute('aria-valuenow', String(total));
    if (fillEl) fillEl.style.width = `${widthPct}%`;
  });

  animateRadarPolygon(cardEl, totalsMap);
}

export async function renderCharactersView(container) {
  const [characters, classes] = await Promise.all([
    loadData('characters.json'),
    loadData('classes.json')
  ]);

  const availableClasses = classes.filter((c) => matchesRoute(c.routes));
  const filtered = characters.filter((c) => matchesRoute(c.routes));
  const selectedClassByChar = new Map();

  container.innerHTML = `
    <div class="route-progress-slot"></div>
    <div id="characters-summary" class="status-summary"></div>
    <div id="characters-grid" class="grid-dossiers"></div>
  `;

  const progressSlot = container.querySelector('.route-progress-slot');
  const summaryEl = container.querySelector('#characters-summary');
  const grid = container.querySelector('#characters-grid');

  function updateSummary() {
    const recruitedCount = filtered.filter((c) => isTracked('char', c.id)).length;
    summaryEl.textContent = `${filtered.length} unidade(s) • ${recruitedCount} recrutada(s) nesta rota`;
  }

  function renderGrid() {
    updateSummary();

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">Nenhuma unidade disponível para esta rota.</div>`;
      return;
    }

    grid.innerHTML = filtered.map((char) => {
      const recruited = isTracked('char', char.id);
      const simClassId = selectedClassByChar.get(char.id) || '';
      const simClass = availableClasses.find((c) => c.id === simClassId);
      const palette = resolveCrestPalette(char.name, char.routes);
      const totalsMap = computeTotalsMap(char, simClass);
      const baseSum = sumStats(char.growths);
      const totalSum = sumStats(totalsMap);
      const totalDelta = totalSum - baseSum;

      const statsHtml = STAT_ORDER.map((stat) => {
        const base = Number(char.growths[stat]) || 0;
        const bonus = simClass?.growths ? (Number(simClass.growths[stat]) || 0) : 0;
        return renderGrowthRow(stat, base, bonus);
      }).join('');

      const classOptions = renderGroupedClassOptions(availableClasses, simClassId);
      const deltaPart = totalDelta !== 0
        ? ` <em class="${totalDelta > 0 ? 'is-pos' : 'is-neg'}">${totalDelta > 0 ? `+${totalDelta}%` : `${totalDelta}%`}</em>`
        : '';

      return `
        <article
          class="card dossier-card ${recruited ? 'is-done' : ''}"
          data-char-card="${char.id}"
          style="--unit-primary: ${palette.primary}; --unit-secondary: ${palette.secondary}; --unit-light: ${palette.light};"
        >
          <div class="dossier-hero">
            <div class="char-identity">
              ${renderCharacterCrest(char.name, char.routes, 'lg')}
              <div class="char-title-meta">
                <h2 class="dossier-name">${char.name}</h2>
                <span class="char-subtitle">${char.notes || 'Unidade jogável'}</span>
              </div>
            </div>
            <div class="dossier-hero-badges">
              <span class="badge">${formatRouteBadge(char.routes)}</span>
              <span class="dossier-total-pill" data-char-total-growth>
                Total <strong>${totalSum}%</strong>${deltaPart}
              </span>
            </div>
          </div>

          <div class="dossier-body">
            <div class="dossier-plaques">
              <div class="info-plaque">
                <span class="plaque-icon plaque-icon-gold" aria-hidden="true">${UI_ICONS.spark}</span>
                <div class="plaque-content">
                  <span class="plaque-label">Personal Skill</span>
                  <span class="plaque-title">${char.personalSkill}</span>
                </div>
              </div>
              <div class="info-plaque">
                <span class="plaque-icon" aria-hidden="true">${UI_ICONS.diadem}</span>
                <div class="plaque-content">
                  <span class="plaque-label">Diadem</span>
                  <span class="plaque-title">${char.diadem}</span>
                </div>
              </div>
            </div>

            <div class="sim-panel">
              <div class="sim-row">
                <label for="sim-${char.id}">Simular Classe:</label>
                <select id="sim-${char.id}" class="class-sim-select" data-char-id="${char.id}">
                  <option value="">Base (sem bónus)</option>
                  ${classOptions}
                </select>
              </div>
              <div class="pill-list sim-weapons-list ${simClass?.weapons?.length ? 'has-weapons' : ''}" data-sim-weapons>
                ${simClass?.weapons?.length ? simClass.weapons.map((w) => renderWeaponPill(w)).join('') : ''}
              </div>
            </div>

            <div class="growths-panel">
              <div class="growths-heading">
                <span>Perfil de Crescimentos</span>
                <span class="growths-legend" data-growths-legend>${simClass ? `${simClass.name} (${simClass.tier})` : 'Valores base'}</span>
              </div>

              <div class="dossier-growth-studio">
                <div class="radar-box">
                  ${renderGrowthRadarSvg(char.growths, totalsMap, palette)}
                  <div class="radar-legend">
                    <span class="radar-legend-item"><i class="radar-swatch radar-swatch-base"></i>Base</span>
                    <span class="radar-legend-item"><i class="radar-swatch radar-swatch-total"></i>Atual</span>
                  </div>
                </div>
                <div class="growths-grid growths-grid-compact">${statsHtml}</div>
              </div>
            </div>
          </div>

          <div class="card-footer">
            <button type="button" class="track-btn ${recruited ? 'active' : ''}" data-char-id="${char.id}">
              ${recruited ? '✓ Recrutado' : 'Marcar Recrutado'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    // Inicializar estado de coordenadas do radar para animações suaves
    filtered.forEach((char) => {
      const cardEl = grid.querySelector(`[data-char-card="${char.id}"]`);
      if (!cardEl) return;
      const simClass = availableClasses.find((c) => c.id === selectedClassByChar.get(char.id));
      const totalsMap = computeTotalsMap(char, simClass);
      radarAnimState.set(cardEl, { currentCoords: getRadarCoords(totalsMap), rafId: null });
    });
  }

  grid.addEventListener('change', (e) => {
    const select = e.target.closest('.class-sim-select');
    if (!select) return;

    const charId = select.dataset.charId;
    const classId = select.value;
    selectedClassByChar.set(charId, classId);

    const char = filtered.find((c) => c.id === charId);
    const simClass = availableClasses.find((c) => c.id === classId);
    const cardEl = select.closest('.card');

    if (char && cardEl) {
      updateCardGrowthsInPlace(cardEl, char, simClass);
    }
  });

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.track-btn');
    if (!btn) return;

    const charId = btn.dataset.charId;
    const char = filtered.find((c) => c.id === charId);
    const charName = char ? char.name : charId;
    const nowRecruited = toggleTracked('char', charId);

    const cardEl = btn.closest('.card');
    if (cardEl) {
      cardEl.classList.toggle('is-done', nowRecruited);
    }
    btn.classList.toggle('active', nowRecruited);
    btn.textContent = nowRecruited ? '✓ Recrutado' : 'Marcar Recrutado';
    updateSummary();

    showToast({
      title: nowRecruited ? 'Unidade Recrutada' : 'Recrutamento Removido',
      message: nowRecruited
        ? `${charName} marcada como recrutada.`
        : `${charName} desmarcada de recrutada.`,
      tone: nowRecruited ? 'success' : 'neutral'
    });
  });

  await renderRouteProgress(progressSlot);
  renderGrid();
}
