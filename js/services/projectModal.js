import { renderProjectDetail } from "../components/projectDetails.js";

export function initProjectModal(items) {
  const dialog = document.getElementById("project-modal");
  const inner = dialog.querySelector(".pmodal__inner");

  function wireGallery(project) {
    const main = inner.querySelector(".pd__main img");
    const caption = inner.querySelector(".pd__main figcaption");
    const thumbs = inner.querySelectorAll(".pd__thumb");

    thumbs.forEach((btn, i) =>
      btn.addEventListener("click", () => {
        const g = project.gallery[i];
        main.src = g.src;
        main.alt = g.caption || project.title;
        caption.textContent = g.caption || "";
        thumbs.forEach((b, j) => b.classList.toggle("is-active", i === j));
      }),
    );
  }

  function open(index) {
    const project = items[index];
    inner.innerHTML = renderProjectDetail(project);
    wireGallery(project);
    dialog.scrollTop = 0;
    document.body.style.overflow = "hidden"; // halaman di belakang tidak ikut ter-scroll
    dialog.showModal();
  }

  document.querySelectorAll("[data-project]").forEach((card) => {
    card.addEventListener("click", () => open(Number(card.dataset.project)));
  });

  // Tutup: klik area gelap atau tombol Tutup. Esc sudah ditangani browser.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
  });

  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
  });
}
