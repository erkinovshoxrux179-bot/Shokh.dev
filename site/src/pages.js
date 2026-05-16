import { site, projects, getProject, getAllProjects } from './data.js';

export function renderHeader(active = 'home', projectTitle = '') {
  const isProject = active === 'project';
  return `
    <header class="site-header">
      <a href="#/" class="logo" data-link aria-label="Home">SE</a>
      ${
        isProject
          ? `<span class="header-project">${projectTitle}</span>`
          : ''
      }
      <nav class="site-nav" aria-label="Main">
        <a href="#/" class="${active === 'home' ? 'is-active' : ''}" data-link>Home</a>
        <a href="#/work" class="${active === 'work' ? 'is-active' : ''}" data-link>Work</a>
        <a href="#/about" class="${active === 'about' ? 'is-active' : ''}" data-link>About</a>
        <a href="#/achievements" class="${active === 'achievements' ? 'is-active' : ''}" data-link>Achievements</a>
        <a href="#/contact" class="${active === 'contact' ? 'is-active' : ''}" data-link>Contact</a>
      </nav>
      <button class="menu-toggle" type="button" aria-label="Menu" aria-expanded="false">
        <span></span><span></span>
      </button>
    </header>
  `;
}

function projectCard(p, i, assets) {
  const hero =
    assets?.images?.[p.heroIndex ?? 0] ||
    assets?.images?.[0] ||
    '/portrait.jpg';
  const count = (assets?.images?.length || 0) + (assets?.videos?.length || 0);
  return `
    <a href="#/project/${p.id}" class="work-card reveal" style="--accent:${p.accent}" data-link>
      <div class="work-card-media">
        <img src="${hero}" alt="${p.title}" loading="lazy" />
      </div>
      <div class="work-card-body">
        <span class="work-card-num">${String(i + 1).padStart(2, '0')}</span>
        <h3>${p.title}</h3>
        <p class="work-card-sub">${p.subtitle}</p>
        <span class="work-card-meta">${p.category} · ${count} assets</span>
        <span class="work-card-cta">View project →</span>
      </div>
    </a>
  `;
}

export function renderHome(manifest) {
  return `
    ${renderHeader('home')}
    <main class="page page--home">
      <section class="hero" id="top">
        <div class="hero-portrait-wrap reveal">
          <div class="hero-portrait-frame">
            <img src="${site.portrait}" alt="${site.name}" class="hero-portrait" />
          </div>
          <p class="hero-portrait-caption">${site.application}</p>
        </div>
        <div class="hero-content reveal">
          <p class="eyebrow">${site.tagline}</p>
          <h1 class="hero-title">
            <span class="hero-line">${site.name.split(' ')[0]}</span>
            <span class="hero-line hero-line--accent">${site.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p class="hero-statement">${site.statement}</p>
          <div class="hero-tags">
            <span>Brand Identity</span>
            <span>Editorial Systems</span>
            <span>Visual Communication</span>
          </div>
          <div class="hero-actions">
            <a href="#/work" class="btn btn--primary" data-link>Selected Works</a>
            <a href="#/achievements" class="btn btn--ghost" data-link>Achievements</a>
          </div>
        </div>
      </section>

      <section class="strip strip--dark" id="philosophy">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-num">01</span>
            <h2>Design Philosophy</h2>
          </div>
          <div class="philosophy-grid">
            <article class="principle reveal">
              <h3>Structure before style</h3>
              <p>Every identity begins with a grid — hierarchy, proportion, and restraint before expression.</p>
            </article>
            <article class="principle reveal">
              <h3>Material truth</h3>
              <p>Brands must be felt in texture: plaster walls, fluted glass, the weight of a letterform.</p>
            </article>
            <article class="principle reveal">
              <h3>System thinking</h3>
              <p>From logo to lobby to screen — one coherent language across every touchpoint.</p>
            </article>
          </div>
        </div>
      </section>

      <section class="strip" id="work-preview">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-num">02</span>
            <h2>Selected Works</h2>
            <a href="#/work" class="section-link" data-link>View all →</a>
          </div>
          <p class="section-intro reveal">Eighteen identity systems. Click any project to explore every mockup, presentation, and asset.</p>
          <div class="work-grid work-grid--preview">
            ${getAllProjects(manifest).map((p, i) => projectCard(p, i, manifest.projects[p.id])).join('')}
          </div>
        </div>
      </section>

      <section class="strip strip--soft" id="about">
        <div class="container about-block reveal">
          <div class="section-head">
            <span class="section-num">03</span>
            <h2>About</h2>
          </div>
          <div class="about-columns">
            <p class="about-lead">${site.bio[0]}</p>
            ${site.bio.slice(1).map((b) => `<p>${b}</p>`).join('')}
            <ul class="about-facts">
              <li><span>Based in</span> Uzbekistan</li>
              <li><span>Applying to</span> NABA Milano</li>
              <li><span>Focus</span> Communication Design</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="strip" id="contact">
        <div class="container contact-block reveal">
          <span class="section-num">04</span>
          <h2>Contact</h2>
          <p class="contact-lead">Available for collaboration</p>
          <a href="mailto:${site.email}" class="contact-email">${site.email}</a>
          <p class="contact-hint">Update email and social links in src/data.js</p>
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;
}

export function renderWork(manifest) {
  return `
    ${renderHeader('work')}
    <main class="page page--work">
      <section class="page-hero container reveal">
        <p class="eyebrow">Portfolio</p>
        <h1 class="page-title">Selected Works</h1>
        <p class="page-desc">Eighteen complete identity systems. Each project opens as a dedicated case study with all original assets.</p>
      </section>
      <section class="container">
        <div class="work-grid work-grid--all">
          ${getAllProjects(manifest).map((p, i) => projectCard(p, i, manifest.projects[p.id])).join('')}
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;
}

function galleryItem(src, type, index) {
  if (type === 'video') {
    return `
      <button type="button" class="gallery-item gallery-item--video" data-lightbox data-src="${src}" data-media-type="video" aria-label="Open video ${index + 1}">
        <video src="${src}" muted playsinline preload="metadata"></video>
        <span class="gallery-play">▶ Motion</span>
      </button>
    `;
  }
  return `
    <button type="button" class="gallery-item" data-lightbox data-src="${src}" data-media-type="image" aria-label="Open image ${index + 1}">
      <img src="${src}" alt="" loading="lazy" />
    </button>
  `;
}

export function renderProject(id, manifest) {
  const p = getProject(id);
  if (!p) {
    return renderNotFound();
  }
  const assets = manifest.projects[id] || { images: [], videos: [] };
  const hero =
    assets.images[p.heroIndex ?? 0] || assets.images[0] || site.portrait;
  const allMedia = [
    ...assets.images.map((src) => ({ type: 'image', src })),
    ...assets.videos.map((src) => ({ type: 'video', src })),
  ];

  return `
    ${renderHeader('project', p.title)}
    <main class="page page--project" style="--project-accent:${p.accent}">
      <section class="project-hero container">
        <a href="#/work" class="back-link reveal" data-link>← All projects</a>
        <div class="project-hero-grid reveal">
          <div class="project-hero-text">
            <span class="project-num">${String(getAllProjects(manifest).findIndex((x) => x.id === id) + 1).padStart(2, '0')}</span>
            <p class="eyebrow">${p.category} · ${p.year}</p>
            <h1 class="project-title">${p.title}</h1>
            <p class="project-subtitle">${p.subtitle}</p>
            <p class="project-count">${allMedia.length} files · original quality</p>
          </div>
          <button type="button" class="project-hero-image" data-lightbox data-src="${hero}" data-media-type="image">
            <img src="${hero}" alt="${p.title}" />
          </button>
        </div>
      </section>

      <section class="project-story container">
        <div class="story-grid reveal">
          <div class="story-block">
            <h2>Concept</h2>
            <p>${p.concept}</p>
          </div>
          <div class="story-block">
            <h2>Creative Direction</h2>
            <p>${p.direction}</p>
          </div>
        </div>
        <div class="story-grid reveal">
          <div class="story-block">
            <h2>Problem</h2>
            <p>${p.problem}</p>
          </div>
          <div class="story-block">
            <h2>Solution</h2>
            <p>${p.solution}</p>
          </div>
        </div>
        <div class="story-meta reveal">
          <div><h3>Typography</h3><p>${p.typography}</p></div>
          <div>
            <h3>Color</h3>
            <ul class="swatches">${p.colors.map((c) => `<li style="background:${c}" title="${c}"></li>`).join('')}</ul>
          </div>
          <div><h3>Tools</h3><p>${p.tools.join(' · ')}</p></div>
        </div>
        <blockquote class="story-outcome reveal">
          <p>${p.outcome}</p>
        </blockquote>
      </section>

      <section class="project-gallery-section">
        <div class="container">
          <div class="gallery-head reveal">
            <h2>Complete Project Archive</h2>
            <p>All mockups, presentations, and applications — click to view full size.</p>
          </div>
        </div>
        <div class="project-gallery" id="project-gallery">
          ${allMedia.map((m, i) => galleryItem(m.src, m.type, i)).join('')}
        </div>
      </section>

      <nav class="project-nav container reveal" aria-label="Other projects">
        ${renderProjectNav(id, manifest)}
      </nav>
    </main>
    ${renderFooter()}
  `;
}

function renderProjectNav(currentId, manifest) {
  const list = getAllProjects(manifest);
  const idx = list.findIndex((p) => p.id === currentId);
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];
  return `
    <a href="#/project/${prev.id}" class="project-nav-link" data-link>← ${prev.title}</a>
    <a href="#/work" data-link class="project-nav-center">All work</a>
    <a href="#/project/${next.id}" class="project-nav-link project-nav-link--next" data-link>${next.title} →</a>
  `;
}

export function renderAchievements(manifest) {
  const certs = manifest.certificates || [];
  const featured = certs.find((c) => c.featured) || certs[0];
  const rest = certs.filter((c) => c !== featured);

  return `
    ${renderHeader('achievements')}
    <main class="page page--achievements">
      <section class="page-hero container reveal">
        <p class="eyebrow">Recognition</p>
        <h1 class="page-title">Achievements</h1>
        <p class="page-desc">International competition participation and professional development credentials.</p>
      </section>

      ${
        featured
          ? `
      <section class="cert-featured container reveal">
        <article class="cert-card cert-card--featured">
          <div class="cert-card-label">Featured</div>
          <h2>${featured.title}</h2>
          <p>${featured.subtitle || ''}</p>
          <button type="button" class="cert-fullbleed" data-lightbox data-src="${featured.src}" data-media-type="image" aria-label="View certificate full size">
            <img src="${featured.src}" alt="${featured.title}" loading="eager" />
          </button>
        </article>
      </section>`
          : ''
      }

      <section class="container cert-grid-section">
        <div class="cert-grid">
          ${rest
            .map(
              (c) => `
            <article class="cert-card reveal">
              <h3>${c.title}</h3>
              <p>${c.subtitle || ''}</p>
              <button type="button" class="cert-view" data-lightbox data-src="${c.src}" data-media-type="image">
                <img src="${c.src}" alt="${c.title}" loading="lazy" />
              </button>
            </article>
          `
            )
            .join('')}
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;
}

function renderNotFound() {
  return `
    ${renderHeader()}
    <main class="page container" style="padding:8rem 0;text-align:center">
      <h1>Project not found</h1>
      <a href="#/work" data-link>← Back to work</a>
    </main>
    ${renderFooter()}
  `;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <p>© 2026 ${site.name}</p>
      <a href="#/" data-link>Home</a>
    </footer>
  `;
}
