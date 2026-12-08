function renderPreview(item) {
  if (!item.image) {
    return `<div class="cert__preview cert__preview--empty">Sertifikat</div>`;
  }
  return `
    <div class="cert__preview">
      <img src="${item.image}" alt="Sertifikat ${item.title}" loading="lazy">
    </div>`;
}

export function renderCertificates(c) {
  const cards = c.items
    .map((item) => {
      const inner = `
        ${renderPreview(item)}
        <div class="cert__body">
          <h3>${item.title}</h3>
          <span>${item.issuer} · ${item.year}</span>
        </div>`;

      // Ada gambar → kartu bisa diklik. Tidak ada → kartu biasa.
      return item.image
        ? `<button class="cert" data-full="${item.image}" data-title="${item.title}">${inner}</button>`
        : `<article class="cert">${inner}</article>`;
    })
    .join("");

  return `
    <div class="section-head">
      <p class="eyebrow">${c.eyebrow}</p>
      <h2>${c.heading}</h2>
    </div>
    <div class="certs__grid">${cards}</div>`;
}
