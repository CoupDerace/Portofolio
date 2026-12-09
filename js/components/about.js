export function renderAbout(a) {
  const stats = a.stats
    .map((s) => `<div><b>${s.value}</b><span>${s.label}</span></div>`)
    .join("");

  const info = a.info
    .map((i) => `<div><small>${i.label}</small><span>${i.value}</span></div>`)
    .join("");

  return `
    <div class="about__text">
      <p class="eyebrow">Tentang saya</p>
      <h2>${a.heading}</h2>
      <p class="about__summary">${a.summary}</p>
      <div class="stats">${stats}</div>
      <a class="btn btn--ghost" href="#contact">Hubungi saya</a>
    </div>

    <div class="about__side">
      <div class="card info">${info}</div>
      <div class="about__map">
        <canvas id="world-map" aria-hidden="true"></canvas>
        <div class="signature">${a.signature}</div>
      </div>
    </div>`;
}
