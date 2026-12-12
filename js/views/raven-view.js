import { loadData } from '../data-loader.js';
import { matchesRoute } from '../state.js';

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

    list.innerHTML = filtered.map((item) => `
      <article class="card">
        <div class="card-header">
          <h2 class="card-title">${item.character}</h2>
          <span class="badge">Dagsion</span>
        </div>
        ${item.conversations.map((c) => `
          <div class="meta-row">
            <strong>${c.prompt}:</strong> ${c.bestAnswer}
          </div>
        `).join('')}
      </article>
    `).join('');
  }

  container.querySelector('#raven-search').addEventListener('input', (e) => {
    query = e.target.value.toLowerCase().trim();
    updateList();
  });

  updateList();
}