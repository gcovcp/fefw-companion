import { loadData } from '../data-loader.js';
import { matchesRoute, isTracked, toggleTracked } from '../state.js';
import {
  UI_ICONS,
  WEAPON_FILTER_OPTIONS,
  getWeaponIconByKey,
  getWeaponKey,
  renderClassArchetypeCrest,
  renderWeaponPill
} from '../ui/icons.js';
import { renderRouteProgress } from '../ui/route-progress.js';
import { showToast } from '../ui/toast.js';

const TIER_ORDER = ['Beginner', 'Specialist', 'Advanced', 'Master', 'Divine'];
const STAT_ORDER = ['HP', 'Str', 'Mag', 'Dex', 'Spd', 'Lck', 'Def', 'Res'];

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

const ROUTE_NAME_MAP = {
  all: 'Todas as Rotas',
  cai: 'Rota de Cai',
  dietrich: 'Rota de Dietrich',
  theodora: 'Rota de Theodora',
  leda: 'Rota de Leda'
};

function getGrowthSum(growths = {}) {
  return STAT_ORDER.reduce((acc, s) => acc + (Number(growths[s]) || 0), 0);
}

function renderTopGrowthChips(growths = {}) {
  const entries = STAT_ORDER
    .map((stat) => ({ stat, val: Number(growths[stat]) || 0 }))
    .filter((item) => item.val !== 0)
    .sort((a, b) => Math.abs(b.val) - Math.abs(a.val));

  const top = entries.slice(0, 4);
  const sum = getGrowthSum(growths);

  const chipsHtml = top.map(({ stat, val }) => {
    const sign = val > 0 ? `+${val}%` : `${val}%`;
    const cls = val < 0 ? 'growth-chip is-neg' : val >= 15 ? 'growth-chip is-major' : 'growth-chip';
    return `<span class="${cls}"><span>${stat}</span><strong>${sign}</strong></span>`;
  }).join('');

  return `
    <div class="growth-chips-row">
      <div class="growth-chips">${chipsHtml}</div>
      <span class="growth-sum-pill" title="Soma dos modificadores de crescimento">Σ ${sum >= 0 ? `+${sum}%` : `${sum}%`}</span>
    </div>
  `;
}

function splitMastery(masteryText = '') {
  const match = String(masteryText).match(/^([^(]+)\((.+)\)$/);
  if (match) {
    return { name: match[1].trim(), desc: match[2].trim() };
  }
  return { name: masteryText, desc: '' };
}

function renderClassCard(cls) {
  const done = isTracked('class', cls.id);
  const weaponPills = cls.weapons.map((w) => renderWeaponPill(w)).join('');
  const tierKey = cls.tier.toLowerCase();
  const mastery = splitMastery(cls.mastery);

  return `
    <article class="card class-card ${done ? 'is-done' : ''}" data-tier="${tierKey}" data-class-id="${cls.id}">
      <div class="class-card-banner class-banner-${tierKey}">
        <div class="class-banner-left">
          ${renderClassArchetypeCrest(cls.movement, cls.tier, cls.weapons)}
          <div class="class-title-group">
            <h2 class="card-title">${cls.name}</h2>
            ${cls.movement ? `<span class="class-movement">${cls.movement}</span>` : ''}
          </div>
        </div>
        <span class="badge badge-tier-${tierKey}">${cls.tier}</span>
      </div>

      <div class="class-card-body">
        <div class="pill-list">${weaponPills}</div>

        ${renderTopGrowthChips(cls.growths)}

        <div class="mastery-plaque">
          <span class="plaque-icon plaque-icon-gold" aria-hidden="true">${UI_ICONS.laurel}</span>
          <div class="plaque-content">
            <span class="plaque-label">Mastery</span>
            <span class="plaque-title">${mastery.name}</span>
            ${mastery.desc ? `<span class="plaque-desc">${mastery.desc}</span>` : ''}
          </div>
        </div>

        <div class="req-strip">
          <span class="req-icon" aria-hidden="true">${UI_ICONS.scroll}</span>
          <span class="req-text">${cls.requirements}</span>
        </div>
      </div>

      <div class="card-footer card-footer-split">
        <button type="button" class="inspect-btn" data-inspect-id="${cls.id}">
          <span class="btn-svg-icon" aria-hidden="true">${UI_ICONS.inspect}</span>
          <span>Detalhes</span>
        </button>
        <button type="button" class="track-btn ${done ? 'active' : ''}" data-id="${cls.id}">
          ${done ? '✓ Mastered' : 'Marcar Mastery'}
        </button>
      </div>
    </article>
  `;
}

function renderClassModalContent(cls, done) {
  const tierKey = cls.tier.toLowerCase();
  const weaponPills = cls.weapons.map((w) => renderWeaponPill(w)).join('');
  const mastery = splitMastery(cls.mastery);
  const sum = getGrowthSum(cls.growths);
  const routeBadges = (cls.routes || ['all'])
    .map((r) => `<span class="modal-route-chip">${ROUTE_NAME_MAP[r] || r}</span>`)
    .join('');

  const growthBars = STAT_ORDER.map((stat) => {
    const val = Number(cls.growths?.[stat]) || 0;
    const width = Math.min(100, Math.round((Math.abs(val) / 30) * 100));
    const clsName = val > 0 ? 'is-pos' : val < 0 ? 'is-neg' : 'is-zero';
    const display = val > 0 ? `+${val}%` : `${val}%`;
    return `
      <div class="modal-growth-row ${clsName}">
        <span class="modal-growth-label">${stat}</span>
        <div class="modal-growth-track">
          <div class="modal-growth-fill" style="width: ${width}%"></div>
        </div>
        <span class="modal-growth-val">${display}</span>
      </div>
    `;
  }).join('');

  return `
    <div class="modal-backdrop" data-close-modal></div>
    <div class="modal-dialog modal-tier-${tierKey}" role="dialog" aria-modal="true" aria-labelledby="modal-class-title">
      <div class="modal-hero class-banner-${tierKey}">
        <div class="class-banner-left">
          ${renderClassArchetypeCrest(cls.movement, cls.tier, cls.weapons)}
          <div class="class-title-group">
            <h2 id="modal-class-title" class="modal-title">${cls.name}</h2>
            <span class="class-movement">${cls.movement || 'Classe'} • ${cls.tier}</span>
          </div>
        </div>
        <button type="button" class="modal-close-btn" data-close-modal aria-label="Fechar detalhes">
          ${UI_ICONS.close}
        </button>
      </div>

      <div class="modal-body">
        <div class="modal-section">
          <div class="modal-section-label">Armas &amp; Proficiências</div>
          <div class="pill-list">${weaponPills}</div>
        </div>

        <div class="modal-section">
          <div class="modal-section-label">
            <span>Modificadores de Crescimento</span>
            <span class="growth-sum-pill">Total Σ ${sum >= 0 ? `+${sum}%` : `${sum}%`}</span>
          </div>
          <div class="modal-growth-grid">${growthBars}</div>
        </div>

        <div class="modal-plaques">
          <div class="mastery-plaque">
            <span class="plaque-icon plaque-icon-gold" aria-hidden="true">${UI_ICONS.laurel}</span>
            <div class="plaque-content">
              <span class="plaque-label">Recompensa de Mastery</span>
              <span class="plaque-title">${mastery.name}</span>
              ${mastery.desc ? `<span class="plaque-desc">${mastery.desc}</span>` : ''}
            </div>
          </div>

          <div class="info-plaque">
            <span class="plaque-icon" aria-hidden="true">${UI_ICONS.scroll}</span>
            <div class="plaque-content">
              <span class="plaque-label">Requisitos de Certificação</span>
              <span class="plaque-title">${cls.requirements}</span>
            </div>
          </div>
        </div>

        ${cls.notes ? `
          <div class="modal-notes-box">
            <strong>Notas Táticas &amp; Desbloqueio:</strong> ${cls.notes}
          </div>
        ` : ''}

        <div class="modal-routes-row">
          <span class="modal-routes-label">Disponibilidade:</span>
          ${routeBadges}
        </div>
      </div>

      <div class="modal-footer">
        <button type="button" class="inspect-btn" data-close-modal>Fechar</button>
        <button type="button" class="track-btn ${done ? 'active' : ''}" data-modal-track-id="${cls.id}">
          ${done ? '✓ Mastered' : 'Marcar Mastery'}
        </button>
      </div>
    </div>
  `;
}

export async function renderClassesView(container) {
  const classes = await loadData('classes.json');
  let searchTerm = '';
  let selectedTier = 'all';
  let selectedWeapon = 'all';
  let statusFilter = 'all';
  let activeModalClassId = null;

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

    <div class="filter-deck">
      <div class="toolbar toolbar-compact">
        <input
          type="search"
          id="class-search"
          placeholder="Pesquisar classe, arma, requisito, templo ou mastery..."
        />
        <div class="segmented-control" id="status-filter" role="group" aria-label="Filtrar por estado">
          <button type="button" class="seg-btn active" data-status="all">Todas</button>
          <button type="button" class="seg-btn" data-status="pending">Pendentes</button>
          <button type="button" class="seg-btn" data-status="done">Mastered</button>
        </div>
      </div>

      <div class="weapon-filter-bar" id="weapon-filter-bar" role="group" aria-label="Filtrar por arma ou proficiência">
        <button type="button" class="weapon-filter-chip active" data-weapon-filter="all">
          <span>Todas as Armas</span>
        </button>
        ${WEAPON_FILTER_OPTIONS.map((opt) => `
          <button type="button" class="weapon-filter-chip" data-weapon-filter="${opt.key}">
            <span class="weapon-icon" aria-hidden="true">${getWeaponIconByKey(opt.key)}</span>
            <span>${opt.label}</span>
          </button>
        `).join('')}
      </div>
    </div>

    <div id="classes-summary" class="status-summary"></div>
    <div id="classes-sections" class="tier-sections"></div>
  `;

  const progressSlot = container.querySelector('.route-progress-slot');
  const tabsEl = container.querySelector('#tier-tabs');
  const sectionsEl = container.querySelector('#classes-sections');
  const summary = container.querySelector('#classes-summary');
  const weaponBar = container.querySelector('#weapon-filter-bar');
  const statusBar = container.querySelector('#status-filter');
  const modalRoot = document.getElementById('class-modal-root');

  function closeModal() {
    activeModalClassId = null;
    if (modalRoot) {
      modalRoot.classList.remove('is-open');
      modalRoot.setAttribute('aria-hidden', 'true');
      modalRoot.innerHTML = '';
    }
    document.body.classList.remove('modal-open');
  }

  function openModal(classId) {
    const cls = classes.find((c) => c.id === classId);
    if (!cls || !modalRoot) return;
    activeModalClassId = classId;
    modalRoot.innerHTML = renderClassModalContent(cls, isTracked('class', cls.id));
    modalRoot.classList.add('is-open');
    modalRoot.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function handleToggleMastery(classId) {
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
    if (activeModalClassId === classId) {
      openModal(classId);
    }
  }

  function matchesFilters(cls) {
    if (!matchesRoute(cls.routes)) return false;

    if (selectedWeapon !== 'all') {
      const hasWeapon = cls.weapons.some((w) => getWeaponKey(w) === selectedWeapon);
      if (!hasWeapon) return false;
    }

    if (statusFilter === 'done' && !isTracked('class', cls.id)) return false;
    if (statusFilter === 'pending' && isTracked('class', cls.id)) return false;

    if (searchTerm) {
      const haystack = [
        cls.name,
        cls.tier,
        cls.movement || '',
        cls.weapons.join(' '),
        cls.requirements,
        cls.mastery,
        cls.notes || ''
      ].join(' ').toLowerCase();
      if (!haystack.includes(searchTerm)) return false;
    }

    return true;
  }

  function updateTabCounts(matched) {
    const allCountEl = tabsEl.querySelector('[data-tier-count="all"]');
    if (allCountEl) allCountEl.textContent = String(matched.length);

    TIER_ORDER.forEach((tier) => {
      const countEl = tabsEl.querySelector(`[data-tier-count="${tier}"]`);
      if (countEl) {
        countEl.textContent = String(matched.filter((c) => c.tier === tier).length);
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
    const filteredAllTiers = classes.filter(matchesFilters);
    updateTabCounts(filteredAllTiers);

    const visible = selectedTier === 'all'
      ? filteredAllTiers
      : filteredAllTiers.filter((cls) => cls.tier === selectedTier);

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

  weaponBar.addEventListener('click', (e) => {
    const chip = e.target.closest('.weapon-filter-chip');
    if (!chip) return;
    const next = chip.dataset.weaponFilter;
    selectedWeapon = next === selectedWeapon && next !== 'all' ? 'all' : next;
    weaponBar.querySelectorAll('.weapon-filter-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.weaponFilter === selectedWeapon);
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

  sectionsEl.addEventListener('click', (e) => {
    const trackBtn = e.target.closest('.track-btn');
    if (trackBtn) {
      handleToggleMastery(trackBtn.dataset.id);
      return;
    }

    const inspectBtn = e.target.closest('.inspect-btn');
    if (inspectBtn) {
      openModal(inspectBtn.dataset.inspectId);
      return;
    }

    const banner = e.target.closest('.class-card-banner');
    if (banner) {
      const card = banner.closest('.class-card');
      if (card?.dataset.classId) openModal(card.dataset.classId);
    }
  });

  if (modalRoot) {
    modalRoot.onclick = (e) => {
      if (e.target.closest('[data-close-modal]')) {
        closeModal();
        return;
      }
      const modalTrack = e.target.closest('[data-modal-track-id]');
      if (modalTrack) {
        handleToggleMastery(modalTrack.dataset.modalTrackId);
      }
    };
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && activeModalClassId) {
      closeModal();
    }
  };
  document.removeEventListener('keydown', document.__fefwModalEsc);
  document.__fefwModalEsc = onKeyDown;
  document.addEventListener('keydown', onKeyDown);

  container.querySelector('#class-search').addEventListener('input', (e) => {
    searchTerm = e.target.value.toLowerCase().trim();
    updateList();
  });

  closeModal();
  await renderRouteProgress(progressSlot);
  updateList();
}
