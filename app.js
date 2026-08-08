export function checklistCounts(items) {
  const ready = items.filter(Boolean).length;
  return { ready, remaining: items.length - ready };
}

export function checklistProgress(items) {
  if (items.length === 0) return 0;
  return Math.round((items.filter(Boolean).length / items.length) * 100);
}

function render() {
  const inputs = [...document.querySelectorAll('input[type="checkbox"]')];
  const items = inputs.map((input) => input.checked);
  const counts = checklistCounts(items);
  document.querySelector("#ready-count").textContent = String(counts.ready);
  document.querySelector("#remaining-count").textContent = String(counts.remaining);
  document.querySelector("#completion-percent").textContent = `${checklistProgress(items)}%`;
}

if (typeof document !== "undefined") {
  document.addEventListener("change", render);
  render();
}
