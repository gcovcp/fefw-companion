import { loadData } from '../data-loader.js';
import { matchesRoute } from '../state.js';

export async function renderCharactersView(container) {
  const characters = await loadData('characters.json');
  const filtered = characters.filter((c) => matchesRoute(c.routes));

  if (!filtered.length) {
    container.innerHTML = `<div class="empty-state">Nenhuma unidade disponível para esta rota.</div>`;
    return;
  }

  container.innerHTML = `
    <div class="grid-cards">
      ${filtered.map((char) => {
        const growthsText = Object.entries(char.growths)
          .map(([stat, val]) => `${stat}: ${val}`)
          .join(' | ');

        return `
          <article class="card">
            <div class="card-header">
              <h2 class="card-title">${char.name}</h2>
              <span class="badge">${char.routes.join(', ')}</span>
            </div>
            <div class="meta-row"><strong>Personal Skill:</strong> ${char.personalSkill}</div>
            <div class="meta-row"><strong>Diadem:</strong> ${char.diadem}</div>
            <div class="meta-row"><strong>Growths:</strong> ${growthsText}</div>
            ${char.notes ? `<div class="meta-row">${char.notes}</div>` : ''}
          </article>
        `;
      }).join('')}
    </div>
  `;
}