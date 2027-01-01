"use strict";

document.querySelectorAll(".purpose-flip button").forEach((card) => {
  const turn = (show) => card.setAttribute("aria-pressed", String(show));
  let preview = false;
  card.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || card.getAttribute("aria-pressed") === "true") return;
    preview = true;
    turn(true);
  });
  card.addEventListener("pointerleave", () => {
    if (preview) turn(false);
    preview = false;
  });
  card.addEventListener("click", () => {
    preview = false;
    turn(card.getAttribute("aria-pressed") !== "true");
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Escape") turn(false);
  });
});
