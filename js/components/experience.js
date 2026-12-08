export function renderExperience(e) {
  const cards = e.items
    .map(
      (item) => `
      <article class="card exp">
        <time>${item.period}</time>
        <h3>${item.title}</h3>
        <small>${item.place}</small>
        <p>${item.desc}</p>
      </article>`,
    )
    .join("");

  const certs = e.certificates.map((c) => `<span>${c}</span>`).join("");

  return `
    <div class="section-head">
      <p class="eyebrow">${e.eyebrow}</p>
      <h2>${e.heading}</h2>
    </div>
    <div class="exp__grid">${cards}</div>
    <div class="certs">${certs}</div>`;
}
