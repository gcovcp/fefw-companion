import { loadData } from '../data-loader.js';
import { matchesRoute, isTracked, toggleTracked } from '../state.js';
import { renderCharacterCrest } from '../ui/icons.js';
import { renderRouteProgress } from '../ui/route-progress.js';
import { showToast } from '../ui/toast.js';

const STAT_ORDER = ['HP', 'Str', 'Mag', 'Dex', 'Spd', 'Lck', 'Def', 'Res'];
const TIER_ORDER = ['Beginner', 'Specialist', 'Advanced', 'Master', 'Divine'];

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
  const legendEl = cardEl.querySelector('[data-growths-legend]');
  if (legendEl) {
    legendEl.textContent = simClass ? `Simulação: ${simClass.name}` : 'Valores base';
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
    <div id="characters-grid" class="grid-cards"></div>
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

      const statsHtml = STAT_ORDER.map((stat) => {
        const base = Number(char.growths[stat]) || 0;
        const bonus = simClass?.growths ? (Number(simClass.growths[stat]) || 0) : 0;
        return renderGrowthRow(stat, base, bonus);
      }).join('');

      const classOptions = renderGroupedClassOptions(availableClasses, simClassId);

      return `
        <article class="card ${recruited ? 'is-done' : ''}" data-char-card="${char.id}">
          <div class="card-header">
            <div class="char-identity">
              ${renderCharacterCrest(char.name, char.routes)}
              <div class="char-title-meta">
                <h2 class="card-title">${char.name}</h2>
                <span class="char-subtitle">Unidade jogável</span>
              </div>
            </div>
            <span class="badge">${formatRouteBadge(char.routes)}</span>
          </div>

          <div class="meta-row"><strong>Personal Skill:</strong> ${char.personalSkill}</div>
          <div class="meta-row"><strong>Diadem:</strong> ${char.diadem}</div>

          <div class="sim-row">
            <label for="sim-${char.id}">Simular Classe:</label>
            <select id="sim-${char.id}" class="class-sim-select" data-char-id="${char.id}">
              <option value="">Base (sem bónus)</option>
              ${classOptions}
            </select>
          </div>

          <div class="growths-panel">
            <div class="growths-heading">
              <span>Taxas de Crescimento</span>
              <span class="growths-legend" data-growths-legend>${simClass ? `Simulação: ${simClass.name}` : 'Valores base'}</span>
            </div>
            <div class="growths-grid">${statsHtml}</div>
          </div>

          ${char.notes ? `<div class="meta-row meta-notes">${char.notes}</div>` : ''}

          <div class="card-footer">
            <button type="button" class="track-btn ${recruited ? 'active' : ''}" data-char-id="${char.id}">
              ${recruited ? '✓ Recrutado' : 'Marcar Recrutado'}
            </button>
          </div>
        </article>
      `;
    }).join('');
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
