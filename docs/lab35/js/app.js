requestAnimationFrame(function () {
    document.body.classList.add('loaded');
});

const button = document.querySelector('.menu_toggle');
const menu = document.querySelector('.promo_nav');
const mobile = window.matchMedia('(max-width: 900px)');

function setMenuOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
}

button.addEventListener('click', function () {
    setMenuOpen(!menu.classList.contains('open'));
});

menu.addEventListener('click', function (event) {
    const link = event.target.closest('a');
    if (!link || !mobile.matches) return;
    if (link.getAttribute('href') === '#') event.preventDefault();
    setMenuOpen(false);
    button.focus({ preventScroll: true });
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
        setMenuOpen(false);
        button.focus({ preventScroll: true });
    }
});

mobile.addEventListener('change', function () {
    setMenuOpen(false);
});