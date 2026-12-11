// Mobile navigation toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal animations
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Interactive Camera Zoom Demo
const zoomImage = document.getElementById('zoom-image');
const zoomLabel = document.getElementById('zoom-label');
const zoomButtons = document.querySelectorAll('.zoom-btn');

zoomButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    zoomButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const scale = btn.dataset.scale || '1';
    const label = btn.dataset.label || '1x Wide';

    if (zoomImage) {
      zoomImage.style.transform = `scale(${scale})`;
    }
    if (zoomLabel) {
      zoomLabel.textContent = label;
    }
  });
});

// Titanium Color Switcher
const colorName = document.getElementById('color-name');
const swatches = document.querySelectorAll('.swatch');

swatches.forEach((swatch) => {
  swatch.addEventListener('click', () => {
    swatches.forEach((s) => s.classList.remove('active'));
    swatch.classList.add('active');

    const name = swatch.dataset.name;
    const accent = swatch.dataset.accent;

    if (colorName && name) {
      colorName.textContent = name;
    }
    if (accent) {
      document.documentElement.style.setProperty('--accent', accent);
    }
  });
});
