(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();const f=new Set;function $(){const o=(window.location.hash.slice(1)||"/").split("/").filter(Boolean);return o[0]==="project"&&o[1]?{name:"project",params:{id:o[1]}}:o[0]==="achievements"?{name:"achievements",params:{}}:o[0]==="work"?{name:"work",params:{}}:o[0]==="contact"?{name:"home",params:{scroll:"contact"}}:o[0]==="about"?{name:"home",params:{scroll:"about"}}:o[0]==="philosophy"?{name:"home",params:{scroll:"philosophy"}}:{name:"home",params:{}}}function A(e){return f.add(e),()=>f.delete(e)}function I(){const e=()=>f.forEach(o=>o($()));window.addEventListener("hashchange",e),e()}let c=[],u=0,s={};function B(){var e,o,t,i;s={root:document.getElementById("lightbox"),stage:document.querySelector(".lightbox-stage"),counter:document.querySelector(".lightbox-counter"),close:document.querySelector(".lightbox-close"),prev:document.querySelector(".lightbox-prev"),next:document.querySelector(".lightbox-next")},(e=s.close)==null||e.addEventListener("click",v),(o=s.prev)==null||o.addEventListener("click",()=>g(-1)),(t=s.next)==null||t.addEventListener("click",()=>g(1)),(i=s.root)==null||i.addEventListener("click",a=>{a.target===s.root&&v()}),document.addEventListener("keydown",j)}function j(e){!s.root||s.root.hidden||(e.key==="Escape"&&v(),e.key==="ArrowLeft"&&g(-1),e.key==="ArrowRight"&&g(1))}function k(){const e=c[u];e&&(e.type==="video"?s.stage.innerHTML=`<video src="${e.src}" controls autoplay playsinline class="lightbox-media"></video>`:s.stage.innerHTML=`<img src="${e.src}" alt="" class="lightbox-media" />`,s.counter.textContent=`${u+1} / ${c.length}`,s.prev.style.visibility=c.length>1?"visible":"hidden",s.next.style.visibility=c.length>1?"visible":"hidden")}function g(e){u=(u+e+c.length)%c.length,k()}function C(e,o=0){c=e,u=o,s.root.hidden=!1,s.root.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",k()}function v(){s.root.hidden=!0,s.root.setAttribute("aria-hidden","true"),s.stage.innerHTML="",document.body.style.overflow="",c=[]}function E(e){e==null||e.querySelectorAll("[data-lightbox]").forEach((o,t)=>{o.addEventListener("click",()=>{const i=e.querySelectorAll("[data-lightbox]"),a=[...i].map(n=>{var d;return{type:n.dataset.mediaType||"image",src:n.dataset.src||((d=n.querySelector("img,video"))==null?void 0:d.src)}}),r=[...i].indexOf(o);C(a,r)})})}const l={name:"Shoxruxjon Erkinov",tagline:"Communication Design",email:"eshoxrux403@gmail.com",portrait:"/portrait.jpg",statement:"Design is not decoration — it is structure made visible. I build identities that move between silence and signal: the weight of a serif, the pulse of a neon line, the texture of a wall that holds a brand before a word is read.",bio:["Graphic designer from Uzbekistan focused on brand identity, editorial systems, and visual storytelling.","Selected as an international competitor in Graphic Design Technology at TurkicSkills 2025 (Kazakhstan), I develop complete identity systems — from logotype and typography to environmental graphics, packaging, and digital interfaces."]},F=[{id:"black-ember",title:"Black Ember",subtitle:"Contemporary Coffee Identity",category:"Branding · Packaging",year:"2025",accent:"#F4B6C2",heroIndex:0,concept:"Industrial warmth — the contrast between charcoal structure and the soft ritual of coffee.",direction:"Editorial minimalism. A flame abstracted to two curves. Monochrome carrier with blush cups and hand-drawn micro-copy.",problem:"Specialty coffee identities often rely on rustic clichés.",solution:"A restrained logo system paired with human, handwritten moments on cups — premium without pretension.",typography:"Wide-tracked geometric sans (brand) · organic script (customer touchpoints)",colors:["#1A1A1A","#F4B6C2","#F5F2EB"],tools:["Adobe Illustrator","Photoshop"],outcome:"Cohesive takeaway system with material texture and emotional contrast."},{id:"horizon",title:"Horizon",subtitle:"Executive Search",category:"Branding · Corporate",year:"2025",accent:"#8B9DAD",heroIndex:0,concept:"Authority without aggression. Confidentiality made visible through light.",direction:"Cinematic corporate. Silhouettes, fluted architectural texture as a recurring brand device.",problem:"Recruitment brands often look generic and fail to convey trust.",solution:"Desaturated blue-grey fluting, script accent, and bold sans hierarchy across physical and digital.",typography:"Elegant script · neutral grotesque",colors:["#0D0D0D","#8B9DAD","#FFFFFF"],tools:["Illustrator","Photoshop"],outcome:"Identity scaling from lobby environment to social presence."},{id:"come-to-table",title:"Come to the Table",subtitle:"Café Identity",category:"Branding · Illustration",year:"2025",accent:"#2D4A3E",heroIndex:0,concept:"Community as the product. Dining as editorial narrative.",direction:"Mid-century editorial meets contemporary architecture. Forest green, cream, ligne claire illustration.",problem:"Independent cafés need warmth without kitsch.",solution:"Bold sans + handwritten bridge + character illustration on translucent environmental signage.",typography:"Heavy condensed sans · script connector",colors:["#2D4A3E","#F3EDE4"],tools:["Illustrator","InDesign"],outcome:"Street-level brand moment with magazine-cover presence."},{id:"healthora",title:"Healthora",subtitle:"Medical Identity",category:"Branding · Healthcare",year:"2025",accent:"#2BBFB0",heroIndex:7,concept:"Vitality measured, not marketed. Trust through typographic refinement.",direction:"Clinical modernism. Pulse-line H mark with high-contrast serif wordmark.",problem:"Healthcare brands default to sterile, forgettable symbols.",solution:"Teal pulse icon and sophisticated serif — premium care, not hospital fear.",typography:"Modern serif with high stroke contrast",colors:["#2BBFB0","#2A2A2A","#FFFFFF"],tools:["Illustrator","Photoshop"],outcome:"Credible identity on apparel, digital, and institutional applications."},{id:"brilo",title:"Briio",subtitle:"Future Technology Brand",category:"Branding · Tech",year:"2025",accent:"#2563EB",heroIndex:0,concept:"Where technology meets brilliance — light as logic made visible.",direction:"Neo-Swiss tech. Cobalt starburst, black field, geometric logo mark.",problem:"Technology startups collapse into visual sameness.",solution:"One electric accent, disciplined grid, cinematic mockup environments.",typography:"Geometric sans · tracked headlines",colors:["#2563EB","#0A0A0A","#FFFFFF"],tools:["Illustrator","Photoshop","Premiere"],outcome:"Full ecosystem: OOH, apparel, packaging, stationery, digital."},{id:"codecrafters",title:"CodeCrafters",subtitle:"Developer Culture Brand",category:"Branding · UI · Motion",year:"2025",accent:"#39FF14",heroIndex:5,concept:"Code as craft. Digital excellence with physical weight.",direction:"Dark forest green + neon glow. Cyber-editorial across event, apparel, and UI.",problem:"Developer tool branding feels either childish or corporate-dull.",solution:"Interlocking bracket logo unified across stage design, wearables, and app icon.",typography:"Technical sans · monospace UI accents",colors:["#1B3D2F","#39FF14","#0A0A0A"],tools:["Illustrator","Photoshop","After Effects"],outcome:"Largest system in portfolio — art direction at scale."},{id:"vortex",title:"Vortex Motors",subtitle:"High-Performance EV Identity",category:"Branding · UI/UX",year:"2025",accent:"#00FF66",heroIndex:2,concept:"Speed as silence. Engineering precision expressed through light.",direction:"Dark luxury automotive. Metallic logo, neon green UI accents.",problem:"EV visual language is increasingly repetitive.",solution:"Shield monogram + charging ecosystem + dashboard UI + hero vehicle narrative.",typography:"Wide geometric sans · all caps",colors:["#0A0A0A","#C0C0C0","#00FF66"],tools:["Illustrator","Photoshop","Figma"],outcome:"Brand from app icon to charging station to showroom glass."},{id:"brewluxe",title:"Brewluxe",subtitle:"Premium Tea & Coffee",category:"Branding · F&B",year:"2025",accent:"#C65D3B",heroIndex:5,concept:"Perfection in every pour. Night-lit sophistication.",direction:"Low-key photography, terracotta accents, serif wordmark.",problem:"Coffee branding swings between hipster noise and corporate coldness.",solution:"Cinematic brown palette, steam logo, menu UI, and lifestyle billboard.",typography:"High-contrast serif · clean sans for UI",colors:["#3E2723","#C65D3B","#F5F0EB"],tools:["Illustrator","Photoshop"],outcome:"Full café ecosystem from window vinyl to takeaway cup."},{id:"crispy-crave",title:"Crispy Crave",subtitle:"Fast-Casual Fried Chicken",category:"Branding · Packaging",year:"2025",accent:"#D4A017",heroIndex:0,concept:"Craveable comfort with bold, playful energy.",direction:"Dual bag system — pattern maximalism vs. script wordmark with mascot detail.",problem:"QSR brands struggle to feel distinctive on shelf.",solution:"Yellow/brown palette, chicken-comb letterform, and repeatable pattern language.",typography:"Custom script · utilitarian sans pattern",colors:["#F5C400","#3E2723","#C62828"],tools:["Illustrator","Photoshop"],outcome:"Packaging system ready for franchise rollout."},{id:"dashroute",title:"Dashroute",subtitle:"Logistics Platform",category:"UI/UX · Branding",year:"2025",accent:"#F97316",heroIndex:0,concept:"Movement made simple — logistics at the speed of clarity.",direction:"Navy field, orange accent, motion lines in the logomark.",problem:"Logistics apps feel cluttered and untrustworthy.",solution:"Clean browser UI, minimal icon, and confident orange-on-navy contrast.",typography:"Geometric sans · UI system fonts",colors:["#0F172A","#F97316","#FFFFFF"],tools:["Figma","Illustrator"],outcome:"Digital-first identity with scalable web application mockups."},{id:"fiora",title:"Caffè Fiora",subtitle:"Artisan Italian Café",category:"Branding · Identity System",year:"2025",accent:"#C65D3B",heroIndex:0,concept:"Dolci e aromi — tradition refined for a modern palate.",direction:"Script wordmark, terracotta palette, pattern from logo terminals.",problem:"Italian café clichés rely on checked tablecloths and vintage noise.",solution:"Elegant script + slab serif + repeatable organic pattern system.",typography:"Retro script · slab serif capitals",colors:["#C65D3B","#FFFFFF","#E8E4DF"],tools:["Illustrator","InDesign"],outcome:"Complete style guide: primary logo, monograms, and pattern."},{id:"foodsprint",title:"Foodsprint",subtitle:"Food Delivery Brand",category:"Branding · Graphic Design",year:"2025",accent:"#2D4A3E",heroIndex:0,concept:"Fresh food, fast delivery — editorial appetite.",direction:"Green/cream café aesthetic applied to delivery context.",problem:"Delivery brands lack warmth and editorial quality.",solution:"Environmental signage language adapted for digital and print touchpoints.",typography:"Condensed sans · script accent",colors:["#2D4A3E","#F3EDE4"],tools:["Illustrator","Photoshop"],outcome:"Cohesive F&B identity across physical and campaign materials."},{id:"steel-strength",title:"Steel Strength",subtitle:"Fitness & Performance App",category:"Branding · UI/UX",year:"2025",accent:"#7C3AED",heroIndex:0,concept:"Structure meets strength — precision in every rep.",direction:"Hexagonal isometric mark, royal purple, serif wordmark under app icon.",problem:"Fitness apps look aggressive or generic.",solution:"Geometric logo with premium purple — technical but aspirational.",typography:"Thin serif · geometric icon",colors:["#7C3AED","#FFFFFF","#0A0A0A"],tools:["Illustrator","Figma"],outcome:"App icon system with iOS home screen mockup presentation."},{id:"super",title:"Super Smash",subtitle:"Fast-Food Restaurant",category:"Branding · F&B · UI",year:"2025",accent:"#E53935",heroIndex:0,concept:"What you crave is what we smash.",direction:"High-energy badge logo, red/yellow palette, full ecosystem mockups.",problem:"Burger brands need instant appetite appeal.",solution:"Illustrated badge, vehicle wrap, billboard, apparel, and mobile ordering UI.",typography:"Bold script · sans ribbon",colors:["#E53935","#FFC107","#FFFFFF"],tools:["Illustrator","Photoshop","Figma"],outcome:"End-to-end QSR brand from packaging to delivery van to app."},{id:"titanbuild",title:"Titanbuild Co",subtitle:"Construction & Architecture",category:"Branding · Packaging",year:"2025",accent:"#E65100",heroIndex:0,concept:"Built to last — structural honesty in every line.",direction:"Matte black box, architectural line art, bold sans wordmark.",problem:"Construction brands often look dated or overly industrial.",solution:"Premium unboxing experience with blueprint-style building illustration.",typography:"Bold geometric sans",colors:["#0A0A0A","#FFFFFF","#E65100"],tools:["Illustrator","Photoshop"],outcome:"Packaging and identity for a modern construction firm."},{id:"twirl-bowl",title:"Twirl & Bowl",subtitle:"Ramen & Asian Kitchen",category:"Branding · F&B",year:"2025",accent:"#6D1A1A",heroIndex:0,concept:"Twirl your bowl — ritual, warmth, craft.",direction:"Bold outlined wordmark, oxblood red, editorial food photography.",problem:"Ramen shops need identity beyond generic Asian motifs.",solution:"Custom ampersand as noodle swirl, menu design, and bowl application.",typography:"Heavy outlined sans · custom ligature",colors:["#6D1A1A","#FFFFFF","#1A1A1A"],tools:["Illustrator","Photoshop"],outcome:"Menu and product branding with flat-lay food styling."},{id:"velvet-voyage",title:"Velvet Voyage",subtitle:"Lifestyle Travel Brand",category:"Branding · Lifestyle",year:"2025",accent:"#FF6B35",heroIndex:0,concept:"Travel with texture — velvet confidence, voyage spirit.",direction:"Orange tote, serif V with star compass, clean white type.",problem:"Travel brands often feel either budget or overly luxury-exclusive.",solution:"Vibrant orange field with refined serif logomark and lifestyle mockups.",typography:"Serif capitals · geometric icon",colors:["#FF6B35","#FFFFFF","#1A1A1A"],tools:["Illustrator","Photoshop"],outcome:"Merchandise and lifestyle applications for a modern travel label."},{id:"vexon",title:"Vexon",subtitle:"Tech & Gaming Brand",category:"Branding · Color System",year:"2025",accent:"#CBFF2E",heroIndex:0,concept:"Neon precision in a dark digital world.",direction:"Lime green on deep navy — color guide with tonal scales.",problem:"Tech brands need flexible color systems for UI and marketing.",solution:"Documented primary/secondary palette with gradient tonal bars.",typography:"Bold geometric sans",colors:["#CBFF2E","#060B27","#1A1A2E"],tools:["Illustrator","Photoshop"],outcome:"Professional color guide for cross-platform digital products."}];function S(e){const o=e.split("-").map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ");return{id:e,title:o,subtitle:"Brand Identity Project",category:"Branding · Graphic Design",year:"2025",accent:"#C45C26",heroIndex:0,concept:`Visual identity system for ${o}.`,direction:"Swiss-inspired layout with cinematic mockup presentation.",problem:"The category needed a distinctive, memorable presence.",solution:"A cohesive identity across print, digital, and environmental touchpoints.",typography:"Geometric sans · editorial hierarchy",colors:["#0A0A0A","#F7F5F0","#C45C26"],tools:["Adobe Illustrator","Photoshop"],outcome:"Complete brand application suite."}}function D(e){return F.find(o=>o.id===e)||S(e)}function y(e){const o=new Set(Object.keys((e==null?void 0:e.projects)||{}));return F.filter(t=>o.has(t.id))}function h(e="home",o=""){return`
    <header class="site-header">
      <a href="#/" class="logo" data-link aria-label="Home">SE</a>
      ${e==="project"?`<span class="header-project">${o}</span>`:""}
      <nav class="site-nav" aria-label="Main">
        <a href="#/" class="${e==="home"?"is-active":""}" data-link>Home</a>
        <a href="#/work" class="${e==="work"?"is-active":""}" data-link>Work</a>
        <a href="#/about" class="${e==="about"?"is-active":""}" data-link>About</a>
        <a href="#/achievements" class="${e==="achievements"?"is-active":""}" data-link>Achievements</a>
        <a href="#/contact" class="${e==="contact"?"is-active":""}" data-link>Contact</a>
      </nav>
      <button class="menu-toggle" type="button" aria-label="Menu" aria-expanded="false">
        <span></span><span></span>
      </button>
    </header>
  `}function x(e,o,t){var r,n,d,b;const i=((r=t==null?void 0:t.images)==null?void 0:r[e.heroIndex??0])||((n=t==null?void 0:t.images)==null?void 0:n[0])||"/portrait.jpg",a=(((d=t==null?void 0:t.images)==null?void 0:d.length)||0)+(((b=t==null?void 0:t.videos)==null?void 0:b.length)||0);return`
    <a href="#/project/${e.id}" class="work-card reveal" style="--accent:${e.accent}" data-link>
      <div class="work-card-media">
        <img src="${i}" alt="${e.title}" loading="lazy" />
      </div>
      <div class="work-card-body">
        <span class="work-card-num">${String(o+1).padStart(2,"0")}</span>
        <h3>${e.title}</h3>
        <p class="work-card-sub">${e.subtitle}</p>
        <span class="work-card-meta">${e.category} · ${a} assets</span>
        <span class="work-card-cta">View project →</span>
      </div>
    </a>
  `}function P(e){return`
    ${h("home")}
    <main class="page page--home">
      <section class="hero" id="top">
        <div class="hero-portrait-wrap reveal">
          <div class="hero-portrait-frame">
            <img src="${l.portrait}" alt="${l.name}" class="hero-portrait" />
          </div>
          <p class="hero-portrait-caption">${l.application}</p>
        </div>
        <div class="hero-content reveal">
          <p class="eyebrow">${l.tagline}</p>
          <h1 class="hero-title">
            <span class="hero-line">${l.name.split(" ")[0]}</span>
            <span class="hero-line hero-line--accent">${l.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p class="hero-statement">${l.statement}</p>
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
            ${y(e).map((o,t)=>x(o,t,e.projects[o.id])).join("")}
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
            <p class="about-lead">${l.bio[0]}</p>
            ${l.bio.slice(1).map(o=>`<p>${o}</p>`).join("")}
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
          <a href="mailto:${l.email}" class="contact-email">${l.email}</a>
          <p class="contact-hint">Update email and social links in src/data.js</p>
        </div>
      </section>
    </main>
    ${m()}
  `}function L(e){return`
    ${h("work")}
    <main class="page page--work">
      <section class="page-hero container reveal">
        <p class="eyebrow">Portfolio</p>
        <h1 class="page-title">Selected Works</h1>
        <p class="page-desc">Eighteen complete identity systems. Each project opens as a dedicated case study with all original assets.</p>
      </section>
      <section class="container">
        <div class="work-grid work-grid--all">
          ${y(e).map((o,t)=>x(o,t,e.projects[o.id])).join("")}
        </div>
      </section>
    </main>
    ${m()}
  `}function T(e,o,t){return o==="video"?`
      <button type="button" class="gallery-item gallery-item--video" data-lightbox data-src="${e}" data-media-type="video" aria-label="Open video ${t+1}">
        <video src="${e}" muted playsinline preload="metadata"></video>
        <span class="gallery-play">▶ Motion</span>
      </button>
    `:`
    <button type="button" class="gallery-item" data-lightbox data-src="${e}" data-media-type="image" aria-label="Open image ${t+1}">
      <img src="${e}" alt="" loading="lazy" />
    </button>
  `}function H(e,o){const t=D(e);if(!t)return U();const i=o.projects[e]||{images:[],videos:[]},a=i.images[t.heroIndex??0]||i.images[0]||l.portrait,r=[...i.images.map(n=>({type:"image",src:n})),...i.videos.map(n=>({type:"video",src:n}))];return`
    ${h("project",t.title)}
    <main class="page page--project" style="--project-accent:${t.accent}">
      <section class="project-hero container">
        <a href="#/work" class="back-link reveal" data-link>← All projects</a>
        <div class="project-hero-grid reveal">
          <div class="project-hero-text">
            <span class="project-num">${String(y(o).findIndex(n=>n.id===e)+1).padStart(2,"0")}</span>
            <p class="eyebrow">${t.category} · ${t.year}</p>
            <h1 class="project-title">${t.title}</h1>
            <p class="project-subtitle">${t.subtitle}</p>
            <p class="project-count">${r.length} files · original quality</p>
          </div>
          <button type="button" class="project-hero-image" data-lightbox data-src="${a}" data-media-type="image">
            <img src="${a}" alt="${t.title}" />
          </button>
        </div>
      </section>

      <section class="project-story container">
        <div class="story-grid reveal">
          <div class="story-block">
            <h2>Concept</h2>
            <p>${t.concept}</p>
          </div>
          <div class="story-block">
            <h2>Creative Direction</h2>
            <p>${t.direction}</p>
          </div>
        </div>
        <div class="story-grid reveal">
          <div class="story-block">
            <h2>Problem</h2>
            <p>${t.problem}</p>
          </div>
          <div class="story-block">
            <h2>Solution</h2>
            <p>${t.solution}</p>
          </div>
        </div>
        <div class="story-meta reveal">
          <div><h3>Typography</h3><p>${t.typography}</p></div>
          <div>
            <h3>Color</h3>
            <ul class="swatches">${t.colors.map(n=>`<li style="background:${n}" title="${n}"></li>`).join("")}</ul>
          </div>
          <div><h3>Tools</h3><p>${t.tools.join(" · ")}</p></div>
        </div>
        <blockquote class="story-outcome reveal">
          <p>${t.outcome}</p>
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
          ${r.map((n,d)=>T(n.src,n.type,d)).join("")}
        </div>
      </section>

      <nav class="project-nav container reveal" aria-label="Other projects">
        ${M(e,o)}
      </nav>
    </main>
    ${m()}
  `}function M(e,o){const t=y(o),i=t.findIndex(n=>n.id===e),a=t[(i-1+t.length)%t.length],r=t[(i+1)%t.length];return`
    <a href="#/project/${a.id}" class="project-nav-link" data-link>← ${a.title}</a>
    <a href="#/work" data-link class="project-nav-center">All work</a>
    <a href="#/project/${r.id}" class="project-nav-link project-nav-link--next" data-link>${r.title} →</a>
  `}function q(e){const o=e.certificates||[],t=o.find(a=>a.featured)||o[0],i=o.filter(a=>a!==t);return`
    ${h("achievements")}
    <main class="page page--achievements">
      <section class="page-hero container reveal">
        <p class="eyebrow">Recognition</p>
        <h1 class="page-title">Achievements</h1>
        <p class="page-desc">International competition participation and professional development credentials.</p>
      </section>

      ${t?`
      <section class="cert-featured container reveal">
        <article class="cert-card cert-card--featured">
          <div class="cert-card-label">Featured</div>
          <h2>${t.title}</h2>
          <p>${t.subtitle||""}</p>
          <button type="button" class="cert-fullbleed" data-lightbox data-src="${t.src}" data-media-type="image" aria-label="View certificate full size">
            <img src="${t.src}" alt="${t.title}" loading="eager" />
          </button>
        </article>
      </section>`:""}

      <section class="container cert-grid-section">
        <div class="cert-grid">
          ${i.map(a=>`
            <article class="cert-card reveal">
              <h3>${a.title}</h3>
              <p>${a.subtitle||""}</p>
              <button type="button" class="cert-view" data-lightbox data-src="${a.src}" data-media-type="image">
                <img src="${a.src}" alt="${a.title}" loading="lazy" />
              </button>
            </article>
          `).join("")}
        </div>
      </section>
    </main>
    ${m()}
  `}function U(){return`
    ${h()}
    <main class="page container" style="padding:8rem 0;text-align:center">
      <h1>Project not found</h1>
      <a href="#/work" data-link>← Back to work</a>
    </main>
    ${m()}
  `}function m(){return`
    <footer class="site-footer">
      <p>© 2026 ${l.name}</p>
      <a href="#/" data-link>Home</a>
    </footer>
  `}let p={projects:{},certificates:[]};async function O(){const e=await fetch("/manifest.json");if(!e.ok)throw new Error(`manifest.json ${e.status}`);p=await e.json()}let w=!1;function V(){w||(w=!0,window.addEventListener("scroll",()=>{document.querySelectorAll(".site-header").forEach(e=>e.classList.toggle("is-scrolled",window.scrollY>24))},{passive:!0}))}function R(){const e=document.querySelector(".site-header");if(!e)return;V();const o=e.querySelector(".menu-toggle"),t=e.querySelector(".site-nav");o==null||o.addEventListener("click",()=>{const i=t.classList.toggle("is-open");o.setAttribute("aria-expanded",String(i))})}function z(){const e=new IntersectionObserver(o=>{o.forEach(t=>{t.isIntersecting&&(t.target.classList.add("is-visible"),e.unobserve(t.target))})},{threshold:.08,rootMargin:"0px 0px -32px 0px"});document.querySelectorAll(".reveal").forEach(o=>e.observe(o))}function G(){const e=window.location.hash;if(e.includes("/project/")||e.includes("/achievements")||e==="#/work"){window.scrollTo(0,0);return}const o=e.split("/")[0];if(o&&o.length>2){const t=document.querySelector(o);t==null||t.scrollIntoView({behavior:"smooth"})}}function N(e){var a;const o=document.getElementById("app");if(!o)return;let t="";switch(e.name){case"project":t=H(e.params.id,p),document.title=`${e.params.id} — Shoxruxjon Erkinov`;break;case"achievements":t=q(p),document.title="Achievements — Shoxruxjon Erkinov";break;case"work":t=L(p),document.title="Work — Shoxruxjon Erkinov";break;default:t=P(p),document.title="Shoxruxjon Erkinov — Communication Design"}o.innerHTML=t,R();const i=document.querySelector(".page");i&&E(i),z(),(a=e.params)!=null&&a.scroll?requestAnimationFrame(()=>{var r;(r=document.getElementById(e.params.scroll))==null||r.scrollIntoView({behavior:"smooth"})}):G()}async function W(){const e=document.getElementById("app");e&&(e.innerHTML='<div class="loading-screen"><p>Loading portfolio…</p></div>'),B();try{await O()}catch(o){console.error("Failed to load manifest:",o),p={projects:{},certificates:[]}}A(o=>{N(o)}),I()}W();
