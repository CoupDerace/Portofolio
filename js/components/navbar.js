export function renderNavbar(brand, links) {
  const items = links
    .map((l) => `<a href="${l.href}">${l.label}</a>`)
    .join("");

  return `
    <div class="wrap bar__inner">
      <a class="logo" href="#home">${brand.name}<em>${brand.suffix}</em></a>
      <button class="bar__toggle" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav id="nav" class="bar__nav" aria-label="Navigasi utama">${items}</nav>
      <a class="pill" href="#contact">Ayo ngobrol</a>
    </div>`;
}

export function initNavbar() {
  const toggle = document.querySelector(".bar__toggle");
  const nav = document.getElementById("nav");

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  // tutup menu setelah link diklik (di HP)
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", false);
    })
  );
}