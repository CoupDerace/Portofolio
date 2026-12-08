export function renderHero(p) {
  return `
    <p class="eyebrow">Halo, saya</p>
    <h1>${p.firstName} <span class="accent">${p.highlightName}</span></h1>
    <p class="hero__role">${p.role}</p>
    <p class="hero__tagline">${p.tagline}</p>
    <div class="hero__actions">
      <a class="btn" href="#contact">Rekrut saya</a>
      <a class="btn btn--ghost" href="#projects">Lihat karya</a>
    </div>
    <p class="hero__status">${p.availability}</p>
    <div class="hero__links">
      <a href="${p.github}">GitHub</a>
      <a href="mailto:${p.email}">Email</a>
      <a href="${p.whatsapp}">WhatsApp</a>
    </div>`;
}