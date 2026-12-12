import { loadData } from '../data-loader.js';
import {
  isTracked,
  matchesRoute,
  setFocusedUnit,
  toggleTracked
} from '../state.js';
import { UI_ICONS, renderCharacterCrest, resolveCrestPalette } from '../ui/icons.js';
import { renderRouteProgress } from '../ui/route-progress.js';
import { showToast } from '../ui/toast.js';

const PREVIEW_PROMPT_COUNT = 3;

export async function renderRavenView(container) {
  const entries = await loadData('pale-raven.json');
  let query = '';
  let statusFilter = 'all';
  const expandedCards = new Set();

  container.innerHTML = `
    <div class="route-progress-slot"></div>

    <div class="codex-banner">
      <span class="codex-banner-icon" aria-hidden="true">${UI_ICONS.feather}</span>
      <div>
        <h2 class="codex-banner-title">Pale Raven's Perch — Bird Time Guide (Dagsion)</h2>
        <p class="codex-banner-sub">Feed Eshmel vegetables once per week in Part 1 and match 3 reactions for a Perfect Bird Time to maximize Support.</p>
      </div>
    </div>

    <div class="filter-deck">
      <div class="toolbar toolbar-compact">
        <input
          type="search"
          id="raven-search"
          placeholder="Search character, dialogue line, or reaction (e.g. 'Sing', 'fishing', 'Cai')..."
        />
        <div class="segmented-control" id="raven-status-filter" role="group" aria-label="Filter by completion status">
          <button type="button" class="seg-btn active" data-status="all">All</button>
          <button type="button" class="seg-btn" data-status="pending">Pending</button>
          <button type="button" class="seg-btn" data-status="done">Completed</button>
        </div>
      </div>
    </div>

    <div id="raven-summary" class="status-summary"></div>
    <div id="raven-list" class="grid-cards"></div>
  `;

  const progressSlot = container.querySelector('.route-progress-slot');
  const summaryEl = container.querySelector('#raven-summary');
  const list = container.querySelector('#raven-list');
  const statusBar = container.querySelector('#raven-status-filter');

  function updateList() {
    const filtered = entries.filter((item) => {
      if (!matchesRoute(item.routes)) return false;
      const done = isTracked('raven', item.character);
      if (statusFilter === 'done' && !done) return false;
      if (statusFilter === 'pending' && done) return false;
      if (!query) return true;
      const text = `${item.character} ${item.faction || ''} ${JSON.stringify(item.conversations)}`.toLowerCase();
      return text.includes(query);
    });

    const doneCount = filtered.filter((item) => isTracked('raven', item.character)).length;
    const totalPrompts = filtered.reduce((acc, item) => acc + item.conversations.length, 0);
    summaryEl.textContent = `${filtered.length} character${filtered.length === 1 ? '' : 's'} (${totalPrompts} prompts) • ${doneCount} completed on this route`;

    if (!filtered.length) {
      list.innerHTML = `<div class="empty-state">No Pale Raven's Perch entries match the selected filters.</div>`;
      return;
    }

    list.innerHTML = filtered.map((item) => {
      const done = isTracked('raven', item.character);
      const palette = resolveCrestPalette(item.character, item.routes);
      const charId = item.characterId || item.character.toLowerCase().replace(/\s+/g, '-');
      const isExpanded = expandedCards.has(charId);

      // When searching by dialogue line, highlight matching lines first
      let displayedConvs = item.conversations;
      let matchingOnly = false;
      if (query && !item.character.toLowerCase().includes(query)) {
        const matched = item.conversations.filter((c) => (
          c.prompt.toLowerCase().includes(query) || c.bestAnswer.toLowerCase().includes(query)
        ));
        if (matched.length) {
          displayedConvs = matched;
          matchingOnly = true;
        }
      }

      const hiddenCount = (!matchingOnly && !isExpanded && displayedConvs.length > PREVIEW_PROMPT_COUNT)
        ? displayedConvs.length - PREVIEW_PROMPT_COUNT
        : 0;
      const visibleConvs = hiddenCount > 0
        ? displayedConvs.slice(0, PREVIEW_PROMPT_COUNT)
        : displayedConvs;

      return `
        <article
          class="card raven-card ${done ? 'is-done' : ''}"
          style="--unit-primary: ${palette.primary}; --unit-secondary: ${palette.secondary}; --unit-light: ${palette.light};"
        >
          <div class="dossier-hero raven-hero">
            <button
              type="button"
              class="char-identity char-identity-link"
              data-open-unit="${charId}"
              title="Open ${item.character}'s Unit Dossier"
            >
              ${renderCharacterCrest(item.character, item.routes, 'sm')}
              <div class="char-title-meta">
                <h2 class="card-title">${item.character}</h2>
                <span class="char-subtitle">
                  ${item.faction ? `${item.faction} • ` : ''}${item.conversations.length} prompt${item.conversations.length === 1 ? '' : 's'}
                </span>
              </div>
            </button>
            <span class="badge">Dagsion</span>
          </div>

          <div class="raven-card-body">
            <div class="qa-list">
              ${visibleConvs.map((c) => `
                <div class="qa-item">
                  <div class="qa-prompt">“${c.prompt}”</div>
                  <div class="qa-answer-plaque">
                    <span class="qa-heart" aria-hidden="true">${UI_ICONS.heart}</span>
                    <div>
                      <span class="qa-answer-tag">Best Reaction</span>
                      <div class="qa-answer">${c.bestAnswer}</div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            ${!matchingOnly && displayedConvs.length > PREVIEW_PROMPT_COUNT ? `
              <button
                type="button"
                class="raven-expand-btn"
                data-toggle-expand="${charId}"
                aria-expanded="${String(isExpanded)}"
              >
                ${isExpanded ? 'Show fewer prompts' : `Show +${hiddenCount} more prompt${hiddenCount === 1 ? '' : 's'} (${displayedConvs.length} total)`}
              </button>
            ` : ''}
          </div>

          <div class="card-footer card-footer-split">
            <button type="button" class="inspect-btn" data-open-unit="${charId}">
              <span class="btn-svg-icon" aria-hidden="true">${UI_ICONS.inspect}</span>
              <span>Unit Dossier</span>
            </button>
            <button type="button" class="track-btn ${done ? 'active' : ''}" data-char="${item.character}">
              ${done ? '✓ Completed' : 'Mark Completed'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  list.addEventListener('click', (e) => {
    const unitLink = e.target.closest('[data-open-unit]');
    if (unitLink) {
      setFocusedUnit(unitLink.dataset.openUnit);
      window.location.hash = '#characters';
      return;
    }

    const expandBtn = e.target.closest('[data-toggle-expand]');
    if (expandBtn) {
      const id = expandBtn.dataset.toggleExpand;
      if (expandedCards.has(id)) {
        expandedCards.delete(id);
      } else {
        expandedCards.add(id);
      }
      updateList();
      return;
    }

    const btn = e.target.closest('.track-btn');
    if (!btn) return;
    const charName = btn.dataset.char;
    const nowDone = toggleTracked('raven', charName);

    showToast({
      title: nowDone ? 'Bird Time Completed' : 'Bird Time Reopened',
      message: nowDone
        ? `Pale Raven's Perch for ${charName} marked as completed.`
        : `Pale Raven's Perch for ${charName} unmarked.`,
      tone: nowDone ? 'success' : 'neutral'
    });

    updateList();
  });

  statusBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    statusFilter = btn.dataset.status;
    statusBar.querySelectorAll('.seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.status === statusFilter);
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
