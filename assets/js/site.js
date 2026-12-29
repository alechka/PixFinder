window.dataLayer = window.dataLayer || [];

function gtag() {
  dataLayer.push(arguments);
}

gtag('js', new Date());
gtag('config', 'G-MK51K74FCZ');

(() => {
  const toggle = document.querySelector('.pf-menu-toggle');
  const nav = document.getElementById('pf-main-nav');
  const setMenuOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const closeMenu = () => setMenuOpen(false);

  toggle.addEventListener('click', () => {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('header')) closeMenu();
  });
  window.matchMedia('(max-width: 760px)').addEventListener('change', closeMenu);
})();

(() => {
  const box = document.getElementById('pf-lightbox');
  const boxImg = document.getElementById('pf-lightbox-img');
  if (!box || !boxImg) return;

  function open(img) {
    boxImg.src = img.getAttribute('data-full') || img.getAttribute('src');
    boxImg.alt = img.getAttribute('alt') || '';
    box.style.display = 'flex';
  }

  function close() {
    box.style.display = 'none';
    boxImg.src = '';
  }

  document.addEventListener('click', (event) => {
    const img = event.target.closest && event.target.closest('img[data-zoom]');
    if (img) open(img);
  });
  box.addEventListener('click', (event) => {
    if (event.target !== boxImg) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
})();
