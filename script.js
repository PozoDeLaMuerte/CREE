(function () {
  const yearEl = document.getElementById("year");
  const timeEl = document.getElementById("client-time");
  const testBtn = document.getElementById("test-js-btn");
  const feedbackEl = document.getElementById("js-feedback");
  const resetBtn = document.getElementById("reset-checks-btn");
  const checkboxes = document.querySelectorAll('#checklist input[type="checkbox"]');
  const STORAGE_KEY = "cree-deploy-checklist-v1";

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function updateClock() {
    if (!timeEl) return;
    const now = new Date();
    timeEl.textContent = now.toLocaleString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  updateClock();
  setInterval(updateClock, 1000);

  let clickCount = 0;
  if (testBtn && feedbackEl) {
    testBtn.addEventListener("click", () => {
      clickCount += 1;
      const label = clickCount === 1 ? "clic" : "clics";
      feedbackEl.textContent = `JavaScript funcionando correctamente (${clickCount} ${label}).`;
    });
  }

  function loadChecklist() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      checkboxes.forEach((box) => {
        const key = box.getAttribute("data-check");
        if (key && saved[key]) {
          box.checked = true;
        }
      });
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function saveChecklist() {
    try {
      const state = {};
      checkboxes.forEach((box) => {
        const key = box.getAttribute("data-check");
        if (key) state[key] = box.checked;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  checkboxes.forEach((box) => {
    box.addEventListener("change", saveChecklist);
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      checkboxes.forEach((box) => {
        box.checked = false;
      });
      saveChecklist();
    });
  }

  loadChecklist();
})();
