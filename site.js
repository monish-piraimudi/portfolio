(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');

  const storedTheme = localStorage.getItem('mp-theme');
  if (storedTheme === 'light') root.dataset.theme = 'light';

  const updateThemeLabel = () => {
    if (!themeToggle) return;
    const isLight = root.dataset.theme === 'light';
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    themeToggle.title = isLight ? 'Switch to dark mode' : 'Switch to light mode';
  };

  themeToggle?.addEventListener('click', () => {
    const isLight = root.dataset.theme === 'light';
    if (isLight) delete root.dataset.theme;
    else root.dataset.theme = 'light';
    localStorage.setItem('mp-theme', isLight ? 'dark' : 'light');
    updateThemeLabel();
  });

  menuToggle?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? 'Close' : 'Menu';
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      if (menuToggle) menuToggle.textContent = 'Menu';
    });
  });

  updateThemeLabel();
})();
