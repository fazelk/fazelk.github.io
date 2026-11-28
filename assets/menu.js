const menu = document.querySelector('.mobile-menu');

menu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;

  menu.open = false;
  if (link.pathname === location.pathname && link.hash) {
    const heading = document.getElementById(link.hash.slice(1));
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
});

menu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const profileSectionLinks = document.querySelectorAll('[data-profile-section]');

function updateProfileSection() {
  const anchor = location.hash || '#about';
  profileSectionLinks.forEach((link) => {
    if (link.pathname === location.pathname && link.hash === anchor) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

updateProfileSection();
window.addEventListener('hashchange', updateProfileSection);
window.addEventListener('pageshow', updateProfileSection);
