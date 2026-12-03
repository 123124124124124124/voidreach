# VoidReach Website

Static export of:

https://voidreach.1625849326.workers.dev/?lang=en

## Open it

1. Unzip the folder.
2. Open `index.html` in Chrome, Edge, or Firefox.

No build step and no web server are required. Everything needed to render the page is inside this folder.

If your browser blocks the 3D background when opened as a local file, run a small local server from this folder:

```text
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

## Language

English is the default. The button in the top-right corner switches between English and Chinese.

You can also link directly to a language:

```text
index.html?lang=en
index.html?lang=zh
```

## What is inside

- `index.html` - the page
- `site.css` - layout and styling
- `fonts.css` - local font declarations
- `en.js`, `i18n.js`, `data.js`, `widgets.js`, `scene.js` - page text and interactions
- `img/` - photographs and still images
- `fonts/` - local webfont files
- `vendor/three.min.js` - local Three.js build
- `robots.txt` - the crawl policy text served by the live site

## Publish it

This folder can be uploaded to GitHub Pages, Gitee Pages, Cloudflare Pages, or any static host.

For GitHub Pages:

1. Create a repository, for example `voidreach-website`.
2. Upload the contents of this folder to the repository root.
3. Open Settings > Pages.
4. Choose "Deploy from a branch", then `main` and `/ (root)`.

No build command is needed.

## Credits

- Rescue photographs: Wikimedia Commons; credit and licence are shown with each photograph on the page.
- Three.js r149: MIT licence.
- Fonts: Noto Sans SC, Barlow Condensed, and JetBrains Mono, under the SIL Open Font License.

The page is a design and engineering communication site. VoidReach is a prototype under development, not a certified rescue product.
