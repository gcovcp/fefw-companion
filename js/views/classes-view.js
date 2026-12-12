import { loadData } from '../data-loader.js';
import { matchesRoute, isTracked, toggleTracked } from '../state.js';
import { renderWeaponPill } from '../ui/icons.js';
import { renderRouteProgress } from '../ui/route-progress.js';
import { showToast } from '../ui/toast.js';

const TIER_ORDER = ['Beginner', 'Specialist', 'Advanced', 'Master', 'Divine'];

const TIER_META = {
  Beginner: {
    label: 'Beginner',
    subtitle: "Tier 1 • Nível 5+ • Beginner's License"
  },
  Specialist: {
    label: 'Specialist',
    subtitle: 'Tier 2 • Renome Nv. 4 (~Nv. 20) • Specialty License'
  },
  Advanced: {
    label: 'Advanced',
    subtitle: 'Tier 3 • Renome Nv. 8 (~Nv. 35) • Licenças Avançadas & Rotas'
  },
  Master: {
    label: 'Master',
    subtitle: 'Tier 4 • Parte 3 (~Nv. 45+) • Master License & Templos'
  },
  Divine: {
    label: 'Divine',
    subtitle: 'Tier 5 • Parte 3 • Templo do Diadema & Relíquias Únicas'
  }
};

function renderClassCard(cls) {
  const done = isTracked('class', cls.id);
  const weaponPills = cls.weapons.map((w) => renderWeaponPill(w)).join('');
  const tierKey = cls.tier.toLowerCase();

  return `
    <article class="card ${done ? 'is-done' : ''}" data-tier="${tierKey}">
      <div class="card-header">
        <div class="class-title-group">
          <h2 class="card-title">${cls.name}</h2>
          ${cls.movement ? `<span class="class-movement">${cls.movement}</span>` : ''}
        </div>
        <span class="badge badge-tier-${tierKey}">${cls.tier}</span>
      </div>
      <div class="pill-list">${weaponPills}</div>
      <div class="meta-row"><strong>Requisitos:</strong> ${cls.requirements}</div>
      <div class="meta-row"><strong>Mastery:</strong> ${cls.mastery}</div>
      ${cls.notes ? `<div class="meta-row meta-notes">${cls.notes}</div>` : ''}
      <div class="card-footer">
        <button type="button" class="track-btn ${done ? 'active' : ''}" data-id="${cls.id}">
          ${done ? '✓ Mastered' : 'Marcar Mastery'}
        </button>
      </div>
    </article>
  `;
}

export async function renderClassesView(container) {
  const classes = await loadData('classes.json');
  let searchTerm = '';
  let selectedTier = 'all';

  container.innerHTML = `
    <div class="route-progress-slot"></div>
    <div id="tier-tabs" class="tier-tabs" role="tablist" aria-label="Separadores por nível de classe">
      <button type="button" class="tier-tab active" role="tab" aria-selected="true" data-tier="all">
        <span class="tier-tab-label">Todas</span>
        <span class="tier-tab-count" data-tier-count="all">0</span>
      </button>
      ${TIER_ORDER.map((tier) => `
        <button
          type="button"
          class="tier-tab tier-tab-${tier.toLowerCase()}"
          role="tab"
          aria-selected="false"
          data-tier="${tier}"
        >
          <span class="tier-tab-label">${TIER_META[tier].label}</span>
          <span class="tier-tab-count" data-tier-count="${tier}">0</span>
        </button>
      `).join('')}
    </div>
    <div class="toolbar">
      <input
        type="search"
        id="class-search"
        placeholder="Pesquisar classe, arma, requisito, templo ou mastery..."
      />
    </div>
    <div id="classes-summary" class="status-summary"></div>
    <div id="classes-sections" class="tier-sections"></div>
  `;

  const progressSlot = container.querySelector('.route-progress-slot');
  const tabsEl = container.querySelector('#tier-tabs');
  const sectionsEl = container.querySelector('#classes-sections');
  const summary = container.querySelector('#classes-summary');

  function matchesSearch(cls) {
    if (!searchTerm) return true;
    const haystack = [
      cls.name,
      cls.tier,
      cls.movement || '',
      cls.weapons.join(' '),
      cls.requirements,
      cls.mastery,
      cls.notes || ''
    ].join(' ').toLowerCase();
    return haystack.includes(searchTerm);
  }

  function updateTabCounts(routeMatched) {
    const allCountEl = tabsEl.querySelector('[data-tier-count="all"]');
    if (allCountEl) allCountEl.textContent = String(routeMatched.length);

    TIER_ORDER.forEach((tier) => {
      const countEl = tabsEl.querySelector(`[data-tier-count="${tier}"]`);
      if (countEl) {
        const count = routeMatched.filter((c) => c.tier === tier).length;
        countEl.textContent = String(count);
      }
    });
  }

  function updateActiveTabUI() {
    tabsEl.querySelectorAll('.tier-tab').forEach((tab) => {
      const isActive = tab.dataset.tier === selectedTier;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
  }

  function updateList() {
    const routeAndSearch = classes.filter((cls) => matchesRoute(cls.routes) && matchesSearch(cls));
    updateTabCounts(routeAndSearch);

    const visible = selectedTier === 'all'
      ? routeAndSearch
      : routeAndSearch.filter((cls) => cls.tier === selectedTier);

    const masteredCount = visible.filter((c) => isTracked('class', c.id)).length;
    const scopeLabel = selectedTier === 'all' ? 'em todos os níveis' : `no nível ${selectedTier}`;
    summary.textContent = `${visible.length} classe(s) ${scopeLabel} • ${masteredCount} dominada(s) nesta rota`;

    if (!visible.length) {
      sectionsEl.innerHTML = `<div class="empty-state">Nenhuma classe encontrada para os filtros selecionados.</div>`;
      return;
    }

    const tiersToRender = selectedTier === 'all'
      ? TIER_ORDER.filter((tier) => visible.some((cls) => cls.tier === tier))
      : [selectedTier];

    sectionsEl.innerHTML = tiersToRender.map((tier) => {
      const tierClasses = visible.filter((cls) => cls.tier === tier);
      const tierMastered = tierClasses.filter((cls) => isTracked('class', cls.id)).length;
      const meta = TIER_META[tier] || { label: tier, subtitle: '' };
      const tierKey = tier.toLowerCase();

      return `
        <section class="tier-section tier-section-${tierKey}" aria-label="Classes de nível ${meta.label}">
          <header class="tier-section-header">
            <div class="tier-section-heading">
              <h2 class="tier-section-title">${meta.label}</h2>
              ${meta.subtitle ? `<span class="tier-section-subtitle">${meta.subtitle}</span>` : ''}
            </div>
            <span class="tier-section-badge">${tierMastered}/${tierClasses.length} dominadas</span>
          </header>
          <div class="grid-cards">
            ${tierClasses.map(renderClassCard).join('')}
          </div>
        </section>
      `;
    }).join('');
  }

  tabsEl.addEventListener('click', (e) => {
    const tab = e.target.closest('.tier-tab');
    if (!tab) return;
    selectedTier = tab.dataset.tier;
    updateActiveTabUI();
    updateList();
  });

  sectionsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.track-btn');
    if (!btn) return;
    const classId = btn.dataset.id;
    const cls = classes.find((c) => c.id === classId);
    const className = cls ? cls.name : classId;
    const nowDone = toggleTracked('class', classId);

    showToast({
      title: nowDone ? 'Classe Dominada' : 'Mastery Removida',
      message: nowDone
        ? `${className} marcada como Mastered.`
        : `${className} desmarcada de Mastered.`,
      tone: nowDone ? 'success' : 'neutral'
    });

    updateList();
  });

  container.querySelector('#class-search').addEventListener('input', (e) => {
    searchTerm = e.target.value.toLowerCase().trim();
    updateList();
  });

  await renderRouteProgress(progressSlot);
  updateList();
}
