// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  const setOpen = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? 'Close' : 'Menu';
    siteNav.classList.toggle('open', open);
  };

  menuToggle.addEventListener('click', () => {
    setOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menuToggle.focus();
    }
  });
}

// Project filters. To add a project, copy an <article class="project"> in
// index.html and set data-type to "web" or "email" (or a new type + button).
const filterButtons = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
const filterStatus = document.querySelector('#filter-status');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const type = button.dataset.filter;
    let shown = 0;

    filterButtons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));

    projects.forEach((project) => {
      const match = type === 'all' || project.dataset.type === type;
      project.hidden = !match;
      if (match) shown += 1;
    });

    if (filterStatus) {
      filterStatus.textContent = `Showing ${shown} ${shown === 1 ? 'project' : 'projects'}`;
    }
  });
});

// Footer year
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
