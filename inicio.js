"use strict";

// El elemento details mantiene el control con teclado y toque sin depender de JS.
const pathHover = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 821px)");
document.querySelectorAll(".path-card").forEach((card) => {
  const details = card.querySelector("details");
  const title = details.querySelector("summary");
  let preview = false;
  let dismissed = false;

  function endPreview() {
    if (!preview || card.matches(":focus-within")) return;
    preview = false;
    details.open = false;
  }

  // Una tarjeta que pasa bajo un cursor inmóvil al hacer scroll sigue cerrada.
  card.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || !pathHover.matches || details.open || dismissed) return;
    if (!event.movementX && !event.movementY) return;
    preview = true;
    details.open = true;
  });
  card.addEventListener("pointerleave", () => {
    dismissed = false;
    endPreview();
  });
  title.addEventListener("click", () => {
    dismissed = details.open;
    preview = false;
  });
  card.addEventListener("focusout", (event) => {
    if (!card.contains(event.relatedTarget) && !card.matches(":hover")) endPreview();
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && details.open) {
      details.open = false;
      preview = false;
      dismissed = true;
      title.focus({ preventScroll: true });
    }
  });
});
