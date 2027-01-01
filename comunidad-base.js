"use strict";

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const progress = document.querySelector("[data-scroll-progress]");

document.body.classList.add("js-ready");

const setMenuState = (open) => {
  if (!menuToggle || !menu) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  const label = menuToggle.querySelector(".sr-only");
  if (label) label.textContent = open ? "Cerrar menú" : "Abrir menú";
  menu.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-is-open", open);
};

menuToggle?.addEventListener("click", () => setMenuState(menuToggle.getAttribute("aria-expanded") !== "true"));
menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuState(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
    setMenuState(false);
    menuToggle.focus();
  }
});

const updateScrollState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
  if (!progress) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
};
window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".reveal");
if (reducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((element) => observer.observe(element));
}

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-carousel-track]");
  const controlRoot = carousel.closest("section") || carousel;
  const previous = carousel.querySelector("[data-carousel-prev]") || controlRoot.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]") || controlRoot.querySelector("[data-carousel-next]");
  if (!track) return;
  const move = (direction) => {
    const card = track.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(track).gap) || 16;
    const distance = (card?.getBoundingClientRect().width || 300) + gap;
    track.scrollBy({ left: distance * direction, behavior: reducedMotion ? "auto" : "smooth" });
  };
  previous?.addEventListener("click", () => move(-1));
  next?.addEventListener("click", () => move(1));

  if (reducedMotion || !carousel.hasAttribute("data-auto-carousel")) return;

  let autoTimer;
  const stopAuto = () => window.clearInterval(autoTimer);
  const startAuto = () => {
    stopAuto();
    if (track.scrollWidth <= track.clientWidth + 1 || document.hidden) return;
    autoTimer = window.setInterval(() => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        move(1);
      }
    }, 6200);
  };
  const resumeWhenOutside = () => window.setTimeout(() => {
    if (!carousel.contains(document.activeElement)) startAuto();
  }, 120);

  carousel.addEventListener("pointerenter", stopAuto);
  carousel.addEventListener("pointerleave", startAuto);
  carousel.addEventListener("pointerdown", stopAuto);
  carousel.addEventListener("pointerup", resumeWhenOutside);
  carousel.addEventListener("pointercancel", resumeWhenOutside);
  carousel.addEventListener("focusin", stopAuto);
  carousel.addEventListener("focusout", resumeWhenOutside);
  document.addEventListener("visibilitychange", () => (document.hidden ? stopAuto() : startAuto()));
  startAuto();
});

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll("[data-magnetic]").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const bounds = button.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - .5) * 8;
      const y = ((event.clientY - bounds.top) / bounds.height - .5) * 8;
      button.style.transform = `translate(${x}px, ${y}px)`;
    });
    button.addEventListener("pointerleave", () => { button.style.transform = ""; });
  });

  document.querySelectorAll("[data-parallax-scene]").forEach((scene) => {
    const layers = scene.querySelectorAll("[data-parallax-layer]");
    scene.addEventListener("pointermove", (event) => {
      const bounds = scene.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      layers.forEach((layer, index) => {
        const depth = (index + 1) * 4;
        layer.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    });
    scene.addEventListener("pointerleave", () => layers.forEach((layer) => { layer.style.transform = ""; }));
  });
}

const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");
const topicField = document.querySelector("#topic");
const requestedInterest = new URLSearchParams(window.location.search).get("interes");
if (topicField && requestedInterest && [...topicField.options].some((option) => option.value === requestedInterest)) {
  topicField.value = requestedInterest;
}
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }
  if (formStatus) {
    formStatus.textContent = "Gracias. Tu solicitud está lista para ser enviada cuando se conecte el canal seguro de CREE.";
  }
  contactForm.reset();
});

const yearTarget = document.querySelector("[data-current-year]");
if (yearTarget) yearTarget.textContent = new Date().getFullYear();

document.querySelectorAll("[data-flip-card]").forEach((card) => {
  const toggleFlip = () => {
    const flipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(flipped));
  };
  card.addEventListener("click", toggleFlip);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleFlip();
    }
  });
});
