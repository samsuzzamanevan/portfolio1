// Optional flair: the "stage lights" follow the mouse. The site works fully without this file.
(() => {
  const hero = document.querySelector(".hero");
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!hero) return;

  let frame = 0;
  hero.addEventListener("pointermove", (event) => {
    if (!motion.matches || !mouse.matches || frame) return;
    frame = requestAnimationFrame(() => {
      const box = hero.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * 2 - 1;
      const y = ((event.clientY - box.top) / box.height) * 2 - 1;
      hero.style.setProperty("--x", x.toFixed(3));
      hero.style.setProperty("--y", y.toFixed(3));
      frame = 0;
    });
  });
})();
