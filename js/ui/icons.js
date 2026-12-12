const WEAPON_ICONS = {
  lance: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2.5 13.5L10.5 5.5" />
      <path d="M9.5 3.5L13.8 2.2L12.5 6.5L9.5 3.5Z" fill="currentColor" fill-opacity="0.3" />
      <path d="M6.5 6.5L9.5 9.5" />
    </svg>
  `,
  axe: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 13.5L11.5 5" />
      <path d="M8.5 3.2C10.8 2.4 13.2 3.2 14 5.5C12.3 6.2 10.7 7.1 9.6 8.3L7.2 5.9C7.6 4.9 8 4 8.5 3.2Z" fill="currentColor" fill-opacity="0.3" />
    </svg>
  `,
  sword: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M13.5 2.5L10.2 3.1L4.8 8.5L7.5 11.2L12.9 5.8L13.5 2.5Z" fill="currentColor" fill-opacity="0.25" />
      <path d="M3.8 7.5L8.5 12.2" />
      <path d="M5.4 10.6L2.5 13.5" />
    </svg>
  `,
  bow: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4.2 2.5C8.8 3.2 12.8 7.2 13.5 11.8" />
      <path d="M4.2 2.5L13.5 11.8" stroke-opacity="0.45" />
      <path d="M3 13L11.8 4.2" />
      <path d="M9.5 4.2H11.8V6.5" />
    </svg>
  `,
  brawl: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 9.5V5.8C4 5 4.6 4.5 5.3 4.5C6 4.5 6.5 5 6.5 5.8V7.2" />
      <path d="M6.5 5.5C6.5 4.7 7.1 4.2 7.8 4.2C8.5 4.2 9 4.7 9 5.5V7.2" />
      <path d="M9 5.8C9 5 9.6 4.5 10.3 4.5C11 4.5 11.5 5 11.5 5.8V8.5" />
      <path d="M4 8.5H11.8C12.4 8.5 12.8 9 12.7 9.6L12 12.2C11.8 13 11.1 13.5 10.3 13.5H5.8C4.8 13.5 4 12.7 4 11.7V8.5Z" fill="currentColor" fill-opacity="0.25" />
    </svg>
  `,
  faith: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 1.8L9.6 6.4L14.2 8L9.6 9.6L8 14.2L6.4 9.6L1.8 8L6.4 6.4L8 1.8Z" fill="currentColor" fill-opacity="0.28" />
      <circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  `,
  reason: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8.5 1.8C9 4.4 12.5 5.5 12.5 9.2C12.5 11.9 10.5 14 8 14C5.5 14 3.5 12 3.5 9.4C3.5 7.2 4.8 5.6 6 4.5C6 6 6.8 6.8 7.5 6.8C7.1 5 7.5 3.2 8.5 1.8Z" fill="currentColor" fill-opacity="0.28" />
    </svg>
  `,
  authority: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3.5 2V14" />
      <path d="M3.5 2.8H12.5L10.6 5.8L12.5 8.8H3.5V2.8Z" fill="currentColor" fill-opacity="0.28" />
    </svg>
  `,
  armor: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 2L13 4.2V8.4C13 11.3 10.9 13.3 8 14.2C5.1 13.3 3 11.3 3 8.4V4.2L8 2Z" fill="currentColor" fill-opacity="0.26" />
      <path d="M8 4.8V11.5" stroke-opacity="0.6" />
    </svg>
  `,
  riding: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4.2 12.5C2.8 10.8 2.8 7.6 4.2 5.2C5.3 3.4 6.6 2.5 8 2.5C9.4 2.5 10.7 3.4 11.8 5.2C13.2 7.6 13.2 10.8 11.8 12.5" />
      <path d="M3.5 12.5H5.5M10.5 12.5H12.5" />
    </svg>
  `,
  flying: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2.5 12.5C4.5 7.5 8.2 3.8 13.5 2.8C12.8 6.8 10.2 10.2 6.2 11.6L2.5 12.5Z" fill="currentColor" fill-opacity="0.26" />
      <path d="M5.8 9.2L10.8 5.4" stroke-opacity="0.65" />
    </svg>
  `,
  default: `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 2L13.5 8L8 14L2.5 8L8 2Z" fill="currentColor" fill-opacity="0.25" />
    </svg>
  `
};

const ROUTE_PALETTES = {
  cai: { primary: '#3b82f6', secondary: '#1d4ed8', light: '#93c5fd', border: '#60a5fa' },
  dietrich: { primary: '#ef4444', secondary: '#991b1b', light: '#fca5a5', border: '#f87171' },
  theodora: { primary: '#a855f7', secondary: '#6b21a8', light: '#e9d5ff', border: '#c084fc' },
  leda: { primary: '#10b981', secondary: '#065f46', light: '#a7f3d0', border: '#34d399' }
};

const FALLBACK_PALETTES = [
  { primary: '#d4af37', secondary: '#7c5a12', light: '#f6e19b', border: '#e5c458' },
  { primary: '#3b82f6', secondary: '#1e3a8a', light: '#bfdbfe', border: '#60a5fa' },
  { primary: '#ef4444', secondary: '#7f1d1d', light: '#fecaca', border: '#f87171' },
  { primary: '#a855f7', secondary: '#581c87', light: '#e9d5ff', border: '#c084fc' },
  { primary: '#10b981', secondary: '#065f46', light: '#a7f3d0', border: '#34d399' },
  { primary: '#f59e0b', secondary: '#78350f', light: '#fde68a', border: '#fbbf24' }
];

let crestCounter = 0;

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getWeaponKey(weaponName = '') {
  const normalized = String(weaponName).toLowerCase().trim();
  if (normalized.includes('lance') || normalized.includes('spear')) return 'lance';
  if (normalized.includes('axe')) return 'axe';
  if (normalized.includes('sword') || normalized.includes('blade')) return 'sword';
  if (normalized.includes('bow')) return 'bow';
  if (normalized.includes('brawl') || normalized.includes('gauntlet') || normalized.includes('fist')) return 'brawl';
  if (normalized.includes('faith') || normalized.includes('white') || normalized.includes('staff')) return 'faith';
  if (normalized.includes('reason') || normalized.includes('tome') || normalized.includes('black') || normalized.includes('dark')) return 'reason';
  if (normalized.includes('authority')) return 'authority';
  if (normalized.includes('armor') || normalized.includes('shield')) return 'armor';
  if (normalized.includes('riding') || normalized.includes('cavalry')) return 'riding';
  if (normalized.includes('flying') || normalized.includes('pegasus') || normalized.includes('wyvern')) return 'flying';
  return 'default';
}

export function getWeaponIconSvg(weaponName) {
  const key = getWeaponKey(weaponName);
  return WEAPON_ICONS[key] || WEAPON_ICONS.default;
}

export function renderWeaponPill(weaponName) {
  const key = getWeaponKey(weaponName);
  const svg = WEAPON_ICONS[key] || WEAPON_ICONS.default;
  return `
    <span class="pill weapon-pill" data-weapon="${key}">
      <span class="weapon-icon" aria-hidden="true">${svg}</span>
      <span>${escapeHtml(weaponName)}</span>
    </span>
  `;
}

function getMonogram(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
}

function resolveCrestPalette(name = '', routes = []) {
  const lowerName = String(name).toLowerCase().trim();
  if (ROUTE_PALETTES[lowerName]) {
    return ROUTE_PALETTES[lowerName];
  }
  const specificRoute = routes.find((r) => ROUTE_PALETTES[r]);
  if (specificRoute) {
    return ROUTE_PALETTES[specificRoute];
  }
  const idx = hashString(lowerName || 'unit') % FALLBACK_PALETTES.length;
  return FALLBACK_PALETTES[idx];
}

function getCrestMotif(seed) {
  const variant = seed % 4;
  if (variant === 0) {
    return `
      <path d="M24 9L34 22L24 35L14 22L24 9Z" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2" fill="none" />
      <path d="M24 5V42" stroke="currentColor" stroke-opacity="0.14" stroke-width="1" />
    `;
  }
  if (variant === 1) {
    return `
      <path d="M11 16L24 27L37 16" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.4" fill="none" />
      <path d="M11 22L24 33L37 22" stroke="currentColor" stroke-opacity="0.14" stroke-width="1.2" fill="none" />
    `;
  }
  if (variant === 2) {
    return `
      <circle cx="24" cy="22" r="11" stroke="currentColor" stroke-opacity="0.2" stroke-width="1.2" fill="none" />
      <path d="M24 8L26.2 19.8L38 22L26.2 24.2L24 36L21.8 24.2L10 22L21.8 19.8L24 8Z" fill="currentColor" fill-opacity="0.12" />
    `;
  }
  return `
    <path d="M12 13L36 33M36 13L12 33" stroke="currentColor" stroke-opacity="0.16" stroke-width="1.2" />
    <rect x="16.5" y="14.5" width="15" height="15" transform="rotate(45 24 22)" stroke="currentColor" stroke-opacity="0.2" stroke-width="1.1" fill="none" />
  `;
}

export function renderCharacterCrest(name, routes = [], size = 'md') {
  crestCounter += 1;
  const gradId = `crest-grad-${crestCounter}`;
  const palette = resolveCrestPalette(name, routes);
  const monogram = escapeHtml(getMonogram(name));
  const seed = hashString(String(name || ''));
  const motif = getCrestMotif(seed);
  const sizeClass = size === 'sm' ? 'char-crest char-crest-sm' : 'char-crest';

  return `
    <span class="${sizeClass}" aria-hidden="true" title="Brasão de ${escapeHtml(name)}">
      <svg viewBox="0 0 48 48" fill="none" style="color: ${palette.light}">
        <defs>
          <linearGradient id="${gradId}" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${palette.primary}" stop-opacity="0.92" />
            <stop offset="100%" stop-color="${palette.secondary}" stop-opacity="0.96" />
          </linearGradient>
        </defs>
        <path
          d="M24 3L41 9.5V23.8C41 33.4 33.6 40.7 24 44.5C14.4 40.7 7 33.4 7 23.8V9.5L24 3Z"
          fill="url(#${gradId})"
          stroke="${palette.border}"
          stroke-width="1.7"
        />
        <path
          d="M24 6.5L37.8 11.8V23.5C37.8 31.3 31.8 37.4 24 40.7C16.2 37.4 10.2 31.3 10.2 23.5V11.8L24 6.5Z"
          stroke="${palette.light}"
          stroke-opacity="0.38"
          stroke-width="1"
          fill="rgba(8, 10, 18, 0.28)"
        />
        ${motif}
        <circle cx="24" cy="9.2" r="1.4" fill="${palette.light}" fill-opacity="0.85" />
        <text
          x="24"
          y="27"
          text-anchor="middle"
          fill="#f8fafc"
          font-family="Cinzel, Georgia, serif"
          font-size="14.5"
          font-weight="700"
          letter-spacing="1"
        >${monogram}</text>
      </svg>
    </span>
  `;
}
