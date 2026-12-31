const siteHeader = document.querySelector('.site-header');

function updateHeaderHeight() {
  document.documentElement.style.setProperty('--header-height', `${siteHeader.offsetHeight}px`);
}

updateHeaderHeight();
if ('ResizeObserver' in window) {
  new ResizeObserver(updateHeaderHeight).observe(siteHeader);
}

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

const viewer = document.querySelector('#work-viewer');
const photoLinks = Array.from(document.querySelectorAll('#work .work-pair a'));

function enableWorkViewer() {
  const image = viewer.querySelector('img');
  const caption = viewer.querySelector('.viewer-caption');
  const position = viewer.querySelector('.viewer-position');
  let currentIndex = 0;
  let opener;
  let swipeStart;

  function showPhoto(index) {
    currentIndex = (index + photoLinks.length) % photoLinks.length;
    const link = photoLinks[currentIndex];
    const workTitle = link.closest('.work-card').querySelector('h3').textContent;
    const state = link.closest('figure').querySelector('figcaption').textContent;
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    caption.textContent = `${workTitle} · ${state}`;
    position.textContent = `${currentIndex + 1} из ${photoLinks.length}`;
  }

  photoLinks.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      opener = link;
      showPhoto(index);
      viewer.showModal();
    });
  });

  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.querySelectorAll('[data-photo-step]').forEach((button) => {
    button.addEventListener('click', () => showPhoto(currentIndex + Number(button.dataset.photoStep)));
  });

  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) {
      viewer.close();
    }
  });
  viewer.addEventListener('close', () => {
    swipeStart = undefined;
    opener.focus({ preventScroll: true });
  });

  image.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' && event.isPrimary) {
      swipeStart = { x: event.clientX, y: event.clientY };
    }
  });
  image.addEventListener('pointerup', (event) => {
    if (!swipeStart || !event.isPrimary) {
      return;
    }
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = undefined;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy)) {
      showPhoto(currentIndex + (dx < 0 ? 1 : -1));
    }
  });
  image.addEventListener('pointercancel', () => {
    swipeStart = undefined;
  });
}

if (viewer && typeof viewer.showModal === 'function' && photoLinks.length > 0) {
  enableWorkViewer();
}

const mapFrame = document.querySelector('#contact-map-frame');
const mapContainer = mapFrame.closest('.contact-map');

function loadContactMap() {
  mapFrame.src = mapFrame.dataset.src;
  mapFrame.hidden = false;
  mapContainer.querySelector('.map-placeholder').hidden = true;
}

if ('IntersectionObserver' in window) {
  const mapObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      observer.disconnect();
      loadContactMap();
    }
  });
  mapObserver.observe(mapContainer);
} else {
  loadContactMap();
}
