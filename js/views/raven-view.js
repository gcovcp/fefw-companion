import { loadData } from '../data-loader.js';
import { matchesRoute, isTracked, toggleTracked } from '../state.js';

export async function renderRavenView(container) {
  const entries = await loadData('pale-raven.json');
  let query = '';

  container.innerHTML = `
    <div class="toolbar">
      <input type="search" id="raven-search" placeholder="Pesquisar personagem ou tema de conversa..." />
    </div>
    <div id="raven-list" class="grid-cards"></div>
  `;

  const list = container.querySelector('#raven-list');

  function updateList() {
    const filtered = entries.filter((item) => {
      if (!matchesRoute(item.routes)) return false;
      if (!query) return true;
      const text = `${item.character} ${JSON.stringify(item.conversations)}`.toLowerCase();
      return text.includes(query);
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="empty-state">Sem registos do Pale Raven's Perch para esta pesquisa.</div>`;
      return;
    }

    list.innerHTML = filtered.map((item) => {
      const done = isTracked('raven', item.character);

      return `
        <article class="card ${done ? 'is-done' : ''}">
          <div class="card-header">
            <h2 class="card-title">${item.character}</h2>
            <span class="badge">Dagsion</span>
          </div>
          ${item.conversations.map((c) => `
            <div class="qa-item">
              <div class="qa-prompt">${c.prompt}</div>
              <div class="qa-answer">→ ${c.bestAnswer}</div>
            </div>
          `).join('')}
          <div class="card-footer">
            <button type="button" class="track-btn ${done ? 'active' : ''}" data-char="${item.character}">
              ${done ? '✓ Conversa Feita' : 'Marcar Feita'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.track-btn');
    if (!btn) return;
    toggleTracked('raven', btn.dataset.char);
    updateList();
  });

  container.querySelector('#raven-search').addEventListener('input', (e) => {
    query = e.target.value.toLowerCase().trim();
    updateList();
  });

  updateList();
}