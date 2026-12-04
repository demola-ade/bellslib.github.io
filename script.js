// ===== Navigation: mobile menu =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  navToggle.classList.toggle('is-open', open);
  navLinks.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
}

navToggle.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('is-open'));
});

// Close the menu when a link is tapped
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Reset if the screen is resized to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) setMenu(false);
});

// ===== News Daily: honeycomb layout =====
(function () {
  const grid = document.getElementById('newsGrid');
  if (!grid) return;

  const bubbles = Array.from(grid.querySelectorAll('.news__bubble'));
  const MAX_SIZE = 180;
  let currentCols = 0;

  function layout() {
    const width = grid.clientWidth;
    const wide = width >= 700;
    const cols = wide ? 4 : 3;
    const gap = wide ? 16 : 10;
    const size = Math.min(MAX_SIZE, Math.floor((width - gap * (cols - 1)) / cols));

    grid.style.setProperty('--size', size + 'px');
    grid.style.setProperty('--gap', gap + 'px');
    grid.classList.add('is-honeycomb');

    // Only rebuild the rows when the number of columns changes
    if (cols === currentCols) return;
    currentCols = cols;

    // Rows alternate between (cols - 1) and cols bubbles, starting with the shorter row
    const rows = [];
    let i = 0;
    let rowIndex = 0;
    while (i < bubbles.length) {
      const count = rowIndex % 2 === 0 ? cols - 1 : cols;
      const row = document.createElement('div');
      row.className = 'news__row';
      bubbles.slice(i, i + count).forEach((bubble) => row.appendChild(bubble));
      rows.push(row);
      i += count;
      rowIndex += 1;
    }
    grid.replaceChildren(...rows);
  }

  layout();
  window.addEventListener('resize', layout);
})();
