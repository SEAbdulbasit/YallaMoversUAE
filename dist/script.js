const form = document.querySelector('#quoteForm');
const service = form.elements.service;
const destination = document.querySelector('#destination');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#primary-nav');
document.querySelector('#year').textContent = new Date().getFullYear();

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.querySelector('span').textContent = open ? '×' : '☰';
}

menu.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menu.focus();
  }
});

function updateLocationFields() {
  const needsRoute = !['Electrical', 'Plumbing', 'Labour supply only'].includes(service.value);
  destination.hidden = !needsRoute;
  form.elements.to.disabled = !needsRoute;
  document.querySelector('#areaLabel').textContent = needsRoute ? 'Pickup area' : 'Service area';
}

service.addEventListener('change', updateLocationFields);
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
    updateLocationFields();
  });
});
updateLocationFields();

form.addEventListener('submit', event => {
  event.preventDefault();
  const lines = ['Hi Yalla Move, I would like a quote for ' + service.value + '.'];
  const area = form.elements.area.value.trim();
  const to = form.elements.to.value.trim();
  const details = form.elements.details.value.trim();
  if (area) lines.push(document.querySelector('#areaLabel').textContent + ': ' + area);
  if (!form.elements.to.disabled && to) lines.push('Drop-off area: ' + to);
  if (details) lines.push('Job details: ' + details);
  const url = new URL('https://wa.me/971526585223');
  url.searchParams.set('text', lines.join('\n'));
  window.location.assign(url.href);
});
