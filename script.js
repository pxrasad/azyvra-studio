// Tells the CSS that JavaScript is running, so the mobile menu can collapse.
document.documentElement.classList.add('js');

// Mobile menu
const toggle = document.querySelector('.toggle');
const menu = document.querySelector('.menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.textContent = open ? 'Close' : 'Menu';
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

// Copy email button
const status = document.querySelector('#status');
document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('azyvrastudio@gmail.com');
    status.textContent = 'Email address copied.';
  } catch {
    status.textContent = 'Copying is not available here. Please select the address above and copy it.';
  }
});

// Footer year
document.querySelector('#year').textContent = new Date().getFullYear();
