import { loadData } from '../data-loader.js';
import { matchesRoute, isTracked, toggleTracked } from '../state.js';
import { renderCharacterCrest } from '../ui/icons.js';
import { renderRouteProgress } from '../ui/route-progress.js';
import { showToast } from '../ui/toast.js';

export async function renderRavenView(container) {
  const entries = await loadData('pale-raven.json');
  let query = '';

  container.innerHTML = `
    <div class="route-progress-slot"></div>
    <div class="toolbar">
      <input type="search" id="raven-search" placeholder="Pesquisar personagem ou tema de conversa..." />
    </div>
    <div id="raven-summary" class="status-summary"></div>
    <div id="raven-list" class="grid-cards"></div>
  `;

  const progressSlot = container.querySelector('.route-progress-slot');
  const summaryEl = container.querySelector('#raven-summary');
  const list = container.querySelector('#raven-list');

  function updateList() {
    const filtered = entries.filter((item) => {
      if (!matchesRoute(item.routes)) return false;
      if (!query) return true;
      const text = `${item.character} ${JSON.stringify(item.conversations)}`.toLowerCase();
      return text.includes(query);
    });

    const doneCount = filtered.filter((item) => isTracked('raven', item.character)).length;
    summaryEl.textContent = `${filtered.length} registo(s) • ${doneCount} conversa(s) concluída(s) nesta rota`;

    if (!filtered.length) {
      list.innerHTML = `<div class="empty-state">Sem registos do Pale Raven's Perch para esta pesquisa.</div>`;
      return;
    }

    list.innerHTML = filtered.map((item) => {
      const done = isTracked('raven', item.character);

      return `
        <article class="card ${done ? 'is-done' : ''}">
          <div class="card-header">
            <div class="char-identity">
              ${renderCharacterCrest(item.character, item.routes, 'sm')}
              <h2 class="card-title">${item.character}</h2>
            </div>
            <span class="badge">Dagsion</span>
          </div>
          <div class="qa-list">
            ${item.conversations.map((c) => `
              <div class="qa-item">
                <div class="qa-prompt">${c.prompt}</div>
                <div class="qa-answer">→ ${c.bestAnswer}</div>
              </div>
            `).join('')}
          </div>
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
    const charName = btn.dataset.char;
    const nowDone = toggleTracked('raven', charName);

    showToast({
      title: nowDone ? 'Conversa Concluída' : 'Conversa Reaberta',
      message: nowDone
        ? `Conversa com ${charName} marcada como feita.`
        : `Conversa com ${charName} desmarcada.`,
      tone: nowDone ? 'success' : 'neutral'
    });

    updateList();
  });

  container.querySelector('#raven-search').addEventListener('input', (e) => {
    query = e.target.value.toLowerCase().trim();
    updateList();
  });

  await renderRouteProgress(progressSlot);
  updateList();
}
