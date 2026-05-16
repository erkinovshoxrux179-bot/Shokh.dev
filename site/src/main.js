import { initRouter, parseRoute, subscribe } from './router.js';
import { initLightbox, bindGallery } from './lightbox.js';
import {
  renderHome,
  renderWork,
  renderProject,
  renderAchievements,
} from './pages.js';

let manifest = { projects: {}, certificates: [] };

async function loadManifest() {
  const res = await fetch('/manifest.json');
  if (!res.ok) throw new Error(`manifest.json ${res.status}`);
  manifest = await res.json();
}

let headerScrollAttached = false;

function setupHeaderScrollOnce() {
  if (headerScrollAttached) return;
  headerScrollAttached = true;
  window.addEventListener(
    'scroll',
    () => {
      document
        .querySelectorAll('.site-header')
        .forEach((h) => h.classList.toggle('is-scrolled', window.scrollY > 24));
    },
    { passive: true }
  );
}

function setupHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  setupHeaderScrollOnce();

  const toggle = header.querySelector('.menu-toggle');
  const nav = header.querySelector('.site-nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function scrollToHash() {
  const hash = window.location.hash;
  if (hash.includes('/project/') || hash.includes('/achievements') || hash === '#/work') {
    window.scrollTo(0, 0);
    return;
  }
  const anchor = hash.split('/')[0];
  if (anchor && anchor.length > 2) {
    const el = document.querySelector(anchor);
    el?.scrollIntoView({ behavior: 'smooth' });
  }
}

function render(route) {
  const app = document.getElementById('app');
  if (!app) return;
  let html = '';

  switch (route.name) {
    case 'project':
      html = renderProject(route.params.id, manifest);
      document.title = `${route.params.id} — Shoxruxjon Erkinov`;
      break;
    case 'achievements':
      html = renderAchievements(manifest);
      document.title = 'Achievements — Shoxruxjon Erkinov';
      break;
    case 'work':
      html = renderWork(manifest);
      document.title = 'Work — Shoxruxjon Erkinov';
      break;
    default:
      html = renderHome(manifest);
      document.title = 'Shoxruxjon Erkinov — Communication Design';
  }

  app.innerHTML = html;
  setupHeader();
  const page = document.querySelector('.page');
  if (page) bindGallery(page);
  setupReveal();
  if (route.params?.scroll) {
    requestAnimationFrame(() => {
      document.getElementById(route.params.scroll)?.scrollIntoView({ behavior: 'smooth' });
    });
  } else {
    scrollToHash();
  }
}

async function init() {
  const app = document.getElementById('app');
  if (app) {
    app.innerHTML = '<div class="loading-screen"><p>Loading portfolio…</p></div>';
  }

  initLightbox();
  try {
    await loadManifest();
  } catch (err) {
    console.error('Failed to load manifest:', err);
    manifest = { projects: {}, certificates: [] };
  }

  subscribe((route) => {
    render(route);
  });

  initRouter();
}

init();
