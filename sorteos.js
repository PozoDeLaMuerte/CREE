"use strict";

function setupGuide(guide) {
  const tabs = guide.querySelector(".guide-tabs");
  const steps = [...tabs.querySelectorAll("button")];
  const panels = steps.map(step => document.getElementById(step.getAttribute("aria-controls")));
  const next = guide.querySelector(".guide-next");
  const label = next.querySelector("span");
  let current = 0;
  function activate(index) {
    current = index;
    steps.forEach((step, i) => {
      step.tabIndex = i === index ? 0 : -1;
      step.setAttribute("aria-selected", String(i === index));
      panels[i].hidden = i !== index;
    });
    label.textContent = index === steps.length - 1 ? "Volver al inicio" : "Siguiente";
  }

  tabs.setAttribute("role", "tablist");
  steps.forEach((step, i) => {
    step.setAttribute("role", "tab");
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", step.id);
    panels[i].tabIndex = 0;
    step.addEventListener("click", () => activate(i));
    step.addEventListener("keydown", event => {
      const keys = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: steps.length - 1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      activate((keys[event.key] + steps.length) % steps.length);
      steps[current].focus();
    });
  });
  next.addEventListener("click", () => {
    activate((current + 1) % steps.length);
    panels[current].focus({ preventScroll: true });
  });
  activate(0);
  tabs.hidden = false;
  next.hidden = false;
}

document.querySelectorAll("[data-guide]").forEach(setupGuide);

// Añadir solo resultados verificados y material autorizado para publicación.
// Cada entrada usa { nombre, boleto, premio, fotos: [{ src, descripcion }] }.
// Guardar los números como texto para conservar ceros iniciales.
const resultadosPublicados = [];

function publishResults(results) {
  const gallery = document.querySelector(".winner-gallery");
  const pending = document.querySelector(".draw-waiting");
  for (const entry of results) {
    if (!entry.boleto || !entry.premio) continue;
    const article = document.createElement("article");
    const title = document.createElement("h3");
    title.textContent = "Boleto ganador " + entry.boleto;
    const prize = document.createElement("p");
    prize.textContent = [entry.nombre, entry.premio].filter(Boolean).join(" · ");
    article.append(title, prize);
    for (const photo of entry.fotos || []) {
      if (!photo.src || !photo.descripcion) continue;
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      image.loading = "lazy";
      image.alt = photo.descripcion;
      image.src = photo.src;
      figure.append(image);
      article.append(figure);
    }
    gallery.append(article);
  }
  pending.hidden = gallery.children.length > 0;
  gallery.hidden = !pending.hidden;
}

publishResults(resultadosPublicados);
