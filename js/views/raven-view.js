import { loadData } from '../data-loader.js';
import { matchesRoute, isTracked, toggleTracked } from '../state.js';
import { UI_ICONS, renderCharacterCrest, resolveCrestPalette } from '../ui/icons.js';
import { renderRouteProgress } from '../ui/route-progress.js';
import { showToast } from '../ui/toast.js';

export async function renderRavenView(container) {
  const entries = await loadData('pale-raven.json');
  let query = '';

  container.innerHTML = `
    <div class="route-progress-slot"></div>
    <div class="codex-banner">
      <span class="codex-banner-icon" aria-hidden="true">${UI_ICONS.feather}</span>
      <div>
        <h2 class="codex-banner-title">Pale Raven's Perch — Dagsion</h2>
        <p class="codex-banner-sub">Guia rápido de respostas ótimas para maximizar Support nas conversas de Dagsion.</p>
      </div>
    </div>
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
      const palette = resolveCrestPalette(item.character, item.routes);

      return `
        <article
          class="card raven-card ${done ? 'is-done' : ''}"
          style="--unit-primary: ${palette.primary}; --unit-secondary: ${palette.secondary}; --unit-light: ${palette.light};"
        >
          <div class="dossier-hero raven-hero">
            <div class="char-identity">
              ${renderCharacterCrest(item.character, item.routes, 'sm')}
              <div class="char-title-meta">
                <h2 class="card-title">${item.character}</h2>
                <span class="char-subtitle">${item.conversations.length} diálogo(s) em Dagsion</span>
              </div>
            </div>
            <span class="badge">Dagsion</span>
          </div>

          <div class="raven-card-body">
            <div class="qa-list">
              ${item.conversations.map((c) => `
                <div class="qa-item">
                  <div class="qa-prompt">“${c.prompt}”</div>
                  <div class="qa-answer-plaque">
                    <span class="qa-heart" aria-hidden="true">${UI_ICONS.heart}</span>
                    <div>
                      <span class="qa-answer-tag">Resposta Ótima</span>
                      <div class="qa-answer">${c.bestAnswer}</div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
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
