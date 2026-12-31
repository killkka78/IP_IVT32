const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
const filterStatus = document.querySelector('#filter-status');
const totalServices = document.querySelectorAll('#service-list li').length;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let filterAnimations = [];

function filterServices(selectedButton) {
  if (selectedButton.getAttribute('aria-pressed') === 'true') {
    return;
  }

  filterAnimations.forEach((animation) => animation.cancel());
  filterAnimations = [];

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
      if (!reducedMotion.matches) {
        filterAnimations.push(card.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 200,
          easing: 'ease-out',
        }));
      }
    }
  });

  filterStatus.textContent = `Показано услуг: ${visibleCount} из ${totalServices}.`;
}

filters.forEach((button) => {
  button.addEventListener('click', () => filterServices(button));
});

document.querySelector('.filters').hidden = false;
