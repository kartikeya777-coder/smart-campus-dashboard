const root = document.documentElement;
const toggle = document.getElementById('theme-toggle');
const icon = document.getElementById('theme-icon');
const label = document.getElementById('theme-label');

function updateButton() {
  const isDark = root.dataset.theme === 'dark';
  icon.textContent = isDark ? '☀️' : '🌙';
  label.textContent = isDark ? 'Light mode' : 'Dark mode';
}

toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch (e) {
    // Storage unavailable: the theme still works for this visit
  }
  updateButton();
});

updateButton();