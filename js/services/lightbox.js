export function initLightbox() {
  const dialog = document.getElementById("lightbox");
  const img = dialog.querySelector("img");
  const caption = dialog.querySelector("figcaption");

  document.querySelectorAll("[data-full]").forEach((card) => {
    card.addEventListener("click", () => {
      img.src = card.dataset.full;
      img.alt = `Sertifikat ${card.dataset.title}`;
      caption.textContent = card.dataset.title;
      dialog.showModal();
    });
  });

  // Klik area gelap atau tombol Tutup untuk menutup
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
  });
}
