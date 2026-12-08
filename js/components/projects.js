function renderPreview(image) {
  if (image) {
    return `<div class="project__preview" style="background-image:url('${image}')"></div>`;
  }
  // Placeholder: garis-garis mirip tampilan aplikasi
  return `
    <div class="project__preview" aria-hidden="true">
      <i></i><i></i><i></i><i></i>
    </div>`;
}

export function renderProjects(p) {
  const cards = p.items
    .map((item) => {
      const tags = item.tags.map((t) => `<span>${t}</span>`).join("");
      return `
        <article class="project">
          ${renderPreview(item.image)}
          <div class="project__body">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <div class="tags">${tags}</div>
          </div>
        </article>`;
    })
    .join("");

  return `
    <div class="section-head">
      <p class="eyebrow">${p.eyebrow}</p>
      <h2>${p.heading}</h2>
    </div>
    <div class="projects__grid">${cards}</div>`;
}