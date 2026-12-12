import { loadData } from '../data-loader.js';
import { matchesRoute, isTracked, toggleTracked } from '../state.js';

export async function renderClassesView(container) {
  const classes = await loadData('classes.json');
  let searchTerm = '';
  let selectedTier = 'all';

  container.innerHTML = `
    <div class="toolbar">
      <input type="search" id="class-search" placeholder="Pesquisar classe, arma ou skill..." />
      <select id="tier-filter">
        <option value="all">Todos os Tiers</option>
        <option value="Beginner">Beginner</option>
        <option value="Specialist">Specialist</option>
        <option value="Advanced">Advanced</option>
        <option value="Master">Master</option>
        <option value="Divine">Divine</option>
      </select>
    </div>
    <div id="classes-summary" class="status-summary"></div>
    <div id="classes-grid" class="grid-cards"></div>
  `;

  const grid = container.querySelector('#classes-grid');
  const summary = container.querySelector('#classes-summary');

  function updateList() {
    const filtered = classes.filter((cls) => {
      if (!matchesRoute(cls.routes)) return false;
      if (selectedTier !== 'all' && cls.tier !== selectedTier) return false;
      if (searchTerm) {
        const haystack = `${cls.name} ${cls.weapons.join(' ')} ${cls.requirements} ${cls.mastery}`.toLowerCase();
        if (!haystack.includes(searchTerm)) return false;
      }
      return true;
    });

    const masteredCount = filtered.filter((c) => isTracked('class', c.id)).length;
    summary.textContent = `${filtered.length} classe(s) • ${masteredCount} dominada(s) nesta rota`;

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">Nenhuma classe encontrada para os filtros selecionados.</div>`;
      return;
    }

    grid.innerHTML = filtered.map((cls) => {
      const done = isTracked('class', cls.id);
      const weaponPills = cls.weapons.map((w) => `<span class="pill">${w}</span>`).join('');

      return `
        <article class="card ${done ? 'is-done' : ''}">
          <div class="card-header">
            <h2 class="card-title">${cls.name}</h2>
            <span class="badge">${cls.tier}</span>
          </div>
          <div class="pill-list">${weaponPills}</div>
          <div class="meta-row"><strong>Requisitos:</strong> ${cls.requirements}</div>
          <div class="meta-row"><strong>Mastery:</strong> ${cls.mastery}</div>
          ${cls.notes ? `<div class="meta-row">${cls.notes}</div>` : ''}
          <div class="card-footer">
            <button type="button" class="track-btn ${done ? 'active' : ''}" data-id="${cls.id}">
              ${done ? '✓ Mastered' : 'Marcar Mastery'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.track-btn');
    if (!btn) return;
    toggleTracked('class', btn.dataset.id);
    updateList();
  });

  container.querySelector('#class-search').addEventListener('input', (e) => {
    searchTerm = e.target.value.toLowerCase().trim();
    updateList();
  });

  container.querySelector('#tier-filter').addEventListener('change', (e) => {
    selectedTier = e.target.value;
    updateList();
  });

  updateList();
}