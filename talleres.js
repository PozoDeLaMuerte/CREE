"use strict";

// El enlace nativo conserva el historial, el foco y la navegación sin JavaScript.
const workshopLink = document.querySelector('.workshops-scroll');
const catalog = document.querySelector('#talleres');
const firstWorkshop = catalog.querySelector('.workshop-experience');
const motionAllowed = matchMedia('(prefers-reduced-motion: no-preference)');
let arrivalTimer;

function indicateWorkshop() {
  clearTimeout(arrivalTimer);
  document.removeEventListener('scrollend', indicateWorkshop);
  if (!motionAllowed.matches || location.hash !== '#talleres') return;
  const bounds = firstWorkshop.getBoundingClientRect();
  if (bounds.top < 0 || bounds.top > innerHeight) return;
  firstWorkshop.animate([
    { outline: '2px solid transparent', outlineOffset: '0px' },
    { outline: '2px solid rgba(0,122,122,.5)', outlineOffset: '3px', offset: .25 },
    { outline: '2px solid transparent', outlineOffset: '6px' }
  ], { duration: 820, easing: 'ease-out' });
}

workshopLink.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
      !motionAllowed.matches || !firstWorkshop.animate) return;
  clearTimeout(arrivalTimer);
  document.addEventListener('scrollend', indicateWorkshop, { once: true });
  arrivalTimer = setTimeout(indicateWorkshop, 950);
});

// Deja que ambas tarjetas terminen de cambiar de tamaño antes de encuadrar la elegida.
const pair = catalog.querySelector('.workshop-pair');
pair.querySelectorAll('.course-details').forEach(details => {
  details.addEventListener('toggle', async () => {
    if (!details.open) return;
    const card = details.closest('article');
    const watch = new AbortController();
    // Si la persona ya está navegando, no interrumpirla.
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(type, () => watch.abort(), { passive: true, signal: watch.signal });
    }
    const motion = pair.getAnimations({ subtree: true })
      .filter(animation => animation.effect.getTiming().iterations === 1);
    await Promise.allSettled(motion.map(animation => animation.finished));
    if (watch.signal.aborted) return;
    watch.abort();
    if (!details.open) return;
    const rect = card.getBoundingClientRect();
    const margin = parseFloat(getComputedStyle(card).scrollMarginTop);
    if (rect.top < margin - 8 || rect.bottom > innerHeight - 12) {
      card.scrollIntoView({ block: 'start', behavior: motionAllowed.matches ? 'smooth' : 'instant' });
    }
  });
});
