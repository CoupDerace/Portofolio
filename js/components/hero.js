export function renderHero(p) {
  const photoStyle = p.photo ? `style="background-image:url('${p.photo}')"` : "";
  const photoText = p.photo ? "" : "Foto kamu<br>di sini";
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
      <div class="photo" ${photoStyle}>${photoText}</div>
      ${chips}
    </div>`;
}