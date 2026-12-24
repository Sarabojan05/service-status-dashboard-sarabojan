const filter = document.getElementById('status-filter');
const rows = document.querySelectorAll('tbody tr');
const emptyMessage = document.getElementById('empty-message');

function applyFilter() {
  let visible = 0;
  rows.forEach((row) => {
    const show = filter.value === 'all' || row.dataset.status === filter.value;
    row.hidden = !show;
    if (show) visible += 1;
  });
  emptyMessage.hidden = visible > 0;
}

filter.addEventListener('change', applyFilter);
applyFilter();

const form = document.querySelector('form');
const service = document.getElementById('service');
const summary = document.getElementById('summary');
const serviceError = document.getElementById('service-error');
const summaryError = document.getElementById('summary-error');
const confirmation = document.getElementById('confirmation');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const length = summary.value.trim().length;

  serviceError.textContent = service.value ? '' : 'Please select a service.';
  summaryError.textContent =
    length >= 10 && length <= 120 ? '' : 'Summary must be 10 to 120 characters.';

  service.setAttribute('aria-invalid', String(serviceError.textContent !== ''));
  summary.setAttribute('aria-invalid', String(summaryError.textContent !== ''));

  const valid = !serviceError.textContent && !summaryError.textContent;
  confirmation.textContent = valid ? `Demo report accepted for ${service.value}` : '';
});