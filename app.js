export function checklistCounts(items) {
  const ready = items.filter(Boolean).length;
  return { ready, remaining: items.length - ready };
}

export function checklistProgress(items) {
  const { ready } = checklistCounts(items);
  return `${ready} of ${items.length} items ready`;
}

function render() {
  const inputs = [...document.querySelectorAll('input[type="checkbox"]')];
  const items = inputs.map((input) => input.checked);
  const counts = checklistCounts(items);
  document.querySelector("#ready-count").textContent = String(counts.ready);
  document.querySelector("#remaining-count").textContent = String(counts.remaining);
  document.querySelector("#checklist-progress").textContent = checklistProgress(items);
}

if (typeof document !== "undefined") {
  document.addEventListener("change", render);
  render();
}
