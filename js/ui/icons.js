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

export const UI_ICONS = {
  spark: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><path d="M8 1.5L9.8 6.2L14.5 8L9.8 9.8L8 14.5L6.2 9.8L1.5 8L6.2 6.2L8 1.5Z" fill="currentColor" fill-opacity="0.22"/></svg>`,
  diadem: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><path d="M2 11.5L3.2 5L6.2 7.8L8 3.5L9.8 7.8L12.8 5L14 11.5H2Z" fill="currentColor" fill-opacity="0.22"/><path d="M2.5 13.2H13.5" stroke-linecap="round"/></svg>`,
  laurel: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.2L9.4 5.2L12.7 5.7L10.3 8L10.9 11.3L8 9.7L5.1 11.3L5.7 8L3.3 5.7L6.6 5.2L8 2.2Z" fill="currentColor" fill-opacity="0.28"/><path d="M4.5 13.5H11.5"/></svg>`,
  scroll: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="2.2" width="10" height="11.6" rx="1.6" fill="currentColor" fill-opacity="0.14"/><path d="M5.5 5.6H10.5M5.5 8.2H10.5M5.5 10.8H8.6"/></svg>`,
  heart: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M8 13.6C8 13.6 2.2 10 2.2 5.9C2.2 3.9 3.7 2.5 5.4 2.5C6.5 2.5 7.4 3.1 8 4C8.6 3.1 9.5 2.5 10.6 2.5C12.3 2.5 13.8 3.9 13.8 5.9C13.8 10 8 13.6 8 13.6Z" fill="currentColor" fill-opacity="0.28"/></svg>`,
  feather: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 2.5C9.2 3.1 5.4 6.5 3.2 12.8L6.6 11.4C10.1 10 12.6 6.8 13.5 2.5Z" fill="currentColor" fill-opacity="0.22"/><path d="M2.5 13.5L8.4 7.6"/></svg>`,
  inspect: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5H3.5V12.5H12.5V9.5"/><path d="M9.5 3.5H12.5V6.5"/><path d="M7.5 8.5L12.5 3.5"/></svg>`,
  star: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><path d="M8 2L9.85 5.75L14 6.35L11 9.25L11.7 13.4L8 11.45L4.3 13.4L5 9.25L2 6.35L6.15 5.75L8 2Z" fill="currentColor" fill-opacity="0.22"/></svg>`,
  starFilled: `<svg viewBox="0 0 16 16" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M8 2L9.85 5.75L14 6.35L11 9.25L11.7 13.4L8 11.45L4.3 13.4L5 9.25L2 6.35L6.15 5.75L8 2Z"/></svg>`,
  close: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 4L12 12M12 4L4 12"/></svg>`
};

export const WEAPON_FILTER_OPTIONS = [
  { key: 'sword', label: 'Sword' },
  { key: 'lance', label: 'Spear' },
  { key: 'axe', label: 'Axe' },
  { key: 'bow', label: 'Bow' },
  { key: 'brawl', label: 'Gauntlets' },
  { key: 'reason', label: 'Black Magic' },
  { key: 'faith', label: 'White Magic' },
  { key: 'riding', label: 'Riding' },
  { key: 'flying', label: 'Flying' },
  { key: 'armor', label: 'Heavy Armor' }
];

const ROUTE_PALETTES = {
  cai: { primary: '#3b82f6', secondary: '#1d4ed8', light: '#93c5fd', border: '#60a5fa' },
  dietrich: { primary: '#ef4444', secondary: '#991b1b', light: '#fca5a5', border: '#f87171' },
  theodora: { primary: '#a855f7', secondary: '#6b21a8', light: '#e9d5ff', border: '#c084fc' },
  leda: { primary: '#10b981', secondary: '#065f46', light: '#a7f3d0', border: '#34d399' }
};

const TIER_MEDALLION_PALETTES = {
  beginner: { top: '#475569', bottom: '#1e293b', stroke: '#94a3b8', icon: '#e2e8f0' },
  specialist: { top: '#0284c7', bottom: '#0f2d4a', stroke: '#38bdf8', icon: '#bae6fd' },
  advanced: { top: '#9333ea', bottom: '#3b0764', stroke: '#c084fc', icon: '#f3e8ff' },
  master: { top: '#e11d48', bottom: '#4c0519', stroke: '#fb7185', icon: '#ffe4e6' },
  divine: { top: '#eab308', bottom: '#422006', stroke: '#fef08a', icon: '#fef9c3' }
};

const FALLBACK_PALETTES = [
  { primary: '#d4af37', secondary: '#7c5a12', light: '#f6e19b', border: '#e5c458' },
  { primary: '#3b82f6', secondary: '#1e3a8a', light: '#bfdbfe', border: '#60a5fa' },
  { primary: '#ef4444', secondary: '#7f1d1d', light: '#fecaca', border: '#f87171' },
  { primary: '#a855f7', secondary: '#581c87', light: '#e9d5ff', border: '#c084fc' },
  { primary: '#10b981', secondary: '#065f46', light: '#a7f3d0', border: '#34d399' },
  { primary: '#f59e0b', secondary: '#78350f', light: '#fde68a', border: '#fbbf24' }
];

let svgUid = 0;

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

export function getWeaponIconByKey(key) {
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

function getArchetypeGlyph(movement = '', tier = '', weapons = []) {
  const m = String(movement).toLowerCase();
  const t = String(tier).toLowerCase();
  const wStr = weapons.join(' ').toLowerCase();

  if (t === 'divine') {
    return `
      <path d="M22 8.5L24.7 16.5L32.8 18L25.8 22.8L27.5 31L22 26.2L16.5 31L18.2 22.8L11.2 18L19.3 16.5L22 8.5Z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="22" cy="20.5" r="2.4" fill="currentColor"/>
    `;
  }
  if (m.includes('flier') || m.includes('flying')) {
    return `
      <path d="M10.5 27.5C13 19.2 18.8 13.8 29.5 12C28 18.5 24 23.6 17.2 26.2L10.5 27.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M16 22.4L24.5 16.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M21 25.5L31.5 22.8" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.3" stroke-linecap="round"/>
    `;
  }
  if (m.includes('armored')) {
    return `
      <path d="M22 10.5L30.5 14V21.5C30.5 26.6 26.8 30.2 22 32C17.2 30.2 13.5 26.6 13.5 21.5V14L22 10.5Z" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M22 14.5V27.5M17 19.5H27" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
    `;
  }
  if (m.includes('cavalry')) {
    return `
      <path d="M14.5 28.5C12.2 25.2 12.2 19.6 14.8 15.6C16.7 12.7 19.2 11.2 22 11.2C24.8 11.2 27.3 12.7 29.2 15.6C31.8 19.6 31.8 25.2 29.5 28.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M13 28.5H17.2M26.8 28.5H31" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M22 15.5L24.5 21L22 25L19.5 21L22 15.5Z" fill="currentColor" fill-opacity="0.35"/>
    `;
  }
  if (wStr.includes('magic')) {
    return `
      <path d="M22 10L24.8 18.2L33 21L24.8 23.8L22 32L19.2 23.8L11 21L19.2 18.2L22 10Z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="22" cy="21" r="2.2" fill="currentColor"/>
    `;
  }
  if (wStr.includes('bow') && !wStr.includes('axe') && !wStr.includes('spear')) {
    return `
      <path d="M14.5 11.5C22.2 12.8 29.2 19.8 30.5 27.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M14.5 11.5L30.5 27.5" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
      <path d="M12.5 29.5L28 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M23.5 14H28V18.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    `;
  }
  return `
    <path d="M29.5 12.5L25 13.5L15 23.5L18.5 27L28.5 17L29.5 12.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M13.5 22L20 28.5M15.8 26.2L12.5 29.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  `;
}

export function renderClassArchetypeCrest(movement = '', tier = 'Beginner', weapons = []) {
  svgUid += 1;
  const gradId = `cls-med-${svgUid}`;
  const tierKey = String(tier).toLowerCase();
  const p = TIER_MEDALLION_PALETTES[tierKey] || TIER_MEDALLION_PALETTES.beginner;
  const glyph = getArchetypeGlyph(movement, tier, weapons);

  return `
    <span class="class-medallion class-medallion-${tierKey}" aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none" style="color: ${p.icon}">
        <defs>
          <linearGradient id="${gradId}" x1="6" y1="4" x2="38" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${p.top}" stop-opacity="0.95" />
            <stop offset="100%" stop-color="${p.bottom}" stop-opacity="0.98" />
          </linearGradient>
        </defs>
        <path
          d="M22 2.5L38 9.2V22.4C38 31.1 31.3 37.8 22 41.2C12.7 37.8 6 31.1 6 22.4V9.2L22 2.5Z"
          fill="url(#${gradId})"
          stroke="${p.stroke}"
          stroke-width="1.6"
        />
        <path
          d="M22 5.8L35 11.2V22C35 29.1 29.6 34.7 22 37.6C14.4 34.7 9 29.1 9 22V11.2L22 5.8Z"
          stroke="${p.icon}"
          stroke-opacity="0.26"
          stroke-width="1"
          fill="rgba(7, 9, 16, 0.28)"
        />
        ${glyph}
      </svg>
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

export function resolveCrestPalette(name = '', routes = []) {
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
      <path d="M24 9L34 22L24 35L14 22L24 9Z" stroke="currentColor" stroke-opacity="0.24" stroke-width="1.2" fill="none" />
      <path d="M24 5V42" stroke="currentColor" stroke-opacity="0.16" stroke-width="1" />
    `;
  }
  if (variant === 1) {
    return `
      <path d="M11 16L24 27L37 16" stroke="currentColor" stroke-opacity="0.24" stroke-width="1.4" fill="none" />
      <path d="M11 22L24 33L37 22" stroke="currentColor" stroke-opacity="0.16" stroke-width="1.2" fill="none" />
    `;
  }
  if (variant === 2) {
    return `
      <circle cx="24" cy="22" r="11" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.2" fill="none" />
      <path d="M24 8L26.2 19.8L38 22L26.2 24.2L24 36L21.8 24.2L10 22L21.8 19.8L24 8Z" fill="currentColor" fill-opacity="0.14" />
    `;
  }
  return `
    <path d="M12 13L36 33M36 13L12 33" stroke="currentColor" stroke-opacity="0.18" stroke-width="1.2" />
    <rect x="16.5" y="14.5" width="15" height="15" transform="rotate(45 24 22)" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.1" fill="none" />
  `;
}

export function renderCharacterCrest(name, routes = [], size = 'md') {
  svgUid += 1;
  const gradId = `crest-grad-${svgUid}`;
  const palette = resolveCrestPalette(name, routes);
  const monogram = escapeHtml(getMonogram(name));
  const seed = hashString(String(name || ''));
  const motif = getCrestMotif(seed);
  const sizeClass = size === 'sm' ? 'char-crest char-crest-sm' : size === 'lg' ? 'char-crest char-crest-lg' : 'char-crest';

  return `
    <span class="${sizeClass}" aria-hidden="true" title="${escapeHtml(name)}'s Crest">
      <svg viewBox="0 0 48 48" fill="none" style="color: ${palette.light}">
        <defs>
          <linearGradient id="${gradId}" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${palette.primary}" stop-opacity="0.94" />
            <stop offset="100%" stop-color="${palette.secondary}" stop-opacity="0.98" />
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
          stroke-opacity="0.4"
          stroke-width="1"
          fill="rgba(8, 10, 18, 0.28)"
        />
        ${motif}
        <circle cx="24" cy="9.2" r="1.4" fill="${palette.light}" fill-opacity="0.88" />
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

/* === 9-Stat SVG Growth Radar Chart === */
export const RADAR_STATS = ['HP', 'Str', 'Mag', 'Dex', 'Spd', 'Lck', 'Def', 'Res', 'Cha'];
const RADAR_CX = 115;
const RADAR_CY = 109;
const RADAR_MAX_R = 71;
const RADAR_MAX_VAL = 95;

export function getRadarCoords(valuesMap) {
  return RADAR_STATS.map((stat, idx) => {
    const angle = (-Math.PI / 2) + (idx * (Math.PI * 2)) / RADAR_STATS.length;
    const raw = Number(valuesMap?.[stat]) || 0;
    const ratio = Math.min(1, Math.max(0.05, raw / RADAR_MAX_VAL));
    const r = ratio * RADAR_MAX_R;
    return {
      stat,
      x: Number((RADAR_CX + Math.cos(angle) * r).toFixed(2)),
      y: Number((RADAR_CY + Math.sin(angle) * r).toFixed(2))
    };
  });
}

export function coordsToPoints(coords) {
  return coords.map((pt) => `${pt.x},${pt.y}`).join(' ');
}

export function renderGrowthRadarSvg(baseGrowths, totalGrowths, palette) {
  const ringLevels = [0.25, 0.5, 0.75, 1];
  const ringsSvg = ringLevels.map((lvl) => {
    const pts = RADAR_STATS.map((_, idx) => {
      const angle = (-Math.PI / 2) + (idx * (Math.PI * 2)) / RADAR_STATS.length;
      const r = lvl * RADAR_MAX_R;
      return `${(RADAR_CX + Math.cos(angle) * r).toFixed(1)},${(RADAR_CY + Math.sin(angle) * r).toFixed(1)}`;
    }).join(' ');
    return `<polygon class="radar-grid-ring" points="${pts}" />`;
  }).join('');

  const spokesAndLabels = RADAR_STATS.map((stat, idx) => {
    const angle = (-Math.PI / 2) + (idx * (Math.PI * 2)) / RADAR_STATS.length;
    const x2 = (RADAR_CX + Math.cos(angle) * RADAR_MAX_R).toFixed(1);
    const y2 = (RADAR_CY + Math.sin(angle) * RADAR_MAX_R).toFixed(1);
    const lx = (RADAR_CX + Math.cos(angle) * (RADAR_MAX_R + 17)).toFixed(1);
    const ly = (RADAR_CY + Math.sin(angle) * (RADAR_MAX_R + 16) + 3.5).toFixed(1);
    return `
      <line class="radar-spoke" x1="${RADAR_CX}" y1="${RADAR_CY}" x2="${x2}" y2="${y2}" />
      <text class="radar-axis-label" x="${lx}" y="${ly}" text-anchor="middle">${stat}</text>
    `;
  }).join('');

  const baseCoords = getRadarCoords(baseGrowths);
  const totalCoords = getRadarCoords(totalGrowths);
  const accentStroke = palette?.border || 'var(--accent-light)';
  const accentFill = palette?.primary || 'var(--accent)';

  const dotsSvg = totalCoords.map((pt) => (
    `<circle class="radar-dot" data-radar-dot="${pt.stat}" cx="${pt.x}" cy="${pt.y}" r="3" fill="${accentStroke}" />`
  )).join('');

  return `
    <svg class="growth-radar-svg" viewBox="0 0 230 218" role="img" aria-label="Growth rates radar chart">
      ${ringsSvg}
      ${spokesAndLabels}
      <polygon class="radar-poly-base" points="${coordsToPoints(baseCoords)}" />
      <polygon
        class="radar-poly-total"
        data-radar-total
        points="${coordsToPoints(totalCoords)}"
        style="--radar-stroke: ${accentStroke}; --radar-fill: ${accentFill};"
      />
      ${dotsSvg}
    </svg>
  `;
}
