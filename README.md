# ZAID — Digital Marketing & Automation Portfolio

Premium, interactive portfolio for **ZAID (Bilal Ahmad Dar)**. Built with React, Vite, Tailwind CSS and GSAP, and ready for GitHub Pages at `https://<your-username>.github.io/fast-gen-agency/`.

## What is inside

| Area | Implementation |
|---|---|
| UI | React 18 (component-based), Tailwind CSS 3, semantic HTML5, responsive CSS3 |
| Motion | GSAP + ScrollTrigger + ScrollToPlugin: loader transition, scroll reveals, scroll-scrubbed timeline, smooth scrolling, progress bar |
| 3D / immersive | Hero with CSS 3D perspective: a drag-to-rotate **360° ring** of marketing visuals orbiting the portrait, mouse-driven depth, scroll-driven drift. No heavy 3D library, so it stays fast and reliable on GitHub Pages |
| Performance | Photo/thumbnail as WebP, video re-encoded (14.6 MB → 1.2 MB) and loaded only on play, lazy images, code-split vendor chunks, self-hosted fonts |
| Accessibility | Skip link, keyboard-friendly menus and dialogs, `prefers-reduced-motion` respected, labelled controls |

Honesty rules are built in: skill levels are labels (no percentages), projects are clearly marked **Demo placeholder**, and missing social links show as "Soon" instead of fake links.

## Folder structure

```
fast-gen-agency/
├─ index.html                  SEO title, description, Open Graph, favicon
├─ vite.config.js              base path /fast-gen-agency/
├─ tailwind.config.js          colours (black, charcoal, white, electric blue, purple), fonts
├─ .github/workflows/deploy.yml  automatic GitHub Pages deploy
├─ public/
│  ├─ favicon.png
│  └─ assets/                  zaidm4.webp · zaid-intro.mp4 · zaid-intro-poster.jpg
│                              zaid-thumbnail.webp/.jpg · og-image.jpg · projects/ (your work)
└─ src/
   ├─ App.jsx, main.jsx
   ├─ components/              Navbar, Hero (3D ring), Loader, VideoModal, Icon…
   ├─ sections/                About, Skills, Services, Tools, Projects, Journey, Showcase, Contact, Footer
   ├─ data/                    ← EDIT HERE: site.js, skills.js, services.js, tools.js, projects.js, journey.js, media.js
   ├─ lib/, hooks/, styles/
```

Note: your uploaded photo was a transparent PNG cut-out, so it ships as `zaidm4.webp` (keeps transparency, 98 KB) instead of `zaidm4.jpg`.

## Updating the content (no code knowledge needed)

Everything you will ever change lives in `src/data/`:

- **Contact links** – `site.js`: paste a URL into `url: ''` for WhatsApp, LinkedIn, Instagram or GitHub. The "Soon" tile becomes a live link automatically.
- **Services / skills / tools** – copy a `{ ... }` block in `services.js`, `skills.js` or `tools.js` and edit the words.
- **Real projects** – put the image in `public/assets/projects/`, then in `projects.js` set `image: 'projects/my-image.jpg'`, add the real text and `link`, and delete the line `placeholder: true`.
- **Learning milestones** – add a block at the end of `journey.js` (`status`: `learning`, `exploring` or `done`).
- **Videos & creative samples** – add items to `media.js` (files go in `public/assets/`). Missing images fall back to a neutral tile.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173/fast-gen-agency/
npm run build      # production build into dist/
npm run preview    # test the production build
```

---

# Deploy from Termux (Android) — step by step

Assume nothing is installed or configured. Replace `YOUR-USERNAME` with your GitHub username.

### 0. Before you start
1. Install **Termux from F-Droid** (https://f-droid.org/packages/com.termux/). The Play Store version is outdated and `pkg` may not work.
2. Create a free GitHub account and an **empty public repository named `fast-gen-agency`** (do not tick "Add a README").
3. Create a GitHub **Personal Access Token** (GitHub → Settings → Developer settings → Personal access tokens → *Tokens (classic)* → Generate new token → tick **repo** and **workflow** → copy the token). You will paste it instead of a password when pushing.

### 1. Install the required packages
```bash
pkg update -y && pkg upgrade -y
```
Downloads the latest package list and updates Termux. If asked a question, press Enter.

```bash
termux-setup-storage
```
Lets Termux read your phone's Downloads folder. Tap **Allow**.

### 2. Install Node.js and Git
```bash
pkg install -y nodejs-lts git unzip
```
Installs Node.js (runs the build tools), Git (uploads to GitHub) and unzip. Check them:
```bash
node -v && npm -v && git --version
```
Each should print a version number.

### 3. Go to the project folder
Download `fast-gen-agency.zip` to your phone, then:
```bash
cd ~
unzip ~/storage/downloads/fast-gen-agency.zip
cd fast-gen-agency
ls
```
`cd` moves into a folder, `unzip` extracts the project, `ls` lists files. You should see `package.json`, `src`, `public`.

### 4. Install dependencies
```bash
npm install
```
Downloads React, Tailwind, GSAP and Vite into `node_modules` (1–3 minutes). Tailwind 3 is used on purpose because it is pure JavaScript and works reliably on Android.

### 5. Build the website
```bash
npm run build
```
Creates the optimized site in the `dist` folder. It should end with `✓ built in …`.

### 6. Tell Git who you are (once)
```bash
git config --global user.name "Bilal Ahmad Dar"
git config --global user.email "forbusiness6704@gmail.com"
```

### 7. Initialize Git and connect your repository
```bash
git init
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/fast-gen-agency.git
```
`git init` starts tracking; `branch -M main` names the branch `main`; `remote add` links your GitHub repository.

### 8. Commit and push
```bash
git add .
git commit -m "Initial ZAID portfolio"
git push -u origin main
```
`add` selects all files, `commit` saves a snapshot, `push` uploads it. When asked: **Username** = your GitHub username, **Password** = the **token** from step 0 (typing is invisible — that is normal).

### 9. Publish with GitHub Pages
1. On GitHub open your repository → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab. The workflow *Deploy to GitHub Pages* (already in the project) runs on every push — wait for the green tick (about 1 minute). If it did not start, click it → **Run workflow**.
4. Your site is live at **https://YOUR-USERNAME.github.io/fast-gen-agency/**

### Updating later
```bash
cd ~/fast-gen-agency
git add . && git commit -m "Update content" && git push
```
The site redeploys automatically.

### Alternative: publish without Actions (gh-pages branch)
```bash
npm run deploy
```
Builds and pushes `dist/` to a `gh-pages` branch. Then set Settings → Pages → Source: **Deploy from a branch → gh-pages / (root)**.

## Troubleshooting

- **Blank page / missing images after deploying** – the repository name must be exactly `fast-gen-agency`. If you use another name, edit the `base` in `vite.config.js` (or build with `VITE_BASE=/your-repo/ npm run build`).
- **`git push` asks for a password again / is rejected** – use the Personal Access Token, not your account password.
- **`npm install` is slow or fails** – check your connection and run `npm install` again; it resumes.
- **Social preview image uses the wrong address** – the GitHub workflow sets it automatically. For local builds edit `VITE_SITE_URL` in `.env`.
