export function renderProjectDetail(p) {
  const tags = p.tags.map((t) => `<span>${t}</span>`).join("");

  const meta = [p.role, p.year].filter(Boolean).join(" · ");

  const gallery = p.gallery?.length
    ? `
      <div class="pd__gallery">
        <figure class="pd__main">
          <img src="${p.gallery[0].src}" alt="${p.gallery[0].caption || p.title}">
          <figcaption>${p.gallery[0].caption || ""}</figcaption>
        </figure>
        ${
          p.gallery.length > 1
            ? `<div class="pd__thumbs">${p.gallery
                .map(
                  (g, i) => `
                <button type="button" class="pd__thumb${i === 0 ? " is-active" : ""}" aria-label="Gambar ${i + 1}">
                  <img src="${g.src}" alt="" loading="lazy">
                </button>`,
                )
                .join("")}</div>`
            : ""
        }
      </div>`
    : "";

  const features = p.features?.length
    ? `<h4>Yang dikerjakan</h4>
       <ul class="pd__list">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>`
    : "";

  const docs = p.docs?.length
    ? `<h4>Dokumen</h4>
       <div class="pd__docs">${p.docs
         .map(
           (d) => `
         <a class="pd__doc" href="${d.href}" target="_blank" rel="noopener">
           <b>${d.type || "FILE"}</b><span>${d.label}</span>
         </a>`,
         )
         .join("")}</div>`
    : "";

  const links = p.links?.length
    ? `<h4>Tautan</h4>
       <div class="pd__links">${p.links
         .map(
           (l) =>
             `<a class="btn btn--ghost" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`,
         )
         .join("")}</div>`
    : "";

  return `
    <header class="pd__head">
      <div>
        <h3 id="pd-title">${p.title}</h3>
        ${meta ? `<p class="pd__meta">${meta}</p>` : ""}
      </div>
      <button type="button" class="pd__close" data-close aria-label="Tutup">Tutup ✕</button>
    </header>

    <div class="pd__body">
      ${gallery}
      <div class="pd__cols">
        <div>
          <h4>Tentang proyek</h4>
          <p class="pd__text">${p.detail || p.desc}</p>
          ${features}
        </div>
        <aside>
          <h4>Teknologi</h4>
          <div class="tags">${tags}</div>
          ${docs}
          ${links}
        </aside>
      </div>
    </div>`;
}
