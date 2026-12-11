function renderPreview(image) {
  if (image) {
    return `<div class="project__preview" style="background-image:url('${image}')"></div>`;
  }
  return `
    <div class="project__preview" aria-hidden="true">
      <i></i><i></i><i></i><i></i>
    </div>`;
}

export function renderProjects(p) {
  const cards = p.items
    .map((item, i) => {
      const tags = item.tags.map((t) => `<span>${t}</span>`).join("");
      return `
        <button type="button" class="project" data-project="${i}" aria-haspopup="dialog">
          ${renderPreview(item.image)}
          <div class="project__body">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="tags">${tags}</div>
            <span class="project__more">Lihat detail →</span>
          </div>
        </button>`;
    })
    .join("");

  return `
    <div class="section-head">
      <p class="eyebrow">${p.eyebrow}</p>
      <h2>${p.heading}</h2>
    </div>
    <div class="projects__grid">${cards}</div>`;
}
