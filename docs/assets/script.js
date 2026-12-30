const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
const filterStatus = document.querySelector('#filter-status');
const totalServices = document.querySelectorAll('#service-list li').length;

function filterServices(selectedButton) {
  const category = selectedButton.dataset.filter;
  let visibleCount = 0;

  filters.forEach((button) => {
    button.setAttribute('aria-pressed', String(button === selectedButton));
  });

  cards.forEach((card) => {
    const matches = category === 'all' || card.dataset.category === category;
    card.hidden = !matches;
    if (matches) {
      visibleCount += card.querySelectorAll('li').length;
    }
  });

  filterStatus.textContent = `Показано услуг: ${visibleCount} из ${totalServices}.`;
}

filters.forEach((button) => {
  button.addEventListener('click', () => filterServices(button));
});

document.querySelector('.filters').hidden = false;
