/* AI Declaration begins: used for learning how text
wrap works to fix awkward single words on second 
line. Full conversation located at https://www.doubao.com/thread/xN8DdlId5qrB3CXPv*/

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('active');

    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

// ========== Mobile Dropdown Toggle ==========
document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
  const dropdownLink = dropdown.querySelector(':scope > a');

  dropdownLink.addEventListener('click', (e) => {
    if (window.innerWidth <= 992) {
      e.preventDefault();
      dropdown.classList.toggle('open');
    }
  });
});