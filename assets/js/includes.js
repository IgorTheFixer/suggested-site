async function loadIncludes() {
  const elements = document.querySelectorAll("[data-include]");

  for (const el of elements) {
    const file = el.getAttribute("data-include");
    if (!file) continue;

    const res = await fetch(file);
    el.innerHTML = await res.text();
  }

  // After includes load, initialize nav behavior
  if (window.initNav) window.initNav();
}

document.addEventListener("DOMContentLoaded", loadIncludes);