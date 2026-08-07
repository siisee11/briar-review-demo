export function checklistCounts(items) {
  const ready = items.filter(Boolean).length;
  return { ready, remaining: items.length - ready };
}

function render() {
  const inputs = [...document.querySelectorAll('input[type="checkbox"]')];
  const counts = checklistCounts(inputs.map((input) => input.checked));
  document.querySelector("#ready-count").textContent = String(counts.ready);
  document.querySelector("#remaining-count").textContent = String(counts.remaining);
}

if (typeof document !== "undefined") {
  document.addEventListener("change", render);
  render();
}
