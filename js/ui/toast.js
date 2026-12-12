const MAX_TOASTS = 4;

const CHECK_ICON = `
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3.2 8.4L6.4 11.6L12.8 4.8" />
  </svg>
`;

const UNDO_ICON = `
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4.5 6.5H10.5C12.2 6.5 13.5 7.8 13.5 9.5C13.5 11.2 12.2 12.5 10.5 12.5H7" />
    <path d="M6.8 4L4.2 6.5L6.8 9" />
  </svg>
`;

function getToastContainer() {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  return container;
}

export function showToast({ title, message, tone = 'success', duration = 2800 }) {
  const container = getToastContainer();

  while (container.children.length >= MAX_TOASTS) {
    container.firstElementChild?.remove();
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${tone}`;
  toast.setAttribute('role', 'status');

  const iconEl = document.createElement('span');
  iconEl.className = 'toast-icon';
  iconEl.setAttribute('aria-hidden', 'true');
  iconEl.innerHTML = tone === 'success' ? CHECK_ICON : UNDO_ICON;

  const bodyEl = document.createElement('div');
  bodyEl.className = 'toast-body';

  if (title) {
    const titleEl = document.createElement('div');
    titleEl.className = 'toast-title';
    titleEl.textContent = title;
    bodyEl.appendChild(titleEl);
  }

  if (message) {
    const msgEl = document.createElement('div');
    msgEl.className = 'toast-message';
    msgEl.textContent = message;
    bodyEl.appendChild(msgEl);
  }

  toast.append(iconEl, bodyEl);
  container.appendChild(toast);

  const dismiss = () => {
    if (toast.classList.contains('is-leaving')) return;
    toast.classList.add('is-leaving');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    window.setTimeout(() => toast.remove(), 300);
  };

  toast.addEventListener('click', dismiss);
  window.setTimeout(dismiss, duration);
}
