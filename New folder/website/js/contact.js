// Pre-select the service when coming from a service page
const chosen = new URLSearchParams(location.search).get('service');
const list = document.getElementById('service');
if ([...list.options].some(o => o.value === chosen)) list.value = chosen;

// Demo only: connect a backend or form service to really send messages
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('note').classList.remove('d-none');
});
