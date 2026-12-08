export function renderFooter(brand, links, services, profile) {
  const quick = links
    .filter((l) => ["#about", "#projects", "#contact"].includes(l.href))
    .map((l) => `<a href="${l.href}">${l.label}</a>`)
    .join("");

  const svc = services.items
    .map((s) => `<a href="#services">${s.title}</a>`)
    .join("");

  const year = new Date().getFullYear();

  return `
    <div class="wrap">
      <div class="footer__grid">
        <div>
          <a class="logo" href="#home">${brand.name}<em>${brand.suffix}</em></a>
          <p>Membangun solusi digital yang rapi dan mudah dipakai.</p>
        </div>
        <div><h4>Tautan</h4>${quick}</div>
        <div><h4>Layanan</h4>${svc}</div>
        <div>
          <h4>Ikuti saya</h4>
          <a href="${profile.github}">GitHub</a>
          <a href="mailto:${profile.email}">Email</a>
          <a href="${profile.whatsapp}">WhatsApp</a>
        </div>
      </div>
      <div class="footer__note">
        <span>© ${year} Muhammad Turtusi Afrizal Perdana.</span>
        <span>Dibuat di Tangerang.</span>
      </div>
    </div>`;
}
