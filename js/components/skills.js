export function renderSkills(s) {
  const groups = s.groups
    .map(
      (g) => `
      <div class="skill-group">
        <b>${g.title}</b>
        <span>${g.items}</span>
      </div>`
    )
    .join("");

  const tiles = s.tiles
    .map((t) => `<div class="tile" data-badge="${t.badge}">${t.name}</div>`)
    .join("");

  return `
    <div class="skills__list">
      <p class="eyebrow">${s.eyebrow}</p>
      <h2>${s.heading}</h2>
      ${groups}
    </div>
    <div class="skills__tiles">${tiles}</div>`;
}