const listeners = new Set();

export function parseRoute() {
  const hash = window.location.hash.slice(1) || '/';
  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'project' && parts[1]) {
    return { name: 'project', params: { id: parts[1] } };
  }
  if (parts[0] === 'achievements') {
    return { name: 'achievements', params: {} };
  }
  if (parts[0] === 'work') {
    return { name: 'work', params: {} };
  }
  if (parts[0] === 'contact') {
    return { name: 'home', params: { scroll: 'contact' } };
  }
  if (parts[0] === 'about') {
    return { name: 'home', params: { scroll: 'about' } };
  }
  if (parts[0] === 'philosophy') {
    return { name: 'home', params: { scroll: 'philosophy' } };
  }
  return { name: 'home', params: {} };
}

export function navigate(path) {
  window.location.hash = path.startsWith('/') ? path : `/${path}`;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function initRouter() {
  const notify = () => listeners.forEach((fn) => fn(parseRoute()));
  window.addEventListener('hashchange', notify);
  notify();
}

export function link(path, label, className = '') {
  const href = `#${path.startsWith('/') ? path : `/${path}`}`;
  return `<a href="${href}" class="${className}" data-link>${label}</a>`;
}
