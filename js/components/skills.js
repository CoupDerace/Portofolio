export function renderSkills(s) {
  const groups = s.groups
    .map(
      (g) => `
      <div class="skill-group">
        <b>${g.title}</b>
        <span>${g.items}</span>
      </div>`,
    )
    .join("");

  const tiles = s.tiles
    .map((t) => {
      // "src" (opsional) dipakai kalau kamu menyimpan logonya sendiri di folder assets
      const src = t.src || `${s.iconBase}${t.icon}`;
      return `
      <div class="tile">
        <span class="tile__icon" data-badge="${t.badge}">
          <img src="${src}" alt="" width="44" height="44" loading="lazy"
               onerror="this.parentElement.classList.add('is-fallback');this.remove()">
        </span>
        <span>${t.name}</span>
      </div>`;
    })
    .join("");

  return `
    <div class="skills__list">
      <p class="eyebrow">${s.eyebrow}</p>
      <h2>${s.heading}</h2>
      ${groups}
    </div>
    <div class="skills__tiles">${tiles}</div>`;
}
