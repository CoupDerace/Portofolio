export function initPhotoSlider(interval = 3000) {
  const slides = [...document.querySelectorAll(".photo__img")];
  if (slides.length < 2) return; // satu foto atau kosong: tidak perlu bergantian

  // Hormati pengguna yang mematikan animasi di perangkatnya
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let current = 0;
  let timer = null;

  const show = (n) =>
    slides.forEach((s, i) => s.classList.toggle("is-active", i === n));

  const start = () => {
    timer = setInterval(() => {
      current = (current + 1) % slides.length;
      show(current);
    }, interval);
  };

  const stop = () => clearInterval(timer);

  start();

  // Berhenti saat tab disembunyikan, hemat baterai di HP
  document.addEventListener("visibilitychange", () => {
    document.hidden ? stop() : start();
  });
}
