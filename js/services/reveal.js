// Elemen tunggal yang muncul sendiri-sendiri
const SINGLES = [
  ".section-head",
  ".about__text",
  ".about__side",
  ".skills__list",
  ".contact__intro",
  ".contact__form",
  ".contact__info",
].join(",");

// Wadah yang anak-anaknya muncul bergantian
const GROUPS = [
  ".stats",
  ".services__grid",
  ".skills__tiles",
  ".projects__grid",
  ".exp__grid",
  ".certs__grid",
].join(",");

export function initReveal() {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return; // biarkan semuanya langsung tampil

  const targets = [...document.querySelectorAll(SINGLES)];

  document.querySelectorAll(GROUPS).forEach((group) => {
    [...group.children].forEach((child, i) => {
      child.style.setProperty("--i", Math.min(i, 5)); // jeda maksimal 5 langkah
      targets.push(child);
    });
  });

  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-visible");
        observer.unobserve(el); // hanya sekali, hemat baterai

        // Setelah selesai, lepas kelas supaya efek hover kartu berfungsi normal
        el.addEventListener(
          "transitionend",
          () => el.classList.remove("reveal", "is-visible"),
          { once: true },
        );
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );

  targets.forEach((el) => observer.observe(el));
}
