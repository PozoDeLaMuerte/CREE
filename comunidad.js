const wheel = document.querySelector(".wheel");
const motion = wheel.querySelector(".motion");
const preference = matchMedia("(prefers-reduced-motion: reduce)");

function setMotion(paused) {
  wheel.classList.toggle("paused", paused);
  motion.setAttribute("aria-label", paused ? "Reanudar animación" : "Pausar animación");
}

motion.hidden = false;
setMotion(preference.matches);
wheel.classList.add("ready");
motion.addEventListener("click", () => setMotion(!wheel.classList.contains("paused")));
preference.addEventListener("change", event => setMotion(event.matches));
