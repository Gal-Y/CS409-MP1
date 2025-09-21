const nav = document.getElementById('site-nav');
const navLinksList = document.getElementById('nav-links');
const navLinks = navLinksList ? Array.from(navLinksList.querySelectorAll('a[data-section]')) : [];
const navIndicator = document.getElementById('nav-indicator');
const navToggle = document.getElementById('nav-toggle');
const sections = navLinks.map((link) => document.querySelector(`[data-section-target="${link.dataset.section}"]`)).filter(Boolean);

const setYear = () => {
  const yearNode = document.getElementById('year');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear().toString();
  }
};

const smoothScroll = (target) => {
  if (!target) return;
  const offset = nav ? nav.offsetHeight : 0;
  const position = target.getBoundingClientRect().top + window.scrollY - offset + 2;
  window.scrollTo({ top: position, behavior: 'smooth' });
};

const toggleMobileNav = () => {
  if (!navToggle || !navLinksList) return;
  const isOpen = navLinksList.classList.toggle('is-open');
  navToggle.classList.toggle('is-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
};

const closeMobileNav = () => {
  if (!navToggle || !navLinksList) return;
  navLinksList.classList.remove('is-open');
  navToggle.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
};

const updateNavSize = () => {
  if (!nav) return;
  const shouldCompact = window.scrollY > 40;
  nav.classList.toggle('nav--compact', shouldCompact);
};

const moveIndicator = (link) => {
  if (!navIndicator || !link || window.matchMedia('(max-width: 768px)').matches) {
    return;
  }
  navIndicator.style.opacity = '1';
  navIndicator.style.width = `${link.offsetWidth}px`;
  navIndicator.style.transform = `translateX(${link.offsetLeft}px)`;
};

const highlightSection = () => {
  if (!sections.length) return;
  const navHeight = nav ? nav.offsetHeight : 0;
  const scrolled = window.scrollY + navHeight + 4;
  const reachedBottom = Math.ceil(window.innerHeight + window.scrollY) >= Math.ceil(document.documentElement.scrollHeight);

  let activeIndex = 0;
  sections.forEach((section, index) => {
    if (scrolled >= section.offsetTop) {
      activeIndex = index;
    }
  });

  if (reachedBottom) {
    activeIndex = navLinks.length - 1;
  }

  const activeLink = navLinks[activeIndex];
  navLinks.forEach((link) => link.classList.toggle('is-active', link === activeLink));
  moveIndicator(activeLink);
};

const handleNavInteractions = () => {
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      smoothScroll(target);
      if (window.matchMedia('(max-width: 768px)').matches) {
        closeMobileNav();
      }
    });
  });

  navToggle?.addEventListener('click', toggleMobileNav);

  navLinksList?.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement && window.matchMedia('(max-width: 768px)').matches) {
      closeMobileNav();
    }
  });
};

const initCarousel = () => {
  const track = document.getElementById('carousel-track');
  const slides = track ? Array.from(track.querySelectorAll('[data-slide]')) : [];
  if (!track || slides.length === 0) return;

  let index = 0;
  const prev = document.querySelector('[data-carousel-prev]');
  const next = document.querySelector('[data-carousel-next]');

  const goTo = (newIndex) => {
    index = (newIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  };

  prev?.addEventListener('click', () => goTo(index - 1));
  next?.addEventListener('click', () => goTo(index + 1));

  let timer = window.setInterval(() => goTo(index + 1), 8000);

  const resetTimer = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => goTo(index + 1), 8000);
  };

  prev?.addEventListener('click', resetTimer);
  next?.addEventListener('click', resetTimer);
  track.addEventListener('pointerdown', () => window.clearInterval(timer));
};

const openModal = (id) => {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
};

const closeModal = (modal) => {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal.is-open')) {
    document.body.classList.remove('modal-open');
  }
};

const initModals = () => {
  const openButtons = document.querySelectorAll('[data-modal-open]');
  const closeButtons = document.querySelectorAll('[data-modal-close]');

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-modal-open');
      if (target) openModal(target);
    });
  });

  closeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (modal) closeModal(modal);
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.matches('[data-modal-close]')) {
      const modal = target.closest('.modal');
      if (modal) closeModal(modal);
    }
    if (target.classList.contains('modal__backdrop')) {
      const modal = target.closest('.modal');
      if (modal) closeModal(modal);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const modal = document.querySelector('.modal.is-open');
      if (modal instanceof HTMLElement) {
        closeModal(modal);
      }
    }
  });
};

const handleScroll = () => {
  updateNavSize();
  highlightSection();
};

const handleResize = () => {
  highlightSection();
};

const init = () => {
  setYear();
  handleNavInteractions();
  initCarousel();
  initModals();
  updateNavSize();
  highlightSection();

  window.addEventListener('scroll', handleScroll);
  window.addEventListener('resize', handleResize);
};

document.addEventListener('DOMContentLoaded', init);
