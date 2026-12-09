function renderPhotos(photos) {
  if (!photos || photos.length === 0) {
    return `<div class="photo">Foto kamu<br>di sini</div>`;
  }

  const imgs = photos
    .map(
      (src, i) =>
        `<img class="photo__img${i === 0 ? " is-active" : ""}" src="${src}" alt="">`,
    )
    .join("");

  return `<div class="photo">${imgs}</div>`;
}

export function renderHero(p) {
  const chips = p.techChips
    .map((c, i) => `<div class="chip chip--${i + 1}">${c}</div>`)
    .join("");

  return `
    <div class="hero__copy">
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
      </div>
    </div>

    <div class="hero__stage" aria-hidden="true">
      <div class="ring"></div>
      <div class="ring ring--2"></div>
      ${renderPhotos(p.photos)}
      ${chips}
    </div>`;
}
