import { icons } from "./icons.js";

export function renderServices(s) {
  const cards = s.items
    .map(
      (item) => `
      <article class="card service">
        <span class="service__icon">${icons[item.icon]}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <a href="${item.link.href}">${item.link.label} →</a>
      </article>`
    )
    .join("");

  return `
    <div class="section-head">
      <p class="eyebrow">${s.eyebrow}</p>
      <h2>${s.heading}</h2>
    </div>
    <div class="services__grid">${cards}</div>`;
}