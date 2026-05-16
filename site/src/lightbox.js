let items = [];
let index = 0;
let els = {};

export function initLightbox() {
  els = {
    root: document.getElementById('lightbox'),
    stage: document.querySelector('.lightbox-stage'),
    counter: document.querySelector('.lightbox-counter'),
    close: document.querySelector('.lightbox-close'),
    prev: document.querySelector('.lightbox-prev'),
    next: document.querySelector('.lightbox-next'),
  };

  els.close?.addEventListener('click', close);
  els.prev?.addEventListener('click', () => step(-1));
  els.next?.addEventListener('click', () => step(1));
  els.root?.addEventListener('click', (e) => {
    if (e.target === els.root) close();
  });
  document.addEventListener('keydown', onKey);
}

function onKey(e) {
  if (!els.root || els.root.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
}

function render() {
  const item = items[index];
  if (!item) return;
  if (item.type === 'video') {
    els.stage.innerHTML = `<video src="${item.src}" controls autoplay playsinline class="lightbox-media"></video>`;
  } else {
    els.stage.innerHTML = `<img src="${item.src}" alt="" class="lightbox-media" />`;
  }
  els.counter.textContent = `${index + 1} / ${items.length}`;
  els.prev.style.visibility = items.length > 1 ? 'visible' : 'hidden';
  els.next.style.visibility = items.length > 1 ? 'visible' : 'hidden';
}

function step(dir) {
  index = (index + dir + items.length) % items.length;
  render();
}

export function openLightbox(allItems, startIndex = 0) {
  items = allItems;
  index = startIndex;
  els.root.hidden = false;
  els.root.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  render();
}

export function close() {
  els.root.hidden = true;
  els.root.setAttribute('aria-hidden', 'true');
  els.stage.innerHTML = '';
  document.body.style.overflow = '';
  items = [];
}

export function bindGallery(container) {
  container?.querySelectorAll('[data-lightbox]').forEach((el, i) => {
    el.addEventListener('click', () => {
      const gallery = container.querySelectorAll('[data-lightbox]');
      const all = [...gallery].map((node) => ({
        type: node.dataset.mediaType || 'image',
        src: node.dataset.src || node.querySelector('img,video')?.src,
      }));
      const idx = [...gallery].indexOf(el);
      openLightbox(all, idx);
    });
  });
}
