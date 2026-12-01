const form = document.querySelector('#quoteForm');
const service = form.elements.service;
const destination = document.querySelector('#destination');

const jobPrompts = {
  'Home moving': 'How many rooms are you moving, and on what date?',
  'Furniture / single item': 'Which item needs moving? Mention its size and any stairs.',
  'Pickup truck with driver': 'What are you transporting, and when do you need the truck?',
  'Truck + labour': 'What needs moving? Mention any stairs or loading help needed.',
  'Labour supply only': 'What help do you need, and for how long?',
  'Office / commercial move': 'What furniture or equipment is moving, and when?',
  'Electrical': 'Which light, socket or fitting needs attention?',
  'Plumbing': 'Which tap, pipe or fitting needs attention?',
  'Event crew': 'Which dates and times do you need the crew, and what tasks should they cover?',
  'Event arrangements': 'When is the event, how many guests are coming, and what help do you need?'
};

function locationLabel() {
  if (['Event arrangements', 'Event crew'].includes(service.value)) return 'Venue or area';
  if (!service.value || ['Electrical', 'Plumbing', 'Labour supply only'].includes(service.value)) return 'Service area';
  return 'Pickup area';
}

function updateLocationFields() {
  const label = locationLabel();
  const route = label === 'Pickup area';
  const isCrew = service.value === 'Event crew';
  document.querySelector('#crewFields').hidden = !isCrew;
  form.elements.crewShift.disabled = !isCrew;
  form.elements.crewSize.disabled = !isCrew;
  destination.hidden = !route;
  form.elements.to.disabled = !route;
  document.querySelector('#areaLabel').textContent = label + ' (optional)';
  form.elements.details.placeholder = jobPrompts[service.value] || 'What needs doing, and when?';
}

const requestedService = new URLSearchParams(window.location.search).get('service');
if (Object.hasOwn(jobPrompts, requestedService)) service.value = requestedService;

service.addEventListener('change', updateLocationFields);
window.addEventListener('pageshow', updateLocationFields);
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
  if (area) lines.push(locationLabel() + ': ' + area);
  if (!form.elements.to.disabled && to) lines.push('Drop-off area: ' + to);
  if (service.value === 'Event crew') {
    lines.push('Crew needed for: ' + form.elements.crewShift.value);
    if (form.elements.crewSize.value) lines.push('Crew size: ' + form.elements.crewSize.value);
  }
  if (details) lines.push('Job details: ' + details);
  const url = new URL('https://wa.me/971526585223');
  url.searchParams.set('text', lines.join('\n'));
  window.location.assign(url.href);
});

form.hidden = false;
document.querySelector('#quoteFallback').hidden = true;
