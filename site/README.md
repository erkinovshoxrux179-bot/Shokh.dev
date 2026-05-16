# Shoxruxjon Erkinov — NABA Portfolio

Interactive editorial portfolio with dedicated project pages, full asset galleries, and achievements.

## Commands

```bash
npm install
npm run sync    # Copy all project files + convert certificate PDFs
npm run dev     # http://localhost:5173
npm run build   # Production build in dist/
npm run preview # Serve dist (use this for dist — not file://)
```

**Note:** Do not open `dist/index.html` via `file://`; the app loads `/manifest.json` over HTTP. Use `npm run preview` or deploy to static hosting.

## Routes


| URL                     | Page                                           |
| ----------------------- | ---------------------------------------------- |
| `#/`                    | Home — portrait hero, all **18** projects grid |
| `#/work`                | All projects (clickable cards)                 |
| `#/project/black-ember` | Full case study + every asset                  |
| `#/achievements`        | Certificates (full size, lightbox)             |
| `#/about`               | Scrolls to About on home                       |
| `#/contact`             | Scrolls to Contact on home                     |


If `5173` is busy, Vite may use `5174` — check the terminal URL.

## Customize

- **Email:** `src/data.js` → `site.email`
- **Project copy:** `src/data.js`
- **Add assets:** place files in `my_project/[folder]/`, run `npm run sync`

## Structure

```
site/
├── public/
│   ├── manifest.json    # asset lists per project
│   ├── portrait.jpg
│   ├── certs/           # certificate images (PDF → PNG)
│   └── projects/        # per-project folders with all files
├── scripts/
│   ├── sync-assets.mjs
│   └── convert-certs.py
└── src/
    ├── main.js          # router + render
    ├── pages.js         # templates
    ├── data.js          # copy + metadata
    ├── lightbox.js      # full-quality viewer
    └── styles.css
```

