export function buildMailto({ to, type, name, email, message }) {
  const subject = `${type} — ${name}`;
  const body = `${message}\n\n${name} (${email})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function initContactForm(to) {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);

    const href = buildMailto({
      to,
      type: data.get("type"),
      name: data.get("name").trim(),
      email: data.get("email").trim(),
      message: data.get("message").trim(),
    });

    status.textContent = "Membuka aplikasi emailmu...";
    window.location.href = href;
  });
}