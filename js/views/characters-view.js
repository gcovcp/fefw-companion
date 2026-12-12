import { loadData } from '../data-loader.js';
import { matchesRoute, isTracked, toggleTracked } from '../state.js';

const STAT_ORDER = ['HP', 'Str', 'Mag', 'Dex', 'Spd', 'Lck', 'Def', 'Res'];

export async function renderCharactersView(container) {
  const [characters, classes] = await Promise.all([
    loadData('characters.json'),
    loadData('classes.json')
  ]);

  const availableClasses = classes.filter((c) => matchesRoute(c.routes));
  const selectedClassByChar = new Map();

  function render() {
    const filtered = characters.filter((c) => matchesRoute(c.routes));

    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state">Nenhuma unidade disponível para esta rota.</div>`;
      return;
    }

    container.innerHTML = `
      <div class="grid-cards">
        ${filtered.map((char) => {
          const recruited = isTracked('char', char.id);
          const simClassId = selectedClassByChar.get(char.id) || '';
          const simClass = availableClasses.find((c) => c.id === simClassId);

          const statsHtml = STAT_ORDER.map((stat) => {
            const base = Number(char.growths[stat]) || 0;
            const bonus = simClass?.growths ? (Number(simClass.growths[stat]) || 0) : 0;
            const total = base + bonus;
            const bonusTag = bonus !== 0
              ? `<span class="stat-bonus">${bonus > 0 ? `+${bonus}` : bonus}</span>`
              : '';

            return `
              <div class="stat-box ${total >= 50 ? 'stat-high' : ''}">
                <span class="stat-label">${stat}</span>
                <span class="stat-val">${total}%${bonusTag}</span>
              </div>
            `;
          }).join('');

          const classOptions = availableClasses.map((c) =>
            `<option value="${c.id}" ${c.id === simClassId ? 'selected' : ''}>${c.name} (${c.tier})</option>`
          ).join('');

          return `
            <article class="card ${recruited ? 'is-done' : ''}">
              <div class="card-header">
                <h2 class="card-title">${char.name}</h2>
                <span class="badge">${char.routes.join(', ')}</span>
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

              <div class="stats-grid">${statsHtml}</div>

              ${char.notes ? `<div class="meta-row">${char.notes}</div>` : ''}

              <div class="card-footer">
                <button type="button" class="track-btn ${recruited ? 'active' : ''}" data-char-id="${char.id}">
                  ${recruited ? '✓ Recrutado' : 'Marcar Recrutado'}
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  container.addEventListener('change', (e) => {
    const select = e.target.closest('.class-sim-select');
    if (!select) return;
    selectedClassByChar.set(select.dataset.charId, select.value);
    render();
  });

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.track-btn');
    if (!btn) return;
    toggleTracked('char', btn.dataset.charId);
    render();
  });

  render();
}