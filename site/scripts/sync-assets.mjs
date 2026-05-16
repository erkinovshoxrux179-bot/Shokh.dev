import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const SITE = path.resolve(__dirname, '..');
const PUBLIC = path.join(SITE, 'public');
const MY_PROJECTS = path.join(ROOT, 'my_project');

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const VIDEO_EXT = new Set(['.mp4', '.webm', '.mov']);

/** folder name on disk → URL slug */
const SLUG_ALIASES = {
  black_ember: 'black-ember',
  'horizon executive search': 'horizon',
  'come to the table': 'come-to-table',
  'vortex motors': 'vortex',
  'twirl bowl': 'twirl-bowl',
  'velvet voyage': 'velvet-voyage',
  'steel strength': 'steel-strength',
  'titanbulid co': 'titanbuild',
  crispy_crave: 'crispy-crave',
};

function folderToSlug(folder) {
  if (SLUG_ALIASES[folder]) return SLUG_ALIASES[folder];
  return folder
    .toLowerCase()
    .replace(/_/g, '-')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function sanitizeName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

const CERT_META = [
  {
    id: 'turkicskills-2025',
    src: '/certs/20260515_225814_lmc_8.4.png',
    title: 'TurkicSkills 2025 — Graphic Design Technology',
    subtitle: 'International Competitor · Aktau, Kazakhstan',
    featured: true,
  },
  {
    id: 'coursera-graphic-design',
    src: '/certs/coursera-2bc0l0qsttzi.png',
    title: 'Graphic Design',
    subtitle: 'Adobe Authorized · Coursera · May 2026',
  },
  {
    id: 'coursera-design-ai',
    src: '/certs/coursera-otyngkg3g5ko.png',
    title: 'Design Fundamentals with AI',
    subtitle: 'Adobe Authorized · Coursera · May 2026',
  },
];

const manifest = {
  projects: {},
  certificates: CERT_META.map((c) => ({ ...c, type: 'image' })),
};

const folders = fs
  .readdirSync(MY_PROJECTS, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

for (const folder of folders) {
  const slug = folderToSlug(folder);
  const srcDir = path.join(MY_PROJECTS, folder);
  const destDir = path.join(PUBLIC, 'projects', slug);
  fs.mkdirSync(destDir, { recursive: true });

  const images = [];
  const videos = [];
  for (const file of fs.readdirSync(srcDir).sort()) {
    const ext = path.extname(file).toLowerCase();
    const safe = sanitizeName(file);
    copyFile(path.join(srcDir, file), path.join(destDir, safe));
    const url = `/projects/${slug}/${safe}`;
    if (IMAGE_EXT.has(ext)) images.push(url);
    else if (VIDEO_EXT.has(ext)) videos.push(url);
  }
  manifest.projects[slug] = { images, videos, count: images.length + videos.length, folder };
  console.log(`✓ ${slug}: ${images.length} img, ${videos.length} vid`);
}

copyFile(
  path.join(ROOT, 'my_image', '5314379536508517680_121.jpg'),
  path.join(PUBLIC, 'portrait.jpg')
);

const certDir = path.join(PUBLIC, 'certs');
fs.mkdirSync(certDir, { recursive: true });
const certSrc = path.join(ROOT, 'certeficate');
if (fs.existsSync(certSrc)) {
  for (const file of fs.readdirSync(certSrc)) {
    const ext = path.extname(file).toLowerCase();
    if (ext === '.png' || ext === '.jpg') {
      const id = path.basename(file, ext).replace(/\s+/g, '-').toLowerCase();
      copyFile(path.join(certSrc, file), path.join(certDir, `${id}${ext}`));
    }
  }
}

fs.writeFileSync(path.join(PUBLIC, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`\n${folders.length} projects synced → public/manifest.json`);
