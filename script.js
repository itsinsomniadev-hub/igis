const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    });
}

const filterButtons = document.querySelectorAll('.filter');
const filmCards = document.querySelectorAll('.film-card');
const searchInput = document.querySelector('#search');
const emptyState = document.querySelector('#empty');

function updateCatalog() {
    const activeFilter = document.querySelector('.filter.active')?.dataset.filter || 'tous';
    const query = (searchInput?.value || '').trim().toLocaleLowerCase('fr');
    let visibleCount = 0;

    filmCards.forEach((card) => {
        const matchesType = activeFilter === 'tous' || card.dataset.type === activeFilter;
        const matchesQuery = (card.dataset.title || '').toLocaleLowerCase('fr').includes(query);
        const visible = matchesType && matchesQuery;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
    });

    if (emptyState) emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        updateCatalog();
    });
});

searchInput?.addEventListener('input', updateCatalog);

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
