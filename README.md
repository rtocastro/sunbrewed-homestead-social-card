# Sunbrewed Homestead Social Card

Standalone React + Vite social link card based on the approved "Follow the Sunshine" design. Move your pointer or tap the scene to move the smiling sun and blend blue daylight, peach sunrise and pink-purple sunset. Keyboard arrow keys also move the sun; Home resets it.

## Local development

Use Node.js 20.19+ (Node 22 LTS is recommended).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview the production build:

```bash
npm run test
npm run build
npm run preview
```

## GitHub

Create an **empty** repository named `sunbrewed-homestead-social-card` (without a generated README or .gitignore). From this project directory:

```bash
git init
git add .
git commit -m "Initial Sunbrewed social card"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/sunbrewed-homestead-social-card.git
git push -u origin main
```

Replace `YOUR-GITHUB-USERNAME` with your real GitHub account or organization.

## Render

Create a **Static Site** (not a Web Service) and connect the repository.

- Branch: `main`
- Build command: `npm install && npm run build` (or `npm ci && npm run build` if a lockfile is committed)
- Publish directory: `dist`
- Root directory: leave blank
- No environment variables or backend services needed.
- No SPA rewrite is needed for this single-page card; its navigation targets other sites.

After deploying, test the live page on a phone and desktop before generating a QR code. A custom subdomain such as `connect.sunbrewedhomestead.org` is optional and would require domain/DNS setup.

## Customization

- `src/links.js` — six links, labels, descriptions and destinations
- `src/App.jsx` — layout, title and footer
- `src/components/SunScene.jsx` — pointer, touch and keyboard interaction
- `src/sun.js` — sun movement limits and sky color blending
- `src/App.css` — colors, styling, responsive layout and motion
- `src/components/LinkIcon.jsx` — decorative icons

No Firebase, router, API keys, or external animation packages are necessary.
