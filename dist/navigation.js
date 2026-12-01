const header = document.querySelector('.site-header');
const toggle = header.querySelector('.site-menu');
const nav = header.querySelector('nav');
const compact = matchMedia('(max-width: 45rem)');

function setMenu(open) {
  toggle.hidden = !compact.matches;
  toggle.setAttribute('aria-expanded', String(open));
  nav.hidden = compact.matches && !open;
}

setMenu(false);
compact.addEventListener('change', () => setMenu(false));
toggle.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('pointerdown', event => {
  if (!header.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !nav.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
