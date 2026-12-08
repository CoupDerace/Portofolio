export function renderContact(c) {
  const options = c.projectTypes.map((t) => `<option>${t}</option>`).join("");

  return `
    <div class="contact__intro">
      <p class="eyebrow">${c.eyebrow}</p>
      <h2>${c.heading}</h2>
      <p>${c.intro}</p>
    </div>

    <form id="contact-form" class="contact__form">
      <input name="name" placeholder="Nama kamu" required aria-label="Nama">
      <input name="email" type="email" placeholder="Email kamu" required aria-label="Email">
      <select name="type" class="full" aria-label="Jenis kebutuhan">${options}</select>
      <textarea name="message" class="full" placeholder="Ceritakan kebutuhanmu..." required aria-label="Pesan"></textarea>
      <button class="btn full-auto" type="submit">Kirim pesan</button>
      <p id="contact-status" class="full" role="status" aria-live="polite"></p>
    </form>

    <div class="card contact__info">
      <div><small>Email</small><a href="mailto:${c.email}">${c.email}</a></div>
      <div><small>WhatsApp</small><a href="${c.whatsapp.href}">${c.whatsapp.label}</a></div>
      <div><small>Lokasi</small><span>${c.location}</span></div>
    </div>`;
}
